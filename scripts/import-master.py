#!/usr/bin/env python3
"""Update data/master.json (and, through build-site-data.py, the files in public/) straight from the district workbook (Karnal_Schemes_Master_vX_Y.xlsx).

    python3 scripts/import-master.py path/to/Karnal_Schemes_Master_v5_11_Dec2026.xlsx

Needs openpyxl (pip install openpyxl). Use this when the district's yojana_kit is not at hand;
scripts/import-export.js still takes the kit's schemes.json.

What it does
  * Reads the "District Admin – Processable" sheet (schemes an office in the district can process;
    the "Schemes Master" sheet if the workbook has no such sheet). A row goes on the site when Citizen-facing = Y, its Status is
    not Superseded / Discontinued and its online verification is not "Searched – not found" or
    "Searched – discontinued". Rows with a Parent ID become slabs of their parent.
  * A scheme already in data.json whose sheet text is unchanged is carried over as it is, so the
    Hindi name, canonical documents, gaps and special situations worked out earlier are kept.
  * A scheme whose sheet text changed gets the new text and its structured fields re-read; what
    cannot be re-read from the sheet (Hindi name, special situation) is kept and the row is listed.
  * A new scheme is built from the sheet's columns plus scripts/master-extras.json ("new"), which
    holds what the sheet does not: Hindi name, a one-line benefit, class levels, and any structured
    column the sheet leaves blank for that row (listed on the scheme as "inferred").
  * Then every entry under "corrections" in scripts/master-extras.json is applied. Each one names
    its source. Remove a correction once the sheet itself carries it.
"""
import json, os, re, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'data', 'master.json')
EXTRAS = os.path.join(HERE, 'master-extras.json')

RAW = {  # data.json key -> sheet column
    'sector': 'Sector', 'dept': 'Department', 'name': 'Name of Scheme', 'level': 'Scheme Level',
    'elig_text': 'Eligibility & Target Beneficiaries', 'benefit': 'Benefit Provided',
    'docs_text': 'Required Documents', 'how': 'How to avail', 'mode': 'Application Mode',
    'link_text': 'Portal / Link', 'nodal': 'District Nodal Officer (Karnal)',
    'btype_raw': 'Beneficiary type', 'exclusions': 'Exclusions', 'cat_raw': 'Category',
    'occ_raw': 'Occupation / worker type', 'cls_raw': 'Class / course',
    'event_raw': 'Life-event trigger', 'window_raw': 'Trigger window',
}
NUM = {'age_min': 'Min age', 'age_max': 'Max age', 'income_cap': 'Income cap (₹ p.a.)',
       'res_years': 'Residence years', 'dis_min': 'Disability % min'}
GENDER = {'Any': 'Any', 'F': 'F', 'M': 'M', 'Transgender': 'T', 'T': 'T', '': 'Any'}
PROC, TIER, DCCOL, ROLE = ('District Admin – Processable', 'Processing tier', 'DC / ADC / SDM directly involved',
                           'Typical district role (inferred – confirm)')
LEVELS = ['c%d' % i for i in range(1, 13)] + ['iti', 'diploma', 'ug', 'pg', 'phd']
CAT_TOKENS = ['SC', 'ST', 'BC-A', 'BC-B', 'BC', 'BPL', 'AAY', 'EWS', 'DNT', 'MINORITY']
OCC_RULES = [  # first match on the lower-cased sheet text; all matches are kept
    (r'safai|sanitation', 'safai'), (r'construction|bocw', 'bocw'), (r'labour welfare|contributory|hlwb', 'hlwb'),
    (r'unorganised', 'unorganised'), (r'livestock|dairy farmer|cattle', 'livestock'), (r'dairy coop', 'dairy_coop'),
    (r'fish', 'fish'), (r'farmer', 'farmer'), (r'sports', 'sports'), (r'shg', 'shg'),
    (r'entrepreneur|enterprise', 'entrepreneur'), (r'unemployed|job-?seeker', 'jobseeker'),
    (r'journalist', 'journalist'), (r'vendor', 'vendor'), (r'artisan', 'artisan'),
    (r'child of ex-serviceman', 'esm_child'), (r'ex-serviceman|esm', 'exserviceman'),
    (r'armed forces|agniveer|capf', 'defence'),
]
EVENT_RULES = [(r'birth|pregnan', 'birth'), (r'death', 'death'), (r'marriage', 'marriage'), (r'accident', 'accident'),
               (r'acid', 'acid'), (r'admission', 'admission'), (r'diagnos', 'diagnosis'), (r'retire', 'retirement')]
DOC_RULES = [  # canonical document -> pattern in the documents text
    ('ppp', r'\bppp\b|family id|parivar pehchan'), ('aadhaar', r'aadhaa?r'), ('bank', r'bank|passbook|cheque'),
    ('photo', r'photo'), ('residence', r'residence|domicile'), ('caste', r'caste certificate|scheduled caste certificate|\bsc certificate'),
    ('income', r'income certificate'), ('school', r'admission proof|marksheet|bonafide|class \d+ certificate|prospectus'),
    ('disability', r'disability certificate|udid'), ('death', r'death certificate'), ('ration', r'ration card'),
    ('medical', r'medical certificate'), ('age', r'age proof|birth certificate'), ('land', r'land record|jamabandi|fard'),
    ('marriage', r'marriage certificate'), ('labour', r'labour (card|registration)'),
]


def norm(v):
    """Sheet cell or stored value as comparable text ('60' and 60.0 are the same)."""
    if v is None:
        return ''
    if isinstance(v, float) and v == int(v):
        v = int(v)
    return str(v).strip()


def text(key, v):
    """A text cell; stray trailing dashes on a scheme name are dropped."""
    t = norm(v)
    return re.sub(r'\s*-{2,}$', '', t) if key == 'name' else t


def num(v):
    t = norm(v)
    if not t:
        return None
    try:
        f = float(t)
    except ValueError:
        return None
    return int(f) if f == int(f) else f


def first_link(text):
    for part in re.split(r'[;\s]+', text or ''):
        part = part.strip('()., ')
        if re.match(r'^https?://\S+\.\S+', part):
            return part
        if re.match(r'^(www\.)?[\w-]+(\.[\w-]+)*\.(gov\.in|nic\.in|org\.in|ac\.in|in|org|com)(/\S*)?$', part):
            return 'https://' + part
    return ''


def parse_cat(raw):
    raw = raw or ''
    if not raw or raw == 'Any':
        return {'any': True, 'tokens': [], 'other': [], 'note': ''}
    tokens, other = set(), []
    for piece in re.split(r'[/;,]| & ', re.sub(r'\([^)]*\)', ' ', raw)):
        p = piece.strip()
        if not p or p.lower() == 'any':
            continue
        up = p.upper()
        if up in CAT_TOKENS:
            tokens.add(up)
        else:
            other.append(p)
    multi = ';' in raw or '(' in raw
    return {'any': 'any' in raw.lower(), 'tokens': sorted(tokens), 'other': other, 'note': raw if multi else ''}


def parse_occ(raw):
    low, out = (raw or '').lower(), []
    for pat, tok in OCC_RULES:
        if re.search(pat, low) and tok not in out:
            out.append(tok)
    return out


def parse_cls(raw):
    low = (raw or '').lower()
    m = re.search(r'class (\d+)\s*(?:st|nd|rd|th)?\s*(?:[-–]|to)\s*(\d+)', low)
    if m:
        return ['c%d' % i for i in range(int(m.group(1)), int(m.group(2)) + 1)]
    m = re.search(r'class (\d+)', low)
    if m:
        return ['c' + m.group(1)]
    if 'iti' in low.split():
        return ['iti']
    if 'ph.d' in low:
        return ['phd']
    if 'ug / pg' in low:
        return ['ug', 'pg']
    if 'diploma' in low:
        return ['diploma']
    return []


def parse_events(raw):
    low, out = (raw or '').lower(), []
    for pat, tok in EVENT_RULES:
        if re.search(pat, low) and tok not in out:
            out.append(tok)
    return out


def parse_window(raw):
    low = (raw or '').lower()
    words = {'one': 1, 'two': 2, 'three': 3, 'six': 6}
    m = re.search(r'(\d+|one|two|three|six)\s*(day|month|year)', low)
    if not m:
        return None
    n = words.get(m.group(1)) or int(m.group(1))
    return n * {'day': 1, 'month': 30, 'year': 365}[m.group(2)]


def split_docs(text):
    out = []
    for p in re.split(r'[;\n•]|\.\s+(?=[A-Z])', text or ''):
        p = p.strip(' .')
        if p:
            out.append(p)
    return out


def canon_docs(text):
    low = (text or '').lower()
    return [k for k, pat in DOC_RULES if re.search(pat, low)]


def short_benefit(text):
    lines = [l.strip().lstrip('•#*_ ').rstrip('*_ ').strip() for l in re.split(r'\n', (text or '').strip())]
    lines = [l for l in lines if l]
    body = [l for l in lines if not (l.endswith(':') or (l.isupper() and len(l) < 60) or len(l) < 12)]
    first = (body or lines or [''])[0]
    first = re.sub(r'^Under (this|the) scheme, (\w)', lambda m: m.group(2).upper(), first)
    return first if len(first) <= 160 else first[:158].rstrip() + '…'


def slab_name(name):
    """A sub-row's scheme name as its label, without the board or State it repeats from the parent."""
    return re.sub(r'\s*[-–]\s*(Haryana Silicosis Board|Haryana)\s*$', '', name).strip()


def structured(s):
    """Fields that follow mechanically from the raw columns."""
    s['btype'] = 'Enterprise' if s['btype_raw'] == 'SHG-Group' else s['btype_raw']
    s['cat'] = parse_cat(s['cat_raw'])
    s['occ'] = parse_occ(s['occ_raw'])
    s['events'] = parse_events(s['event_raw'])
    s['window_days'] = parse_window(s['window_raw'])
    s['link'] = first_link(s['link_text'])
    s['verified'] = s['verif_raw'].startswith('Verified')


def on_site(r):
    if norm(r.get('Citizen-facing (Y/N)')) != 'Y':
        return False
    if re.match(r'Superseded|Discontinued', norm(r.get('Status'))):
        return False
    return not re.match(r'Searched – (not found|discontinued)', r['_verif'])


def main():
    if len(sys.argv) < 2:
        sys.exit('usage: python3 scripts/import-master.py Karnal_Schemes_Master_vX_Y.xlsx')
    try:
        import openpyxl
    except ImportError:
        sys.exit('openpyxl is needed: pip install openpyxl')
    src = sys.argv[1]
    wb = openpyxl.load_workbook(src, read_only=True, data_only=True)

    def sheet_rows(name):
        it = wb[name].iter_rows(values_only=True)
        head = [norm(h) for h in next(it)]
        vcol = next(h for h in head if h.startswith('Online verification'))
        out = []
        for raw in it:
            r = dict(zip(head, raw))
            if not norm(r.get('Name of Scheme')) or not norm(r.get('Scheme ID')):
                continue
            r['_verif'] = norm(r.get(vcol))
            out.append(r)
        return out

    # The site lists what an office in the district can process: the 'District Admin – Processable'
    # sheet when the workbook has it. That sheet leaves out group header rows, so a header is taken
    # from the Schemes Master when at least one of its sub-rows is processable.
    rows = sheet_rows('Schemes Master')
    if PROC in wb.sheetnames:
        proc = sheet_rows(PROC)
        ids = {norm(r['Scheme ID']) for r in proc}
        parents = {norm(r.get('Parent ID')) for r in proc} - ids - {''}
        heads = {norm(r['Scheme ID']): r for r in rows if norm(r['Scheme ID']) in parents}
        merged, done = [], set()
        for r in proc:
            par = norm(r.get('Parent ID'))
            if par in heads and par not in done:
                kids = [k for k in proc if norm(k.get('Parent ID')) == par]
                h = dict(heads[par])
                for col in (TIER, DCCOL, ROLE):   # a header takes these from its first sub-row
                    h[col] = kids[0].get(col)
                merged.append(h)
                done.add(par)
            merged.append(r)
        rows = merged

    extras = json.load(open(EXTRAS, encoding='utf-8'))
    old = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {'schemes': []}
    old_by_id = {s['id']: s for s in old['schemes']}
    before = json.loads(json.dumps(old_by_id))

    schemes, added, changed, slab_rows, left_out = [], [], {}, 0, []
    by_id = {}
    for r in rows:
        sid, parent = norm(r['Scheme ID']), norm(r.get('Parent ID'))
        if not on_site(r):
            if norm(r.get('Citizen-facing (Y/N)')) == 'Y':
                left_out.append(sid)
            continue
        if parent:
            continue
        s = old_by_id.get(sid)
        if s is None:
            x = extras.get('new', {}).get(sid, {})
            s = {'id': sid, 'parent': None}
            for k, col in RAW.items():
                s[k] = text(k, r.get(col))
            for k, col in NUM.items():
                s[k] = num(r.get(col))
            s['gender'] = GENDER.get(norm(r.get('Gender')), 'Any')
            s['verif_raw'] = r['_verif']
            structured(s)
            s['name_hi'] = x.get('name_hi', '')
            s['benefit_short'] = x.get('benefit_short') or short_benefit(s['benefit'])
            s['docs'] = split_docs(s['docs_text'])
            s['docs_canon'] = x.get('docs_canon') or canon_docs(s['docs_text'])
            s['cls'] = x.get('cls') or parse_cls(s['cls_raw'])
            s['gaps'] = []
            s['special'] = x.get('special', [])
            # anything else under "new" fills or overrides a sheet column that is blank or wrong for
            # this scheme (beneficiary type, age, category ...); the keys are listed in "inferred"
            over = [k for k in x if k not in ('name_hi', 'benefit_short', 'docs_canon', 'cls', 'special')]
            for k in over:
                s[k] = x[k]
            if 'cat_raw' in x:
                s['cat'] = parse_cat(s['cat_raw'])
            if [k for k in over if k not in ('note', 'note_hi')]:
                s['inferred'] = sorted(k for k in over if k not in ('note', 'note_hi'))
            added.append(sid)
        else:
            diff = [k for k, col in RAW.items() if norm(s.get(k)) != text(k, r.get(col))]
            diff += [k for k, col in NUM.items() if norm(s.get(k)) != norm(r.get(col))]
            if GENDER.get(norm(r.get('Gender')), 'Any') != s.get('gender'):
                diff.append('gender')
            if s.get('verif_raw') != r['_verif']:
                diff.append('verif_raw')
            if diff:
                for k in diff:
                    if k in RAW:
                        s[k] = text(k, r.get(RAW[k]))
                    elif k in NUM:
                        s[k] = num(r.get(NUM[k]))
                    elif k == 'gender':
                        s[k] = GENDER.get(norm(r.get('Gender')), 'Any')
                    else:
                        s[k] = r['_verif']
                fresh = dict(s)
                structured(fresh)
                for raw_key, keys in (('btype_raw', ['btype']), ('cat_raw', ['cat']), ('occ_raw', ['occ']), ('event_raw', ['events']),
                                      ('window_raw', ['window_days']), ('link_text', ['link']), ('verif_raw', ['verified'])):
                    if raw_key in diff:
                        for k in keys:
                            s[k] = fresh[k]
                if 'benefit' in diff:
                    s['benefit_short'] = short_benefit(s['benefit'])
                if 'docs_text' in diff:
                    s['docs'], s['docs_canon'] = split_docs(s['docs_text']), canon_docs(s['docs_text'])
                if 'cls_raw' in diff:
                    s['cls'] = parse_cls(s['cls_raw'])
        if TIER in r:
            m = re.match(r'\s*(\d)', norm(r.get(TIER)))
            dc = norm(r.get(DCCOL))
            s['tier'] = int(m.group(1)) if m else None
            s['dc'] = '' if dc in ('—', '-') else dc
            s['role'] = norm(r.get(ROLE))
        schemes.append(s)
        by_id[sid] = s

    # slab rows: carried over when the parent already lists them, otherwise built from extras
    for r in rows:
        sid, parent = norm(r['Scheme ID']), norm(r.get('Parent ID'))
        if not parent or not on_site(r) or parent not in by_id:
            continue
        slab_rows += 1
        p = by_id[parent]
        have = {z['id'] for z in p.get('slabs', [])}
        if sid in have:
            continue
        x = extras.get('slabs', {}).get(sid, {})
        slab = {'id': sid, 'label': x.get('label') or norm(r.get('Class / course')) or slab_name(norm(r.get('Name of Scheme'))) or sid,
                'benefit': x.get('benefit') or short_benefit(norm(r.get('Benefit Provided'))),
                'cls': x.get('cls') or parse_cls(norm(r.get('Class / course'))),
                'gender': GENDER.get(norm(r.get('Gender')), 'Any')}
        p.setdefault('slabs', []).append(slab)
        added.append(sid + ' (under ' + parent + ')')

    live = {norm(r['Scheme ID']) for r in rows if norm(r.get('Parent ID')) and on_site(r)}
    for s in schemes:
        if s.get('slabs'):
            s['slabs'] = [z for z in s['slabs'] if z['id'] in live]
            if not s['slabs']:
                del s['slabs']

    applied = 0
    for c in extras.get('corrections', []):
        s = by_id.get(c['id'])
        if not s:
            print('correction skipped, scheme not on the site: ' + c['id'])
            continue
        s.update(c['set'])
        applied += 1

    for s in schemes:
        b = before.get(s['id'])
        if b is not None and b != s:
            changed[s['id']] = sorted(k for k in set(b) | set(s) if b.get(k) != s.get(k))

    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5, minutes=30)))
    meta = {'source': os.path.basename(src), 'built': now.strftime('%d-%m-%Y %H:%M'),
            'citizen_rows': len(schemes) + slab_rows, 'schemes': len(schemes), 'slab_rows': slab_rows,
            'missing_hindi': [s['id'] for s in schemes if not s.get('name_hi')]}
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(json.dumps({'meta': meta, 'schemes': schemes}, ensure_ascii=False) + '\n')

    removed = [i for i in old_by_id if i not in by_id]
    print('data/master.json: %d schemes, %d slab rows, from %s' % (len(schemes), slab_rows, meta['source']))
    import subprocess
    subprocess.check_call([sys.executable, os.path.join(HERE, 'build-site-data.py')])
    print('corrections applied: %d of %d' % (applied, len(extras.get('corrections', []))))
    if added:
        print('added: ' + ', '.join(added))
    if removed:
        print('removed: ' + ', '.join(removed))
    for sid, keys in changed.items():
        print('changed: %s (%s)' % (sid, ', '.join(keys)))
    if left_out:
        print('citizen-facing rows left out (superseded, discontinued or not found online): ' + ', '.join(left_out))
    if meta['missing_hindi']:
        print('NO HINDI NAME (add under "new" in scripts/master-extras.json): ' + ', '.join(meta['missing_hindi']))
    print('Now run: node test/check.js')


if __name__ == '__main__':
    main()

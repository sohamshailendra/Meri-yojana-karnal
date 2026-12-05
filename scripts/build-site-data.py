#!/usr/bin/env python3
"""Split data/master.json (the full record, written by import-master.py) into what the site downloads:

  public/data.json     what the questions, matching and cards need (downloaded on every first visit)
  public/text-en.json  the long text behind "How to apply, documents, full rules", English
  public/text-hi.json  the same in Hindi; a field not translated yet is the English, listed under "en"
  public/d/<ID>.json   the full scheme page (official steps, FAQs, sources) from data/details.json, both languages;
                       a scheme that has one carries "dx" in data.json

Hindi comes from i18n/hi/ (machine translated, to be reviewed by the district team). i18n/src/ holds the
English each translation was made from: when the sheet text changes, the old Hindi is dropped and the
English is shown until that item is translated again. Run:  python3 scripts/build-site-data.py
"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
LONG = ['benefit', 'elig_text', 'docs', 'how']                      # moved to text-*.json
DROP = LONG + ['docs_text', 'role', 'link_text', 'btype_raw', 'level', 'inferred', 'parent', 'dc', 'event_raw']
MAPPED = ['nodal', 'mode', 'dept', 'cat_raw', 'occ_raw', 'cls_raw', 'window_raw', 'note']   # short strings looked up in the Hindi map


def load(path, default):
    return json.load(open(path, encoding='utf-8')) if os.path.exists(path) else default


def main():
    master = load(os.path.join(ROOT, 'data', 'master.json'), None)
    if master is None:
        sys.exit('data/master.json is missing: run scripts/import-master.py first')
    src, hi = {}, {}
    for p in sorted(glob.glob(os.path.join(ROOT, 'i18n', 'src', 'part-*.json'))):
        for o in load(p, []):
            src[o['id']] = o
        for o in load(p.replace(os.sep + 'src' + os.sep, os.sep + 'hi' + os.sep), []):
            hi[o['id']] = o
    strings = {}
    for name in ('strings.json', 'reasons.json'):
        strings.update(load(os.path.join(ROOT, 'i18n', 'hi', name), {}))

    used, missing, stale = {}, 0, 0

    def tr(sid, field, cur, sub=None):
        """Hindi for one field, only if it was translated from the text the sheet has now."""
        nonlocal missing, stale
        if not cur:
            return None
        a, b = src.get(sid), hi.get(sid)
        if sub is not None and a and b:
            a = next((z for z in a.get('slabs') or [] if z['id'] == sub), None)
            b = next((z for z in b.get('slabs') or [] if z['id'] == sub), None)
        if not a or not b or not b.get(field):
            missing += 1
            return None
        if a.get(field) != cur:
            stale += 1
            return None
        return b[field]

    def look(text):
        if isinstance(text, str) and text in strings:
            used[text] = strings[text]

    core, text_en, text_hi = [], {}, {}
    for s in master['schemes']:
        c = {k: v for k, v in s.items() if k not in DROP}
        if not c.get('benefit_short'):
            c['benefit_short'] = s.get('benefit') or ''
        sid = s['id']
        v = tr(sid, 'benefit_short', s.get('benefit_short'))
        if v: c['benefit_short_hi'] = v
        v = tr(sid, 'exclusions', s.get('exclusions'))
        if v: c['exclusions_hi'] = v
        if s.get('slabs'):
            c['slabs'] = []
            for z in s['slabs']:
                z = dict(z)
                for f in ('label', 'benefit'):
                    v = tr(sid, f, z.get(f), z['id'])
                    if v: z[f + '_hi'] = v
                c['slabs'].append(z)
        for k in MAPPED:
            look(s.get(k))
        look((s.get('cat') or {}).get('note'))
        for g in s.get('gaps') or []:
            look(g.get('text'))
        core.append(c)
        en = {k: s[k] for k in LONG if s.get(k)}
        h = {}
        for k in LONG:
            if not s.get(k):
                continue
            v = tr(sid, k, s[k])
            if v and (k != 'docs' or len(v) == len(s[k])):
                h[k] = v
        if en: text_en[sid] = en
        if en:                                   # self-contained: English stands in for a field not yet translated
            hh = {k: h.get(k, en[k]) for k in en}
            fall = [k for k in en if k not in h]
            if fall: hh['en'] = fall
            text_hi[sid] = hh

    def write(name, obj):
        p = os.path.join(ROOT, 'public', name)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + '\n')
        return os.path.getsize(p)

    details = load(os.path.join(ROOT, 'data', 'details.json'), {}).get('schemes', {})
    ddir = os.path.join(ROOT, 'public', 'd')
    os.makedirs(ddir, exist_ok=True)
    for old in glob.glob(os.path.join(ddir, '*.json')):
        if os.path.basename(old)[:-5] not in details:
            os.remove(old)
    ids = {c['id'] for c in core}
    for sid, d in details.items():
        if sid in ids:
            write(os.path.join('d', sid + '.json'), d)
    for c in core:
        if c['id'] in details:
            c['dx'] = 'p' if details[c['id']].get('confidence') == 'partial' else 1
    sizes = [write('data.json', {'meta': master['meta'], 'hi': used, 'schemes': core}),
             write('text-en.json', text_en), write('text-hi.json', text_hi)]
    print('public/data.json %d KB, text-en.json %d KB, text-hi.json %d KB' % tuple(n // 1024 for n in sizes))
    print('Scheme pages: %d in public/d/' % sum(1 for c in core if c.get('dx')))
    print('Hindi: %d short strings; %d fields not translated yet, %d dropped because the sheet text changed' % (len(used), missing, stale))


if __name__ == '__main__':
    main()

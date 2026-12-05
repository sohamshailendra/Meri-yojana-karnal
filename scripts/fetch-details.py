#!/usr/bin/env python3
"""Fetch the long-form details of each scheme from myScheme (myscheme.gov.in) into data/details.json.

    python3 scripts/fetch-details.py            # fetch what is not cached yet, then rebuild data/details.json
    python3 scripts/fetch-details.py --refresh  # fetch everything again

Which myScheme page belongs to which Scheme ID is decided in data/details-map.json
({"<Scheme ID>": {"slug": "...", "confidence": "exact"|"partial", "note": "..."}}), reviewed by hand.
Schemes myScheme does not carry are researched from official sources and kept in
data/details-research.json in the same shape as the output below; those entries are merged in as they are.

For each mapped scheme the script reads the public JSON that myScheme's own pages read
(/api/apisetu/schemes?slug=..., .../documents, .../faqs) in English and Hindi, one request a second,
and caches the raw answers in .cache/myscheme/ (not committed).

Output: data/details.json = {"meta": {...}, "schemes": {"<Scheme ID>": {
    "src": "myscheme" | "research", "url": "<page the text came from>", "confidence": "exact"|"partial",
    "fetched": "YYYY-MM-DD",
    "en": {"about", "benefits", "eligibility", "exclusions", "apply": [{"mode", "steps"}], "documents",
           "faqs": [{"q", "a"}], "refs": [{"title", "url"}]},
    "hi": { same keys }   # missing keys fall back to English on the site
}}}
Every text value is a small, already-escaped HTML fragment (p, ul, ol, li, strong, a, table, blockquote).
"""
import json, os, re, sys, time, html, datetime, urllib.request, urllib.parse
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
MAP = os.path.join(ROOT, 'data', 'details-map.json')
RESEARCH = os.path.join(ROOT, 'data', 'details-research.json')
MASTER = os.path.join(ROOT, 'data', 'master.json')
OUT = os.path.join(ROOT, 'data', 'details.json')
CACHE = os.path.join(ROOT, '.cache', 'myscheme')
BASE = 'https://www.myscheme.gov.in/api/apisetu/schemes'
PAGE = 'https://www.myscheme.gov.in/schemes/'
UA = {'accept': 'application/json', 'user-agent': 'Mozilla/5.0 (meri-yojana-karnal details fetch)'}


def get(url, cache_name, refresh):
    path = os.path.join(CACHE, cache_name)
    if not refresh and os.path.exists(path):
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                data = json.load(r)
            break
        except Exception as e:  # network hiccup: back off and retry
            if attempt == 3:
                print('  failed', url, e, file=sys.stderr)
                return None
            time.sleep(3 * (attempt + 1))
    time.sleep(1)
    os.makedirs(CACHE, exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False)
    return data


# ---- rich text (Slate JSON) -> small safe HTML -------------------------------------------------

def _href(u):
    u = (u or '').strip()
    return u if re.match(r'^https?://', u, re.I) else None


def inline(n):
    if isinstance(n, list):
        return ''.join(inline(x) for x in n)
    if 'text' in n and 'children' not in n:
        t = html.escape(html.unescape(html.unescape(n['text'])), quote=False)
        if n.get('bold') and t.strip():
            t = '<strong>' + t + '</strong>'
        return t
    kids = inline(n.get('children', []))
    if n.get('type') == 'link':
        h = _href(n.get('link') or n.get('url'))
        return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (html.escape(h), kids) if h else kids
    return kids


BLOCK = {'paragraph': 'p', 'ol_list': 'ol', 'ul_list': 'ul', 'list_item': 'li', 'block_quote': 'blockquote',
         'table': 'table', 'table_row': 'tr', 'table_cell': 'td'}


def block(n):
    if isinstance(n, list):
        return ''.join(block(x) for x in n)
    t = n.get('type')
    if t is None or t == 'link':
        return inline(n)
    kids = n.get('children', [])
    has_blocks = any(isinstance(k, dict) and k.get('type') in BLOCK or str(k.get('type', '')).startswith(('heading', 'align'))
                     for k in kids if isinstance(k, dict))
    inner = block(kids) if has_blocks else inline(kids)
    if t.startswith('heading'):
        return '<p><strong>%s</strong></p>' % inner if inner.strip() else ''
    tag = BLOCK.get(t)
    if not tag:  # align_* wrappers and anything unknown: keep the content only
        return inner if has_blocks else ('<p>%s</p>' % inner if inner.strip() else '')
    if tag == 'li' and inner.startswith('<p>') and inner.count('<p>') == 1:
        inner = inner[3:-4]
    if tag == 'table':
        inner = '<tbody>' + inner + '</tbody>'
    if not re.sub(r'<[^>]+>|\s', '', inner):
        return ''
    return '<%s>%s</%s>' % (tag, inner, tag)


def rich(v):
    out = block(v or []).strip()
    out = re.sub(r'(:|：)</strong>(?=[^\s<])', r'\1</strong> ', out)   # "Step 1:</strong>Visit" -> "Step 1: Visit"
    out = re.sub(r'<strong>\s*</strong>', '', out)
    return out or None


class _Clean(HTMLParser):
    """Keep only p, ul, ol, li, strong/b, br, blockquote and http(s) links; everything else becomes text."""
    OK = {'p', 'ul', 'ol', 'li', 'strong', 'blockquote'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.open = [], []

    def handle_starttag(self, tag, attrs):
        tag = 'strong' if tag == 'b' else tag
        if tag in self.OK:
            self.out.append('<%s>' % tag); self.open.append(tag)
        elif tag == 'a':
            h = _href(dict(attrs).get('href'))
            if h:
                self.out.append('<a href="%s" target="_blank" rel="noopener">' % html.escape(h)); self.open.append('a')
        elif tag == 'br':
            self.out.append(' ')

    def handle_endtag(self, tag):
        tag = 'strong' if tag == 'b' else tag
        if tag in self.open:
            while self.open:
                t = self.open.pop(); self.out.append('</%s>' % t)
                if t == tag:
                    break

    def handle_data(self, d):
        self.out.append(html.escape(d, quote=False))


def clean(h):
    if not isinstance(h, str):
        return None
    c = _Clean(); c.feed(h); c.close()
    out = ''.join(c.out) + ''.join('</%s>' % t for t in reversed(c.open))
    return out.strip() or None


def clean_part(x):
    out = {}
    for k in ('name', 'about', 'benefits', 'eligibility', 'exclusions', 'documents'):
        v = clean(x.get(k)) if k != 'name' else x.get(k)
        if v: out[k] = v
    ap = [{'mode': a.get('mode'), 'steps': clean(a.get('steps'))} for a in x.get('apply') or [] if isinstance(a, dict)]
    if [a for a in ap if a['steps']]: out['apply'] = [a for a in ap if a['steps']]
    fq = [{'q': html.escape(html.unescape(re.sub(r'<[^>]+>', '', f.get('q') or '')), quote=False), 'a': clean(f.get('a'))} for f in x.get('faqs') or [] if isinstance(f, dict) and f.get('q')]
    if fq: out['faqs'] = fq
    rf = [{'title': str(r.get('title') or r.get('url')), 'url': r['url']} for r in x.get('refs') or [] if isinstance(r, dict) and _href(r.get('url'))]
    if rf: out['refs'] = rf
    return out


# ---- one scheme ---------------------------------------------------------------------------------

def lang_part(sch, docs, faqs, lang):
    if not sch:
        return {}
    d = (sch.get('data') or {})
    x = d.get(lang) or {}
    sc = x.get('schemeContent') or {}
    el = x.get('eligibilityCriteria') or d.get('eligibilityCriteria') or {}
    out = {
        'name': (x.get('basicDetails') or {}).get('schemeName'),
        'about': rich(sc.get('detailedDescription')) or (html.escape(sc['briefDescription']) if sc.get('briefDescription') else None),
        'benefits': rich(sc.get('benefits')),
        'eligibility': rich(el.get('eligibilityDescription')),
        'exclusions': rich(sc.get('exclusions')),
        'apply': [a for a in ({'mode': p.get('mode'), 'steps': rich(p.get('process'))} for p in (x.get('applicationProcess') or [])) if a['steps']],
        'refs': [{'title': r.get('title') or r.get('url'), 'url': r['url']} for r in (sc.get('references') or []) if _href(r.get('url'))],
    }
    dd = ((docs or {}).get('data') or {}).get(lang) or {}
    out['documents'] = rich(dd.get('documents_required'))
    ff = ((faqs or {}).get('data') or {}).get(lang) or {}
    out['faqs'] = [{'q': html.escape(f.get('question', ''), quote=False), 'a': rich(f.get('answer'))} for f in (ff.get('faqs') or []) if f.get('question')]
    return {k: v for k, v in out.items() if v}


def fetch(slug, refresh):
    res = {}
    for lang in ('en', 'hi'):
        sch = get('%s?slug=%s&lang=%s' % (BASE, urllib.parse.quote(slug), lang), '%s.%s.json' % (slug, lang), refresh)
        sid = ((sch or {}).get('data') or {}).get('_id')
        docs = get('%s/%s/documents?lang=%s' % (BASE, sid, lang), '%s.docs.%s.json' % (slug, lang), refresh) if sid else None
        faqs = get('%s/%s/faqs?lang=%s' % (BASE, sid, lang), '%s.faqs.%s.json' % (slug, lang), refresh) if sid else None
        res[lang] = lang_part(sch, docs, faqs, lang)
    return res


def main():
    refresh = '--refresh' in sys.argv
    with open(MAP, encoding='utf-8') as f:
        mapping = json.load(f)
    today = datetime.date.today().isoformat()
    old = {}
    if os.path.exists(OUT):
        with open(OUT, encoding='utf-8') as f:
            old = json.load(f).get('schemes', {})
    schemes = {}
    slabs = {}
    if os.path.exists(MASTER):
        with open(MASTER, encoding='utf-8') as f:
            for sc in json.load(f)['schemes']:
                for z in sc.get('slabs') or []:
                    slabs[z['id']] = z
    todo = [(i, m) for i, m in sorted(mapping.items()) if m.get('slug') or m.get('parts')]
    for n, (sid, m) in enumerate(todo, 1):
        print('[%d/%d] %s %s +%d parts' % (n, len(todo), sid, m.get('slug'), len(m.get('parts') or [])), flush=True)
        e = {'src': 'myscheme', 'confidence': m.get('confidence') or 'exact', 'fetched': today, 'en': {}, 'hi': {}}
        if m.get('slug'):
            got = fetch(m['slug'], refresh)
            if got['en']:
                e.update(url=PAGE + m['slug'], en=got['en'], hi=got['hi'])
            else:
                print('  nothing returned for', m['slug'], file=sys.stderr)
        if m.get('note') and m.get('confidence') == 'partial':
            e['note'] = m['note']
        lean = len(m.get('parts') or []) > 8           # a long list of components keeps only what tells them apart
        plist = []
        for pt in m.get('parts') or []:
            got = fetch(pt['slug'], refresh)
            if not got['en']:
                continue
            z = slabs.get(pt.get('sub')) or {}
            item = {'url': PAGE + pt['slug'], 'sub': pt.get('sub'), 'label': z.get('label'), 'label_hi': z.get('label_hi')}
            for lang in ('en', 'hi'):
                g = got[lang]
                keep = ('name', 'benefits', 'eligibility') if lean else ('name', 'about', 'benefits', 'eligibility', 'apply', 'documents')
                item[lang] = {k: g[k] for k in keep if g.get(k)}
                if lean and g.get('about'):
                    item[lang]['about'] = re.sub(r'</p>.*', '</p>', g['about'], flags=re.S)   # first paragraph only
            plist.append({k: v for k, v in item.items() if v})
        if plist:
            e['parts'] = plist
            e.setdefault('url', plist[0]['url'])
        if e['en'] or plist:
            schemes[sid] = e
    if os.path.exists(RESEARCH):
        with open(RESEARCH, encoding='utf-8') as f:
            for sid, r in json.load(f).items():
                if sid.startswith('_') or r.get('none') or not r.get('en'):
                    continue
                if sid in schemes and schemes[sid]['en']:
                    continue
                parts = (schemes.get(sid) or {}).get('parts')   # a group row: researched summary on top, myScheme parts below
                e = {'src': 'research', 'url': r.get('url') if _href(r.get('url')) else None, 'confidence': r.get('confidence') or 'exact',
                     'fetched': r.get('fetched') or today, 'en': clean_part(r.get('en') or {}), 'hi': clean_part(r.get('hi') or {})}
                if r.get('note'): e['note'] = r['note']
                if parts: e['parts'] = parts
                if e['en']: schemes[sid] = {k: v for k, v in e.items() if v is not None}
    meta = {'built': today, 'from_myscheme': sum(1 for s in schemes.values() if s['src'] == 'myscheme'),
            'from_research': sum(1 for s in schemes.values() if s['src'] == 'research')}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump({'meta': meta, 'schemes': dict(sorted(schemes.items()))}, f, ensure_ascii=False, indent=1)
    print('wrote', OUT, meta)


if __name__ == '__main__':
    main()

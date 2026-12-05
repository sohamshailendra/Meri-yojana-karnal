#!/usr/bin/env python3
"""Write data/details.json back into the district workbook as a "Scheme Details" sheet, keyed by Scheme ID.

    python3 scripts/export-details-xlsx.py path/to/Karnal_Schemes_Master_vX_Y.xlsx [out.xlsx]

The workbook is copied (the original is not touched) and a sheet "Scheme Details" is added or replaced,
one row per scheme in the "Schemes Master" order: Scheme ID, name, where the details came from, the page URL,
how sure the match is, the date fetched, then the English text of each section (about, benefits, eligibility,
exclusions, how to apply, documents, FAQs, official links) as plain text. A "Hindi available" column says
whether the site also has the Hindi text. Rows with no details yet are kept, blank, so the sheet lines up with
the master and the gaps are visible. Needs openpyxl.
"""
import json, os, re, sys, html
from openpyxl import load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.cell.cell import ILLEGAL_CHARACTERS_RE

HERE = os.path.dirname(os.path.abspath(__file__))
DETAILS = os.path.join(HERE, '..', 'data', 'details.json')
MASTER = os.path.join(HERE, '..', 'data', 'master.json')
SHEET = 'Scheme Details'
CELL_MAX = 32000  # Excel's cell limit is 32,767 characters


def text(h):
    if not h:
        return ''
    h = re.sub(r'<li>', '\n• ', h)
    h = re.sub(r'</(p|li|tr|blockquote)>', '\n', h)
    h = re.sub(r'</td>', ' | ', h)
    h = re.sub(r'<a href="([^"]+)"[^>]*>(.*?)</a>', lambda m: m.group(2) + ' (' + html.unescape(m.group(1)) + ')'
               if html.unescape(m.group(1)) not in html.unescape(m.group(2)) else m.group(2), h)
    h = html.unescape(re.sub(r'<[^>]+>', '', h))
    h = re.sub(r'[ \t]+\n', '\n', re.sub(r'\n{3,}', '\n\n', h)).strip()
    return safe(h)


def safe(t):
    return ILLEGAL_CHARACTERS_RE.sub('', t or '')[:CELL_MAX]


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else re.sub(r'\.xlsx$', '', src) + '_with_details.xlsx'
    details = json.load(open(DETAILS, encoding='utf-8'))
    D = details['schemes']
    master = json.load(open(MASTER, encoding='utf-8'))['schemes']
    wb = load_workbook(src)
    order = []
    if 'Schemes Master' in wb.sheetnames:
        ws = wb['Schemes Master']
        head = [str(c.value or '').strip() for c in ws[1]]
        if 'Scheme ID' in head:
            ci = head.index('Scheme ID')
            names = head.index('Name of Scheme') if 'Name of Scheme' in head else None
            for row in ws.iter_rows(min_row=2, values_only=True):
                if row[ci]:
                    order.append((str(row[ci]).strip(), row[names] if names is not None else ''))
    seen = {i for i, _ in order}
    order += [(s['id'], s['name']) for s in master if s['id'] not in seen]
    if SHEET in wb.sheetnames:
        del wb[SHEET]
    ws = wb.create_sheet(SHEET)
    cols = ['Scheme ID', 'Name of Scheme', 'On site', 'Details source', 'Source URL', 'Match', 'Match note', 'Fetched on',
            'Hindi available', 'About', 'Benefits (detailed)', 'Eligibility (detailed)', 'Exclusions', 'How to apply (steps)',
            'Documents required (detailed)', 'FAQs', 'Official links', 'Parts (other myScheme entries counted under this row)']
    ws.append(cols)
    on_site = {s['id'] for s in master}
    for sid, name in order:
        d = D.get(sid)
        if not d:
            ws.append([sid, name, 'Y' if sid in on_site else 'N'] + [''] * (len(cols) - 3))
            continue
        en, hi = d.get('en', {}), d.get('hi', {})
        apply = '\n\n'.join(((a.get('mode') + ':\n') if a.get('mode') else '') + text(a.get('steps')) for a in en.get('apply', []))
        faqs = '\n\n'.join('Q: ' + text(f['q']) + '\nA: ' + text(f.get('a')) for f in en.get('faqs', []))
        refs = '\n'.join('%s: %s' % (r.get('title') or '', r['url']) for r in en.get('refs', []))
        parts = '\n'.join('%s%s: %s' % ((p['sub'] + ' ') if p.get('sub') else '', p.get('label') or p.get('en', {}).get('name', ''), p['url']) for p in d.get('parts', []))
        ws.append([sid, name, 'Y' if sid in on_site else 'N', 'myScheme.gov.in' if d['src'] == 'myscheme' else 'Researched (district record, notices, news)',
                   d.get('url', ''), d.get('confidence', ''), safe(d.get('note', '')), d.get('fetched', ''),
                   'Y' if hi.get('apply') or hi.get('about') else 'N',
                   text(en.get('about')), text(en.get('benefits')), text(en.get('eligibility')), text(en.get('exclusions')),
                   safe(apply), text(en.get('documents')), safe(faqs), safe(refs), safe(parts)])
    widths = [12, 40, 8, 18, 34, 9, 30, 11, 9] + [60] * 9
    for i, w in enumerate(widths):
        ws.column_dimensions[ws.cell(1, i + 1).column_letter].width = w
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF')
        c.fill = PatternFill('solid', fgColor='0A4341')
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'C2'
    ref = 'A1:%s%d' % (ws.cell(1, len(cols)).column_letter, ws.max_row)
    t = Table(displayName='SchemeDetails', ref=ref)
    t.tableStyleInfo = TableStyleInfo(name='TableStyleLight9', showRowStripes=True)
    ws.add_table(t)
    wb.save(out)
    filled = sum(1 for i, _ in order if i in D)
    print('wrote %s: sheet "%s", %d rows, %d with details' % (out, SHEET, len(order), filled))


if __name__ == '__main__':
    main()

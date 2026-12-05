"""What each scheme gives, in the words a citizen would use ("I need a pension, a scholarship, a loan…").

The sheet groups schemes by department; people look for what they need. need_of(s) returns the needs a scheme
answers, most fitting first, from the scheme's name, short benefit, sector, who it is for and its life events.
The rules are keyword rules, so data/needs-overrides.json can set the list for any scheme by ID.
The keys match NEED in public/app.js.
"""
import re

KEYS = ['pension', 'study', 'health', 'house', 'farm', 'loan', 'jobs', 'event', 'tools', 'legal', 'other']
LIFE = {'birth', 'marriage', 'death', 'accident', 'diagnosis', 'acid'}
MONEY = r'₹ ?[\d,]+(?:/-)?[^.;₹]{0,25}?(?:per month|/ ?month|p\.m\b|a month|monthly)|(?:rs\.? ?)[\d,]+(?:/-)? ?(?:per month|p\.m\b)|per month (?:is|si) provided'
RULES = [
    ('study', r'scholar|stipend|tuition|\bfees?\b|school|college|education|student|coaching|hostel|\bbooks?\b|uniform|laptop|tablet|bicycle|university|degree|matric|vidya|shiksha|chhatravrat'),
    ('health', r'health|hospital|treatment|medical|insurance|ayushman|disease|cancer|tuberculosis|\btb\b|maternity|pregnan|nutrition|vaccin|surgery|medicine|bima|thalass|dialysis|\bhiv|spectacles|dental|chiranjeevi|janani|anaemi|immuni|poshan'),
    ('house', r'hous(?:e|es|ing)|awas|dwelling|toilet|\bplots?\b|shelter|electric|solar|drinking water|water connection|\blpg|gas connection|ration|\bpds\b|food ?grain|cooking|kitchen'),
    ('farm', r'agri|horticult|\bcrops?\b|seeds?\b|fertili|\bfarm|kisan|animal|livestock|dairy|cattle|buffalo|\bcows?\b|goat|sheep|\bpigs?\b|poultry|\bfish|pond|irrigat|tractor|orchard|beekeep|mushroom|\bsoil|tubewell|paddy|wheat|stubble|gaushala|fodder'),
    ('loan', r'\bloans?\b|subsid|credit(?!ed)|interest (?:subvention|subsidy|free)|interest-free|margin money|venture|enterprise|msme|startup|start-up|self-employ|business|\bshgs?\b|self help group|mudra|entrepreneur|udyam|vyavsay|vyavassay'),
    ('jobs', r'training|skill|employment|\bjobs?\b|rozgar|apprentice|placement|\bwages?\b|livelihood|internship|unemploy|saksham'),
    ('tools', r'\btools?\b|sewing|machine|equipment|appliance|wheel ?chair|tricycle|hearing aid|\bkits?\b|implement'),
    ('legal', r'legal aid|legal services|victim|atrocit|violence|pocso|protection of|ashram|homes? for|acid'),
    ('other', r'yatra|pilgrim|tirth|travel|bus fare|concession|sport|medal|award|gallantry|certificate|exemption|happy card|cultural|talent|ltc|udid|cash award|savings|honour'),
]
EVENT_NAME = r'marriage|wedding|shagun|kanyadan|vivah|death|funeral|cremation|antyeshti|accident|birth|delivery'


def need_of(s, overrides=None):
    if overrides and isinstance(overrides.get(s['id']), list):
        return list(overrides[s['id']])
    name = (s.get('name') or '').lower()
    t = name + ' ' + (s.get('benefit_short') or '').lower()
    n = []
    if s.get('btype') == 'Student' or (s.get('sector') or '').startswith('Education'):
        n.append('study')
    if s.get('sector') in ('Agriculture', 'Horticulture', 'Livestock') or s.get('btype') == 'Farmer':
        n.append('farm')
    if re.search(r'pension|maandeh|samman allowance|social security allowance', t) or \
            ('study' not in n and re.search(r'allowance', name)) or \
            ('study' not in n and not re.search(r'stipend|ration|food|grain', t) and re.search(MONEY, t)):
        n.insert(0, 'pension')
    for k, r in RULES:
        if re.search(r, t):
            n.append(k)
    if re.search(EVENT_NAME, name) or LIFE & set(s.get('events') or []):
        n.append('event')
    n = list(dict.fromkeys(n))
    return n or ['other']

/* Eligibility tests. Three independent ways of catching a wrong answer:

   A. integrity      – every value in a scheme's eligibility fields is one the engine and the questions know,
                       and no scheme contradicts itself (min age above max age, class levels on a non-student
                       scheme, a gender limit that a sub-row contradicts …).
   B. reachability   – for every scheme, and for every group it names (each category, work, class level …),
                       build the person it is meant for, walk the real question flow, and require the scheme to
                       be shown. Catches a record so strict that nobody can get it.
   C. differential   – an oracle written separately from public/engine.js decides, condition by condition, whether
                       a person is ruled out. For thousands of seeded random people walked through the real
                       flow, the engine must agree in both directions: every hidden scheme has a condition that
                       rules the person out, every shown one has none, and "eligible" means every condition is met.
   D. reported cases – people for whom a wrong result was reported, with what must and must not be shown.

     node test/eligibility.test.js          (also run by test/check.js)                                        */
'use strict';
var fs = require('fs'), path = require('path');
var PUB = path.join(__dirname, '..', 'public');
var E = require(path.join(PUB, 'engine.js'));
var S = JSON.parse(fs.readFileSync(path.join(PUB, 'data.json'), 'utf8')).schemes;
var APP = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');

var fails = [], counts = {};
function fail(part, msg) { fails.push(part + ': ' + msg); counts[part] = (counts[part] || 0) + 1; }

/* ----------------------------------------------------------------------- vocabulary */
function keysOf(name) {            // keys of an object literal "var NAME = { a:{…}, b:{…} }" in app.js
  var m = new RegExp('var ' + name + ' = \\{([\\s\\S]*?)\\n\\};').exec(APP);
  if (!m) throw new Error('app.js has no ' + name);
  return (m[1].match(/(?:^|[\s,{])([a-z_]+):\{/g) || []).map(function (x) { return x.replace(/[\s,{:]/g, ''); });
}
function valuesOf(name) {          // v:'…' values of an array literal "var NAME = [ … ];" in app.js
  var m = new RegExp('var ' + name + ' = \\[([\\s\\S]*?)\\n\\];').exec(APP);
  if (!m) throw new Error('app.js has no ' + name);
  return (m[1].match(/v:'([^']+)'/g) || []).map(function (x) { return x.slice(3, -1); });
}
var OCC = keysOf('OCC'), SPECIAL = keysOf('SIT_SPECIAL'), LIFE = keysOf('SIT_EVENTS');
var CATS = valuesOf('CATS'), ECONS = valuesOf('ECONS'), INCOME = valuesOf('INCOME'), DIS = valuesOf('DIS'), RES = valuesOf('RES');
var TYPES = valuesOf('TYPES'), LEVELS = E.LEVELS, SOFT = ['admission', 'retirement'];
var SERVICE = { exserviceman: 1, esm_child: 1, defence: 1 };
var CAT_TOKENS = ['SC', 'ST', 'BC', 'BC-A', 'BC-B', 'DNT', 'MINORITY', 'EWS', 'BPL', 'AAY'];
var BANDS = { i1: [0, 100000], i2: [100000, 180000], i3: [180000, 250000], i4: [250000, 300000], i5: [300000, 800000], i6: [800000, Infinity] };
var DISB = { d1: [1, 40], d2: [40, 60], d3: [60, 70], d4: [70, 101] };
var RESB = { r0: [0, 1], r1: [1, 3], r2: [3, 5], r3: [5, 15], r4: [15, 200] };
function has(a, x) { return (a || []).indexOf(x) >= 0; }
function inter(a, b) { return (a || []).some(function (x) { return has(b, x); }); }
function student(s) { return s.btype === 'Student' && s.cls && s.cls.length && s.cls.length < LEVELS.length; }
function specialsOnly(s) { return (s.special || []).length && !(s.events || []).filter(function (e) { return !has(SOFT, e); }).length; }

/* ----------------------------------------------------------------------- A. integrity */
(function () {
  ['Individual', 'Household', 'Student', 'Worker', 'Farmer', 'Enterprise'].forEach(function (t) { if (!has(TYPES, t)) fail('A', 'question 1 has no option for ' + t); });
  S.forEach(function (s) {
    var id = s.id;
    if (!has(TYPES, s.btype)) fail('A', id + ' unknown beneficiary type ' + s.btype);
    if (!has(['Any', 'F', 'M', 'T'], s.gender)) fail('A', id + ' unknown gender ' + s.gender);
    ['age_min', 'age_max'].forEach(function (k) { if (s[k] != null && !(s[k] >= 0 && s[k] <= 120)) fail('A', id + ' ' + k + ' out of range: ' + s[k]); });
    if (s.age_min != null && s.age_max != null && s.age_min > s.age_max) fail('A', id + ' min age ' + s.age_min + ' above max age ' + s.age_max);
    if (s.income_cap != null && !(s.income_cap >= 10000)) fail('A', id + ' income cap ' + s.income_cap + ' is not a yearly family income');
    if (s.dis_min != null && !(s.dis_min >= 1 && s.dis_min <= 100)) fail('A', id + ' disability minimum ' + s.dis_min);
    if (s.res_years != null && !(s.res_years >= 0 && s.res_years <= 50)) fail('A', id + ' residence years ' + s.res_years);
    var c = s.cat || {};
    if (typeof c.any !== 'boolean' || !Array.isArray(c.tokens) || !Array.isArray(c.other)) fail('A', id + ' category field malformed');
    (c.tokens || []).forEach(function (t) { if (!has(CAT_TOKENS, t)) fail('A', id + ' unknown category token ' + t); });
    if (c.any && ((c.tokens || []).length || (c.other || []).length) && !c.note) fail('A', id + ' category says "any" but lists groups, with no note saying why');
    (c.tokens || []).forEach(function (t) {
      if (t === 'BC') return;
      if (!has(CATS, t) && !has(ECONS, t)) fail('A', id + ' category ' + t + ' cannot be answered (no option on the category or card screen)');
    });
    if (c.all && !((c.tokens || []).some(function (t) { return !E.ECON[t]; }) && (c.tokens || []).some(function (t) { return E.ECON[t]; })))
      fail('A', id + ' category "all" needs both a social group and a card among its tokens');
    (c.not || []).forEach(function (t) { if (!has(CAT_TOKENS, t)) fail('A', id + ' unknown excluded category ' + t); });
    if (s.community != null && typeof s.community !== 'boolean') fail('A', id + ' community must be true or false');
    (s.occ || []).forEach(function (o) { if (!has(OCC, o)) fail('A', id + ' work "' + o + '" has no option on the work screens'); });
    (s.special || []).forEach(function (o) { if (!has(SPECIAL, o)) fail('A', id + ' situation "' + o + '" has no option'); });
    (s.events || []).forEach(function (o) { if (!has(LIFE, o) && !has(SOFT, o)) fail('A', id + ' life event "' + o + '" has no option'); });
    (s.cls || []).forEach(function (l) { if (!has(LEVELS, l)) fail('A', id + ' unknown class level ' + l); });
    if (s.cls && s.cls.length && s.btype !== 'Student') fail('A', id + ' has class levels but is not a Student scheme (the levels are ignored)');
    (s.slabs || []).forEach(function (z) {
      if (z.gender && z.gender !== 'Any' && s.gender !== 'Any' && z.gender !== s.gender) fail('A', id + ' sub-row ' + z.id + ' is for gender ' + z.gender + ' but the scheme only for ' + s.gender);
      (z.cls || []).forEach(function (l) { if (s.cls && s.cls.length && !has(s.cls, l)) fail('A', id + ' sub-row ' + z.id + ' class ' + l + ' is outside the scheme\'s classes'); });
    });
  });
})();

/* ----------------------------------------------------------------------- the flow, as the page walks it */
function walk(p) {
  var ans = { types: ['Individual'].concat(p.types || []).filter(function (x, i, a) { return a.indexOf(x) === i; }) }, asked = [], q;
  while ((q = E.nextQuestion(S, ans, asked)).next) {
    var k = q.next; asked.push(k);
    if (k === 'about') { ans.gender = p.gender; ans.age = p.age; ans.dis = p.dis; ans.about_done = true; }
    else if (k === 'category') ans.cats = p.cats && p.cats.length ? p.cats : ['GEN'];
    else if (k === 'economic') ans.econ = p.econ && p.econ.length ? p.econ : ['none'];
    else if (k === 'income') ans.income = p.income;
    else if (k === 'occupation') ans.occ = p.occ && p.occ.length ? p.occ : ['none'];
    else if (k === 'service') ans.service = p.service && p.service.length ? p.service : ['none'];
    else if (k === 'class') ans.cls = p.cls;
    else if (k === 'disability') ans.dis = p.dis;
    else if (k === 'event') ans.events = p.events && p.events.length ? p.events : ['none'];
    else if (k === 'situation') ans.situ = p.situ && p.situ.length ? p.situ : ['none'];
    else if (k === 'residence') ans.res = p.res;
    if (asked.length > E.MAX_SCREENS) throw new Error('flow does not end');
  }
  return { ans: ans, skipped: q.skipped, asked: asked };
}

/* ----------------------------------------------------------------------- B. reachability */
(function () {
  function target(s) {
    var p = { types: [s.btype], gender: s.gender === 'Any' ? 'F' : s.gender, dis: 'none', res: 'r4', income: 'i1' };
    var lo = s.age_min != null ? s.age_min : 0, hi = s.age_max != null ? s.age_max : 90;
    p.age = s.age_min == null && s.age_max == null ? 30 : Math.round((lo + hi) / 2);
    if (s.income_cap != null) {                                  // the highest band wholly under the cap, else the lowest
      p.income = 'i1'; Object.keys(BANDS).forEach(function (b) { if (BANDS[b][1] <= s.income_cap) p.income = b; });
    }
    if (s.dis_min != null) p.dis = Object.keys(DISB).filter(function (d) { return DISB[d][0] >= s.dis_min; })[0] || 'd4';
    if (s.res_years != null) p.res = 'r4';
    if (s.cls && s.cls.length) p.cls = s.cls[0];
    var he = E.hardEvents(s);
    p.events = he.filter(function (e) { return has(LIFE, e); }).slice(0, 1);
    p.situ = he.filter(function (e) { return has(SPECIAL, e); }).slice(0, 1);
    return p;
  }
  function variants(s) {                                         // one person per group the scheme names
    var out = [], base = target(s), c = s.cat || { any: true, tokens: [] };
    function v(over, label) { var p = JSON.parse(JSON.stringify(base)); Object.keys(over).forEach(function (k) { p[k] = over[k]; }); p.label = label; out.push(p); }
    var toks = c.any ? [] : c.tokens, occ = s.occ || [], cls = s.cls && s.cls.length ? [s.cls[0], s.cls[s.cls.length - 1]] : [];
    if (!toks.length) v({}, 'target');
    var nm = function (t) { return t === 'BC' ? 'BC-A' : t; };
    if (c.all) {                                                 // every social group paired with every card
      toks.filter(function (t) { return !E.ECON[t]; }).forEach(function (sc) {
        toks.filter(function (t) { return E.ECON[t]; }).forEach(function (ec) { v({ cats: [nm(sc)], econ: [ec] }, 'category ' + nm(sc) + ' + card ' + ec); });
      });
    } else toks.forEach(function (t) {
      var cat = nm(t);
      if (E.ECON[cat]) v({ econ: [cat] }, 'card ' + cat); else v({ cats: [cat] }, 'category ' + cat);
    });
    out.slice().forEach(function (p) {
      if (occ.length) {
        out.splice(out.indexOf(p), 1);
        occ.forEach(function (o) { var q = JSON.parse(JSON.stringify(p)); if (SERVICE[o]) q.service = [o]; else q.occ = [o]; q.label += ', work ' + o; out.push(q); });
      }
    });
    if (cls.length > 1) out.slice().forEach(function (p) { var q = JSON.parse(JSON.stringify(p)); q.cls = cls[1]; q.label += ', class ' + cls[1]; out.push(q); });
    if (s.gender === 'Any') out.slice().forEach(function (p) { var q = JSON.parse(JSON.stringify(p)); q.gender = 'M'; q.label += ', male'; out.push(q); });
    return out;
  }
  S.forEach(function (s) {
    variants(s).forEach(function (p) {
      var w = walk(p), ev = E.evaluate(s, w.ans, w.skipped);
      if (ev.status === 'no') fail('B', s.id + ' hidden from the person it is for (' + p.label + ', ' + p.gender + ', age ' + p.age + ')');
      else if (ev.status === 'event' && (p.events.length || p.situ.length)) fail('B', s.id + ' still waits for a life event after "' + (p.events.concat(p.situ)).join(',') + '" was ticked');
    });
  });
})();

/* ----------------------------------------------------------------------- C. differential against an oracle */
/* Each condition answers 'yes' (met), 'no' (rules the person out) or '?' (cannot tell from the answers). */
function oracle(s, a, skipped) {
  var r = {};
  r.type = !a.types || has(a.types, s.btype) ? 'yes' : 'no';
  if (s.gender !== 'Any') r.gender = a.gender ? (a.gender === s.gender ? 'yes' : 'no') : '?';
  if (s.age_min != null || s.age_max != null) r.age = a.age == null ? '?' : ((s.age_min != null && a.age < s.age_min) || (s.age_max != null && a.age > s.age_max) ? 'no' : 'yes');
  var c = s.cat || { any: true, tokens: [], other: [] };
  if (!c.any && (c.tokens.length || c.other.length)) {
    var mine = (a.cats || []).concat(a.econ || []);
    var fits = c.tokens.some(function (t) { return has(mine, t) || (t === 'BC' && (has(mine, 'BC-A') || has(mine, 'BC-B'))); });
    var soc = c.tokens.filter(function (t) { return !E.ECON[t]; }), eco = c.tokens.filter(function (t) { return E.ECON[t]; });
    var open = ((soc.length || c.other.length) && !a.cats) || (eco.length && !a.econ);
    r.cat = fits ? 'yes' : (open || has(mine, 'UNK') || c.other.length ? '?' : 'no');
    if (c.all && soc.length && eco.length) {        // a social group AND a card
      var mS = soc.some(function (t) { return has(a.cats, t) || (t === 'BC' && (has(a.cats, 'BC-A') || has(a.cats, 'BC-B'))); }) || (!a.econ && soc.some(function (t) { return has(a.cats, t); }));
      var mE = eco.some(function (t) { return has(a.econ, t) || (!a.econ && has(a.cats, t)); });
      var sS = mS ? 'yes' : !a.cats ? '?' : (has(a.cats, 'UNK') || c.other.length ? '?' : 'no');
      var sE = mE ? 'yes' : !a.econ && !inter(a.cats, ['BPL', 'AAY', 'EWS']) ? '?' : (has(a.econ, 'UNK') ? '?' : 'no');
      r.cat = sS === 'no' || sE === 'no' ? 'no' : (sS === 'yes' && sE === 'yes' ? 'yes' : '?');
    }
  }
  if (c.not && c.not.length) {
    var mineN = (a.cats || []).concat(a.econ || []);
    r.catnot = c.not.some(function (t) { return has(mineN, t) || (t === 'BC' && (has(mineN, 'BC-A') || has(mineN, 'BC-B'))); }) ? 'no' : (!a.cats || has(mineN, 'UNK') ? '?' : 'yes');
  }
  if (s.community) r.community = '?';
  if (s.income_cap != null) {
    if (!a.income || a.income === 'UNK') r.income = '?';
    else { var b = BANDS[a.income]; r.income = b[0] >= s.income_cap ? 'no' : (b[1] > s.income_cap ? '?' : 'yes'); }
  }
  if (s.occ && s.occ.length) {
    var work = s.occ.filter(function (o) { return !SERVICE[o]; }), serv = s.occ.filter(function (o) { return SERVICE[o]; });
    var mineO = (a.occ || []).concat(a.service || []);
    r.occ = inter(mineO, s.occ) ? 'yes' : ((work.length && !a.occ) || (serv.length && !a.service) ? '?' : 'no');
  }
  if (student(s)) r.cls = a.cls ? (has(s.cls, a.cls) ? 'yes' : 'no') : '?';
  if (s.dis_min != null) {
    if (!a.dis || a.dis === 'UNK') r.dis = '?';
    else if (a.dis === 'none') r.dis = 'no';
    else { var d = DISB[a.dis]; r.dis = d[1] <= s.dis_min ? 'no' : (d[0] < s.dis_min ? '?' : 'yes'); }
  }
  if (s.res_years != null) {
    if (!a.res) r.res = '?'; else { var x = RESB[a.res]; r.res = x[1] <= s.res_years ? 'no' : (x[0] < s.res_years ? '?' : 'yes'); }
  }
  var he = E.hardEvents(s);
  if (he.length) {
    var got = (a.events || []).concat(a.situ || []);
    r.event = inter(got, he) ? 'yes' : (specialsOnly(s) && a.situ && !skipped.situation ? 'no' : 'later');
  }
  return r;
}
function rng(seed) { return function () { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; }
(function () {
  var R = rng(20261206), N = +process.env.PEOPLE || 1500;   // PEOPLE=20000 node test/eligibility.test.js for a long run
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function some(a, p) { return a.filter(function () { return R() < p; }); }
  var occWork = OCC.filter(function (o) { return !SERVICE[o]; }), occServ = Object.keys(SERVICE);
  var socCats = CATS.filter(function (c) { return c !== 'GEN' && c !== 'UNK'; }), ecoCats = ECONS.filter(function (c) { return c !== 'none' && c !== 'UNK'; });
  var seen = 0;
  for (var i = 0; i < N; i++) {
    var p = {
      types: some(['Household', 'Student', 'Worker', 'Farmer', 'Enterprise'], 0.35),
      gender: pick(['F', 'M', 'T']), age: R() < 0.06 ? null : Math.floor(R() * 95),
      dis: pick(['none', 'none', 'none', 'd1', 'd2', 'd3', 'd4', 'UNK']),
      cats: R() < 0.08 ? ['UNK'] : (R() < 0.4 ? ['GEN'] : some(socCats, 0.25)),
      econ: R() < 0.06 ? ['UNK'] : some(ecoCats, 0.25),
      income: pick(INCOME), occ: some(occWork, 0.12), service: some(occServ, 0.1), cls: pick(LEVELS),
      events: some(LIFE, 0.12), situ: some(SPECIAL, 0.06), res: pick(RES)
    };
    if (!p.cats.length) p.cats = ['GEN'];
    var w = walk(p);
    S.forEach(function (s) {
      var ev = E.evaluate(s, w.ans, w.skipped), o = oracle(s, w.ans, w.skipped), vals = Object.keys(o).map(function (k) { return o[k]; });
      var why = Object.keys(o).filter(function (k) { return o[k] !== 'yes'; }).map(function (k) { return k + '=' + o[k]; }).join(' ');
      var who = JSON.stringify(w.ans);
      seen++;
      if (ev.status === 'no' && !has(vals, 'no')) fail('C', s.id + ' hidden, but no condition rules the person out [' + why + '] ' + who);
      if (ev.status !== 'no' && has(vals, 'no')) fail('C', s.id + ' shown as ' + ev.status + ' although ' + why + ' ' + who);
      if (ev.status === 'eligible' && vals.some(function (v) { return v !== 'yes'; })) fail('C', s.id + ' "eligible" with an open condition [' + why + '] ' + who);
      if (ev.status === 'event' && !has(vals, 'later')) fail('C', s.id + ' in the life-event box without a pending event ' + who);
    });
  }
  counts.Cchecked = seen;
})();

/* C2: the same comparison on made-up schemes with random limits that need not sit on a band edge (a 10-year residence
   rule, a ₹2 lakh cap, 50% disability…), so the engine's rules are tested beyond the values today's data happens to use. */
(function () {
  var R = rng(7), N = +process.env.SYNTH || 30000;
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function maybe(p, v) { return R() < p ? v : null; }
  var socT = ['SC', 'ST', 'BC', 'BC-A', 'BC-B', 'DNT', 'MINORITY'], ecoT = ['BPL', 'AAY', 'EWS'];
  var QKEY = { about: 'age', category: 'cats', economic: 'econ', income: 'income', occupation: 'occ', service: 'service', 'class': 'cls', disability: 'dis', event: 'events', situation: 'situ', residence: 'res' };
  for (var i = 0; i < N; i++) {
    var amin = maybe(0.3, Math.floor(R() * 70)), amax = maybe(0.3, (amin || 0) + Math.floor(R() * 50));
    var tok = R() < 0.4 ? socT.concat(ecoT).filter(function () { return R() < 0.2; }) : [];
    var s = { id: 'SYN-' + i, btype: pick(['Individual', 'Household', 'Student', 'Worker']), gender: pick(['Any', 'Any', 'F', 'M', 'T']),
      age_min: amin, age_max: amax, income_cap: maybe(0.3, pick([90000, 100000, 150000, 180000, 200000, 250000, 300000, 450000, 800000, 1000000])),
      dis_min: maybe(0.2, pick([1, 21, 40, 50, 60, 70, 80])), res_years: maybe(0.2, pick([1, 2, 3, 5, 10, 15, 20])),
      cat: { any: !tok.length, tokens: tok, other: tok.length && R() < 0.2 ? ['EBC'] : [], note: '',
        all: tok.some(function (x) { return E.ECON[x]; }) && tok.some(function (x) { return !E.ECON[x]; }) && R() < 0.5,
        not: R() < 0.1 ? [pick(['SC', 'ST', 'BC', 'MINORITY'])] : [] },
      community: R() < 0.03,
      occ: R() < 0.25 ? OCC.filter(function () { return R() < 0.1; }) : [], cls: [], events: [], special: [] };
    if (s.btype === 'Student' && R() < 0.6) s.cls = LEVELS.filter(function () { return R() < 0.4; });
    if (R() < 0.15) s.special = [pick(SPECIAL)]; else if (R() < 0.15) s.events = [pick(LIFE)];
    var a = { types: ['Individual'].concat(R() < 0.5 ? [s.btype] : []), gender: pick(['F', 'M', 'T']), age: R() < 0.1 ? null : Math.floor(R() * 100),
      about_done: true, dis: pick(['none', 'd1', 'd2', 'd3', 'd4', 'UNK']), cats: R() < 0.1 ? null : [pick(CATS)], econ: R() < 0.1 ? null : [pick(ECONS)],
      income: R() < 0.1 ? null : pick(INCOME), occ: R() < 0.1 ? null : (R() < 0.5 ? ['none'] : [pick(OCC.filter(function (o) { return !SERVICE[o]; }))]),
      service: R() < 0.2 ? null : (R() < 0.7 ? ['none'] : [pick(Object.keys(SERVICE))]), cls: R() < 0.1 ? null : pick(LEVELS),
      events: R() < 0.2 ? null : [pick(LIFE.concat(['none']))], situ: R() < 0.2 ? null : [pick(SPECIAL.concat(['none']))], res: R() < 0.1 ? null : pick(RES) };
    if (R() < 0.5) {   // build the person to fit, then change one or two answers: most cases sit next to a limit
      a.types = ['Individual', s.btype]; a.gender = s.gender === 'Any' ? pick(['F', 'M', 'T']) : s.gender;
      a.age = s.age_min != null || s.age_max != null ? Math.min(s.age_max != null ? s.age_max : 99, (s.age_min || 0) + Math.floor(R() * 5)) : 30;
      if (s.cat.tokens.length) { var t0 = pick(s.cat.tokens), t1 = t0 === 'BC' ? pick(['BC-A', 'BC-B']) : t0; if (E.ECON[t1]) a.econ = [t1]; else a.cats = [t1]; }
      if (s.income_cap != null) a.income = pick(INCOME.filter(function (b) { return b !== 'UNK' && BANDS[b][0] < s.income_cap; }).concat(['i1']));
      if (s.dis_min != null) a.dis = pick(['d1', 'd2', 'd3', 'd4']);
      if (s.res_years != null) a.res = pick(RES);
      if (s.occ.length) { var o0 = pick(s.occ); if (SERVICE[o0]) a.service = [o0]; else a.occ = [o0]; }
      if (s.cls.length) a.cls = pick(s.cls);
      if (s.special.length) a.situ = R() < 0.7 ? s.special.slice() : ['none'];
      if (s.events.length) a.events = R() < 0.7 ? s.events.slice() : ['none'];
      var keys = ['gender', 'age', 'cats', 'econ', 'income', 'dis', 'res', 'occ', 'service', 'cls'];
      for (var m = Math.floor(R() * 3); m > 0; m--) { var k0 = pick(keys); if (k0 === 'gender') a.gender = pick(['F', 'M', 'T']); /* gender is required on its screen */ else if (R() < 0.3) a[k0] = null; else if (k0 === 'age') a.age = Math.floor(R() * 100); }
    }
    Object.keys(a).forEach(function (k) { if (a[k] == null) delete a[k]; });
    // A question left unanswered is one the flow skipped (screen limit), or one never asked because its group was not
    // ticked: results get the first kind; a scheme's own page (E.verdict) treats every unanswered question as skipped.
    var skipped = {};
    Object.keys(QKEY).forEach(function (q) { if (a[QKEY[q]] == null && R() < 0.5) skipped[q] = true; });
    if (R() < 0.1) skipped.situation = true;
    var flowLike = {};
    Object.keys(QKEY).forEach(function (q) { if (a[QKEY[q]] == null) flowLike[q] = true; });
    if (skipped.situation) flowLike.situation = true;
    [['results', E.evaluate(s, a, flowLike), a, flowLike],
     ['scheme page', E.verdict(s, a, skipped), Object.assign({}, a, { types: a.types.concat([s.btype]) }), flowLike]].forEach(function (t) {
      var ev = t[1], o = oracle(s, t[2], t[3]), vals = Object.keys(o).map(function (k) { return o[k]; });
      var why = Object.keys(o).filter(function (k) { return o[k] !== 'yes'; }).map(function (k) { return k + '=' + o[k]; }).join(' ');
      var who = t[0] + ' ' + JSON.stringify({ scheme: s, ans: a });
      if (ev.status === 'no' && !has(vals, 'no')) fail('C2', 'hidden, but no condition rules the person out [' + why + '] ' + who);
      if (ev.status !== 'no' && has(vals, 'no')) fail('C2', 'shown as ' + ev.status + ' although ' + why + ' ' + who);
      if (ev.status === 'eligible' && vals.some(function (v) { return v !== 'yes'; })) fail('C2', '"eligible" with an open condition [' + why + '] ' + who);
    });
  }
  counts.C2checked = N;
})();

/* ----------------------------------------------------------------------- D. reported cases */
(function () {
  var CASES = [
    { who: 'General-category woman, 25, PhD, no disability (reported 6 Dec 2026)',
      p: { types: ['Student'], gender: 'F', age: 25, dis: 'none', cats: ['GEN'], income: 'i3', cls: 'phd', res: 'r4' },
      never: function (s) { return s.dis_min != null || /disab|divyang|handicap|blind|deaf|autism|transgender/i.test(s.name) ||
        (!s.cat.any && s.cat.tokens.length && !s.cat.other.length) || (student(s) && !has(s.cls, 'phd')) || s.gender === 'M' || s.gender === 'T'; },
      must: ['HED-015', 'TPT-003', 'HLTH-007'] },
    { who: 'SC man, 30, 50% disability, BPL card',
      p: { types: [], gender: 'M', age: 30, dis: 'd2', cats: ['SC'], econ: ['BPL'], income: 'i1', res: 'r4' },
      never: function (s) { return s.gender === 'F' || s.gender === 'T'; }, must: ['HBCKN-003', 'RCS-001'] },
    { who: 'Girl in class 10, BC-A, family income under 1 lakh',
      p: { types: ['Student'], gender: 'F', age: 15, dis: 'none', cats: ['BC-A'], income: 'i1', cls: 'c10', res: 'r4' },
      never: function (s) { return s.dis_min != null || (student(s) && !has(s.cls, 'c10')) || s.gender === 'M'; }, must: [] },
    { who: 'Man, 68, General, no card, income 1–1.8 lakh',
      p: { types: ['Household'], gender: 'M', age: 68, dis: 'none', cats: ['GEN'], econ: ['none'], income: 'i2', res: 'r4' },
      never: function (s) { return s.btype === 'Student' || s.gender === 'F' || (s.age_max != null && s.age_max < 68) || s.dis_min != null; }, must: [] }
  ];
  CASES.forEach(function (c) {
    var w = walk(c.p), R = E.results(S, w.ans, w.skipped), shown = {};
    ['eligible', 'check', 'event'].forEach(function (k) { R[k].forEach(function (x) { shown[x.scheme.id] = k; }); });
    S.forEach(function (s) { if (shown[s.id] && shown[s.id] !== 'event' && c.never(s)) fail('D', c.who + ': must not be shown ' + s.id + ' (' + s.name.slice(0, 60) + ')'); });
    c.must.forEach(function (id) { if (!shown[id] || shown[id] === 'event') fail('D', c.who + ': should be shown ' + id); });
    S.forEach(function (s) { if (s.community && shown[s.id]) fail('D', c.who + ': village-level scheme ' + s.id + ' listed as a personal result'); });
  });
})();

/* ----------------------------------------------------------------------- report */
var parts = { A: 'integrity', B: 'reachability', C: 'differential (' + (counts.Cchecked || 0) + ' person×scheme checks)', C2: 'differential on made-up schemes (' + (counts.C2checked || 0) + ')', D: 'reported cases' };
Object.keys(parts).forEach(function (k) { console.log((counts[k] ? 'FAIL ' : 'ok   ') + parts[k] + (counts[k] ? ' – ' + counts[k] + ' problem(s)' : '')); });
if (fails.length) {
  var shown = {}, lines = [];
  fails.forEach(function (f) { var key = f.replace(/ \{.*$/, ''); if (!shown[key]) { shown[key] = 1; lines.push(f.length > 400 ? f.slice(0, 400) + '…' : f); } });
  console.log('\n' + lines.slice(0, 80).join('\n') + (lines.length > 80 ? '\n… ' + (lines.length - 80) + ' more' : ''));
}
process.exit(fails.length ? 1 : 0);

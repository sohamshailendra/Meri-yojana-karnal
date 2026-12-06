/* Snapshot test for the matching engine. For a broad set of answer profiles it records the question
   sequence and every scheme's status and reasons, and compares them with test/engine.snapshot.json.
   Any change in what the engine decides therefore shows up as a diff, which the commit must explain.
     node test/engine.test.js            # compare
     node test/engine.test.js --update   # rewrite the snapshot (after an intended change)         */
'use strict';
var fs = require('fs'), path = require('path'), assert = require('assert');
var E = require(path.join(__dirname, '..', 'public', 'engine.js'));
var S = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8')).schemes;
var KEY = { category: 'cats', income: 'income', occupation: 'occ', 'class': 'cls', disability: 'dis', event: 'events', residence: 'res' };

/* ------------------------------------------------------------ profiles */
var P = {
  widow62_bpl:      { types: ['Individual','Household'], gender: 'F', age: 62, cats: ['BPL'], income: 'i1', occ: ['none'], dis: 'none', events: ['widow'], res: 'r4' },
  sc_student_c11:   { types: ['Student','Individual','Household'], gender: 'M', age: 16, cats: ['SC'], income: 'i2', occ: ['none'], cls: 'c11', dis: 'none', events: ['none'], res: 'r4' },
  farmer45:         { types: ['Farmer','Individual','Household'], gender: 'M', age: 45, cats: ['GEN'], income: 'i3', occ: ['farmer','livestock'], dis: 'none', events: ['none'], res: 'r4' },
  bocw38_bca:       { types: ['Worker','Individual','Household'], gender: 'M', age: 38, cats: ['BC-A'], income: 'i2', occ: ['bocw'], dis: 'none', events: ['none'], res: 'r4' },
  woman30_dis60:    { types: ['Individual','Household'], gender: 'F', age: 30, cats: ['GEN'], income: 'i2', occ: ['jobseeker'], dis: 'd3', events: ['none'], res: 'r4' },
  mother24_birth:   { types: ['Individual','Household'], gender: 'F', age: 24, cats: ['GEN'], income: 'i3', occ: ['none'], dis: 'none', events: ['birth'], res: 'r4' },
  vendor50_unk:     { types: ['Worker','Individual','Household'], gender: 'M', age: 50, cats: ['BC-B'], income: 'UNK', occ: ['vendor','unorganised'], dis: 'none', events: ['none'], res: 'r4' },
  esm58_marriage:   { types: ['Individual','Household'], gender: 'M', age: 58, cats: ['GEN'], income: 'i5', occ: ['exserviceman'], dis: 'none', events: ['marriage'], res: 'r4' },
  msme_woman35:     { types: ['Enterprise','Individual','Household'], gender: 'F', age: 35, cats: ['GEN'], income: 'i5', occ: ['entrepreneur'], dis: 'none', events: ['none'], res: 'r4' },
  newborn_aay:      { types: ['Household','Individual','Worker'], gender: 'F', age: 0, cats: ['AAY'], income: 'i1', occ: ['unorganised'], dis: 'none', events: ['birth'], res: 'r2' },
  all_unknown:      { types: ['Individual','Household'], gender: 'F', age: null, cats: ['UNK'], income: 'UNK', occ: ['none'], dis: 'UNK', events: ['none'], res: 'r0' },
  age0:             { types: ['Individual','Household'], gender: 'M', age: 0, cats: ['GEN'], income: 'i1', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  age120:           { types: ['Individual','Household'], gender: 'F', age: 120, cats: ['GEN'], income: 'i1', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  age_blank_rich:   { types: ['Individual','Household'], gender: 'M', age: null, cats: ['GEN'], income: 'i6', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  income_border18:  { types: ['Individual','Household'], gender: 'F', age: 70, cats: ['BPL'], income: 'i2', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  income_border30:  { types: ['Individual','Household'], gender: 'M', age: 65, cats: ['GEN'], income: 'i4', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  dis_border40:     { types: ['Individual','Household'], gender: 'M', age: 40, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'd1', events: ['none'], res: 'r4' },
  dis70:            { types: ['Individual','Household'], gender: 'T', age: 25, cats: ['SC'], income: 'i1', occ: ['none'], dis: 'd4', events: ['none'], res: 'r4' },
  new_resident:     { types: ['Individual','Household'], gender: 'F', age: 35, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none', events: ['none'], res: 'r0' },
  every_event:      { types: ['Individual','Household'], gender: 'F', age: 45, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none',
                      events: ['birth','marriage','death','accident','diagnosis','acid','widow','child_care','shelter','victim','unemployed','family_planning','freedom','kashmiri','padma','widower','pilgrim','silicosis','bonded','police_ward','overseas','artist','samaritan'], res: 'r4' },
  every_category:   { types: ['Individual','Household'], gender: 'F', age: 45, cats: ['SC','BC-A','BC-B','DNT','ST','MINORITY','EWS','BPL','AAY'], income: 'i1', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  every_occ:        { types: ['Student','Individual','Household','Worker','Farmer','Enterprise'], gender: 'M', age: 30, cats: ['GEN'], income: 'i3',
                      occ: ['bocw','hlwb','unorganised','farmer','livestock','dairy_coop','fish','sports','shg','entrepreneur','jobseeker','journalist','vendor','artisan','exserviceman','esm_child','defence','tree_owner','safai'], cls: 'ug', dis: 'none', events: ['none'], res: 'r4' },
  student_c1:       { types: ['Student'], gender: 'F', age: 6, cats: ['BC-A'], income: 'i2', occ: ['none'], cls: 'c1', dis: 'none', events: ['none'], res: 'r4' },
  student_c8_dis:   { types: ['Student'], gender: 'M', age: 13, cats: ['GEN'], income: 'i3', occ: ['none'], cls: 'c8', dis: 'd2', events: ['none'], res: 'r4' },
  student_iti:      { types: ['Student'], gender: 'F', age: 19, cats: ['SC'], income: 'i2', occ: ['none'], cls: 'iti', dis: 'none', events: ['none'], res: 'r4' },
  student_pg_ews:   { types: ['Student'], gender: 'M', age: 23, cats: ['EWS'], income: 'i5', occ: ['none'], cls: 'pg', dis: 'none', events: ['none'], res: 'r4' },
  student_phd:      { types: ['Student','Individual'], gender: 'F', age: 27, cats: ['MINORITY'], income: 'i4', occ: ['none'], cls: 'phd', dis: 'none', events: ['none'], res: 'r4' },
  farmer_woman_shg: { types: ['Farmer','Enterprise'], gender: 'F', age: 40, cats: ['BC-B'], income: 'i2', occ: ['farmer','shg','dairy_coop'], dis: 'none', events: ['none'], res: 'r4' },
  fish_farmer:      { types: ['Farmer'], gender: 'M', age: 33, cats: ['GEN'], income: 'i4', occ: ['fish'], dis: 'none', events: ['none'], res: 'r3' },
  tree_owner:       { types: ['Farmer','Individual'], gender: 'M', age: 75, cats: ['GEN'], income: 'i3', occ: ['tree_owner','farmer'], dis: 'none', events: ['none'], res: 'r4' },
  hlwb_worker:      { types: ['Worker'], gender: 'F', age: 29, cats: ['GEN'], income: 'i3', occ: ['hlwb'], dis: 'none', events: ['marriage','birth'], res: 'r4' },
  worker_death:     { types: ['Worker','Household'], gender: 'F', age: 44, cats: ['BPL'], income: 'i1', occ: ['bocw'], dis: 'none', events: ['death','widow'], res: 'r4' },
  journalist:       { types: ['Individual'], gender: 'M', age: 61, cats: ['GEN'], income: 'i5', occ: ['journalist'], dis: 'none', events: ['none'], res: 'r4' },
  sports_youth:     { types: ['Individual','Student'], gender: 'F', age: 17, cats: ['GEN'], income: 'i3', occ: ['sports'], cls: 'c12', dis: 'none', events: ['none'], res: 'r4' },
  enterprise_only:  { types: ['Enterprise'], gender: 'M', age: 50, cats: ['SC'], income: 'i5', occ: ['entrepreneur','artisan'], dis: 'none', events: ['none'], res: 'r4' },
  household_only:   { types: ['Household'], gender: 'M', age: 48, cats: ['AAY'], income: 'i1', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  freedom_dep:      { types: ['Individual'], gender: 'M', age: 55, cats: ['GEN'], income: 'i5', occ: ['none'], dis: 'none', events: ['freedom'], res: 'r4' },
  acid_survivor:    { types: ['Individual'], gender: 'F', age: 22, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none', events: ['acid','victim'], res: 'r4' },
  defence_serving:  { types: ['Individual','Household'], gender: 'M', age: 32, cats: ['GEN'], income: 'i5', occ: ['defence'], dis: 'none', events: ['none'], res: 'r4' },
  kashmiri:         { types: ['Household','Individual'], gender: 'F', age: 50, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none', events: ['kashmiri','shelter'], res: 'r1' },
  safai_woman:      { types: ['Individual','Household'], gender: 'F', age: 34, cats: ['SC'], income: 'i2', occ: ['safai'], dis: 'none', events: ['none'], res: 'r4' },
  sc_self_employ:   { types: ['Individual','Household'], gender: 'M', age: 28, cats: ['SC'], income: 'i3', occ: ['entrepreneur'], dis: 'none', events: ['none'], res: 'r4' },
  sc_student_ug_loan: { types: ['Student'], gender: 'M', age: 20, cats: ['SC'], income: 'i4', occ: ['safai'], cls: 'ug', dis: 'none', events: ['none'], res: 'r4' },
  minority_student: { types: ['Student'], gender: 'F', age: 17, cats: ['MINORITY'], income: 'i2', occ: ['none'], cls: 'c11', dis: 'none', events: ['none'], res: 'r4' },
  bc_self_employ:   { types: ['Individual','Household'], gender: 'F', age: 30, cats: ['BC-A'], income: 'i2', occ: ['entrepreneur'], dis: 'none', events: ['none'], res: 'r4' },
  dnt_student:      { types: ['Student'], gender: 'M', age: 22, cats: ['DNT'], income: 'i2', occ: ['none'], cls: 'ug', dis: 'none', events: ['none'], res: 'r4' },
  transgender:      { types: ['Individual','Household'], gender: 'T', age: 24, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none', events: ['none'], res: 'r4' },
  silicosis_worker: { types: ['Worker'], gender: 'M', age: 45, cats: ['GEN'], income: 'i2', occ: ['none'], dis: 'none', events: ['silicosis'], res: 'r4' },
  pilgrim_sc:       { types: ['Individual','Household'], gender: 'M', age: 58, cats: ['SC'], income: 'i2', occ: ['none'], dis: 'none', events: ['pilgrim'], res: 'r4' },
  war_widow:        { types: ['Individual','Household'], gender: 'F', age: 80, cats: ['GEN'], income: 'i1', occ: ['exserviceman'], dis: 'none', events: ['marriage'], res: 'r4' },
  disabled_adult:   { types: ['Individual','Household','Student'], gender: 'M', age: 26, cats: ['GEN'], income: 'i2', occ: ['none'], cls: 'ug', dis: 'd3', events: ['none'], res: 'r4' },
  senior_no_support: { types: ['Individual','Household'], gender: 'F', age: 70, cats: ['GEN'], income: 'i1', occ: ['none'], dis: 'none', events: ['shelter'], res: 'r4' },
  startup_owner:    { types: ['Enterprise'], gender: 'M', age: 30, cats: ['GEN'], income: 'i5', occ: ['entrepreneur'], dis: 'none', events: ['none'], res: 'r4' },
  sc_enterprise:    { types: ['Enterprise','Individual','Household'], gender: 'F', age: 35, cats: ['SC'], income: 'i4', occ: ['entrepreneur'], dis: 'none', events: ['none'], res: 'r4' },
  weaver_artisan:   { types: ['Individual','Household'], gender: 'F', age: 40, cats: ['BC-A','BPL'], income: 'i1', occ: ['artisan'], dis: 'none', events: ['none'], res: 'r4' },
  emigrant_worker:  { types: ['Individual','Household'], gender: 'M', age: 27, cats: ['GEN'], income: 'i3', occ: ['none'], dis: 'none', events: ['overseas'], res: 'r4' },
  veteran_artist:   { types: ['Individual','Household'], gender: 'M', age: 66, cats: ['GEN'], income: 'i1', occ: ['none'], dis: 'none', events: ['artist'], res: 'r4' },
  capf_ward_ug:     { types: ['Student'], gender: 'F', age: 19, cats: ['GEN'], income: 'i3', occ: ['none'], cls: 'ug', dis: 'none', events: ['police_ward'], res: 'r4' },
  jobseeker_youth:  { types: ['Individual','Household'], gender: 'M', age: 22, cats: ['EWS'], income: 'i3', occ: ['jobseeker'], dis: 'none', events: ['none'], res: 'r4' },
  // reported: a 25-year-old General-category woman doing a PhD, no disability, was shown disability, BC and Class 9–12 schemes
  phd_woman_gen:    { types: ['Individual','Student'], gender: 'F', age: 25, cats: ['GEN'], income: 'i3', occ: ['none'], cls: 'phd', dis: 'none', events: ['none'], res: 'r4' }
};

var SERVICE = { exserviceman: 1, esm_child: 1, defence: 1 }, LIFE = { birth: 1, marriage: 1, death: 1, accident: 1, diagnosis: 1, acid: 1 };
/* Walk the adaptive flow exactly as the page does, answering from the profile. A profile lists category,
   occupation and events in one array each; the walker splits them over the two screens each is asked on. */
function run(full) {
  var ans = { types: full.types }, asked = [], seq = [], q;
  while ((q = E.nextQuestion(S, ans, asked)).next) {
    var k = q.next; asked.push(k); seq.push(k);
    if (k === 'about') { ans.gender = full.gender; ans.age = full.age; ans.about_done = true; ans.dis = full.dis; } // the page asks disability with gender and age
    else if (k === 'economic') { var e = (full.cats || []).filter(function (c) { return E.ECON[c]; }); ans.econ = e.length ? e : ['none']; }
    else if (k === 'category') { var c = (full.cats || []).filter(function (x) { return !E.ECON[x]; }); ans.cats = c.length ? c : ['GEN']; }
    else if (k === 'service') { var sv = (full.occ || []).filter(function (o) { return SERVICE[o]; }); ans.service = sv.length ? sv : ['none']; }
    else if (k === 'occupation') { var w = (full.occ || []).filter(function (o) { return !SERVICE[o]; }); ans.occ = w.length ? w : ['none']; }
    else if (k === 'situation') { var si = (full.events || []).filter(function (x) { return !LIFE[x]; }); ans.situ = si.length ? si : ['none']; }
    else if (k === 'event') { var ev = (full.events || []).filter(function (x) { return LIFE[x]; }); ans.events = ev.length ? ev : ['none']; }
    else ans[KEY[k]] = full[KEY[k]];
  }
  var R = E.results(S, ans, q.skipped), out = {};
  ['eligible', 'check', 'event'].forEach(function (st) {
    R[st].forEach(function (x) {
      out[x.scheme.id] = st + (x.ev.reasons.length ? ' [' + x.ev.reasons.map(function (r) { return r.key; }).join(',') + ']' : '') +
        (x.ev.window ? ' window' : '') + (x.ev.slabs.some(function (z) { return z.match; }) ? ' slab' : '');
    });
  });
  return { questions: seq.join(' > '), skipped: Object.keys(q.skipped), eligible: R.eligible.length, check: R.check.length, event: R.event.length,
    docs: E.docsChecklist(R.eligible), schemes: out };
}

var snap = {}; Object.keys(P).forEach(function (k) { snap[k] = run(P[k]); });
var file = path.join(__dirname, 'engine.snapshot.json');
if (process.argv.indexOf('--update') > -1) {
  fs.writeFileSync(file, JSON.stringify(snap, null, 1) + '\n');
  console.log('snapshot written for ' + Object.keys(snap).length + ' profiles');
} else {
  var old = JSON.parse(fs.readFileSync(file, 'utf8')), diffs = [];
  Object.keys(P).forEach(function (k) {
    var a = old[k], b = snap[k];
    if (!a) { diffs.push(k + ': new profile'); return; }
    if (a.questions !== b.questions) diffs.push(k + ': questions ' + a.questions + ' -> ' + b.questions);
    Object.keys(a.schemes).concat(Object.keys(b.schemes)).forEach(function (id) {
      if (a.schemes[id] !== b.schemes[id]) diffs.push(k + ': ' + id + ' ' + (a.schemes[id] || 'no') + ' -> ' + (b.schemes[id] || 'no'));
    });
    if (a.docs.join() !== b.docs.join()) diffs.push(k + ': docs ' + a.docs.join(',') + ' -> ' + b.docs.join(','));
  });
  diffs = diffs.filter(function (d, i) { return diffs.indexOf(d) === i; });
  if (diffs.length) { console.log('ENGINE RESULTS CHANGED:\n  ' + diffs.join('\n  ')); process.exit(1); }
  console.log('ok   engine snapshot unchanged (' + Object.keys(snap).length + ' profiles)');
}
module.exports = { run: run, profiles: P };

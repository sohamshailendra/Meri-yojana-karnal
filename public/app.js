(function(){
'use strict';
document.documentElement.classList.add('js');
var E = window.YojanaEngine, S = [], DATA = { meta: {}, schemes: [] };
var lang = 'hi';
function T(o){ return typeof o === 'string' ? o : (o[lang] || o.en); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function inr(n){ return '₹' + Number(n).toLocaleString('en-IN'); }
/* Hindi for a short recorded string (office, mode, department, condition); the English when there is none. */
function H(s){ return lang === 'hi' && s && DATA.hi && DATA.hi[s] ? DATA.hi[s] : s; }
function fill(s, o){ return s.replace(/\{(\w+)\}/g, function(_, k){ return o[k]; }); }

/* ---------------------------------------------------------------- words */
var W = {
  brand:{en:'Meri Yojana – Karnal',hi:'मेरी योजना – करनाल'}, brandSub:{en:'Government of Haryana • District Administration, Karnal',hi:'हरियाणा सरकार • ज़िला प्रशासन, करनाल'},
  tab1:{en:'How it works',hi:'कैसे काम करता है'}, tab2:{en:'All schemes',hi:'सभी योजनाएँ'}, tab3:{en:'Departments',hi:'विभाग'},
  title1:{en:'Your government',hi:'आपकी सरकारी'}, title2:{en:'schemes',hi:'योजनाएँ'},
  closedNow:{en:'Applications are closed at present. Ask the department when they will open again.',hi:'इस समय आवेदन बंद हैं। दोबारा कब खुलेंगे, यह विभाग से पूछें।'},
  standfirst:{en:'Which of the 398 government schemes in District Karnal are yours: find out in a few questions.',hi:'करनाल ज़िले की 398 सरकारी योजनाओं में से आपकी कौन-सी हैं, कुछ सवालों में जानिए।'},
  browseSee:{en:'See all schemes',hi:'सभी योजनाएँ देखें'},
  whoH:{en:'Who are you looking for?',hi:'किसके लिए देख रहे हैं?'}, deptH:{en:'By department',hi:'विभाग के अनुसार'},
  nSchemes:{en:'{n} schemes',hi:'{n} योजनाएँ'}, nDepts:{en:'{n} departments',hi:'{n} विभाग'},
  qsStudent:{en:'Student',hi:'विद्यार्थी'}, qsStudentS:{en:'School, ITI, polytechnic or college: scholarships, books, hostel, free passport fee.',hi:'स्कूल, आईटीआई, पॉलिटेक्निक या कॉलेज: छात्रवृत्ति, किताबें, हॉस्टल, पासपोर्ट शुल्क।'},
  qsFarmer:{en:'Farmer, livestock, fish',hi:'किसान, पशुपालक, मछली पालक'}, qsFarmerS:{en:'Crop registration, insurance, horticulture, animals, dairy and fisheries.',hi:'फसल पंजीकरण, बीमा, बागवानी, पशु, डेयरी और मछली पालन।'},
  qsWorker:{en:'Worker or labourer',hi:'श्रमिक या मज़दूर'}, qsWorkerS:{en:'Construction board and labour welfare board benefits, unorganised work, street vending.',hi:'निर्माण बोर्ड व श्रम कल्याण बोर्ड के लाभ, असंगठित कार्य, रेहड़ी-पटरी।'},
  qsEnt:{en:'Business or self-help group',hi:'व्यवसाय या स्वयं सहायता समूह'}, qsEntS:{en:'Loans, subsidies, MSME and SHG support.',hi:'ऋण, अनुदान, MSME और SHG सहायता।'},
  qsSelf:{en:'Myself or my family',hi:'स्वयं या परिवार'}, qsSelfS:{en:'Pensions, ration, gas, housing, health, help on a birth, marriage, death or illness.',hi:'पेंशन, राशन, गैस, आवास, स्वास्थ्य; जन्म, विवाह, मृत्यु या बीमारी पर सहायता।'},
  qsNote:{en:'Tap to start with this already ticked',hi:'छूएँ, यह पहले से चुना मिलेगा'},
  homeHowH:{en:'How it works',hi:'कैसे काम करता है'},
  howL:{en:'A few questions, one list, one slip. No login, no OTP; your answers stay on your phone.',hi:'कुछ सवाल, एक सूची, एक पर्ची। कोई लॉगिन नहीं, कोई OTP नहीं; आपके जवाब आपके फ़ोन में ही रहते हैं।'},
  s1h:{en:'Tell us about yourself',hi:'अपने बारे में बताएँ'}, s1p:{en:'Age, category, income, work, disability certificate, a recent event: only what applies, usually six screens.',hi:'उम्र, वर्ग, आय, काम, दिव्यांगता प्रमाणपत्र, हाल की घटना: केवल जो लागू हो, आम तौर पर छह स्क्रीन।'},
  s2h:{en:'See your schemes',hi:'अपनी योजनाएँ देखें'}, s2p:{en:'The ones you appear eligible for come first, then the ones to confirm at the office, then the ones that apply on a birth, marriage, death or illness.',hi:'पहले वे जिनके लिए आप पात्र दिखते हैं, फिर जिनकी कार्यालय से पुष्टि करनी है, फिर जो जन्म, विवाह, मृत्यु या बीमारी पर मिलती हैं।'},
  s3h:{en:'Apply',hi:'आवेदन करें'}, s3p:{en:'Every scheme shows its next step and office. Tick off the documents, print a two-page slip or send the list on WhatsApp.',hi:'हर योजना का अगला कदम और कार्यालय दिखता है। दस्तावेज़ टिक करें, दो पन्नों की पर्ची प्रिंट करें या सूची WhatsApp पर भेजें।'},
  countH:{en:'Schemes available in Karnal',hi:'करनाल में उपलब्ध योजनाएँ'},
  countCap:{en:'Central and Haryana Government schemes, from {d} departments, list updated {b}.',hi:'केंद्र और हरियाणा सरकार की योजनाएँ, {d} विभागों से, सूची {b} को अद्यतन।'},
  aboutH:{en:'Nothing is saved, nothing is sent',hi:'कुछ सहेजा नहीं जाता, कुछ भेजा नहीं जाता'},
  a1h:{en:'Private by construction',hi:'निजता, बनावट से'}, a1p:{en:'The matching runs inside your browser. There is no account, no server that sees your answers, and no cookie. A shared link carries only what you chose.',hi:'मिलान आपके ब्राउज़र में ही होता है। न खाता, न कोई सर्वर जो आपके जवाब देखे, न कुकी। साझा लिंक में केवल आपके चुने जवाब होते हैं।'},
  a2h:{en:'Guidance, not a sanction',hi:'मार्गदर्शन, स्वीकृति नहीं'}, a2p:{en:'Eligibility is decided by the department after checking documents and Parivar Pehchan Patra data. The list is prepared by the District Administration, Karnal.',hi:'पात्रता का निर्णय विभाग दस्तावेज़ों व परिवार पहचान पत्र के आधार पर करता है। सूची ज़िला प्रशासन, करनाल ने तैयार की है।'},
  ftSay:{en:'A few questions, and the schemes that are yours.',hi:'कुछ सवाल, और आपकी योजनाएँ।'},
  ftLegal:{en:'District Administration, Karnal. Guidance, not a sanction.',hi:'ज़िला प्रशासन, करनाल। मार्गदर्शन, स्वीकृति नहीं।'},
  ftCity:{en:'Karnal, Haryana',hi:'करनाल, हरियाणा'}, ftTime:{en:'Local time',hi:'स्थानीय समय'},
  ftPortal:{en:'Antyodaya Saral portal',hi:'अंत्योदय सरल पोर्टल'},
  ftGo:{en:'Start the questions',hi:'सवाल शुरू करें'},
  start:{en:'Start',hi:'शुरू करें'}, next:{en:'Next',hi:'आगे'}, back:{en:'Back',hi:'पीछे'}, see:{en:'See my schemes',hi:'मेरी योजनाएँ देखें'},
  qof:{en:'Question {a} of up to {b}',hi:'सवाल {a} / अधिकतम {b}'},
  needAnswer:{en:'Choose an answer to continue.',hi:'आगे बढ़ने के लिए एक जवाब चुनें।'},
  none:{en:'None of these',hi:'इनमें से कोई नहीं'}, pns:{en:'Prefer not to say',hi:'नहीं बताना चाहते'},
  dataLine:{en:'{n} schemes, list updated {d}.',hi:'{n} योजनाएँ, सूची {d} को अद्यतन।'},
  updated:{en:'New: the scheme list was updated on {d}.',hi:'नया: योजना सूची {d} को अद्यतन हुई।'},
  loadFail:{en:'The scheme list could not be loaded. Check your connection and reload the page.',hi:'योजना सूची लोड नहीं हो सकी। इंटरनेट जाँचें और पेज दोबारा खोलें।'},
  loading:{en:'Loading…',hi:'लोड हो रहा है…'},
  browse:{en:'All schemes',hi:'सभी योजनाएँ'}, allH:{en:'All schemes',hi:'सभी योजनाएँ'},
  allNote:{en:'Search by name in Hindi or English, or pick a sector. Spelling need not be exact.',hi:'हिंदी या अंग्रेज़ी में नाम लिखें, या विभाग चुनें। स्पेलिंग सही होना ज़रूरी नहीं।'},
  searchPh:{en:'Name or need: pension, scholarship…',hi:'नाम या ज़रूरत: पेंशन, छात्रवृत्ति…'},
  clear:{en:'Clear',hi:'मिटाएँ'}, allFor:{en:'All',hi:'सभी'}, byDept:{en:'{n} schemes in {d} departments. Tap one to open.',hi:'{d} विभागों में {n} योजनाएँ। खोलने के लिए छूएँ।'},
  removeF:{en:'Remove filter: {t}',hi:'फ़िल्टर हटाएँ: {t}'},
  allSectors:{en:'All sectors',hi:'सभी विभाग'}, allTypes:{en:'Everyone',hi:'सभी'},
  nMatch:{en:'{n} schemes',hi:'{n} योजनाएँ'}, noMatch:{en:'Nothing found. Try another word or clear the filters.',hi:'कुछ नहीं मिला। दूसरा शब्द लिखें या फ़िल्टर हटाएँ।'},
  showMore:{en:'Show {n} more',hi:'{n} और दिखाएँ'},
  listen:{en:'Listen',hi:'सुनें'}, stopListen:{en:'Stop',hi:'रोकें'}, tsize:{en:'Larger text',hi:'बड़े अक्षर'},
  noVoice:{en:'This phone has no voice for this language.',hi:'इस फ़ोन में इस भाषा की आवाज़ नहीं है।'},
  resH:{en:'Your schemes',hi:'आपकी योजनाएँ'},
  eligN:{en:'you appear eligible for',hi:'योजनाओं के लिए आप पात्र दिखते हैं'},
  checkN:{en:'to check with the office',hi:'योजनाओं की कार्यालय से पुष्टि करें'},
  eligH:{en:'You appear eligible',hi:'आप पात्र दिखते हैं'},
  eligNote:{en:'Your answers meet every condition on record. The office makes the final decision.',hi:'आपके जवाब रिकॉर्ड की हर शर्त पूरी करते हैं। अंतिम निर्णय कार्यालय करेगा।'},
  checkH:{en:'Check these',hi:'इनकी पुष्टि करें'},
  checkNote:{en:'You may be eligible. Read the condition in yellow and confirm it yourself or with the office.',hi:'आप पात्र हो सकते हैं। पीले हिस्से में लिखी शर्त पढ़ें और खुद या कार्यालय से पुष्टि करें।'},
  lifeH:{en:'If your situation changes',hi:'अगर आपकी स्थिति बदले'},
  everyoneH:{en:'For everyone in Karnal',hi:'करनाल में सभी के लिए'},
  everyoneNote:{en:'These have no special condition. They are listed last so your own schemes come first.',hi:'इनकी कोई विशेष शर्त नहीं है। ये अंत में हैं ताकि आपकी अपनी योजनाएँ पहले दिखें।'},
  unless:{en:'Yes, unless this applies to you:',hi:'हाँ, बशर्ते यह आप पर लागू न हो:'},
  onEvent:{en:'If: {e}',hi:'यदि: {e}'},
  lifeNote:{en:'These apply on events such as a birth, marriage, death, accident or illness, or to special groups.',hi:'ये योजनाएँ जन्म, विवाह, मृत्यु, दुर्घटना, बीमारी जैसी घटनाओं पर या विशेष वर्गों के लिए हैं।'},
  noElig:{en:'No scheme matched every condition. Look at the ones to check below.',hi:'किसी योजना की सभी शर्तें पूरी नहीं हुईं। नीचे पुष्टि वाली योजनाएँ देखें।'},
  docsH:{en:'Documents to keep ready',hi:'ये दस्तावेज़ तैयार रखें'},
  docsNote:{en:'Combined for all the schemes you appear eligible for.',hi:'आपकी सभी पात्र योजनाओं के लिए एक साथ।'},
  print:{en:'Print / save PDF',hi:'प्रिंट / PDF सहेजें'}, wa:{en:'Share on WhatsApp',hi:'WhatsApp पर भेजें'}, again:{en:'Start again',hi:'फिर से शुरू करें'},
  verified:{en:'Verified online',hi:'ऑनलाइन जाँचा'},
  pending:{en:'Confirm details with department',hi:'विभाग से विवरण पुष्टि करें'},
  more:{en:'How to apply, documents, full rules',hi:'आवेदन कैसे करें, दस्तावेज़, पूरे नियम'},
  contact:{en:'Contact:',hi:'संपर्क:'}, handled:{en:'Handled in Karnal by:',hi:'करनाल में कहाँ होता है:'}, howH:{en:'How to apply',hi:'आवेदन कैसे करें'}, modeH:{en:'Mode',hi:'माध्यम'},
  linkH:{en:'Website',hi:'वेबसाइट'}, docsList:{en:'Documents',hi:'दस्तावेज़'}, rulesH:{en:'Eligibility (as recorded)',hi:'पात्रता (रिकॉर्ड अनुसार)'},
  benH:{en:'Benefit',hi:'लाभ'}, slabH:{en:'Rates by class / group',hi:'कक्षा / वर्ग अनुसार राशि'},
  hiNote:{en:'',hi:'हिंदी अनुवाद सुविधा के लिए है। अंतर होने पर विभाग का मूल आदेश मान्य होगा।'},
  topH:{en:'Start with these',hi:'पहले इन्हें देखें'},
  restH:{en:'{n} more, by department',hi:'{n} और, विभाग अनुसार'},
  moreOpts:{en:'Show {n} more options (such as {e})',hi:'{n} और विकल्प देखें (जैसे {e})'},
  textFail:{en:'The details could not be loaded. Check your connection and open this again.',hi:'विवरण लोड नहीं हो सका। इंटरनेट जाँचें और इसे दोबारा खोलें।'},
  applyWithin:{en:'Apply within: {w}',hi:'आवेदन की समय-सीमा: {w}'},
  foot:{en:'Prepared by the District Administration, Karnal. This is guidance, not a sanction. Eligibility is decided by the department after checking documents and Parivar Pehchan Patra data.',
        hi:'ज़िला प्रशासन, करनाल द्वारा तैयार। यह केवल मार्गदर्शन है, स्वीकृति नहीं। पात्रता का निर्णय विभाग दस्तावेज़ों व परिवार पहचान पत्र के आँकड़ों की जाँच के बाद करेगा।'},
  waHead:{en:'My schemes – District Karnal',hi:'मेरी योजनाएँ – ज़िला करनाल'},
  waMore:{en:'+ {n} more on the website',hi:'+ {n} और वेबसाइट पर'},
  stepH:{en:'Next step',hi:'अगला कदम'},
  stepOnline:{en:'Apply online',hi:'ऑनलाइन आवेदन करें'},
  stepOnlineNoLink:{en:'Apply online through the Antyodaya Saral portal or at any CSC / Atal Seva Kendra.',hi:'अंत्योदय सरल पोर्टल पर या किसी भी CSC / अटल सेवा केंद्र से ऑनलाइन आवेदन करें।'},
  stepCsc:{en:'Your CSC / Atal Seva Kendra can do this for you.',hi:'आपका CSC / अटल सेवा केंद्र यह आपके लिए कर सकता है।'},
  stepAuto:{en:'No form to fill. The benefit comes automatically through Parivar Pehchan Patra, school or anganwadi records. If you have not received it, ask:',hi:'कोई फ़ॉर्म नहीं भरना। लाभ परिवार पहचान पत्र, स्कूल या आँगनवाड़ी रिकॉर्ड से अपने-आप मिलता है। न मिला हो तो पूछें:'},
  stepBank:{en:'Apply at your bank or post office.',hi:'अपने बैंक या डाकघर में आवेदन करें।'},
  stepOffice:{en:'Go to this office with the documents:',hi:'दस्तावेज़ लेकर इस कार्यालय में जाएँ:'},
  stepSchool:{en:'Ask at the school, college or institution.',hi:'स्कूल, कॉलेज या संस्थान में पूछें।'},
  forN:{en:'needed for {n} of your schemes',hi:'आपकी {n} योजनाओं के लिए'},
  for1:{en:'needed for: {s}',hi:'इसके लिए: {s}'},
  slipTitle:{en:'My schemes – District Karnal',hi:'मेरी योजनाएँ – ज़िला करनाल'},
  slipDate:{en:'Printed {d}. Take this slip and the documents to the office or CSC.',hi:'{d} को प्रिंट। यह पर्ची और दस्तावेज़ कार्यालय या CSC पर ले जाएँ।'},
  office:{en:'Office',hi:'कार्यालय'}, site:{en:'Check again at',hi:'दोबारा देखें'},
  schemeH:{en:'Scheme',hi:'योजना'}, schemeNote:{en:'Conditions are shown as recorded. Answer the questions to see whether they apply to you.',hi:'शर्तें रिकॉर्ड अनुसार दिखाई गई हैं। जानने के लिए कि ये आप पर लागू हैं या नहीं, सवालों के जवाब दें।'},
  findMine:{en:'Find my schemes',hi:'मेरी योजनाएँ खोजें'}, toList:{en:'Back to my schemes',hi:'मेरी योजनाओं पर लौटें'}, linkThis:{en:'Link to this scheme',hi:'इस योजना का लिंक'},
  fullLink:{en:'Full details, FAQs and share',hi:'पूरी जानकारी, सवाल-जवाब और साझा करें'}, share:{en:'Share this scheme',hi:'यह योजना साझा करें'},
  fullH:{en:'Full details',hi:'पूरी जानकारी'}, fApply:{en:'How to apply, step by step',hi:'आवेदन कैसे करें, चरण-दर-चरण'},
  fDocs:{en:'Documents required',hi:'ज़रूरी दस्तावेज़'}, fBen:{en:'Benefits in detail',hi:'लाभ विस्तार से'}, fElig:{en:'Who can apply',hi:'कौन आवेदन कर सकता है'},
  fExcl:{en:'Who cannot apply',hi:'कौन आवेदन नहीं कर सकता'}, fAbout:{en:'About the scheme',hi:'योजना के बारे में'},
  fParts:{en:'Parts of this scheme',hi:'इस योजना के हिस्से'}, partsNote:{en:'Each part has its own rules. Tap one to read it.',hi:'हर हिस्से के अपने नियम हैं। पढ़ने के लिए उस पर टैप करें।'},
  onMy:{en:'Read on myScheme.gov.in',hi:'myScheme.gov.in पर पढ़ें'},
  fFaq:{en:'Common questions',hi:'आम सवाल'}, fRefs:{en:'Official links and sources',hi:'आधिकारिक लिंक और स्रोत'},
  fromMy:{en:'From myScheme.gov.in (Government of India), as on {d}.',hi:'myScheme.gov.in (भारत सरकार) से, {d} की स्थिति।'},
  fromOff:{en:'Put together from the district record, government notices and news reports, as on {d}. Check the details with the office before you apply.',hi:'ज़िले के रिकॉर्ड, सरकारी सूचनाओं और समाचारों से संकलित, {d} की स्थिति। आवेदन से पहले कार्यालय से पुष्टि करें।'},
  officeWins:{en:'Where this differs from the district record above, go by what the office says.',hi:'जहाँ यह ऊपर के ज़िला रिकॉर्ड से अलग हो, वहाँ कार्यालय की बात मानें।'},
  partOf:{en:'This describes the wider scheme; the card above is the part that applies here.',hi:'यह पूरी योजना का विवरण है; ऊपर का कार्ड इसका वह हिस्सा है जो यहाँ लागू होता है।'},
  notFound:{en:'No scheme with this id.',hi:'इस आईडी की कोई योजना नहीं।'}
};
/* Browse by need: what a scheme gives, in a citizen's words. "need" on each scheme comes from scripts/needs.py. */
W.needH = {en:'What do you need?',hi:'आपको क्या चाहिए?'};
W.allList = {en:'See all {n} schemes in one list',hi:'सभी {n} योजनाएँ एक सूची में देखें'};
W.allNeed = {en:'All schemes',hi:'सभी योजनाएँ'};
W.howGet = {en:'How you get it:',hi:'कैसे मिलती है:'};
W.fCsc = {en:'Online or at a CSC',hi:'ऑनलाइन या CSC पर'};
W.fAuto = {en:'Given automatically',hi:'अपने-आप मिलती है'};
W.otherSchemes = {en:'Other schemes',hi:'अन्य योजनाएँ'};
W.restH = {en:'{n} more',hi:'{n} और'};
W.typesIn = {en:'Schemes for you as a person (pension, health, personal support) are always included. Tick your family too if you want family schemes.',hi:'आपकी अपनी योजनाएँ (पेंशन, स्वास्थ्य, व्यक्तिगत सहायता) हमेशा शामिल हैं। परिवार की योजनाएँ भी देखनी हों तो "मेरा परिवार" पर निशान लगाएँ।'};
W.fullLink = {en:'Open the full page',hi:'पूरी जानकारी देखें'};
W.canGet = {en:'Can I get it?',hi:'क्या मुझे मिल सकती है?'};
W.getH = {en:'What you get',hi:'क्या मिलेगा'};
W.contactH = {en:'Who to contact',hi:'किससे संपर्क करें'};
W.deptL = {en:'Department:',hi:'विभाग:'};
W.officeL = {en:'Office:',hi:'कार्यालय:'};
W.offH = {en:'Official details in full',hi:'आधिकारिक विस्तृत जानकारी'};
W.fullRules = {en:'Full rules (district record)',hi:'पूरे नियम (ज़िला रिकॉर्ड)'};
W.moreFaq = {en:'{n} more questions',hi:'{n} और सवाल'};
W.shareShort = {en:'Share',hi:'साझा करें'};
W.recConds = {en:'Conditions in the district record:',hi:'ज़िला रिकॉर्ड में शर्तें:'};
W.outHidden = {en:'{n} more do not fit your answers and are hidden.',hi:'{n} और योजनाएँ आपके जवाबों से मेल नहीं खातीं, इसलिए छिपाई गई हैं।'};
W.outShown = {en:'Including {n} that do not fit your answers.',hi:'इनमें {n} ऐसी योजनाएँ भी हैं जो आपके जवाबों से मेल नहीं खातीं।'};
W.outShow = {en:'Show them',hi:'दिखाएँ'};
W.outHide = {en:'Hide them',hi:'छिपाएँ'};
W.noConds = {en:'The district record sets no age, income or category condition.',hi:'ज़िला रिकॉर्ड में उम्र, आय या वर्ग की कोई शर्त नहीं है।'};
W.notFor = {en:'Not for:',hi:'इन्हें नहीं मिलेगी:'};
W.checkMe = {en:'Check with a few questions',hi:'कुछ सवालों से जाँचें'};
W.vOk = {en:'By your answers, you look eligible. The office makes the final decision.',hi:'आपके जवाबों के अनुसार आप पात्र दिखते हैं। अंतिम निर्णय कार्यालय करेगा।'};
W.vCheck = {en:'By your answers, you may be eligible. Confirm these:',hi:'आपके जवाबों के अनुसार आप पात्र हो सकते हैं। इनकी पुष्टि करें:'};
W.vNo = {en:'By your answers, this scheme does not seem to apply to you.',hi:'आपके जवाबों के अनुसार यह योजना आप पर लागू नहीं दिखती।'};
W.vEvent = {en:'This applies only when one of the situations below happens.',hi:'यह तभी लागू होती है जब नीचे लिखी कोई स्थिति हो।'};
/* ---------------------------------------------------------------- words for the redesigned screens */
W.brand = {en:'Meri Yojana',hi:'मेरी योजना'}; W.brandSub = {en:'District Administration, Karnal',hi:'ज़िला प्रशासन, करनाल'};
W.heroH = {en:'Which government schemes can you get?',hi:'आपको कौन-सी सरकारी योजनाएँ मिल सकती हैं?'};
W.heroSub = {en:'{n} schemes in District Karnal, from {d} departments. In plain words.',hi:'करनाल ज़िले की {n} योजनाएँ, {d} विभागों से। आसान हिंदी में।'};
W.searchL = {en:'Search schemes',hi:'योजना खोजें'};
W.searchPh = {en:'Type a scheme name or a need',hi:'योजना का नाम या ज़रूरत लिखें'};
W.quiz = {en:'Find your schemes in 2 minutes  →',hi:'2 मिनट में अपनी योजनाएँ जानें  →'};
W.quizShort = {en:'Can I get it?',hi:'पात्रता जाँचें'};
W.quizNote = {en:'Up to {n} easy questions · no papers needed',hi:'अधिकतम {n} आसान सवाल · कोई कागज़ नहीं चाहिए'};
W.needH = {en:'Search by need',hi:'ज़रूरत से खोजें'}; W.needSub = {en:'Tap what you need help with',hi:'जिस चीज़ में मदद चाहिए, उस पर दबाएँ'};
W.tileN = {en:'{n} schemes →',hi:'{n} योजनाएँ →'}; W.tileGo = {en:'See schemes →',hi:'योजनाएँ देखें →'};
W.allBtn = {en:'See all {n} schemes',hi:'सभी {n} योजनाएँ देखें'};
W.whoAre = {en:'Who are you?',hi:'आप कौन हैं?'}; W.whoSub = {en:'Pick one or more',hi:'एक या ज़्यादा चुनें'};
W.whoGo = {en:'See {n} schemes for them',hi:'इनकी {n} योजनाएँ देखें'};
W.popH = {en:'Major schemes',hi:'प्रमुख योजनाएँ'};
W.trust1 = {en:'The information is taken from government websites and departments',hi:'जानकारी सरकारी वेबसाइटों और विभागों से ली गई है'};
W.trust2 = {en:'Last updated: {d}',hi:'आख़िरी अपडेट: {d}'};
W.trust3 = {en:'Help with applying: your nearest CSC or Antyodaya Saral Kendra',hi:'आवेदन में मदद: नज़दीकी CSC या अंत्योदय सरल केंद्र'};
W.navHome = {en:'Home',hi:'होम'}; W.navSearch = {en:'Search',hi:'खोजें'}; W.navMine = {en:'My schemes',hi:'मेरी योजनाएँ'}; W.navHelp = {en:'Help',hi:'मदद'};
W.lvC = {en:'Central Govt',hi:'केंद्र सरकार'}; W.lvS = {en:'Haryana Govt',hi:'हरियाणा सरकार'};
W.tagAuto = {en:'Given automatically',hi:'अपने-आप मिलती है'}; W.tagCsc = {en:'Online / CSC',hi:'ऑनलाइन / CSC'};
W.langTo = {en:'हिंदी में देखें',hi:'Switch to English'};
W.helpH = {en:'Help',hi:'मदद'};
W.helpApplyH = {en:'Help with applying',hi:'आवेदन में मदद'};
W.helpLinksH = {en:'Government websites',hi:'सरकारी वेबसाइटें'};
W.mineEmpty = {en:'Your list is not made yet. Answer a few easy questions to get the list of schemes that fit you.',hi:'अभी आपकी सूची नहीं बनी है। कुछ आसान सवालों के जवाब दें और अपनी योजनाओं की सूची पाएँ।'};
W.mineNote = {en:'Your answers stay on this phone. The list is cleared when you close the page.',hi:'आपके जवाब इसी फ़ोन में रहते हैं। पेज बंद करने पर सूची हट जाती है।'};
W.perM = {en:'a month',hi:'हर महीने'}; W.perY = {en:'a year',hi:'हर साल'};
W.allCrumb = {en:'All schemes',hi:'सभी योजनाएँ'};
W.filterBtn = {en:'Filter',hi:'फ़िल्टर'};
W.sortL = {en:'Order:',hi:'क्रम:'};
W.sortRel = {en:'Most useful first',hi:'सबसे काम की पहले'}; W.sortName = {en:'By name (A to Z)',hi:'नाम से (अ से ह)'}; W.sortAuto = {en:'Given automatically first',hi:'अपने-आप मिलने वाली पहले'};
W.clearAll = {en:'Clear all',hi:'सब हटाएँ'};
W.inNeed = {en:'{n} schemes in {t}',hi:'{t} में {n} योजनाएँ'}; W.nFound = {en:'{n} schemes found',hi:'{n} योजनाएँ मिलीं'}; W.allN = {en:'All {n} schemes',hi:'सभी {n} योजनाएँ'};
W.moreList = {en:'Show more schemes',hi:'और योजनाएँ दिखाएँ'};
W.close = {en:'Close ✕',hi:'बंद करें ✕'};
W.fWhoSub = {en:'You can pick more than one',hi:'एक से ज़्यादा चुन सकते हैं'};
W.fNeed = {en:'Need',hi:'ज़रूरत'}; W.fGov = {en:'Whose scheme',hi:'किस सरकार की योजना'}; W.fHow = {en:'How you get it',hi:'कैसे मिलती है'}; W.fDept = {en:'Department',hi:'विभाग'};
W.any = {en:'All',hi:'सभी'}; W.howApply = {en:'You have to apply',hi:'आवेदन करना होगा'};
W.allDept = {en:'All {n} departments',hi:'सभी {n} विभाग'};
W.showN = {en:'Show {n} schemes',hi:'{n} योजनाएँ दिखाएँ'};
W.backTo = {en:'←  Back to schemes for: {t}',hi:'←  {t} की योजनाओं पर वापस'}; W.backMine = {en:'←  Back to my schemes',hi:'←  मेरी योजनाओं पर वापस'};
W.youGet = {en:'What you get',hi:'आपको क्या मिलेगा'}; W.benFull = {en:'The benefit in full',hi:'पूरा लाभ'};
W.whoCan = {en:'Who can get it',hi:'कौन ले सकता है'}; W.checkMe2 = {en:'Can I get it? Check',hi:'मैं ले सकता/सकती हूँ? जाँचें'};
W.howGet2 = {en:'How to get it',hi:'कैसे मिलेगा'};
W.papers = {en:'Papers needed',hi:'ज़रूरी कागज़'};
W.whereH = {en:'Where to ask',hi:'कहाँ संपर्क करें'};
W.mapBtn = {en:'📍 Find on the map',hi:'📍 नक़्शे में खोजें'};
W.moreInfo = {en:'More information',hi:'और जानकारी'};
W.faqH = {en:'Frequently asked questions',hi:'अक्सर पूछे जाने वाले सवाल'};
W.srcH = {en:'Source of this information (government links)',hi:'जानकारी का स्रोत (सरकारी लिंक)'};
W.fullOff = {en:'The full government text',hi:'पूरा सरकारी विवरण'};
W.listenB = {en:'🔊 Listen',hi:'🔊 सुनें'}; W.stopB = {en:'■ Stop',hi:'■ रोकें'};
W.myList = {en:'My list',hi:'मेरी सूची'};
W.rmF = {en:'Remove: {t}',hi:'हटाएँ: {t}'};
W.schemeId = {en:'Scheme number',hi:'योजना क्रमांक'};
W.needQ = {en:'What do you need?',hi:'आपको क्या चाहिए?'};
W.needLbl = {en:'Schemes for',hi:'इस ज़रूरत की योजनाएँ'};
W.nOnly = {en:'{n} schemes',hi:'{n} योजनाएँ'};
var NEED = [
  ['pension', {en:'Pension or monthly money',hi:'पेंशन / हर महीने पैसा'}, 'n-pension'],
  ['study', {en:'Studies and scholarships',hi:'पढ़ाई और छात्रवृत्ति'}, 'n-study'],
  ['health', {en:'Treatment and insurance',hi:'इलाज और बीमा'}, 'n-health'],
  ['house', {en:'House, power, ration, gas',hi:'घर, बिजली, राशन, गैस'}, 'art-house'],
  ['farm', {en:'Farming, animals, fish',hi:'खेती, पशु, मछली'}, 'art-wheat'],
  ['loan', {en:'Loan, subsidy, own business',hi:'लोन, सब्सिडी, अपना काम'}, 'art-rupee'],
  ['jobs', {en:'Jobs and training',hi:'नौकरी और प्रशिक्षण'}, 'n-jobs'],
  ['event', {en:'Help on a birth, marriage, death or illness',hi:'जन्म, शादी, मृत्यु या बीमारी पर मदद'}, 'n-event'],
  ['tools', {en:'Tools, machines, aids',hi:'औज़ार, मशीन, उपकरण'}, 'n-tools'],
  ['legal', {en:'Legal help and protection',hi:'कानूनी मदद और सुरक्षा'}, 'n-legal'],
  ['other', {en:'Travel, sport, awards and more',hi:'यात्रा, खेल, सम्मान और अन्य'}, 'n-other']
];
/* Page pictures: flat illustrations made in Canva (public/img), one per topic, in the site's own colours.
   A topic whose picture has not been made yet falls back to the line-art symbol already in the page. */
var PIC_HAVE = {study:1, pension:1, health:1, house:1, farm:1, loan:1, jobs:1};
var PIC_NEED = {pension:'n-pension', study:'n-study', health:'n-health', house:'art-house', farm:'art-wheat', loan:'art-rupee', jobs:'n-jobs', event:'n-event', tools:'n-tools', legal:'n-legal', other:'n-other'};
var PIC_Q = {types:['family','art-family'], about:['about','q-about'], category:['certificate','q-cert'], economic:['cards','art-ppp'], income:['income','art-rupee'], occupation:['jobs','art-worker'],
  service:['service','q-service'], disability:['disability','q-dis'], 'class':['study','n-study'], event:['event','n-event'], situation:['care','q-care'], residence:['house','art-house']};
function pic(name, sym){
  if (PIC_HAVE[name]) return '<img class="pic" src="img/'+name+'.webp" alt="" width="480" height="480" decoding="async">';
  return sym ? '<span class="pic" aria-hidden="true"><svg><use href="#'+sym+'"/></svg></span>' : '';
}
function needPic(k){ return pic(k, PIC_NEED[k]); }
/* The pension picture shows an elderly couple, so a scheme page uses it only for old-age schemes; other monthly-money
   schemes (children, widows, youth) get the plain symbol instead of a picture that is about someone else. */
function schemePic(s){
  var k = primaryNeed(s);
  if (k === 'pension' && !(s.age_min >= 50)) return pic('', PIC_NEED[k]);
  return needPic(k);
}
var NEED_SHORT = {pension:{en:'Pension',hi:'पेंशन'}, study:{en:'Studies',hi:'पढ़ाई'}, health:{en:'Treatment',hi:'इलाज'}, house:{en:'House / ration',hi:'घर / राशन'}, farm:{en:'Farming',hi:'खेती'}, loan:{en:'Loan',hi:'लोन'},
  jobs:{en:'Jobs',hi:'नौकरी'}, event:{en:'Marriage, birth, death',hi:'शादी, जन्म, मृत्यु'}, tools:{en:'Tools',hi:'औज़ार'}, legal:{en:'Legal help',hi:'कानूनी मदद'}, other:{en:'Other',hi:'बाक़ी'}};
function needShort(k){ return NEED_SHORT[k] ? T(NEED_SHORT[k]) : needName(k); }
function needName(k){ var o = NEED.filter(function(n){ return n[0] === k; })[0]; return o ? T(o[1]) : T(W.otherSchemes); }
function hasNeed(s, k){ return (s.need || []).indexOf(k) >= 0; }
function primaryNeed(x){ return ((x.scheme || x).need || ['other'])[0]; }
/* How a scheme is reached, from the recorded mode: "csc" when it can be applied for online (a CSC can do that for
   you, as the next-step box says), "auto" when it is given without applying. Same reading as nextStep(). */
function howOf(s){
  var m = s.mode || '';
  if (/pro-active/i.test(m)) return 'auto';
  if (/bank|post office/i.test(m) && !/online|csc/i.test(m)) return '';
  return /online|portal|app|saral|udid|mfmb|tracking|csc/i.test(m) ? 'csc' : '';
}
var REASON = {
  exclusion:{en:'Not for: {t}',hi:'इनके लिए नहीं: {t}'},
  gap:{en:'Condition in the rules: {t}',hi:'नियमों में शर्त: {t}'},
  income_border:{en:'Family income must be up to {t} a year. Confirm yours.',hi:'पारिवारिक आय {t} प्रति वर्ष तक होनी चाहिए। अपनी आय की पुष्टि करें।'},
  income_unknown:{en:'Family income must be up to {t} a year.',hi:'पारिवारिक आय {t} प्रति वर्ष तक होनी चाहिए।'},
  notasked_income:{en:'Family income must be up to {t} a year.',hi:'पारिवारिक आय {t} प्रति वर्ष तक होनी चाहिए।'},
  cat_unknown:{en:'Only for: {t}',hi:'केवल इनके लिए: {t}'}, notasked_cat:{en:'Only for: {t}',hi:'केवल इनके लिए: {t}'},
  cat_other:{en:'Only for: {t}',hi:'केवल इनके लिए: {t}'}, cat_note:{en:'Category rule: {t}',hi:'वर्ग की शर्त: {t}'},
  age_unknown:{en:'Age limit: {t} years',hi:'आयु सीमा: {t} वर्ष'},
  dis_unknown:{en:'Needs a disability certificate of at least {t}%',hi:'कम से कम {t}% दिव्यांगता प्रमाणपत्र आवश्यक'},
  dis_border:{en:'Needs a disability certificate of at least {t}%',hi:'कम से कम {t}% दिव्यांगता प्रमाणपत्र आवश्यक'},
  notasked_dis:{en:'Needs a disability certificate of at least {t}%',hi:'कम से कम {t}% दिव्यांगता प्रमाणपत्र आवश्यक'},
  res_border:{en:'Needs {t} years of residence in Haryana',hi:'हरियाणा में {t} वर्ष का निवास आवश्यक'},
  res_unknown:{en:'Needs {t} years of residence in Haryana',hi:'हरियाणा में {t} वर्ष का निवास आवश्यक'},
  notasked_occ:{en:'Only for: {t}',hi:'केवल इनके लिए: {t}'}, notasked_class:{en:'Only for: {t}',hi:'केवल इनके लिए: {t}'},
  notasked_gender:{en:'Only for a particular gender – see the rules',hi:'केवल एक लिंग के लिए – नियम देखें'},
  community:{en:'Works for a whole village or area: there is no personal application. Ask your Gram Panchayat or ward office.',hi:'यह पूरे गाँव या क्षेत्र के कामों की योजना है: इसमें व्यक्तिगत आवेदन नहीं होता। ग्राम पंचायत या वार्ड कार्यालय से पूछें।'}
};
function reasonText(r, s){ var t = /income/.test(r.key) ? inr(r.text) : r.key === 'exclusion' && s && lang === 'hi' && s.exclusions_hi ? s.exclusions_hi : H(r.text); return fill(T(REASON[r.key] || REASON.gap), {t: esc(t)}); }
var DOCS = {
  ppp:{en:'Parivar Pehchan Patra (Family ID)',hi:'परिवार पहचान पत्र'}, aadhaar:{en:'Aadhaar card',hi:'आधार कार्ड'},
  bank:{en:'Bank passbook (Aadhaar-linked)',hi:'बैंक पासबुक (आधार से जुड़ी)'}, photo:{en:'Passport-size photo',hi:'पासपोर्ट साइज़ फ़ोटो'},
  caste:{en:'Caste certificate',hi:'जाति प्रमाणपत्र'}, income:{en:'Income certificate',hi:'आय प्रमाणपत्र'},
  residence:{en:'Residence / domicile proof',hi:'निवास / अधिवास प्रमाण'}, disability:{en:'Disability certificate / UDID',hi:'दिव्यांगता प्रमाणपत्र / UDID'},
  age:{en:'Age proof / birth certificate',hi:'आयु प्रमाण / जन्म प्रमाणपत्र'}, death:{en:'Death certificate',hi:'मृत्यु प्रमाणपत्र'},
  marriage:{en:'Marriage certificate / card',hi:'विवाह प्रमाणपत्र / कार्ड'}, labour:{en:'Labour board registration / membership',hi:'श्रम बोर्ड पंजीकरण / सदस्यता'},
  land:{en:'Land record (jamabandi / fard)',hi:'भूमि रिकॉर्ड (जमाबंदी / फर्द)'}, school:{en:'School / college certificate or marksheet',hi:'स्कूल / कॉलेज प्रमाणपत्र या अंकतालिका'},
  ration:{en:'Ration card (BPL / AAY)',hi:'राशन कार्ड (बीपीएल / एएवाई)'}, medical:{en:'Medical / hospital papers',hi:'चिकित्सा / अस्पताल के कागज़'}
};
var SECTOR = {'Agriculture':'कृषि','Disability / Social Security':'दिव्यांगता / सामाजिक सुरक्षा','Education / Scholarship':'शिक्षा / छात्रवृत्ति',
  'Energy':'ऊर्जा','Food & Civil Supplies':'खाद्य एवं आपूर्ति','Forest / Environment':'वन / पर्यावरण','Governance / Local Area Development':'स्थानीय क्षेत्र विकास',
  'Health':'स्वास्थ्य','Horticulture':'बागवानी','Housing / Rural':'आवास / ग्रामीण','Housing / Urban':'आवास / शहरी','Industry / MSME':'उद्योग / MSME',
  'Labour Welfare':'श्रम कल्याण','Livestock':'पशुपालन','Rural Development':'ग्रामीण विकास','Rural Livelihoods':'ग्रामीण आजीविका',
  'SC/BC Welfare':'अनुसूचित जाति / पिछड़ा वर्ग कल्याण','Skill / Employment':'कौशल / रोज़गार','Social Security':'सामाजिक सुरक्षा','Sports':'खेल',
  'Transport':'परिवहन','Urban Development':'शहरी विकास','Women & Child':'महिला एवं बाल'};

/* ---------------------------------------------------------------- questions */
var TYPES = [
  {v:'Individual',en:'Myself as a person',hi:'स्वयं व्यक्ति के रूप में',sen:'Pensions, health, personal support',shi:'पेंशन, स्वास्थ्य, व्यक्तिगत सहायता'},
  {v:'Household',en:'My family / household',hi:'मेरा परिवार',sen:'Ration, housing, gas, family schemes',shi:'राशन, आवास, गैस, पारिवारिक योजनाएँ'},
  {v:'Student',en:'Student',hi:'विद्यार्थी',sen:'School, ITI, polytechnic or college',shi:'स्कूल, आईटीआई, पॉलिटेक्निक या कॉलेज'},
  {v:'Worker',en:'Worker / labourer',hi:'श्रमिक / मज़दूर',sen:'Construction, factory, unorganised work',shi:'निर्माण, फ़ैक्टरी, असंगठित कार्य'},
  {v:'Farmer',en:'Farmer / livestock / fish',hi:'किसान / पशुपालक / मत्स्य पालक',sen:'Crops, animals, fisheries',shi:'फसल, पशु, मछली पालन'},
  {v:'Enterprise',en:'Own business or self-help group',hi:'अपना व्यवसाय या स्वयं सहायता समूह',sen:'Loans, subsidies, SHG support',shi:'ऋण, अनुदान, SHG सहायता'}
];
var CATS = [
  {v:'SC',en:'Scheduled Caste (SC)',hi:'अनुसूचित जाति (SC)'},{v:'BC-A',en:'Backward Class – A (BC-A)',hi:'पिछड़ा वर्ग – ए (BC-A)'},
  {v:'BC-B',en:'Backward Class – B (BC-B)',hi:'पिछड़ा वर्ग – बी (BC-B)'},{v:'DNT',en:'Vimukt / Denotified Tribe (DNT)',hi:'विमुक्त जाति (DNT)'},
  {v:'ST',en:'Scheduled Tribe (ST)',hi:'अनुसूचित जनजाति (ST)'},{v:'MINORITY',en:'Minority community',hi:'अल्पसंख्यक समुदाय'},
  {v:'GEN',en:'General / none of these',hi:'सामान्य / इनमें से कोई नहीं'},{v:'UNK',en:W.pns.en,hi:W.pns.hi}
];
var ECONS = [
  {v:'BPL',en:'Family has a BPL card',hi:'परिवार के पास बीपीएल कार्ड है'},{v:'AAY',en:'Family has an Antyodaya (AAY) card',hi:'परिवार के पास अंत्योदय (AAY) कार्ड है'},
  {v:'EWS',en:'Has an Economically Weaker Section (EWS) certificate',hi:'आर्थिक रूप से कमज़ोर वर्ग (EWS) का प्रमाणपत्र है'},
  {v:'none',en:W.none.en,hi:W.none.hi},{v:'UNK',en:W.pns.en,hi:W.pns.hi}
];
var INCOME = [
  {v:'i1',en:'Up to ₹1 lakh',hi:'₹1 लाख तक'},{v:'i2',en:'₹1 lakh – ₹1.8 lakh',hi:'₹1 लाख – ₹1.8 लाख'},
  {v:'i3',en:'₹1.8 lakh – ₹2.5 lakh',hi:'₹1.8 लाख – ₹2.5 लाख'},{v:'i4',en:'₹2.5 lakh – ₹3 lakh',hi:'₹2.5 लाख – ₹3 लाख'},
  {v:'i5',en:'₹3 lakh – ₹8 lakh',hi:'₹3 लाख – ₹8 लाख'},{v:'i6',en:'More than ₹8 lakh',hi:'₹8 लाख से अधिक'},{v:'UNK',en:W.pns.en,hi:W.pns.hi}
];
var OCC = {
  bocw:{en:'Construction worker (HBOCW Board)',hi:'निर्माण श्रमिक (HBOCW बोर्ड)'},
  hlwb:{en:'Factory / shop worker contributing to Labour Welfare Board',hi:'फ़ैक्टरी / दुकान कर्मचारी (श्रम कल्याण बोर्ड अंशदाता)'},
  unorganised:{en:'Other unorganised worker',hi:'अन्य असंगठित श्रमिक'}, farmer:{en:'Farmer',hi:'किसान'},
  livestock:{en:'Keeps cattle, buffalo, goats, sheep or poultry',hi:'गाय, भैंस, बकरी, भेड़ या मुर्गी पालन'},
  dairy_coop:{en:'Member of a dairy cooperative',hi:'दुग्ध सहकारी समिति के सदस्य'},
  fish:{en:'Fish farmer',hi:'मछली पालक'}, sports:{en:'Sportsperson',hi:'खिलाड़ी'},
  shg:{en:'Member of a self-help group (SHG)',hi:'स्वयं सहायता समूह (SHG) सदस्य'},
  entrepreneur:{en:'Running or starting a business',hi:'व्यवसाय चला रहे हैं या शुरू कर रहे हैं'},
  jobseeker:{en:'Unemployed / looking for a job',hi:'बेरोज़गार / नौकरी की तलाश'},
  journalist:{en:'Accredited journalist',hi:'मान्यता प्राप्त पत्रकार'}, vendor:{en:'Street vendor',hi:'रेहड़ी-पटरी विक्रेता'},
  artisan:{en:'Artisan / craftsperson',hi:'कारीगर / शिल्पकार'},
  exserviceman:{en:'Ex-serviceman or widow of one',hi:'पूर्व सैनिक या उनकी विधवा'},
  esm_child:{en:'Child of an ex-serviceman',hi:'पूर्व सैनिक की संतान'},
  defence:{en:'Serving / former Armed Forces, CAPF or Agniveer',hi:'सेवारत / पूर्व सशस्त्र बल, CAPF या अग्निवीर'},
  tree_owner:{en:'Owns or looks after a tree over 75 years old',hi:'75 वर्ष से पुराने पेड़ के मालिक / संरक्षक'},
  safai:{en:'Sanitation worker (safai karamchari), manual scavenger, or their dependant',hi:'सफ़ाई कर्मचारी, हाथ से मैला ढोने वाले, या उनके आश्रित'}
};
var CLASSES = (function(){ var a=[]; for (var i=1;i<=12;i++) a.push({v:'c'+i,en:'Class '+i,hi:'कक्षा '+i});
  return a.concat([{v:'iti',en:'ITI',hi:'आईटीआई'},{v:'diploma',en:'Diploma',hi:'डिप्लोमा'},
  {v:'ug',en:'Graduation',hi:'स्नातक'},{v:'pg',en:'Post-grad',hi:'स्नातकोत्तर'},{v:'phd',en:'Ph.D.',hi:'पीएच.डी.'}]); })();
var DIS = [
  {v:'none',en:'No disability',hi:'कोई दिव्यांगता नहीं'},{v:'d1',en:'Yes – below 40%',hi:'हाँ – 40% से कम'},
  {v:'d2',en:'Yes – 40% to 59%',hi:'हाँ – 40% से 59%'},{v:'d3',en:'Yes – 60% to 69%',hi:'हाँ – 60% से 69%'},
  {v:'d4',en:'Yes – 70% or more',hi:'हाँ – 70% या अधिक'},{v:'UNK',en:W.pns.en,hi:W.pns.hi}
];
var SIT_EVENTS = {
  birth:{en:'Pregnancy or a baby born recently',hi:'गर्भावस्था या हाल में शिशु का जन्म'},
  marriage:{en:'A marriage in the family (recent or planned)',hi:'परिवार में विवाह (हाल में या तय)'},
  death:{en:'Death of an earning member or worker',hi:'कमाने वाले सदस्य / श्रमिक की मृत्यु'},
  accident:{en:'Accident, injury or animal / dog bite',hi:'दुर्घटना, चोट या पशु / कुत्ते का काटना'},
  diagnosis:{en:'Serious illness diagnosed (cancer, TB, rare disease)',hi:'गंभीर बीमारी (कैंसर, टीबी, दुर्लभ रोग)'},
  acid:{en:'Survivor of an acid attack',hi:'तेज़ाब हमले से पीड़ित'}
};
var SIT_SPECIAL = {
  widow:{en:'Widow or destitute woman',hi:'विधवा या निराश्रित महिला'},
  child_care:{en:'Child without parental care (orphan, abandoned, foster)',hi:'माता-पिता की देखभाल से वंचित बच्चा (अनाथ, परित्यक्त)'},
  shelter:{en:'Homeless or needs a shelter home',hi:'बेघर या आश्रय गृह की आवश्यकता'},
  victim:{en:'Victim of a crime or atrocity',hi:'अपराध या अत्याचार से पीड़ित'},
  unemployed:{en:'Educated but unemployed',hi:'शिक्षित पर बेरोज़गार'},
  family_planning:{en:'Family-planning operation (sterilisation)',hi:'परिवार नियोजन ऑपरेशन (नसबंदी)'},
  freedom:{en:'Freedom fighter, Emergency or Hindi satyagrahi, or their dependant',hi:'स्वतंत्रता सेनानी, आपातकाल या हिंदी सत्याग्रही, या उनके आश्रित'},
  kashmiri:{en:'Kashmiri migrant family',hi:'कश्मीरी प्रवासी परिवार'},
  padma:{en:'Padma award winner',hi:'पद्म पुरस्कार विजेता'},
  widower:{en:'Widower (wife has died), or never married and aged 45 or more',hi:'विधुर (पत्नी का निधन हुआ), या 45+ आयु और कभी विवाह नहीं हुआ'},
  pilgrim:{en:'Went on, or plan to go on, a pilgrimage (Kailash Mansarovar, Sindhu Darshan, Guru Darshan, Varanasi, Amritsar)',hi:'तीर्थ यात्रा की है या करने वाले हैं (कैलाश मानसरोवर, सिंधु दर्शन, गुरु दर्शन, वाराणसी, अमृतसर)'},
  silicosis:{en:'Worker with silicosis (lung disease from stone dust), or their family',hi:'सिलिकोसिस (पत्थर की धूल से फेफड़ों की बीमारी) से पीड़ित श्रमिक या उनका परिवार'},
  bonded:{en:'Rescued bonded labourer',hi:'मुक्त कराया गया बंधुआ मज़दूर'},
  police_ward:{en:'Child or widow of police, CAPF, Assam Rifles or RPF personnel',hi:'पुलिस, केंद्रीय सशस्त्र पुलिस बल, असम राइफल्स या RPF कर्मी की संतान या विधवा'},
  overseas:{en:'Working abroad, or going abroad for work',hi:'विदेश में काम करते हैं या काम के लिए विदेश जा रहे हैं'},
  artist:{en:'Artist, writer or performer (music, dance, theatre, folk art)',hi:'कलाकार, लेखक या मंच कलाकार (संगीत, नृत्य, रंगमंच, लोक कला)'},
  samaritan:{en:'Took a road-accident victim to hospital',hi:'सड़क दुर्घटना के घायल को अस्पताल पहुँचाया'}
};
var RES = [
  {v:'r0',en:'Less than 1 year',hi:'1 वर्ष से कम'},{v:'r1',en:'1 to 3 years',hi:'1 से 3 वर्ष'},{v:'r2',en:'3 to 5 years',hi:'3 से 5 वर्ष'},
  {v:'r3',en:'5 to 15 years',hi:'5 से 15 वर्ष'},{v:'r4',en:'15 years or more',hi:'15 वर्ष या अधिक'}
];
var Q = {
  types:{title:{en:'Who are you looking for schemes for?',hi:'आप किसके लिए योजनाएँ देख रहे हैं?'},
         hint:{en:'Tick any that fit. If none do, just go on.',hi:'जो लागू हों, उन पर निशान लगाएँ। कोई लागू न हो तो सीधे आगे बढ़ें।'}},
  about:{title:{en:'About the person',hi:'व्यक्ति के बारे में'},hint:{en:'Some schemes are only for women, for certain ages, or for persons with a disability.',hi:'कुछ योजनाएँ केवल महिलाओं, किसी आयु या दिव्यांग व्यक्तियों के लिए हैं।'}},
  category:{title:{en:'Does the family belong to any of these?',hi:'क्या परिवार इनमें से किसी वर्ग में आता है?'},hint:{en:'Choose all that apply.',hi:'जो-जो लागू हों, सभी चुनें।'}},
  economic:{title:{en:'Does the family have any of these cards or certificates?',hi:'क्या परिवार के पास इनमें से कोई कार्ड या प्रमाणपत्र है?'},hint:{en:'Choose all that apply. Some schemes are only for BPL, Antyodaya or EWS families.',hi:'जो-जो लागू हों, सभी चुनें। कुछ योजनाएँ केवल बीपीएल, अंत्योदय या EWS परिवारों के लिए हैं।'}},
  income:{title:{en:'Yearly family income',hi:'परिवार की वार्षिक आय'},hint:{en:'As shown in the Parivar Pehchan Patra, if you know it.',hi:'परिवार पहचान पत्र में दर्ज आय, यदि पता हो।'}},
  occupation:{title:{en:'What work do you or your family do?',hi:'आप या आपका परिवार क्या काम करते हैं?'},hint:{en:'Choose all that apply.',hi:'जो-जो लागू हों, सभी चुनें।'}},
  service:{title:{en:'Is anyone in the family from the armed forces?',hi:'क्या परिवार में कोई सशस्त्र बलों से है?'},hint:{en:'Choose all that apply. There are separate schemes for ex-servicemen, their widows and children.',hi:'जो-जो लागू हों, सभी चुनें। पूर्व सैनिकों, उनकी विधवाओं और संतानों के लिए अलग योजनाएँ हैं।'}},
  'class':{title:{en:'Which class or course is the student in?',hi:'विद्यार्थी किस कक्षा या कोर्स में है?'},hint:{en:'Choose one.',hi:'एक चुनें।'}},
  disability:{title:{en:'Does the person have a disability certificate?',hi:'क्या व्यक्ति के पास दिव्यांगता प्रमाणपत्र है?'},hint:{en:'Choose the percentage on the certificate.',hi:'प्रमाणपत्र में दर्ज प्रतिशत चुनें।'}},
  event:{title:{en:'Has any of these happened recently, or is it coming up?',hi:'क्या इनमें से कुछ हाल में हुआ है या होने वाला है?'},hint:{en:'Choose all that apply. Schemes for other events are still listed at the end.',hi:'जो लागू हों सभी चुनें। अन्य घटनाओं की योजनाएँ अंत में फिर भी दिखेंगी।'}},
  situation:{title:{en:'Is the person in any of these situations?',hi:'क्या व्यक्ति इनमें से किसी स्थिति में है?'},hint:{en:'Choose all that apply. These schemes are shown only to those they are meant for.',hi:'जो लागू हों सभी चुनें। ये योजनाएँ केवल उन्हीं को दिखाई जाती हैं जिनके लिए बनी हैं।'}},
  residence:{title:{en:'How long has the family lived in Haryana?',hi:'परिवार कितने वर्षों से हरियाणा में रह रहा है?'},hint:{en:'Choose one.',hi:'एक चुनें।'}}
};

/* ---------------------------------------------------------------- state */
var st;
var LAST = null;                                 // the last finished set of answers, kept in memory only, so "My schemes" can reopen the list
var FIXED = ['start','results','scheme','all','help','mine'];
function isQuiz(s){ return FIXED.indexOf(s) < 0; }
function reset(){ st = { screen:'start', ans:{}, draft:null, history:[], skipped:{}, err:'', ticked:{}, more:{} }; }
reset();
var KEY = {types:'types',category:'cats',economic:'econ',income:'income',occupation:'occ',service:'service','class':'cls',disability:'dis',event:'events',situation:'situ',residence:'res'};
var SINGLE = {income:1,'class':1,disability:1,residence:1};
var BASE_TYPES = ['Individual'];                // everyone is a person: always searched, never a tick box
var SELF_TYPES = ['Individual','Household'];    // 'Myself or my family' when browsing All schemes
/* Family (Household) schemes are a tick box, never assumed: someone looking only for themselves should not get ration
   and housing schemes they did not ask about. */
var EXCLUSIVE = {GEN:1,UNK:1,none:1};

function asked(){ return st.history.filter(function(q){ return q !== 'types'; }); }
function forget(q){ if (q === 'about'){ delete st.ans.gender; delete st.ans.age; delete st.ans.about_done; delete st.ans.dis; } else delete st.ans[KEY[q]]; }
function draftFor(q){
  if (q === 'about') return { gender: st.ans.gender || null, age: st.ans.age != null ? String(st.ans.age) : '', dis: st.ans.dis || null };
  var v = st.ans[KEY[q]];
  if (q === 'types') return (v || []).filter(function(x){ return BASE_TYPES.indexOf(x) < 0; });
  return Array.isArray(v) ? v.slice() : (v || null);
}
/* ---------------------------------------------------------------- history and addresses
   Each screen is a browser history entry, so the phone's Back button moves between questions instead of
   leaving the site. Results and single schemes have addresses in the fragment (#/...), which browsers never
   send to a server: nothing a person enters leaves the phone. */
function snapshot(){ return JSON.parse(JSON.stringify({ screen: st.screen, ans: st.ans, history: st.history, skipped: st.skipped, scheme: st.scheme || null, filter: st.filter || null })); }
function b64(o){ return btoa(JSON.stringify(o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64(t){ try { return JSON.parse(atob(t.replace(/-/g, '+').replace(/_/g, '/'))); } catch (e) { return null; } }
function urlFor(){
  if (st.screen === 'start') return '#/';
  if (st.screen === 'results') return '#/results/' + b64({ a: st.ans, h: st.history, k: st.skipped });
  if (st.screen === 'scheme') return '#/scheme/' + encodeURIComponent(st.scheme);
  if (st.screen === 'all') return '#/all';
  if (st.screen === 'help' || st.screen === 'mine') return '#/' + st.screen;
  return '#/q/' + (st.history.indexOf(st.screen) + 1);
}
function remember(replace){
  var depth = (history.state && history.state.depth) || 0;
  try { history[replace ? 'replaceState' : 'pushState']({ st: snapshot(), depth: replace ? depth : depth + 1 }, '', urlFor()); } catch (e) {}
}
function restore(snap){
  st = { screen: snap.screen, ans: snap.ans || {}, history: snap.history || [], skipped: snap.skipped || {}, scheme: snap.scheme, filter: snap.filter || null, draft: null, err: '', ticked: {}, more: {} };
  if (isQuiz(st.screen)) st.draft = draftFor(st.screen);
}
function fromHash(){
  var h = location.hash, m, k = st && answered() ? st : (LAST || {});       // answers already given stay with the person as they move about
  var keep = function(o){ o.ans = k.ans; o.history = k.history; o.skipped = k.skipped; return o; };
  if ((m = /^#\/results\/([\w-]+)$/.exec(h)) && (m = unb64(m[1])) && m.a && m.h) restore({ screen: 'results', ans: m.a, history: m.h, skipped: m.k });
  else if ((m = /^#\/scheme\/([\w-]+)$/.exec(h))) restore(keep({ screen: 'scheme', scheme: decodeURIComponent(m[1]) }));
  else if (h === '#/all') restore(keep({ screen: 'all' }));
  else if (h === '#/help') restore(keep({ screen: 'help' }));
  else if (h === '#/mine') restore(keep({ screen: LAST ? 'results' : 'mine' }));
  else if (/^#\/q\/\d+$/.test(h)){ reset(); LAST = null; st.history = ['types']; st.screen = 'types'; st.draft = draftFor('types'); }   // answers are never in the address, so a link to a question starts at the first
  else reset();
}
window.addEventListener('popstate', function(e){
  var fresh = !(e.state && e.state.st);
  if (!fresh) restore(e.state.st);
  else if (/^#\//.test(location.hash) || !location.hash) fromHash();
  else return;                                         // an in-page anchor such as #elig
  closeSheet(); render(); if (fresh) remember(true); window.scrollTo(0,0);
  if (fresh){ var h1 = document.getElementById('qh'); if (h1) h1.focus({preventScroll:true}); }
});
function go(q){ st.screen = q; st.draft = draftFor(q); st.err = ''; render(); remember(); window.scrollTo(0,0); var h = document.getElementById('qh'); if (h) h.focus({preventScroll:true}); }
function commit(){
  var q = st.screen, d = st.draft;
  if (!S.length){ if (loadError){ st.err = T(W.loadFail); render(); } return; }   // the list is still on its way; the tap is simply not taken yet
  if (q === 'about'){
    if (!d.gender || !d.dis || d.dis === 'yes'){ st.err = T(W.needAnswer); return render(); }
    var a = d.age.trim() === '' ? null : parseInt(d.age, 10);
    if (a != null && (isNaN(a) || a > 120)){ st.err = T({en:'Enter an age between 0 and 120, or leave it blank.',hi:'0 से 120 के बीच आयु लिखें, या खाली छोड़ें।'}); return render(); }
    st.ans.gender = d.gender; st.ans.age = a; st.ans.about_done = true; st.ans.dis = d.dis;
  } else {
    if (q === 'types') d = BASE_TYPES.concat(d || []);
    else if (d == null || (Array.isArray(d) && !d.length)){ st.err = T(W.needAnswer); return render(); }
    st.ans[KEY[q]] = d;
  }
  var i = st.history.indexOf(q);
  st.history.slice(i + 1).forEach(forget);   // later answers may no longer apply
  st.history = st.history.slice(0, i + 1);
  var n = E.nextQuestion(S, st.ans, asked());
  st.skipped = n.skipped;
  remember(true);                            // keep this screen's answers in its history entry
  if (n.next){ st.history.push(n.next); go(n.next); }
  else { st.screen = 'results'; st.err = ''; render(); remember(); window.scrollTo(0,0); }
}
function back(){
  if (st.screen === 'results'){ go(st.history[st.history.length - 1]); return; }
  var i = st.history.indexOf(st.screen);
  if (i <= 0){ reset(); render(); return; }
  st.history = st.history.slice(0, i);
  go(st.history[i - 1]);
}
function previewAns(){
  var a = JSON.parse(JSON.stringify(st.ans)), q = st.screen, d = st.draft;
  if (q === 'about'){ if (d.gender) a.gender = d.gender; }
  else if (q === 'types') a.types = BASE_TYPES.concat(d || []);
  else if (KEY[q] && d != null && !(Array.isArray(d) && !d.length)) a[KEY[q]] = d;
  return a;
}

/* ---------------------------------------------------------------- rendering */
var app = document.getElementById('app'), bar = document.getElementById('actbar');
function optBtn(o, pressed, single, sub){
  return '<button type="button" class="opt'+(single?' single':'')+'" data-v="'+esc(o.v)+'" aria-pressed="'+(pressed?'true':'false')+'">'+
    '<span class="box" aria-hidden="true"></span><span class="t">'+esc(T(o))+(sub?'<span class="s">'+esc(sub)+'</span>':'')+'</span></button>';
}
function progress(){
  var cur = st.history.indexOf(st.screen) + 1;
  var others = asked().filter(function(q){ return q !== st.screen; });
  var total = Math.max(cur, Math.min(E.MAX_SCREENS, 1 + others.length + E.remainingEstimate(S, st.draft != null ? previewAns() : st.ans, others)));
  var t = '';
  for (var i = 1; i <= total; i++) t += '<span class="'+(i < cur ? 'done' : i === cur ? 'now' : '')+'"></span>';
  return '<p class="qcount">'+fill(T(W.qof), {a:cur, b:total})+'</p><div class="ticks" aria-hidden="true">'+t+'</div>';
}
function render(){
  if (canSpeak) try { speechSynthesis.cancel(); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = T({en:'Meri Yojana – Karnal',hi:'मेरी योजना – करनाल'});
  document.getElementById('brand-t').textContent = T(W.brand); document.getElementById('brand-s').textContent = T(W.brandSub);
  document.getElementById('tsize-t').textContent = T(W.tsize);
  var lb = document.getElementById('lang'); lb.setAttribute('title', T(W.langTo));
  lb.querySelectorAll('span').forEach(function(x){ x.className = x.getAttribute('lang') === lang ? 'on' : ''; });
  var s = st.screen, quiz = isQuiz(s);
  if (s === 'results') LAST = { ans: st.ans, history: st.history, skipped: st.skipped };
  document.body.className = quiz ? 'quiz' : 's-' + s;
  var R = { start: renderStart, results: renderResults, scheme: renderScheme, all: renderAll, help: renderHelp, mine: renderMine };
  app.innerHTML = '<div class="screen '+(quiz ? 'q' : s)+'">'+(quiz ? renderQ(s) : R[s]())+'</div>';
  renderNav(); renderFooter(); renderBar(); wire(); headerHeight();
}
/* The sticky search on All schemes sits just under the sticky header, whatever height the header has. */
function headerHeight(){ var hd = document.querySelector('header.top'); if (hd) document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px'); }
function sectorList(){ var out = []; S.forEach(function(x){ if (out.indexOf(x.sector) < 0) out.push(x.sector); }); return out.sort(); }
/* ---------------------------------------------------------------- redesigned shell: icons, cards, home
   Icons and the hero picture are the SVG files exported from the Figma file (public/img/ui). */
/* One-colour interface icons are drawn as masks, so they take the colour of the text beside them. */
var MASKED = {'ui-search':1, 'ui-chevron-right':1, 'ui-nav-home':1, 'ui-nav-search':1, 'ui-nav-mine':1, 'ui-nav-help':1};
function ico(name, size){ size = size || 24; return MASKED[name] ? '<span class="mi '+name+'" aria-hidden="true"></span>' : '<img class="ico" src="img/ui/'+name+'.svg" alt="" width="'+size+'" height="'+size+'">'; }
var NEED_ICON = {pension:'icon-pension', study:'icon-study', health:'icon-health', house:'icon-home-ration', farm:'icon-farm', loan:'icon-loan-business', jobs:'icon-jobs', event:'icon-life-events', tools:'icon-tools', legal:'icon-legal', other:'icon-other'};
var NEED_TILE = {pension:{en:'Pension / monthly money',hi:'पेंशन / हर महीने पैसा'}, study:{en:'Studies / scholarships',hi:'पढ़ाई / छात्रवृत्ति'}, health:{en:'Treatment / health',hi:'इलाज / स्वास्थ्य'},
  house:{en:'House / ration',hi:'घर / राशन'}, farm:{en:'Farming / animals',hi:'खेती / पशुपालन'}, loan:{en:'Loan / own business',hi:'लोन / अपना काम'}, jobs:{en:'Jobs / skills',hi:'नौकरी / कौशल'},
  event:{en:'Marriage, birth, death',hi:'शादी, जन्म, मृत्यु'}, tools:{en:'Tools / aids',hi:'औज़ार / उपकरण'}, legal:{en:'Legal help',hi:'कानूनी मदद'}, other:{en:'Other schemes',hi:'बाक़ी योजनाएँ'}};
/* A picture for a need: the Canva illustration where one was made, else the need's own icon on the same tile. */
function art(k, photo){
  if (photo !== false && PIC_HAVE[k]) return '<span class="art"><img src="img/'+k+'.webp" alt="" width="480" height="480" decoding="async"></span>';
  return '<span class="art sym"><img src="img/ui/'+NEED_ICON[k]+'.svg" alt="" width="48" height="48" decoding="async"></span>';
}
/* The pension picture is an elderly couple, so only old-age schemes use it; other monthly-money schemes get the icon. */
function schemeArt(s){ var k = primaryNeed(s); return art(k, !(k === 'pension' && !(s.age_min >= 50))); }
function needCount(k){ return S.filter(function(s){ return hasNeed(s, k); }).length; }
function needTiles(){
  return NEED.map(function(n){
    return '<li><button type="button" class="tile" data-need="'+n[0]+'">'+ico(NEED_ICON[n[0]], 40)+'<span class="nm">'+esc(T(NEED_TILE[n[0]] || n[1]))+'</span>'+
      '<span class="n">'+esc(S.length ? fill(T(W.tileN), {n: needCount(n[0])}) : T(W.tileGo))+'</span></button></li>'; }).join('');
}
/* "Who are you?": each chip is a plain test on the scheme record. Picking several shows schemes for any of them. */
function occHas(s, list){ return (s.occ || []).some(function(o){ return list.indexOf(o) >= 0; }); }
var PERSONA = [
  ['farmer', {en:'Farmer',hi:'किसान'}, function(s){ return s.btype === 'Farmer' || occHas(s, ['farmer','livestock','fish','dairy_coop','tree_owner']); }],
  ['student', {en:'Student',hi:'विद्यार्थी'}, function(s){ return s.btype === 'Student'; }],
  ['woman', {en:'Woman',hi:'महिला'}, function(s){ return s.gender === 'F'; }],
  ['senior', {en:'Senior (60+)',hi:'बुज़ुर्ग (60+)'}, function(s){ return s.age_min >= 60; }],
  ['disabled', {en:'Person with disability',hi:'दिव्यांग'}, function(s){ return s.dis_min != null || /disab|divyang|handicap/i.test(s.name); }],
  ['worker', {en:'Worker',hi:'मज़दूर'}, function(s){ return s.btype === 'Worker' || occHas(s, ['bocw','hlwb','unorganised','safai']); }],
  ['jobseeker', {en:'Looking for work',hi:'नौकरी ढूँढ रहे'}, function(s){ return occHas(s, ['jobseeker']) || (s.special || []).indexOf('unemployed') >= 0 || primaryNeed(s) === 'jobs'; }]
];
function personaName(k){ var p = PERSONA.filter(function(x){ return x[0] === k; })[0]; return p ? T(p[1]) : k; }
function fitsWho(s, who){ return !who || !who.length || PERSONA.some(function(p){ return who.indexOf(p[0]) >= 0 && p[2](s); }); }
function whoChips(who){ return PERSONA.map(function(p){ return '<button type="button" class="chip" data-who="'+p[0]+'" aria-pressed="'+(who.indexOf(p[0]) >= 0 ? 'true' : 'false')+'">'+esc(T(p[1]))+'</button>'; }).join(''); }
function whoGo(who){
  if (!who.length || !S.length) return '';
  var n = S.filter(function(s){ return fitsWho(s, who); }).length;
  return '<button type="button" class="btn brand wide" id="b-who">'+esc(fill(T(W.whoGo), {n: n}))+'</button>';
}
/* Who runs the scheme and how it reaches a person: the two tags on every card. A shared scheme carries both badges. */
function lvlBadges(s){
  return (s.lvl === 'C' || s.lvl === 'CS' ? '<span class="badge c">'+esc(T(W.lvC))+'</span>' : '') + (s.lvl === 'S' || s.lvl === 'CS' ? '<span class="badge s">'+esc(T(W.lvS))+'</span>' : '');
}
function howTag(s){ var k = howOf(s); return k ? '<span class="tag">'+esc(T(k === 'auto' ? W.tagAuto : W.tagCsc))+'</span>' : ''; }
/* One money format on every card: "₹3,200 हर महीने". A line that starts with an amount and its period is cut to
   just that; anywhere else the amount is kept in its sentence and only the wording of the period is made the same.
   Nothing is worked out or converted: the figures are the record's own. */
var AMT = '₹[\\d,]+(?:\\.\\d+)?(?:\\s*(?:लाख|करोड़|हज़ार|हजार|lakh|crore|thousand))?';
var RX_M = '(?:प्रति\\s*माह|प्रतिमाह|प्रति\\s*महीना|प्रति\\s*महीने|हर\\s*महीने|हर\\s*माह|\\/\\s*माह|\\/\\s*महीना|per\\s+month|a\\s+month|every\\s+month|p\\.m\\.|\\/\\s*month|\\/\\s*mo\\b)';
var RX_Y = '(?:प्रति\\s*वर्ष|प्रतिवर्ष|प्रति\\s*साल|हर\\s*साल|हर\\s*वर्ष|\\/\\s*वर्ष|\\/\\s*साल|per\\s+year|per\\s+annum|a\\s+year|every\\s+year|p\\.a\\.|\\/\\s*year|\\/\\s*yr\\b)';
function rupees(t){
  return t.replace(/(^|[^A-Za-zऀ-ॿ])(?:Rs\.?|INR|रु\.?|रुपये)\s*(\d[\d,]*)/g, function(_, pre, n){
    var v = Number(n.replace(/,/g, '')); return pre + '₹' + (isFinite(v) ? v.toLocaleString('en-IN') : n); }).replace(/₹\s+(?=\d)/g, '₹');
}
function moneyLine(s){
  var t = rupees(benefitLine(s).replace(/[\s,;(]*(?:या|or|और|and)?\s*(?:Rs\.?|INR|रु\.?|₹)\s*…$/, '…')), M = T(W.perM), Y = T(W.perY);
  var m = new RegExp('^(' + AMT + ')\\s*(?:(' + RX_M + ')|(' + RX_Y + '))\\s*(.*)$', 'i').exec(t);
  if (m && (!m[4] || /^[(।.;]/.test(m[4]))) return m[1] + ' ' + (m[2] ? M : Y);
  return t.replace(new RegExp('(' + AMT + ')\\s*' + RX_M, 'gi'), function(_, a){ return a + ' ' + M; })
          .replace(new RegExp('(' + AMT + ')\\s*' + RX_Y, 'gi'), function(_, a){ return a + ' ' + Y; });
}
function shortName(s){ return lang === 'hi' && s.name_hi ? s.name_hi : splitName(s.name).head; }
function scard(s, extra){
  var tags = lvlBadges(s) + howTag(s), ben = s.benefit_short ? moneyLine(s) : '';
  return '<a class="scard" href="#/scheme/'+esc(s.id)+'" id="s-'+esc(s.id)+'"><span class="body">'+(tags ? '<span class="tags">'+tags+'</span>' : '')+
    '<b class="t">'+esc(shortName(s))+'</b>'+(ben ? '<span class="ben">'+esc(ben)+'</span>' : '')+
    '<span class="dept">'+esc(H(s.dept))+'</span>'+(extra || '')+'</span>'+ico('ui-chevron-right')+'</a>';
}
function byId(id){ return S.filter(function(x){ return x.id === id; })[0]; }
/* Three well-known schemes on the home page. The site records no visits, so this is a fixed, named list. */
var MAJOR = ['SEWA-001', 'AGR-010', 'HLTH-005'];
function noticeLine(){
  var m = DATA.meta, h = '';
  if (updatedSince && m.built) h += '<span class="updated">'+esc(fill(T(W.updated), {d: m.built.split(' ')[0]}))+'</span>';
  if (loadError) h += '<span class="err" role="alert">'+esc(T(W.loadFail))+'</span>';
  return h;
}
function quizLink(cls, label){ return '<a class="btn '+cls+'" href="#/q/1" data-quiz>'+esc(T(label || W.quiz))+'</a>'; }
function renderStart(){
  var m = DATA.meta, ready = S.length > 0, built = m.built ? m.built.split(' ')[0] : '03-12-2026', who = st.who || (st.who = []);
  var h = '<section class="hero"><h1 id="qh" tabindex="-1">'+esc(T(W.heroH))+'</h1>'+
    '<p class="sub">'+esc(fill(T(W.heroSub), {n: ready ? S.length : (m.schemes || 398), d: ready ? sectorList().length : 23}))+'</p>'+
    '<form class="hsearch" id="hsearch" role="search" action="#/all"><label for="hq">'+esc(T(W.searchL))+'</label>'+
    '<div class="sbar">'+ico('ui-search')+'<input id="hq" type="search" placeholder="'+esc(T(W.searchPh))+'" autocomplete="off" enterkeyhint="search"></div></form>'+
    '<a class="btn primary wide" href="#/q/1" id="b-quiz" data-quiz>'+esc(T(W.quiz))+'</a>'+'<p class="note">'+esc(fill(T(W.quizNote), {n: E.MAX_SCREENS}))+'</p>'+
    '<img class="hero-art" src="img/ui/hero.svg" alt="" width="358" height="224"></section>';
  var notice = noticeLine(); if (notice) h += '<p class="notice" id="notice">'+notice+'</p>';
  h += '<section class="sect"><h2>'+esc(T(W.needH))+'</h2><p class="small">'+esc(T(W.needSub))+'</p><ul class="tiles" id="menu-needs">'+needTiles()+'</ul>'+
    '<a class="btn wide" href="#/all" id="b-all">'+esc(fill(T(W.allBtn), {n: ready ? S.length : (m.schemes || 398)}))+'</a></section>';
  h += '<div class="duo"><section class="sect"><h2>'+esc(T(W.whoAre))+'</h2><p class="small">'+esc(T(W.whoSub))+'</p><div class="chips" id="who">'+whoChips(who)+'</div><div id="who-go">'+whoGo(who)+'</div></section>';
  if (ready) h += '<section class="sect"><h2>'+esc(T(W.popH))+'</h2><div class="cards">'+MAJOR.map(byId).filter(Boolean).map(function(s){ return scard(s); }).join('')+'</div></section>';
  h += '</div><section class="trust"><p><b>'+esc(T(W.trust1))+'</b></p><p>'+esc(fill(T(W.trust2), {d: built}))+'</p><p>'+esc(T(W.trust3))+'</p></section>';
  return h;
}
/* Help: how the site works, where to get help with a form, and what the site does with answers (nothing). */
function renderHelp(){
  var h = '<h1 class="pg" id="qh" tabindex="-1">'+esc(T(W.helpH))+'</h1>';
  h += '<section class="panel"><h2>'+esc(T(W.homeHowH))+'</h2><p>'+esc(T(W.howL))+'</p><ol class="steps">'+
    [['s1h','s1p'],['s2h','s2p'],['s3h','s3p']].map(function(x){ return '<li><b>'+esc(T(W[x[0]]))+'</b><span>'+esc(T(W[x[1]]))+'</span></li>'; }).join('')+'</ol>'+quizLink('primary wide')+'</section>';
  h += '<section class="panel"><h2>'+esc(T(W.helpApplyH))+'</h2><p>'+esc(T(W.stepOnlineNoLink))+'</p><p><a class="xlink" href="https://saralharyana.gov.in" target="_blank" rel="noopener">saralharyana.gov.in ↗</a></p></section>';
  h += '<section class="panel"><h2>'+esc(T(W.aboutH))+'</h2><h3>'+esc(T(W.a1h))+'</h3><p>'+esc(T(W.a1p))+'</p><h3>'+esc(T(W.a2h))+'</h3><p>'+esc(T(W.a2p))+'</p></section>';
  h += '<section class="panel"><h2>'+esc(T(W.helpLinksH))+'</h2><ul class="xlinks"><li><a class="xlink" href="https://haryana.gov.in" target="_blank" rel="noopener">haryana.gov.in ↗</a></li>'+
    '<li><a class="xlink" href="https://india.gov.in" target="_blank" rel="noopener">india.gov.in ↗</a></li><li><a class="xlink" href="https://www.myscheme.gov.in" target="_blank" rel="noopener">myscheme.gov.in ↗</a></li></ul></section>';
  return h + '<p class="foot">'+esc(T(W.foot))+(DATA.meta.built ? '<br>'+esc(fill(T(W.dataLine), {d: DATA.meta.built.split(' ')[0], n: DATA.meta.schemes})) : '')+'</p>';
}
/* "My schemes" before the questions have been answered. */
function renderMine(){
  return '<h1 class="pg" id="qh" tabindex="-1">'+esc(T(W.navMine))+'</h1><section class="panel"><p>'+esc(T(W.mineEmpty))+'</p>'+quizLink('primary wide')+'<p class="small">'+esc(T(W.mineNote))+'</p></section>';
}
function renderFooter(){
  document.getElementById('ftr').innerHTML = '<div class="in"><p>'+esc(T(W.ftLegal))+'</p><ul><li><a href="#/help">'+esc(T(W.navHelp))+'</a></li>'+
    '<li><a href="https://saralharyana.gov.in" target="_blank" rel="noopener">saralharyana.gov.in</a></li><li><a href="https://haryana.gov.in" target="_blank" rel="noopener">haryana.gov.in</a></li>'+
    '<li><a href="https://india.gov.in" target="_blank" rel="noopener">india.gov.in</a></li></ul></div>';
}
/* Bottom navigation on phones; the same four places as tabs in the header on wide screens. */
var NAV = [['#/', 'navHome', 'ui-nav-home', ['start']], ['#/all', 'navSearch', 'ui-nav-search', ['all', 'scheme']], ['#/mine', 'navMine', 'ui-nav-mine', ['results', 'mine']], ['#/help', 'navHelp', 'ui-nav-help', ['help']]];
function renderNav(){
  var s = st.screen;
  document.getElementById('bnav').innerHTML = NAV.map(function(n){ var on = n[3].indexOf(s) >= 0;
    return '<a class="navi" href="'+n[0]+'"'+(on ? ' aria-current="page"' : '')+'>'+ico(n[2])+'<span>'+esc(T(W[n[1]]))+'</span></a>'; }).join('');
  document.getElementById('tabs').innerHTML = NAV.map(function(n){ return '<a href="'+n[0]+'"'+(n[3].indexOf(s) >= 0 ? ' aria-current="page"' : '')+'>'+esc(T(n[1] === 'navSearch' ? W.allCrumb : W[n[1]]))+'</a>'; }).join('');
}
var COMMON = { occupation:['farmer','bocw','unorganised','livestock','jobseeker','entrepreneur'],
  situation:['widow','unemployed','child_care','widower','family_planning','victim'] };
function folded(q, opts, isOn){
  var none = optBtn({v:'none', en:W.none.en, hi:W.none.hi}, isOn('none'));
  var top = opts.filter(function(o){ return COMMON[q].indexOf(o.v) >= 0 || isOn(o.v); });
  var rest = opts.filter(function(o){ return top.indexOf(o) < 0; });
  if (st.more[q] || opts.length <= 7 || top.length < 3 || rest.length < 3) return opts.map(function(o){ return optBtn(o, isOn(o.v)); }).join('') + none;
  var eg = rest.slice(0, 3).map(function(o){ return T(o).split(/ \(|,/)[0]; }).join(', ');
  return top.map(function(o){ return optBtn(o, isOn(o.v)); }).join('') +
    '<button type="button" class="morebtn" data-more="'+q+'">'+esc(fill(T(W.moreOpts), {n: rest.length, e: eg}))+'</button>' + none;
}
function renderQ(q){
  var d = st.draft, qp = PIC_Q[q] || ['', ''];
  var h = progress() + '<div class="qtop">'+pic(qp[0], qp[1])+'<h1 class="q" id="qh" tabindex="-1">'+esc(T(Q[q].title))+'</h1><p class="hint">'+esc(T(Q[q].hint))+'</p>' + sayBtn() + '</div>';
  function list(arr, isOn, single){ return arr.map(function(o){ return optBtn(o, isOn(o.v), single); }).join(''); }
  function inArr(v){ return d && d.indexOf && d.indexOf(v) >= 0; }
  function eq(v){ return d === v; }
  if (q === 'types') h += '<p class="always"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3"/></svg><span>'+esc(T(W.typesIn))+'</span></p>'+
    '<div class="opts">' + TYPES.filter(function(o){ return BASE_TYPES.indexOf(o.v) < 0; }).map(function(o){ return optBtn(o, inArr(o.v), false, lang === 'hi' ? o.shi : o.sen); }).join('') + '</div>';
  else if (q === 'about'){
    var G = [{v:'F',en:'Female',hi:'महिला'},{v:'M',en:'Male',hi:'पुरुष'},{v:'T',en:'Transgender',hi:'ट्रांसजेंडर'}];
    h += '<div class="field"><label id="gl">'+esc(T({en:'Gender',hi:'लिंग'}))+'</label><div class="opts" role="group" aria-labelledby="gl">'+
      list(G, function(v){ return d.gender === v; }, true)+'</div></div>'+
      '<div class="field"><label for="age">'+esc(T({en:'Age in years (leave blank if not sure)',hi:'आयु वर्षों में (पक्का न हो तो खाली छोड़ें)'}))+'</label>'+
      '<div class="age"><button type="button" data-age="-1" aria-label="−1">−</button><input id="age" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" value="'+esc(d.age)+'">'+
      '<button type="button" data-age="1" aria-label="+1">+</button></div></div>';
    var yn = [{v:'no',en:'No',hi:'नहीं'},{v:'yes',en:'Yes',hi:'हाँ'}];
    h += '<div class="field"><label id="dl">'+esc(T(Q.disability.title))+'</label><div class="opts grid" role="group" aria-labelledby="dl">'+
      yn.map(function(o){ return '<button type="button" class="opt single" data-dis="'+o.v+'" aria-pressed="'+((o.v === 'no' ? d.dis === 'none' : (d.dis && d.dis !== 'none')) ? 'true' : 'false')+'"><span class="box" aria-hidden="true"></span><span class="t">'+esc(T(o))+'</span></button>'; }).join('')+'</div>';
    if (d.dis && d.dis !== 'none') h += '<p class="hint sub">'+esc(T(Q.disability.hint))+'</p><div class="opts">'+
      list(DIS.filter(function(o){ return o.v !== 'none'; }), function(v){ return d.dis === v; }, true)+'</div>';
    h += '</div>';
  }
  else if (q === 'category') h += '<div class="opts">' + list(CATS, inArr) + '</div>';
  else if (q === 'economic') h += '<div class="opts">' + list(ECONS, inArr) + '</div>';
  else if (q === 'service'){
    var so = E.serviceOptions(E.candidates(S, st.ans)).filter(function(k){ return OCC[k]; }).map(function(k){ return {v:k, en:OCC[k].en, hi:OCC[k].hi}; });
    so.push({v:'none', en:W.none.en, hi:W.none.hi});
    h += '<div class="opts">' + list(so, inArr) + '</div>';
  }
  else if (q === 'situation'){
    var si = E.situationOptions(E.candidates(S, st.ans)).filter(function(k){ return SIT_SPECIAL[k]; }).map(function(k){ return {v:k,en:SIT_SPECIAL[k].en,hi:SIT_SPECIAL[k].hi}; });
    h += '<div class="opts">' + folded(q, si, inArr) + '</div>';
  }
  else if (q === 'income') h += '<div class="opts">' + list(INCOME, eq, true) + '</div>';
  else if (q === 'occupation'){
    var opts = E.occOptions(E.candidates(S, st.ans)).filter(function(k){ return OCC[k]; }).map(function(k){ return {v:k, en:OCC[k].en, hi:OCC[k].hi}; });
    h += '<div class="opts">' + folded(q, opts, inArr) + '</div>';
  }
  else if (q === 'class') h += '<div class="opts grid">' + list(CLASSES, eq, true) + '</div>';
  else if (q === 'disability') h += '<div class="opts">' + list(DIS, eq, true) + '</div>';
  else if (q === 'event'){
    var a = E.eventOptions(E.candidates(S, st.ans)).filter(function(k){ return SIT_EVENTS[k]; }).map(function(k){ return {v:k,en:SIT_EVENTS[k].en,hi:SIT_EVENTS[k].hi}; });
    a.push({v:'none', en:W.none.en, hi:W.none.hi});
    h += '<div class="opts">' + list(a, inArr) + '</div>';
  }
  else if (q === 'residence') h += '<div class="opts">' + list(RES, eq, true) + '</div>';
  return h + '<p class="err" role="alert">'+esc(st.err)+'</p>';
}
/* ---------------------------------------------------------------- read aloud (Web Speech API; never blocks the page)
   The button reads the question and its options, or the card's title, benefit and next step. */
var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
var SPK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
function sayText(btn, on){ return btn.id === 'b-say' ? esc(T(on ? W.stopB : W.listenB)) : SPK+' '+esc(T(on ? W.stopListen : W.listen)); }
function sayBtn(){ return canSpeak ? '<button type="button" class="say" aria-pressed="false">'+SPK+' '+esc(T(W.listen))+'</button>' : ''; }
function voiceFor(){
  var want = lang === 'hi' ? /^hi/i : /^en[-_]in/i, vs = speechSynthesis.getVoices();
  return vs.filter(function(v){ return want.test(v.lang); })[0] || (lang === 'en' ? vs.filter(function(v){ return /^en/i.test(v.lang); })[0] : null);
}
function textToSay(btn){
  var sp = btn.closest('.sp') || (btn.id === 'b-say' && app.querySelector('.sp'));
  if (sp){ return [sp.querySelector('.sp-t'), sp.querySelector('.amt'), sp.querySelector('.verdict'), sp.querySelector('.conds'), sp.querySelector('.steps'),
    sp.querySelector('.doclist') ? { textContent: T(W.docsH) + ': ' + sp.querySelector('.doclist').textContent } : null]
    .filter(Boolean).map(function(e){ return e.textContent; }).join('. '); }
  var card = btn.closest('.card');
  if (card){ return [card.querySelector('.ttl'), card.querySelector('.ben'), card.querySelector('.why'), card.querySelector('.next')]
    .filter(Boolean).map(function(e){ return e.textContent; }).join('. '); }
  var parts = [document.getElementById('qh'), app.querySelector('.hint')].filter(Boolean).map(function(e){ return e.textContent; });
  app.querySelectorAll('.opt .t, .field label').forEach(function(e){ parts.push(e.textContent); });
  return parts.join('. ');
}
function speak(btn){
  if (btn.getAttribute('aria-pressed') === 'true'){ speechSynthesis.cancel(); return; }
  var vs = speechSynthesis.getVoices(), v = voiceFor();
  if (vs.length && !v){ btn.insertAdjacentHTML('afterend', '<span class="meta"> '+esc(T(W.noVoice))+'</span>'); btn.disabled = true; return; }
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(textToSay(btn).replace(/\s+/g, ' ').slice(0, 1500));
  u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'; if (v) u.voice = v; u.rate = 0.9;
  document.querySelectorAll('#app .say, #actbar .say').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); b.innerHTML = sayText(b, false); });
  btn.setAttribute('aria-pressed', 'true'); btn.innerHTML = sayText(btn, true);
  u.onend = u.onerror = function(){ btn.setAttribute('aria-pressed', 'false'); btn.innerHTML = sayText(btn, false); };
  try { speechSynthesis.speak(u); } catch (e) { u.onend(); }
}
function sectorName(sec){ return lang === 'hi' && SECTOR[sec] ? SECTOR[sec] : sec; }
/* Long English names are "Short name – explanation" or "Short name (detail)": show the short part as the title. */
function splitName(n){
  if (n.length <= 60) return { head: n, tail: '' };
  var m = /^(.{12,70}?)(?: – | \(| - )(.+)$/.exec(n);
  return m ? { head: m[1], tail: n.slice(m[1].length).replace(/^[\s–-]+/, '') } : { head: n, tail: '' };
}
/* First sentence of the recorded benefit, as the one line a person reads first. */
function benefitLine(s){
  var b = ((lang === 'hi' && s.benefit_short_hi) || s.benefit_short || '').replace(/^[•\-\s]+/, '');
  var m = /[।.;]\s+[A-Z₹•\u0900-\u097F]/.exec(b), first = m ? b.slice(0, m.index + 1) : b;   // no lookbehind: older phone browsers
  var open = first.lastIndexOf('('); if (open > 6 && first.indexOf(')', open) < 0) first = first.slice(0, open);   // no half-open bracket
  first = first.replace(/[\s;,:–-]+$/, '');
  if (first.length > 150){ var cut = first.lastIndexOf(' ', 140); first = first.slice(0, cut > 60 ? cut : 140) + '…'; }
  return first;
}
/* One plain next step from the recorded mode, link and nodal officer. Nothing here is invented:
   the mode decides the wording, the link and the office come from the record. */
function host(u){ var m = /^https?:\/\/(?:www\.)?([^\/?#]+)/i.exec(u || ''); return m ? m[1] : u; }
function nextStep(s){ return '<div class="next"><b>'+esc(T(W.stepH))+'</b>'+stepOne(s)+'</div>'; }
function stepOne(s){
  var m = s.mode || '', h = '';
  if (/pro-active/i.test(m)) h += esc(T(W.stepAuto)) + ' ' + esc(H(s.nodal));
  else if (/bank|post office/i.test(m) && !/online/i.test(m)) h += esc(T(W.stepBank)) + (s.link ? '<br><a class="go" href="'+esc(s.link)+'" target="_blank" rel="noopener"><span class="host">'+esc(host(s.link))+'</span></a>' : '');
  else if (/online|portal|app|saral|udid|mfmb|tracking/i.test(m)){
    h += s.link ? '<a class="go" href="'+esc(s.link)+'" target="_blank" rel="noopener">'+esc(T(W.stepOnline))+': <span class="host">'+esc(host(s.link))+'</span></a>' : esc(T(W.stepOnlineNoLink));
    if (/csc|saral/i.test(m) || !s.link) h += '<br>'+esc(T(W.stepCsc));
    else h += '<br>'+esc(T(W.stepCsc));
  }
  else if (/school|institutional|mis|cluster|hsrlm|test/i.test(m)) h += esc(T(W.stepSchool)) + ' ' + esc(H(s.nodal));
  else h += esc(T(W.stepOffice)) + ' ' + esc(H(s.nodal));
  return h;
}
/* "Verified online Dec-2026": the month comes from the date in the sheet's verification column. */
var TIER = {1:{en:"Deputy Commissioner's establishment (DC / ADC / SDM / CEO DRDA / DDPO / DRO)",hi:'उपायुक्त कार्यालय (DC / ADC / SDM / CEO DRDA / DDPO / DRO)'},
  2:{en:'District office of the department',hi:'विभाग का ज़िला कार्यालय'},
  3:{en:'District unit of a corporation, bank or board',hi:'निगम, बैंक या बोर्ड की ज़िला इकाई'}};
var MONTHS = {en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  hi:['जन.','फ़र.','मार्च','अप्रैल','मई','जून','जुलाई','अग.','सितं.','अक्टू.','नवं.','दिसं.']};
function verifiedText(s){
  var m = /\b\d\d-(\d\d)-(\d{4})\b/.exec(s.verif_raw || '');
  return T(W.verified) + (m && MONTHS[lang][m[1]-1] ? ' ' + MONTHS[lang][m[1]-1] + (lang === 'hi' ? ' ' : '-') + m[2] : '');
}
function nameOf(s){ return lang === 'hi' && s.name_hi ? s.name_hi : s.name; }
function card(x, kind){
  var s = x.scheme, ev = x.ev, en = splitName(s.name);
  var title = lang === 'hi' ? s.name_hi : en.head, alt = lang === 'hi' ? en.head + (en.tail ? ' – ' + en.tail : '') : (en.tail ? en.tail : s.name_hi);
  var h = '<article class="card '+kind+'" id="s-'+esc(s.id)+'">', tags = lvlBadges(s) + howTag(s);
  if (tags) h += '<p class="tags">'+tags+'</p>';
  h += '<h4 class="ttl">'+esc(title)+'</h4>'+(alt?'<p class="alt" lang="'+(lang === 'hi' ? 'en' : 'hi')+'">'+esc(alt)+'</p>':'');
  h += '<span class="stamp'+(s.verified?'':' pending')+'">'+esc(s.verified ? verifiedText(s) : T(W.pending))+'</span>';
  if (s.benefit_short) h += '<p class="ben">'+esc(moneyLine(s))+'</p>';
  if (s.note) h += '<p class="note">'+esc(lang === 'hi' && s.note_hi ? s.note_hi : H(s.note))+'</p>';
  else if (/window closed|dormant/i.test(s.verif_raw || '')) h += '<p class="note">'+esc(T(W.closedNow))+'</p>';
  h += sayBtn();
  if (ev.window) h += '<span class="window">'+esc(fill(T(W.applyWithin), {w: H(ev.window)}))+'</span>';
  var ms = (ev.slabs || []).filter(function(z){ return z.match; });
  if (ms.length && ms.length < ev.slabs.length) h += '<ul class="slabs">'+ms.map(function(z){ return slabLine(s, z); }).join('')+'</ul>';
  if (kind !== 'elig' && ev.reasons.length) h += '<div class="why">'+(kind === 'cond' ? '<p><b>'+esc(T(W.unless))+'</b></p>' : '')+ev.reasons.map(function(r){ return '<p>'+reasonText(r, s)+'</p>'; }).join('')+'</div>';
  if (kind !== 'life') h += nextStep(s);
  if (s.nodal) h += '<p class="contact"><b>'+esc(T(W.contact))+'</b> '+esc(H(s.nodal))+'</p>';
  if (s.tier && TIER[s.tier]) h += '<p class="contact"><b>'+esc(T(W.handled))+'</b> '+esc(T(TIER[s.tier]))+'</p>';
  return h + '<details data-det="'+esc(s.id)+'"><summary>'+esc(T(W.more))+'</summary><div class="det"></div></details></article>';
}
function slabLine(s, z){
  var o = (s.slabs || []).filter(function(y){ return y.id === z.id; })[0] || z, hi = lang === 'hi';
  var b = (hi && o.benefit_hi) || z.benefit;
  return '<li class="'+(z.match ? 'm' : '')+'">'+esc((hi && o.label_hi) || z.label)+(b ? ' – '+esc(b) : '')+'</li>';
}
/* The long text behind each card (benefit in full, steps, documents, rules) is a separate download per language,
   fetched once and filled in when a card is opened. text-hi.json carries the English for any field not yet translated. */
var TXT = {}, TXT_STATE = {};
function loadText(){
  var l = lang; if (TXT_STATE[l] === 'ok' || TXT_STATE[l] === 'wait') return;
  TXT_STATE[l] = 'wait';
  var get = function(f){ return fetch(f).then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }); };
  get('text-' + l + '.json').then(function(d){ TXT[l] = d; TXT_STATE[l] = 'ok'; fillDetails(); }).catch(function(){ TXT_STATE[l] = 'fail'; fillDetails(); });
}
function detHTML(s){
  var st8 = TXT_STATE[lang];
  if (st8 !== 'ok') return '<p class="meta"'+(st8 === 'fail' ? ' role="alert"' : '')+'>'+esc(T(st8 === 'fail' ? W.textFail : W.loading))+'</p>';
  var x = TXT[lang][s.id] || {}, any = lang === 'hi' && ['benefit','how','docs','elig_text'].some(function(k){ return x[k] && (x.en || []).indexOf(k) < 0; });
  function f(k){ return x[k]; }
  var ben = f('benefit'), how = f('how'), docs = f('docs'), rules = f('elig_text'), h = '';
  var ev = E.evaluate(s, st.screen === 'results' ? st.ans : {}, st.screen === 'results' ? st.skipped : {});
  if (any && W.hiNote[lang]) h += '<p class="meta">'+esc(W.hiNote[lang])+'</p>';
  if (ben) h += '<h5>'+esc(T(W.benH))+'</h5><p>'+esc(ben)+'</p>';
  if (s.slabs && s.slabs.length) h += '<h5>'+esc(T(W.slabH))+'</h5><ul class="slabs">'+ev.slabs.map(function(z){ return slabLine(s, z); }).join('')+'</ul>';
  if (how) h += '<h5>'+esc(T(W.howH))+'</h5><p>'+esc(how)+'</p>';
  if (s.mode) h += '<h5>'+esc(T(W.modeH))+'</h5><p>'+esc(H(s.mode))+'</p>';
  if (s.link) h += '<h5>'+esc(T(W.linkH))+'</h5><p><a href="'+esc(s.link)+'" target="_blank" rel="noopener">'+esc(s.link.replace(/^https?:\/\//,''))+'</a></p>';
  if (docs && docs.length) h += '<h5>'+esc(T(W.docsList))+'</h5><ul>'+docs.map(function(d){ return '<li>'+esc(d)+'</li>'; }).join('')+'</ul>';
  if (rules) h += '<h5>'+esc(T(W.rulesH))+'</h5><p>'+esc(rules)+'</p>';
  return h + '<p class="meta">'+esc(s.id)+' | '+esc(H(s.dept))+'</p>'+(st.screen === 'scheme' ? '' : '<a class="plink" href="#/scheme/'+esc(s.id)+'">'+esc(T(s.dx ? W.fullLink : W.linkThis))+' ↗</a>');
}
function fillDetails(){
  app.querySelectorAll('details[data-det][open]').forEach(function(d){
    var box = d.querySelector('.det'), id = d.getAttribute('data-det');
    if (box.getAttribute('data-ok') === lang) return;
    var s = S.filter(function(x){ return x.id === id; })[0]; if (!s) return;
    box.innerHTML = detHTML(s);
    if (TXT_STATE[lang] === 'ok') box.setAttribute('data-ok', lang); else if (TXT_STATE[lang] !== 'wait') loadText();
  });
}
/* Most specific to the person first; verified before unverified; then by id for a stable order. */
function bySpecificity(list){
  return list.slice().sort(function(a, b){
    return E.specificity(b.scheme) - E.specificity(a.scheme) || (b.scheme.verified ? 1 : 0) - (a.scheme.verified ? 1 : 0) || (a.scheme.id < b.scheme.id ? -1 : 1);
  });
}
/* A "check" scheme whose only open point is an exclusion the person can judge for themselves. */
function exclusionOnly(x){ return x.ev.reasons.length > 0 && x.ev.reasons.every(function(r){ return r.key === 'exclusion' || r.key === 'cat_note'; }); }
function groupBy(list, keyOf, nameOf_){
  var groups = {}, order = [];
  list.forEach(function(x){ var k = keyOf(x); if (!groups[k]){ groups[k] = []; order.push(k); } groups[k].push(x); });
  return { order: order, groups: groups, name: nameOf_ };
}
function renderGroups(g, kind){
  return g.order.map(function(k){ return '<h3 class="sector">'+esc(g.name(k))+' ('+g.groups[k].length+')</h3>'+g.groups[k].map(function(x){ return card(x, kind || (x.ev.status === 'eligible' ? 'elig' : 'cond')); }).join(''); }).join('');
}
/* A long list folds by need ("Pension", "Studies"…), each closed until tapped. A short list, or a group of one or
   two, is not worth a tap: up to 10 schemes stay one flat list, and groups under 3 join "Other schemes". */
function foldByNeed(list, kind){
  var all = bySpecificity(list);
  function cards(a){ return a.map(function(x){ return card(x, kind || (x.ev.status === 'eligible' ? 'elig' : 'cond')); }).join(''); }
  function fold(name, a){ return '<details class="grp"><summary><span>'+esc(name)+'</span><span class="n">'+a.length+'</span></summary>'+cards(a)+'</details>'; }
  if (all.length <= 10) return cards(all);
  var g = groupBy(all, primaryNeed, needName), small = [], h = '';
  g.order.forEach(function(k){ if (g.groups[k].length >= 3) h += fold(needName(k), g.groups[k]); else small = small.concat(g.groups[k]); });
  if (small.length) h += h && small.length >= 3 ? fold(T(W.otherSchemes), small) : cards(small);
  return h;
}
/* Headed groups by need, in the order their most specific scheme appears, so the person's own need leads. */
function byNeed(list, kind){ return renderGroups(groupBy(bySpecificity(list), primaryNeed, needName), kind); }
/* Life-event schemes grouped by the event that would make them apply. */
function byEvent(list){
  var g = groupBy(bySpecificity(list), function(x){ return E.hardEvents(x.scheme)[0] || 'other'; },
    function(k){ var o = SIT_EVENTS[k] || SIT_SPECIAL[k]; return fill(T(W.onEvent), {e: o ? T(o) : T(W.none)}); });
  return renderGroups(g, 'life');
}
/* ---------------------------------------------------------------- browse and search
   Spelling-tolerant: Latin text keeps only consonants after the first letter of each word ("yojna" and "yojana"
   both become "yjn"); Devanagari keeps the consonant skeleton (vowel signs, nukta and nasal marks dropped). */
function skel(t){
  return String(t || '').toLowerCase()
    .replace(/[\u0928\u092E]\u094D/g, '')                                   // न्/म् before a consonant ~ anusvara
    .replace(/[\u093C\u0901-\u0903\u093E-\u094D\u0951-\u0954\u0962\u0963]/g, '')
    .replace(/[^a-z0-9\u0900-\u097F\s]/g, ' ').replace(/w/g, 'v')
    .replace(/\b([a-z])[aeiou]*([a-z]*)/g, function(_, f, rest){ return f + rest.replace(/[aeiouhy]/g, ''); })
    .replace(/(.)\1+/g, '$1').replace(/\s+/g, ' ').trim();
}
var INDEX = null;
function index(){
  if (!INDEX) INDEX = S.map(function(s){ return { s: s, t: ' ' + skel([s.name, s.name_hi, s.sector, sectorName(s.sector), s.dept, s.benefit_short, s.benefit_short_hi, s.nodal, DATA.hi && DATA.hi[s.nodal], DATA.hi && DATA.hi[s.dept]].join(' ')) + ' ' }; });
  return INDEX;
}
function searchSchemes(q, f){
  f = f || {};
  var toks = skel(q).split(' ').filter(Boolean);
  var named = function(e){ var n = ' ' + skel(e.s.name + ' ' + e.s.name_hi) + ' '; return toks.every(function(t){ return n.indexOf(' ' + t) >= 0; }) ? 0 : 1; };
  var need = f.need && f.need !== 'all' ? f.need : '';
  return index().filter(function(e){
    if (f.sector && e.s.sector !== f.sector) return false;
    if (need && !hasNeed(e.s, need)) return false;
    if (!fitsWho(e.s, f.who) || !fitsLvl(e.s, f.lvl) || !fitsHow(e.s, f.how)) return false;
    return toks.every(function(t){ return e.t.indexOf(t.length <= 2 ? ' ' + t + ' ' : ' ' + t) >= 0; });   // word prefix; whole word when short
  }).map(function(e, i){ return { s: e.s, r: toks.length ? named(e) : 0, p: need && primaryNeed(e.s) !== need ? 1 : 0, i: i }; })
    .sort(function(a, b){ return a.r - b.r || a.p - b.p || a.i - b.i; })   // name matches first; then schemes mainly about the need picked
    .map(function(x){ return x.s; });
}
/* All schemes: a sticky search box. With nothing typed or picked, the page asks "What do you need?" with one tile
   per need, then a way in by department. Typing or picking gives one flat list, with chips for who it is for and
   how it is reached (online or at a CSC, or given automatically). Typing redraws only the list, so the phone
   keyboard stays open. */
/* ---------------------------------------------------------------- list of schemes: search, filter sheet, sort
   One flat list of scheme cards. Search is a labelled box; every other narrowing lives in a bottom sheet
   (who, need, which government, how it is reached, department). What is picked shows as chips with ✕ above the list.
   Typing redraws only the list, so the phone keyboard stays open. */
function newFilter(o){ var f = { q: '', who: [], need: '', lvl: '', how: '', sector: '', sort: '', shown: 20, showOut: false }, k; for (k in (o || {})) f[k] = o[k]; return f; }
function activeCount(f){ return f.who.length + (f.need ? 1 : 0) + (f.lvl ? 1 : 0) + (f.how ? 1 : 0) + (f.sector ? 1 : 0); }
function fitsLvl(s, v){ return !v || s.lvl === v || s.lvl === 'CS'; }                       // a shared scheme belongs to both lists
function fitsHow(s, v){ return !v || (v === 'auto') === (howOf(s) === 'auto'); }
var FIRST = { pension: 'SEWA-001' };                                                       // the old-age allowance leads the pension list
function sortHits(hits, f){
  if (f.sort === 'name'){ var c = lang === 'hi' ? 'hi' : 'en'; return hits.slice().sort(function(a, b){ return shortName(a).localeCompare(shortName(b), c); }); }
  if (f.sort === 'auto') return hits.filter(function(s){ return howOf(s) === 'auto'; }).concat(hits.filter(function(s){ return howOf(s) !== 'auto'; }));
  if (!f.q.trim() && !activeCount(f)) return MAJOR.map(byId).filter(function(s){ return s && hits.indexOf(s) >= 0; }).concat(hits.filter(function(s){ return MAJOR.indexOf(s.id) < 0; }));
  var top = !f.q.trim() && FIRST[f.need];
  if (top && hits.some(function(s){ return s.id === top; })) return hits.filter(function(s){ return s.id === top; }).concat(hits.filter(function(s){ return s.id !== top; }));
  return hits;
}
/* After the questions, schemes the person's own answers rule out are held back (a PhD student without a
   disability browsing "Study" should not be offered disability scholarships); one tap shows them again. */
function listHits(f){
  var hits = sortHits(searchSchemes(f.q, f), f), out = 0;
  if (answered()){
    var fit = hits.filter(function(s){ return evalHere(s).status !== 'no'; });
    out = hits.length - fit.length;
    if (!f.showOut) hits = fit;
  }
  return { hits: hits, out: out };
}
function chip(attr, label, on){ return '<button type="button" class="chip" '+attr+' aria-pressed="'+(on ? 'true' : 'false')+'">'+esc(label)+'</button>'; }
function rmChip(key, label){ return '<button type="button" class="chip on" data-rm="'+esc(key)+'" aria-label="'+esc(fill(T(W.rmF), {t: label}))+'">'+esc(label)+'<span aria-hidden="true">  ✕</span></button>'; }
function howName(v){ return T(v === 'auto' ? W.tagAuto : W.howApply); }
function listControls(f){
  var n = activeCount(f), opt = function(v, w){ return '<option value="'+v+'"'+(f.sort === v ? ' selected' : '')+'>'+esc(T(w))+'</option>'; };
  var needs = !f.need && !f.q.trim() ? '<div class="nneeds"><h2>'+esc(T(W.needQ))+'</h2><div class="chips">'+NEED.map(function(x){ var c = needCount(x[0]);
      return c ? '<button type="button" class="chip nchip" data-pick="'+x[0]+'">'+ico(NEED_ICON[x[0]], 24)+'<span>'+esc(needShort(x[0]))+'</span><span class="n">'+c+'</span></button>' : ''; }).join('')+'</div></div>' : '';
  var h = (f.need ? '<div class="nbanner"><div><span class="lbl">'+esc(T(W.needLbl))+'</span><h2 class="nb-t">'+esc(T(NEED_TILE[f.need]))+'</h2></div>'+art(f.need)+'</div>' : '')+
    '<div class="frow"><button type="button" class="btn" id="b-filter" aria-haspopup="dialog">'+esc(T(W.filterBtn))+(n ? ' ('+n+')' : '')+'</button>'+
    '<label class="sort"><span>'+esc(T(W.sortL))+'</span><select id="sort">'+opt('', W.sortRel)+opt('name', W.sortName)+opt('auto', W.sortAuto)+'</select><span aria-hidden="true">▾</span></label></div>';
  if (!n) return h + needs;
  return h + '<div class="chips active">'+f.who.map(function(k){ return rmChip('who:' + k, personaName(k)); }).join('')+
    (f.need ? rmChip('need:', needShort(f.need)) : '')+(f.lvl ? rmChip('lvl:', T(f.lvl === 'C' ? W.lvC : W.lvS)) : '')+
    (f.how ? rmChip('how:', howName(f.how)) : '')+(f.sector ? rmChip('sector:', sectorName(f.sector)) : '')+
    '<button type="button" class="linkbtn clear" id="b-clear">'+esc(T(W.clearAll))+'</button></div>' + needs;
}
function allResults(){
  var f = st.filter;
  if (!S.length) return loadError ? '<p class="err" role="alert">'+esc(T(W.loadFail))+'</p>' : '';
  var r = listHits(f), hits = r.hits, n = hits.length;
  var head = f.need && activeCount(f) === 1 && !f.q.trim() ? fill(T(W.nOnly), {n: n}) : f.need ? fill(T(W.inNeed), {t: needShort(f.need), n: n}) : (f.q.trim() || activeCount(f)) ? fill(T(W.nFound), {n: n}) : fill(T(W.allN), {n: n});
  var h = '<h2 class="count" aria-live="polite">'+esc(head)+'</h2>';
  if (r.out) h += '<p class="small outnote">'+esc(fill(T(f.showOut ? W.outShown : W.outHidden), {n: r.out}))+' <button type="button" class="linkbtn" id="b-out">'+esc(T(f.showOut ? W.outHide : W.outShow))+'</button></p>';
  if (!n) return h + '<p class="empty">'+esc(T(W.noMatch))+'</p>';
  h += '<div class="cards">'+hits.slice(0, f.shown).map(function(s){ return scard(s); }).join('')+'</div>';
  if (n > f.shown) h += '<button type="button" class="btn wide" id="b-more">'+esc(T(W.moreList))+'</button>';
  return h;
}
function renderAll(){
  var f = st.filter || (st.filter = newFilter());
  if (!f.who) f = st.filter = newFilter({ q: f.q || '', need: f.need && f.need !== 'all' ? f.need : '', sector: f.sector || '' });   // a filter saved by the older page
  return '<section class="lhead"><p class="crumb"><a href="#/">'+esc(T(W.navHome))+'</a><span aria-hidden="true">  ›  </span><span>'+esc(T(W.allCrumb))+'</span></p>'+
    '<h1 class="vh" id="qh" tabindex="-1">'+esc(T(W.allH))+'</h1><label class="label" for="q">'+esc(T(W.searchL))+'</label>'+
    '<div class="sbar">'+ico('ui-search')+'<input type="search" id="q" value="'+esc(f.q)+'" placeholder="'+esc(T(W.searchPh))+'" autocomplete="off" enterkeyhint="search">'+
    '<button type="button" class="sclear" id="q-x" aria-label="'+esc(T(W.clear))+'"'+(f.q ? '' : ' hidden')+'><span aria-hidden="true">✕</span></button></div>'+
    '<div class="ctl" id="all-ctl">'+listControls(f)+'</div></section><section class="sect" id="all-res">'+allResults()+'</section>';
}
/* The filter sheet. Every tap applies at once to the list behind it, so closing the sheet any way keeps what was picked. */
function sheetHTML(f){
  function grp(title, sub, body){ return '<div class="fgrp" role="group" aria-label="'+esc(title)+'"><h3>'+esc(title)+'</h3>'+(sub ? '<p class="small">'+esc(sub)+'</p>' : '')+'<div class="chips">'+body+'</div></div>'; }
  var h = '<div class="handle" aria-hidden="true"></div><div class="sh-h"><h2 id="fs-h">'+esc(T(W.filterBtn))+'</h2><button type="button" class="linkbtn" id="fs-x">'+esc(T(W.close))+'</button></div><div class="sh-b">';
  h += grp(T(W.whoAre), T(W.fWhoSub), PERSONA.map(function(p){ return chip('data-f="who:'+p[0]+'"', T(p[1]), f.who.indexOf(p[0]) >= 0); }).join(''));
  h += grp(T(W.fNeed), '', NEED.map(function(n){ return chip('data-f="need:'+n[0]+'"', needShort(n[0]), f.need === n[0]); }).join(''));
  h += grp(T(W.fGov), '', chip('data-f="lvl:"', T(W.any), !f.lvl) + chip('data-f="lvl:C"', T(W.lvC), f.lvl === 'C') + chip('data-f="lvl:S"', T(W.lvS), f.lvl === 'S'));
  h += grp(T(W.fHow), '', chip('data-f="how:"', T(W.any), !f.how) + chip('data-f="how:auto"', T(W.tagAuto), f.how === 'auto') + chip('data-f="how:apply"', T(W.howApply), f.how === 'apply'));
  var secs = sectorList().sort(function(a, b){ return sectorName(a) < sectorName(b) ? -1 : 1; });
  h += '<div class="fgrp"><h3><label for="f-dept">'+esc(T(W.fDept))+'</label></h3><div class="selbox"><select id="f-dept"><option value="">'+esc(fill(T(W.allDept), {n: secs.length}))+'</option>'+
    secs.map(function(k){ return '<option value="'+esc(k)+'"'+(f.sector === k ? ' selected' : '')+'>'+esc(sectorName(k))+'</option>'; }).join('')+'</select><span aria-hidden="true">▾</span></div></div>';
  return h + '</div><div class="sh-a"><button type="button" class="btn" id="fs-clear">'+esc(T(W.clearAll))+'</button><button type="button" class="btn primary" id="fs-go">'+esc(fill(T(W.showN), {n: listHits(f).hits.length}))+'</button></div>';
}
var sheet = null, redrawList = null;
function sheetEl(){
  if (sheet) return sheet;
  sheet = document.createElement('dialog'); sheet.className = 'sheet'; sheet.id = 'fsheet'; sheet.setAttribute('aria-labelledby', 'fs-h');
  document.getElementById('sheet-root').appendChild(sheet);
  sheet.addEventListener('click', function(e){ if (e.target === sheet) closeSheet(); });   // a tap on the dimmed page behind
  sheet.addEventListener('close', sheetClosed);
  return sheet;
}
function sheetClosed(){
  document.documentElement.classList.remove('sheet-open');
  if (st.screen !== 'all') return;
  remember(true); var b = document.getElementById('b-filter'); if (b) b.focus({preventScroll: true});
}
function fillSheet(focusKey){
  var d = sheetEl(), b = d.querySelector('.sh-b'), y = b ? b.scrollTop : 0, f = st.filter;
  d.innerHTML = '<div class="sheet-in">'+sheetHTML(f)+'</div>';
  d.querySelector('.sh-b').scrollTop = y;
  var changed = function(key){ f.shown = 20; fillSheet(key); if (redrawList) redrawList(true); };
  d.querySelectorAll('[data-f]').forEach(function(c){ c.onclick = function(){
    var key = c.getAttribute('data-f'), i = key.indexOf(':'), k = key.slice(0, i), v = key.slice(i + 1);
    if (k === 'who'){ var at = f.who.indexOf(v); if (at >= 0) f.who.splice(at, 1); else f.who.push(v); }
    else if (k === 'need') f.need = f.need === v ? '' : v;
    else f[k] = v;
    changed(key);
  }; });
  d.querySelector('#f-dept').onchange = function(){ f.sector = this.value; changed('#f-dept'); };
  d.querySelector('#fs-x').onclick = closeSheet; d.querySelector('#fs-go').onclick = closeSheet;
  d.querySelector('#fs-clear').onclick = function(){ var keep = { q: f.q, sort: f.sort }; st.filter = f = newFilter(keep); changed('#fs-clear'); };
  if (focusKey){ var again = focusKey.charAt(0) === '#' ? d.querySelector(focusKey) : d.querySelector('[data-f="'+focusKey+'"]'); if (again) again.focus({preventScroll: true}); }
}
function openSheet(){
  fillSheet(); var d = sheetEl(); document.documentElement.classList.add('sheet-open');
  if (d.showModal){ if (!d.open) d.showModal(); } else d.setAttribute('open', '');
}
function closeSheet(){
  if (!sheet || !sheet.hasAttribute('open')) return;
  if (sheet.close) sheet.close(); else { sheet.removeAttribute('open'); sheetClosed(); }
}
/* The scheme page answers a person's questions in the order they ask them: what do I get, can I get it, how,
   which papers, whom to see. The district's own record fills those sections; the long official text (myScheme or
   researched) sits folded under "More information". Everything below the heading block comes from d/<ID>.json,
   one small file, and is simply absent until it arrives. */
function renderScheme(){
  var s = byId(st.scheme);
  if (!s) return '<header class="shead"><h1 class="sp-t" id="qh" tabindex="-1">'+esc(T(W.schemeH))+'</h1><p class="empty">'+esc(T(W.notFound))+'</p></header>';
  var en = splitName(s.name), title = lang === 'hi' ? s.name_hi : en.head, alt = lang === 'hi' ? en.head : (en.tail || s.name_hi), k = primaryNeed(s);
  var h = '<article class="sp"><header class="shead">';
  h += L_HELD() ? '<button type="button" class="backlink to-list noprint">'+esc(T(W.backMine))+'</button>' : '<button type="button" class="backlink noprint" data-need="'+esc(k)+'">'+esc(fill(T(W.backTo), {t: needShort(k)}))+'</button>';
  h += '<p class="crumb noprint"><a href="#/">'+esc(T(W.navHome))+'</a><span aria-hidden="true"> › </span><button type="button" data-need="'+esc(k)+'">'+esc(needShort(k))+'</button><span aria-hidden="true"> › </span><span>'+esc(title)+'</span></p>';
  var tags = lvlBadges(s) + howTag(s); if (tags) h += '<p class="tags">'+tags+'</p>';
  h += '<div class="sp-top"><div><h1 class="sp-t" id="qh" tabindex="-1">'+esc(title)+'</h1><p class="alt">'+(alt ? '<span lang="'+(lang === 'hi' ? 'en' : 'hi')+'">'+esc(alt)+'</span> · ' : '')+esc(H(s.dept))+'</p></div>'+schemeArt(s)+'</div>';
  if (s.benefit_short){ var line = moneyLine(s);
    h += '<div class="bcard"><span class="lbl">'+esc(T(W.youGet))+'</span><b class="amt'+(line.length > 28 ? ' long' : '')+'">'+esc(line)+'</b>'+
      (s.window_raw ? '<span class="sm">'+esc(fill(T(W.applyWithin), {w: H(s.window_raw)}))+'</span>' : '')+'</div>'; }
  if (s.note) h += '<p class="note">'+esc(lang === 'hi' && s.note_hi ? s.note_hi : H(s.note))+'</p>';
  else if (/window closed|dormant/i.test(s.verif_raw || '')) h += '<p class="note">'+esc(T(W.closedNow))+'</p>';
  if (!s.verified) h += '<p class="note">'+esc(T(W.pending))+'</p>';
  return h + '</header><div id="sp-b">'+spBody(s)+'</div></article><p class="foot">'+esc(T(W.foot))+'</p>';
}
function answered(){ return st.ans && Object.keys(st.ans).length > 0; }
/* The person has finished the questions, so a list of their schemes exists to go back to. */
function hasList(){ return answered() && S.length > 0 && (st.history || []).length > 0 && !E.nextQuestion(S, st.ans, asked()).next; }
function L_HELD(){ return hasList() || !!LAST; }
function evalHere(s){ return answered() ? E.verdict(s, st.ans, st.skipped) : E.evaluate(s, {}, {}); }   // see verdict() in engine.js
function ageLine(s){
  var a = s.age_min, b = s.age_max;
  if (a != null && b != null) return fill(T({en:'Age {a} to {b} years',hi:'उम्र {a} से {b} वर्ष'}), {a: a, b: b});
  return a != null ? fill(T({en:'Age {a} years or more',hi:'उम्र {a} वर्ष या अधिक'}), {a: a}) : fill(T({en:'Age up to {b} years',hi:'उम्र {b} वर्ष तक'}), {b: b});
}
var FOR_WHOM = {Student:{en:'Students',hi:'विद्यार्थी'}, Farmer:{en:'Farmers, livestock or fish farmers',hi:'किसान, पशुपालक या मत्स्य पालक'},
  Worker:{en:'Workers and labourers',hi:'श्रमिक और मज़दूर'}, Enterprise:{en:'A business or self-help group',hi:'व्यवसाय या स्वयं सहायता समूह'}, Household:{en:'A family',hi:'परिवार'}};
var ONLY = {F:{en:'Only for women and girls',hi:'केवल महिलाओं और बालिकाओं के लिए'}, M:{en:'Only for men and boys',hi:'केवल पुरुषों और बालकों के लिए'}, T:{en:'Only for transgender persons',hi:'केवल ट्रांसजेंडर व्यक्तियों के लिए'}};
/* "Can I get it?": the conditions the district record holds, in plain lines; with the person's own verdict on top
   when they came here from their results. Nothing is added that the record does not say. */
function eligHTML(s){
  var L = [];
  if (FOR_WHOM[s.btype]) L.push(T({en:'For: ',hi:'किसके लिए: '}) + T(FOR_WHOM[s.btype]));
  if (ONLY[s.gender]) L.push(T(ONLY[s.gender]));
  if (s.age_min != null || s.age_max != null) L.push(ageLine(s));
  var catLab = function(v){ var o = CATS.concat(ECONS).filter(function(x){ return x.v === (v === 'BC' ? 'BC-A' : v); })[0]; return o ? (v === 'BC' ? T({en:'Backward Class (BC)',hi:'पिछड़ा वर्ग (BC)'}) : T(o)) : v; };
  if (s.cat && s.cat.all){
    var soc = s.cat.tokens.filter(function(v){ return !E.ECON[v]; }), eco = s.cat.tokens.filter(function(v){ return E.ECON[v]; });
    L.push(T({en:'Category: ',hi:'वर्ग: '}) + soc.map(catLab).join(T({en:' or ',hi:' या '})) + T({en:', and also: ',hi:', और साथ में: '}) + eco.map(catLab).join(T({en:' or ',hi:' या '})));
  }
  else if (s.cat && !s.cat.any && s.cat_raw) L.push(T({en:'Category: ',hi:'वर्ग: '}) + H(s.cat_raw));
  if (s.cat && s.cat.not && s.cat.not.length) L.push(T({en:'Not for: ',hi:'इनके लिए नहीं: '}) + s.cat.not.map(catLab).join(', '));
  if (s.income_cap != null) L.push(fill(T({en:'Family income up to {n} a year',hi:'परिवार की वार्षिक आय {n} तक'}), {n: inr(s.income_cap)}));
  if (s.occ && s.occ.length && s.occ_raw) L.push(T({en:'Work: ',hi:'काम: '}) + H(s.occ_raw));
  if (s.btype === 'Student' && s.cls && s.cls.length && s.cls_raw) L.push(T({en:'Class or course: ',hi:'कक्षा या कोर्स: '}) + H(s.cls_raw));
  if (s.dis_min != null) L.push(fill(T({en:'Disability certificate of {n}% or more',hi:'{n}% या अधिक का दिव्यांगता प्रमाणपत्र'}), {n: s.dis_min}));
  if (s.res_years != null) L.push(fill(T({en:'Living in Haryana for {n} years or more',hi:'हरियाणा में {n} वर्ष या अधिक से निवास'}), {n: s.res_years}));
  E.hardEvents(s).forEach(function(e){ var o = SIT_EVENTS[e] || SIT_SPECIAL[e]; if (o) L.push(T({en:'When: ',hi:'कब: '}) + T(o)); });
  (s.gaps || []).forEach(function(g){ if (g.cond) L.push(H(g.text)); });
  if (s.community) return '<p class="verdict mid">'+esc(T(REASON.community))+'</p>';
  var h = '';
  if (answered()){
    var ev = evalHere(s);
    if (ev.status === 'eligible') h += '<p class="verdict ok">'+esc(T(W.vOk))+'</p>';
    else if (ev.status === 'check') h += '<div class="verdict mid"><p>'+esc(T(W.vCheck))+'</p>'+ev.reasons.map(function(r){ return '<p>'+reasonText(r, s)+'</p>'; }).join('')+'</div>';
    else if (ev.status === 'event') h += '<p class="verdict mid">'+esc(T(W.vEvent))+'</p>';
    else h += '<p class="verdict no">'+esc(T(W.vNo))+'</p>';
  }
  h += L.length ? '<ul class="conds">'+L.map(function(x){ return '<li>'+ico('ui-check')+'<span>'+esc(x)+'</span></li>'; }).join('')+'</ul>' : '<p>'+esc(T(W.noConds))+'</p>';
  if (s.exclusions) h += '<p class="excl"><b>'+esc(T(W.notFor))+'</b> '+esc(lang === 'hi' && s.exclusions_hi ? s.exclusions_hi : H(s.exclusions))+'</p>';
  if (!answered() && !LAST) h += '<a class="btn wide noprint" href="#/q/1" data-quiz>'+esc(T(W.checkMe2))+'</a>';
  return h;
}
/* The recorded "how to apply" text, one sentence to a step. Nothing is reworded: the text is only cut where a
   sentence ends. If it does not cut cleanly it stays whole, as one step. */
function sentences(t){
  var out = [], re = /[।.;]\s+(?=[A-Z₹ऀ-ॿ])|\n+/g, i = 0, m, piece;
  while ((m = re.exec(t))){
    piece = t.slice(i, m.index + (m[0].charAt(0) === '\n' ? 0 : 1));
    if (/(?:^|[\s(])(?:e\.g|i\.e|viz|No|Nos|Dr|Sh|Smt|St|vs|Govt|Dept|Distt|Rs|w\.e\.f|approx|etc|incl)\.$/i.test(piece)) continue;   // an abbreviation, not an ending
    out.push(piece); i = re.lastIndex;
  }
  out.push(t.slice(i));
  out = out.map(function(x){ return x.replace(/^\s+|[\s;]+$/g, ''); }).filter(Boolean);
  return out.length > 6 || out.some(function(x){ return x.length < 12; }) ? [t.trim()] : out;
}
function spBody(s){
  var D = DX[s.id], k = DX_STATE[s.id];
  if (!k) setTimeout(function(){ loadFull(s.id); }, 0);
  var dist = D ? ((D.dist || {})[lang] || (D.dist || {}).en || {}) : null;
  function sec(id, title, body){ return '<section class="sp-s" id="'+id+'" aria-labelledby="'+id+'-h"><h2 id="'+id+'-h">'+esc(T(title))+'</h2>'+body+'</section>'; }
  var h = k === 'fail' ? '<p class="meta" role="alert">'+esc(T(W.textFail))+'</p>' : '';
  if (dist && dist.en && dist.en.length && W.hiNote[lang]) h += '<p class="meta">'+esc(W.hiNote[lang])+'</p>';
  // the benefit in full, when the record says more than the one line in the card
  var ev = evalHere(s), get = dist && dist.benefit && rupees(dist.benefit) !== moneyLine(s) ? '<p>'+esc(dist.benefit)+'</p>' : '';
  if (s.slabs && s.slabs.length) get += '<h3>'+esc(T(W.slabH))+'</h3><ul class="slabs">'+ev.slabs.map(function(z){ return slabLine(s, z); }).join('')+'</ul>';
  if (get) h += sec('sp-get', W.benFull, get);
  h += sec('sp-elig', W.whoCan, eligHTML(s));
  var steps = ['<li>'+stepOne(s)+'</li>'].concat(dist && dist.how ? sentences(dist.how).map(function(x){ return '<li>'+esc(x)+'</li>'; }) : []);
  h += sec('sp-how', W.howGet2, '<ol class="steps">'+steps.join('')+'</ol>');
  // the papers as the district record words them; where it has no such list, the standard papers recorded for the scheme
  var docs = dist && dist.docs && dist.docs.length ? dist.docs : dist ? (s.docs_canon || []).filter(function(d){ return DOCS[d]; }).map(function(d){ return T(DOCS[d]); }) : [];
  if (docs.length) h += sec('sp-docs', W.papers, '<ul class="doclist">'+docs.map(function(d, i){ var key = s.id + ':' + i;
    return '<li><label class="chk"><input type="checkbox"'+(st.ticked[key] ? ' checked' : '')+' data-doc="'+esc(key)+'"><span>'+esc(d)+'</span></label></li>'; }).join('')+'</ul>');
  var place = (s.nodal || s.dept || '').replace(/\s*\([^)]*\)/g, '');
  h += sec('sp-who', W.whereH, '<div class="office">'+(s.nodal ? '<b>'+esc(H(s.nodal))+'</b>' : '')+
    (s.tier && TIER[s.tier] ? '<span class="sm">'+esc(T(TIER[s.tier]))+'</span>' : '')+'<span class="sm">'+esc(H(s.dept))+'</span>'+
    '<a class="btn noprint" href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(place + ', Karnal, Haryana')+'" target="_blank" rel="noopener">'+esc(T(W.mapBtn))+'</a></div>');
  if (D) h += sec('sp-more', W.moreInfo, moreHTML(s, dist));
  return h;
}
var DX = {}, DX_STATE = {};
function loadFull(id){
  if (DX_STATE[id] === 'ok' || DX_STATE[id] === 'wait') return;
  DX_STATE[id] = 'wait';
  fetch('d/' + encodeURIComponent(id) + '.json').then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function(d){ DX[id] = d; DX_STATE[id] = 'ok'; refillFull(id); })
    .catch(function(){ DX_STATE[id] = 'fail'; refillFull(id); });
}
/* Only the part below the heading is redrawn when the file arrives, so the page does not jump or lose its place. */
function refillFull(id){
  var box = document.getElementById('sp-b'), s = byId(id);
  if (st.screen !== 'scheme' || st.scheme !== id || !box || !s) return;
  box.innerHTML = spBody(s); wireScheme();
}
/* Umbrella schemes list many myScheme entries whose titles repeat the scheme's name ("PMMSY: … - Haryana").
   The shared lead and the state suffix are dropped so each title says only what differs. */
function tidyTitles(ts){
  var lead = function(x){ var m = /^(.{2,48}?)[:ः]\s+/.exec(x); return m ? m[0] : ''; }, n = {};
  ts.forEach(function(x){ var l = lead(x); if (l) n[l] = (n[l] || 0) + 1; });
  var shared = ts.filter(function(x){ return n[lead(x)] > 1; }).length;
  return ts.map(function(x){
    if (ts.length > 2 && shared >= ts.length / 2 && n[lead(x)] > 1) x = x.slice(lead(x).length);
    return x.replace(/\s*[-–]\s*(हरियाणा|Haryana)\s*$/i, '').replace(/^./, function(c){ return c.toUpperCase(); });
  });
}
/* "More information": the questions people ask, the long official text, and where all of it came from. */
function moreHTML(s, dist){
  var d = DX[s.id], L = d[lang] || {}, en = d.en || {}, fell = false;
  function pick(key){ var v = L[key]; if (v == null || (Array.isArray(v) && !v.length)){ v = en[key]; if (v != null && lang !== 'en' && !(Array.isArray(v) && !v.length)) fell = true; } return v; }
  function acc(key, title, body){ return body ? '<details class="acc" data-k="'+key+'"><summary><span>'+esc(T(title))+'</span></summary><div class="rich">'+body+'</div></details>' : ''; }
  function part(title, body){ return body ? '<h3>'+esc(T(title))+'</h3>'+body : ''; }
  var apply = pick('apply') || [], faqs = pick('faqs') || [], refs = pick('refs') || [];
  var steps = apply.map(function(a){ return (apply.length > 1 && a.mode ? '<p class="mode">'+esc(T(MODE[a.mode] || {en:a.mode,hi:a.mode}))+'</p>' : '')+a.steps; }).join('');
  var h = acc('faqs', {en: W.faqH.en + ' (' + faqs.length + ')', hi: W.faqH.hi + ' (' + faqs.length + ')'}, faqs.map(function(f){ return '<div class="qa"><h3>'+f.q+'</h3>'+(f.a || '')+'</div>'; }).join(''));
  var full = (dist && dist.elig_text ? part(W.fullRules, '<p>'+esc(dist.elig_text)+'</p>') : '') + part(W.fAbout, pick('about')) + part(W.fBen, pick('benefits')) + part(W.fElig, pick('eligibility')) +
    part(W.fExcl, pick('exclusions')) + part(W.fApply, steps) + part(W.fDocs, pick('documents'));
  var parts = d.parts || [];
  if (parts.length){
    var titles = tidyTitles(parts.map(function(p){ var g = (p[lang] || {}).name || (p.en || {}).name; return (lang === 'hi' && p.label_hi) || p.label || g || ''; }));
    full += '<h3>'+esc(T(W.fParts))+' ('+parts.length+')</h3><p class="meta">'+esc(T(W.partsNote))+'</p>' + parts.map(function(p, i){ return '<details class="faq part" data-part="'+i+'"><summary>'+esc(titles[i])+'</summary><div class="pb"></div></details>'; }).join('');
  }
  if (full) h += acc('full', W.fullOff, (fell && W.hiNote[lang] ? '<p class="meta">'+esc(W.hiNote[lang])+'</p>' : '') + (d.confidence === 'partial' ? '<p class="note">'+esc(T(W.partOf))+'</p>' : '') + full);
  var links = refs.slice(); if (d.url && !links.some(function(r){ return r.url === d.url; })) links.push({ title: d.src === 'myscheme' ? 'myScheme.gov.in' : d.url, url: d.url });
  if (s.link && !links.some(function(r){ return r.url === s.link; })) links.unshift({ title: host(s.link), url: s.link });
  var src = (d.src ? '<p>'+(d.src === 'myscheme' ? fill(T(W.fromMy), {d: esc(dateText(d.fetched))})+' '+esc(T(W.officeWins)) : fill(T(W.fromOff), {d: esc(dateText(d.fetched))}))+'</p>' : '')+
    (links.length ? '<ul>'+links.map(function(r){ return '<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.title)+' ↗</a></li>'; }).join('')+'</ul>' : '')+
    '<p class="meta">'+esc(s.verified ? verifiedText(s) : T(W.pending))+' · '+esc(T(W.schemeId))+' '+esc(s.id)+'</p>';
  return h + acc('refs', W.srcH, src);
}
/* One component of a scheme (a slab, or a separate myScheme entry the district counts under this row). */
function partBody(p){
  var L = p[lang] || {}, en = p.en || {}, g = function(k){ var v = L[k]; return (v == null || (Array.isArray(v) && !v.length)) ? en[k] : v; };
  var title = (lang === 'hi' && p.label_hi) || p.label || g('name') || '';
  var sub = (p.label && g('name') && g('name') !== title) ? '<p class="meta">'+esc(g('name'))+'</p>' : '';
  var ap = g('apply') || [], b = '';
  if (g('about')) b += g('about');
  if (g('benefits')) b += '<p class="ph">'+esc(T(W.fBen))+'</p>' + g('benefits');
  if (g('eligibility')) b += '<p class="ph">'+esc(T(W.fElig))+'</p>' + g('eligibility');
  if (ap.length) b += '<p class="ph">'+esc(T(W.fApply))+'</p>' + ap.map(function(a){ return a.steps; }).join('');
  if (g('documents')) b += '<p class="ph">'+esc(T(W.fDocs))+'</p>' + g('documents');
  b += '<p><a href="'+esc(p.url)+'" target="_blank" rel="noopener">'+esc(T(W.onMy))+' ↗</a></p>';
  return sub + b;
}
var MODE = { Online: {en:'Online',hi:'ऑनलाइन'}, Offline: {en:'Offline (at the office)',hi:'ऑफ़लाइन (कार्यालय में)'} };
function dateText(iso){
  var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); if (!m) return iso || '';
  return (+m[3]) + ' ' + MONTHS[lang][m[2]-1] + ' ' + m[1];
}
var RES_CACHE, TOP_N = 5;
function renderResults(){
  var R = RES_CACHE = E.results(S, st.ans, st.skipped), docs = E.docsChecklist(R.eligible);
  var everyone = R.eligible.filter(function(x){ return E.specificity(x.scheme) === 0; });
  var own = R.eligible.filter(function(x){ return E.specificity(x.scheme) > 0; });
  var cond = R.check.filter(exclusionOnly), check = R.check.filter(function(x){ return !exclusionOnly(x); });
  var yes = bySpecificity(own.concat(cond));
  docs = E.docsChecklist(yes);
  var docFor = {}; yes.forEach(function(x){ (x.scheme.docs_canon || []).forEach(function(d){ (docFor[d] = docFor[d] || []).push(x.scheme); }); });
  var h = '<h1 class="q">'+esc(T(W.resH))+'</h1>';
  h += '<div class="sum"><a class="e" href="#elig"><b>'+yes.length+'</b>'+esc(T(W.eligN))+'</a><a class="c" href="#check"><b>'+check.length+'</b>'+esc(T(W.checkN))+'</a></div>';
  var top = yes.slice(0, TOP_N), rest = yes.slice(TOP_N), sorted = bySpecificity(check);
  h += '<h2 class="sec" id="elig">'+esc(T(W.eligH))+' ('+yes.length+')</h2><p class="secnote">'+esc(T(W.eligNote))+'</p>';
  if (!yes.length) h += '<p class="empty">'+esc(T(W.noElig))+'</p>';
  else {
    if (rest.length) h += '<h3 class="sector">'+esc(T(W.topH))+'</h3>';
    h += top.map(function(x){ return card(x, x.ev.status === 'eligible' ? 'elig' : 'cond'); }).join('');
    if (rest.length) h += '<h3 class="sector">'+esc(fill(T(W.restH), {n: rest.length}))+'</h3>' + foldByNeed(rest, null);
  }
  h += '<h2 class="sec" id="check">'+esc(T(W.checkH))+' ('+check.length+')</h2><p class="secnote">'+esc(T(W.checkNote))+'</p>';
  h += foldByNeed(sorted, 'check');
  if (everyone.length) h += '<details class="lifebox"><summary>'+esc(T(W.everyoneH))+' ('+everyone.length+')</summary><p class="secnote">'+esc(T(W.everyoneNote))+'</p>'+byNeed(everyone, 'elig')+'</details>';
  if (R.event.length) h += '<details class="lifebox"><summary>'+esc(T(W.lifeH))+' ('+R.event.length+')</summary><p class="secnote">'+esc(T(W.lifeNote))+'</p>'+byEvent(R.event)+'</details>';
  if (docs.length) h += '<section class="docs"><h2 class="sec first">'+esc(T(W.docsH))+'</h2><p class="secnote">'+esc(T(W.docsNote))+'</p><ul>'+
    docs.map(function(d){ var f = docFor[d] || [], sub = f.length === 1 ? fill(T(W.for1), {s: esc(lang === 'hi' ? f[0].name_hi : splitName(f[0].name).head)}) : fill(T(W.forN), {n: f.length});
      return '<li><label class="chk"><input type="checkbox"'+(st.ticked[d] ? ' checked' : '')+' data-doc="'+esc(d)+'"><span>'+esc(T(DOCS[d]))+'<small>'+sub+'</small></span></label></li>'; }).join('')+'</ul></section>';
  h += '<div class="rbar noprint"><button type="button" class="btn" id="b-print">'+esc(T(W.print))+'</button><a class="btn" id="b-wa" target="_blank" rel="noopener" href="#">'+esc(T(W.wa))+'</a></div>';
  h += slip(yes, check, docs);
  h += '<p class="noprint"><a class="plink" href="#/all">'+esc(T(W.browse))+' ↗</a></p>';
  return h + '<p class="foot">'+esc(T(W.foot))+'<br>'+esc(fill(T(W.dataLine), {d: (DATA.meta.built || '').split(' ')[0], n: DATA.meta.schemes}))+'</p>';
}
/* The printable slip: one or two pages a person can carry to the office. */
function slip(yes, check, docs){
  function line(x){ var s = x.scheme; return '<li><b>'+esc(lang === 'hi' ? s.name_hi : splitName(s.name).head)+'</b>'+(lang === 'hi' ? ' <small>('+esc(splitName(s.name).head)+')</small>' : '')+
    '<br>'+esc(benefitLine(s))+'<br><small>'+esc(T(W.office))+': '+esc(H(s.nodal))+(s.link ? ' · '+esc(s.link.replace(/^https?:\/\//,'')) : '')+'</small></li>'; }
  var d = new Date(), ds = ('0'+d.getDate()).slice(-2)+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+d.getFullYear();
  var h = '<section class="slip" aria-hidden="true"><h1>'+esc(T(W.slipTitle))+'</h1><p class="sub">'+esc(fill(T(W.slipDate), {d: ds}))+'</p>';
  h += '<h2>'+esc(T(W.eligH))+' ('+yes.length+')</h2><ol>'+yes.map(line).join('')+'</ol>';
  if (check.length) h += '<h2>'+esc(T(W.checkH))+' ('+check.length+')</h2><ol>'+check.map(function(x){ return '<li><b>'+esc(lang === 'hi' ? x.scheme.name_hi : splitName(x.scheme.name).head)+'</b><br><small>'+x.ev.reasons.map(function(r){ return reasonText(r, x.scheme); }).join('; ')+'</small></li>'; }).join('')+'</ol>';
  if (docs.length) h += '<h2>'+esc(T(W.docsH))+'</h2><ul class="d">'+docs.map(function(k){ return '<li>'+esc(T(DOCS[k]))+'</li>'; }).join('')+'</ul>';
  return h + '<p class="foot">'+esc(T(W.foot))+(/^https?:$/.test(location.protocol) ? '<br>'+esc(T(W.site))+': '+esc(location.origin + location.pathname) : '')+'</p></section>';
}
function waText(){
  var R = RES_CACHE, L = [T(W.waHead), '', T(W.eligH) + ':'];
  var yes = bySpecificity(R.eligible.filter(function(x){ return E.specificity(x.scheme) > 0; }).concat(R.check.filter(exclusionOnly)));
  var check = bySpecificity(R.check.filter(function(x){ return !exclusionOnly(x); }));
  yes.slice(0, 10).forEach(function(x, i){ var s = x.scheme; L.push((i+1)+'. '+(lang === 'hi' ? s.name_hi : splitName(s.name).head)+' – '+(s.link ? s.link : H(s.nodal))); });
  if (yes.length > 10) L.push(fill(T(W.waMore), {n: yes.length - 10}));
  if (check.length){ L.push('', T(W.checkH) + ':'); check.slice(0, 5).forEach(function(x, i){ L.push((i+1)+'. '+(lang === 'hi' ? x.scheme.name_hi : splitName(x.scheme.name).head)); }); if (check.length > 5) L.push(fill(T(W.waMore), {n: check.length - 5})); }
  var docs = E.docsChecklist(yes);
  if (docs.length) L.push('', T(W.docsH) + ': ' + docs.map(function(d){ return T(DOCS[d]); }).join(', '));
  var t = L.join('\n');
  t = t.length > 3500 ? t.slice(0, 3500) + '…' : t;
  return /^https?:$/.test(location.protocol) ? t + '\n\n' + location.origin + location.pathname : t;
}
function waLink(s){
  var url = location.origin + location.pathname + '#/scheme/' + encodeURIComponent(s.id);
  return 'https://wa.me/?text=' + encodeURIComponent(nameOf(s) + (s.benefit_short ? ' – ' + moneyLine(s) : '') + '\n' + url);
}
/* The bar that stays at the bottom of the screen: the one next thing to do on this page. */
function renderBar(){
  var s = st.screen, h = '', sc = s === 'scheme' && byId(st.scheme);
  if (s === 'start') h = quizLink('primary');
  else if (sc) h = (canSpeak ? '<button type="button" class="btn say hug" id="b-say" aria-pressed="false">'+esc(T(W.listenB))+'</button>' : '')+
    '<a class="btn wa hug" id="b-share" href="'+esc(waLink(sc))+'" target="_blank" rel="noopener">WhatsApp</a>'+
    (L_HELD() ? '<button type="button" class="btn primary to-list">'+esc(T(W.myList))+'</button>' : quizLink('primary', W.quizShort));
  else if (s === 'results') h = '<button type="button" class="btn" id="b-back">'+esc(T(W.back))+'</button><a class="btn primary" href="#/q/1" data-quiz>'+esc(T(W.again))+'</a>';
  else if (isQuiz(s)){
    var last = S.length && !E.nextQuestion(S, previewAns(), asked()).next;
    h = '<button type="button" class="btn" id="b-back">'+esc(T(W.back))+'</button><button type="button" class="btn primary" id="b-next">'+esc(T(last ? W.see : W.next))+'</button>';
  }
  bar.innerHTML = h;
  document.body.classList.toggle('has-bar', !!h && s !== 'start');   // on the home page the bar comes in once the first button has scrolled away
}
function startQuiz(){ closeSheet(); reset(); LAST = null; st.history = ['types']; go('types'); }
function openAll(f){ st.screen = 'all'; st.filter = newFilter(f); render(); remember(); window.scrollTo(0,0); }
function toList(){
  var from = st.screen === 'scheme' ? st.scheme : null, k = hasList() ? st : LAST; if (!k) return;
  restore({ screen: 'results', ans: k.ans, history: k.history, skipped: k.skipped }); render(); remember();
  var c = from && document.getElementById('s-' + from); if (c) c.scrollIntoView({ block: 'start' }); else window.scrollTo(0,0);
}
var homeWho = [], heroSeen = null;
function wireScheme(){
  var box = document.getElementById('sp-b'); if (!box) return;
  box.querySelectorAll('[data-quiz]').forEach(function(a){ a.onclick = function(e){ e.preventDefault(); startQuiz(); }; });
  box.querySelectorAll('details[data-part]').forEach(function(d){ d.addEventListener('toggle', function(){
    var pb = d.querySelector('.pb'), x = DX[st.scheme]; if (!d.open || pb.innerHTML || !x) return;
    pb.innerHTML = partBody(x.parts[+d.getAttribute('data-part')]); }); });
  box.querySelectorAll('.chk input').forEach(function(c){ c.onchange = function(){ st.ticked[c.getAttribute('data-doc')] = c.checked; }; });
}
function wire(){
  app.querySelectorAll('.opt').forEach(function(b){
    b.addEventListener('click', function(){
      var q = st.screen, v = b.getAttribute('data-v'), dv = b.getAttribute('data-dis');
      if (q === 'about'){
        if (dv) st.draft.dis = dv === 'no' ? 'none' : (st.draft.dis && st.draft.dis !== 'none' ? st.draft.dis : 'yes');
        else if (DIS.some(function(o){ return o.v === v; }) && v !== 'none') st.draft.dis = v;
        else st.draft.gender = v;
      }
      else if (SINGLE[q]) st.draft = v;
      else {
        var d = (st.draft || []).slice(), i = d.indexOf(v);
        if (i >= 0) d.splice(i, 1);
        else { d = EXCLUSIVE[v] ? [] : d.filter(function(x){ return !EXCLUSIVE[x]; }); d.push(v); }
        st.draft = d;
      }
      st.err = '';
      var y = window.scrollY; render(); window.scrollTo(0, y);
      var again = app.querySelector('.opt[data-v="'+v+'"]'); if (again) again.focus({preventScroll:true});
    });
  });
  var age = document.getElementById('age');
  if (age){
    age.addEventListener('input', function(){ age.value = age.value.replace(/[^0-9]/g,''); st.draft.age = age.value; });
    app.querySelectorAll('[data-age]').forEach(function(b){ b.addEventListener('click', function(){
      var n = parseInt(st.draft.age || '0', 10) + parseInt(b.getAttribute('data-age'), 10);
      st.draft.age = String(Math.max(0, Math.min(120, n))); age.value = st.draft.age; }); });
  }
  var n = document.getElementById('b-next'); if (n) n.onclick = commit;
  document.querySelectorAll('[data-quiz]').forEach(function(a){ a.onclick = function(e){ e.preventDefault(); startQuiz(); }; });
  var b = document.getElementById('b-back'); if (b) b.onclick = function(){ if (history.state && history.state.depth > 0) history.back(); else back(); };
  document.querySelectorAll('.to-list').forEach(function(x){ x.onclick = toList; });
  /* home */
  var hs = document.getElementById('hsearch'); if (hs) hs.onsubmit = function(e){ e.preventDefault(); openAll({ q: document.getElementById('hq').value.trim() }); };
  var whoBox = document.getElementById('who');
  if (whoBox){
    var goBox = document.getElementById('who-go'), wireGo = function(){ var g = document.getElementById('b-who'); if (g) g.onclick = function(){ openAll({ who: homeWho.slice() }); }; };
    whoBox.querySelectorAll('[data-who]').forEach(function(c){ c.onclick = function(){
      var v = c.getAttribute('data-who'), i = homeWho.indexOf(v); if (i >= 0) homeWho.splice(i, 1); else homeWho.push(v);
      c.setAttribute('aria-pressed', i >= 0 ? 'false' : 'true'); goBox.innerHTML = whoGo(homeWho); wireGo(); }; });
    wireGo();
  }
  if (heroSeen){ heroSeen.disconnect(); heroSeen = null; }
  var cta = document.getElementById('b-quiz');
  if (cta && st.screen === 'start'){
    if ('IntersectionObserver' in window){ heroSeen = new IntersectionObserver(function(en){ document.body.classList.toggle('has-bar', !en[en.length - 1].isIntersecting); }); heroSeen.observe(cta); }
    else document.body.classList.add('has-bar');
  }
  /* a need picked on the home page or a scheme page opens the list for it; it is a step of its own, so Back returns */
  app.querySelectorAll('[data-need]').forEach(function(x){ x.onclick = function(){ if (S.length) openAll({ need: x.getAttribute('data-need') }); }; });
  /* list */
  var q = document.getElementById('q'); redrawList = null;
  if (q){
    var res = document.getElementById('all-res'), ctl = document.getElementById('all-ctl'), qx = document.getElementById('q-x');
    var wireList = function(){
      var f = st.filter, again = function(){ f.shown = 20; redrawList(true); };
      var more = document.getElementById('b-more'); if (more) more.onclick = function(){ var at = res.querySelectorAll('.scard').length; f.shown += 20; redrawList(true);
        var next = res.querySelectorAll('.scard')[at]; if (next) next.focus({preventScroll: true}); };
      var bo = document.getElementById('b-out'); if (bo) bo.onclick = function(){ f.showOut = !f.showOut; again(); };
      var bf = document.getElementById('b-filter'); if (bf) bf.onclick = openSheet;
      var so = document.getElementById('sort'); if (so) so.onchange = function(){ f.sort = so.value; again(); var s2 = document.getElementById('sort'); if (s2) s2.focus({preventScroll: true}); };
      ctl.querySelectorAll('[data-rm]').forEach(function(c){ c.onclick = function(){
        var key = c.getAttribute('data-rm'), i = key.indexOf(':'), k = key.slice(0, i), v = key.slice(i + 1);
        if (k === 'who') f.who = f.who.filter(function(x){ return x !== v; }); else f[k] = '';
        again(); var bf2 = document.getElementById('b-filter'); if (bf2) bf2.focus({preventScroll: true}); }; });
      /* a need picked from the list's own shortcuts is a step of its own (Back returns to all needs); other filters stay */
      ctl.querySelectorAll('[data-pick]').forEach(function(c){ c.onclick = function(){ var o = {}, k; for (k in f) o[k] = f[k];
        o.who = f.who.slice(); o.need = c.getAttribute('data-pick'); o.shown = 20; st.filter = o; render(); remember(); window.scrollTo(0,0); }; });
      var bc = document.getElementById('b-clear'); if (bc) bc.onclick = function(){ st.filter = newFilter({ q: f.q, sort: f.sort }); redrawList(true); var bf2 = document.getElementById('b-filter'); if (bf2) bf2.focus({preventScroll: true}); };
    };
    redrawList = function(keep){ var y = window.scrollY; res.innerHTML = allResults(); ctl.innerHTML = listControls(st.filter); wireList(); remember(true);
      if (keep){ window.scrollTo(0, y); return; }
      var hd = document.querySelector('header.top'), top = res.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 8;   // keep the new list's top in view
      if (window.scrollY > top) window.scrollTo(0, Math.max(0, top)); };
    wireList();
    q.addEventListener('input', function(){ st.filter.q = q.value; st.filter.shown = 20; qx.hidden = !q.value; redrawList(); });
    q.addEventListener('keydown', function(e){ if (e.key === 'Enter') q.blur(); });
    qx.onclick = function(){ q.value = ''; st.filter.q = ''; qx.hidden = true; redrawList(); q.focus(); };
  }
  app.querySelectorAll('[data-more]').forEach(function(b){ b.addEventListener('click', function(){
    var q = b.getAttribute('data-more'); st.more[q] = true; var y = window.scrollY; render(); window.scrollTo(0, y);
    var first = app.querySelectorAll('.opt')[COMMON[q].length]; if (first) first.focus({preventScroll:true}); }); });
  app.querySelectorAll('details[data-det]').forEach(function(d){ d.addEventListener('toggle', function(){ if (d.open) fillDetails(); }); });
  fillDetails();
  var p = document.getElementById('b-print'); if (p) p.onclick = function(){ window.print(); };
  wireScheme();
  document.querySelectorAll('#app .say, #actbar .say').forEach(function(b){ b.onclick = function(){ speak(b); }; });
  app.querySelectorAll('.chk input').forEach(function(c){ c.onchange = function(){ st.ticked[c.getAttribute('data-doc')] = c.checked; }; });
  var w = document.getElementById('b-wa'); if (w) w.href = 'https://wa.me/?text=' + encodeURIComponent(waText());
}
var tsize = 0;
function applySize(){
  document.documentElement.classList.remove('big1', 'big2'); if (tsize) document.documentElement.classList.add('big' + tsize);
  document.getElementById('tsize').setAttribute('aria-pressed', tsize ? 'true' : 'false');
  document.getElementById('tsize-l').textContent = tsize === 0 ? 'अ+' : tsize === 1 ? 'अ++' : 'अ';
}
try { tsize = parseInt(localStorage.getItem('my-text-size') || '0', 10) || 0; } catch (e) {}
applySize();
document.getElementById('tsize').onclick = function(){ tsize = (tsize + 1) % 3; applySize(); try { localStorage.setItem('my-text-size', String(tsize)); } catch (e) {} };
document.getElementById('lang').onclick = function(){ lang = lang === 'hi' ? 'en' : 'hi'; INDEX = null; render(); };
var updatedSince = false, loadError = false;
function boot(d){
  DATA = d; S = d.schemes;
  try {                                                   // interface convenience only: which list version this phone saw last
    var seen = localStorage.getItem('my-data-built');
    if (seen && seen !== d.meta.built) updatedSince = true;
    localStorage.setItem('my-data-built', d.meta.built);
  } catch (e) {}
  if (!isQuiz(st.screen)) fromHash();                     // someone who has already started the questions keeps their place
  var hq = document.getElementById('hq'), typed = hq ? hq.value : '', held = hq && document.activeElement === hq;
  render();
  hq = document.getElementById('hq'); if (hq && typed){ hq.value = typed; if (held) hq.focus({preventScroll: true}); }
  remember(true);
}
if (/^#\/(q\/\d+|help|mine|all)$/.test(location.hash)) fromHash();   // pages that need no scheme data open at once
render();                                                  // first screen at once, before the scheme list arrives
fetch('data.json').then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }).then(boot)
  .catch(function(){ loadError = true; render(); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}
})();

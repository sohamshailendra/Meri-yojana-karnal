# Online research on open items in the Schemes Master (2 December 2026)

Covers the 105 citizen-facing rows of `Karnal_Schemes_Master_v5_11_Dec2026.xlsx` whose online verification was open (not verified, partly verified, conflict, rates not found, no website link, or status "Verify current status") and 4 candidate rows. The full record for every row, with every source, is in `research/gaps-dec2026.json`.

## How far to trust this

- **Read on the official page**: the page or PDF was opened and the figure read there. 45 rows were re-checked this way (marked "page" below).
- **Search snippet only**: the first pass could not open government sites, so the finding rests on the snippet a search engine showed, even where the snippet came from an official site. Treat as a lead, not as verified.
- Sites that refuse connections from outside India could not be opened at all: hrylabour.gov.in, saralharyana.gov.in, dbtharyana.gov.in, agriharyana.gov.in, haryanascbc.gov.in, itiharyana.gov.in, pashudhanharyana.gov.in, hslsa.gov.in. myscheme.gov.in pages load empty without a browser. All labour-board rows (BOCW, HLWB) are therefore snippet-only.
- Some official PDFs are scans and were read as images (WCD-015 advertisement, TECH-001 letter). Re-read before quoting.

## Applied to the website

Only what was read on an opened official page, or what the sheet itself already records. Each is an entry under `corrections` in `scripts/master-extras.json` and must be carried into the sheet.

| Scheme | Changed | Why | Source |
|---|---|---|---|
| DIC-003 PMEGP scheme | level | PMEGP is a Central Sector scheme run through KVIC; the sheet's own remark on DIC-003a says the parent row is to be corrected. | Schemes Master v5.11, DIC-003a Remarks (opened 02-12-2026) |
| SEWA-018 Financial Assistance to Kashmiri Migrant Families | benefit, benefit_short, link, verif_raw, verified | Sheet listed three conflicting rates (₹1,250 / ₹1,500 / ₹1,700). The department page states ₹1,700. | socialjusticehry.gov.in/financial-assistance-to-kasmiri-migrants-families-schemes/ (opened 02-12-2026) |
| SCI-002 Promotion of Science Education (POSE) Scholarship | benefit, benefit_short, elig_text, link, verif_raw, verified, note, note_hi | Sheet had no amount ('to be confirmed'). | harchhatravratti.highereduhry.ac.in/Notices/POSEGuidelinesandAnnesures2026.pdf (opened 02-12-2026) |
| EDU-006 Grand Son & Grand Daughter of freedom fighter | gender | The department's notification is titled 'Monthly Stipend to Grandson and Granddaughter of Freedom Fighters studying in classes Ist to XIIth' (boys and girls); the sheet's Gender = F hid it from boys. The SC/BC-A condition is also not in the notification but is left for the DEO to confirm. | Directorate of School Education memo dated 24-08-2021, cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/08/2021082523.pdf (opened 02-12-2026) |
| FISH-002 Intensive Fisheries Development Programme | benefit, benefit_short, link, verif_raw, verified | Sheet gave the SC net rate (60%, ₹24,000) as this programme's; the department pages give 50% / ₹20,000 here and 60% under the SC scheme. | harfish.gov.in scheme pages for each component (opened 02-12-2026) |
| TECH-001 Merit Scholarship in Government and Govt-aided Pol | benefit, benefit_short, link, verif_raw, note, note_hi | Sheet had 'Scholarship as notified (confirm)'. | harchhatravratti.highereduhry.ac.in/Notices/Merit_cum_means_2024.pdf (opened 02-12-2026) |
| FOR-006 Van Mitra Scheme (Gazette Notification 30.07.2024) | link, note, note_hi | Scheme page with the gazette notification found; registration status stated there. | haryanaforest.gov.in/van-mitra-scheme/ (opened 02-12-2026) |
| RD-006 Pradhan Mantri Krishi Sinchayee Yojana – Watershed | link, note, note_hi | Area scheme; the department page names the project districts. | haryanarural.gov.in PMKSY watershed page (opened 02-12-2026) |
| COOP-002 Ekmusht Niptan Yojana – one-time settlement of PAC | note, note_hi | Sheet's own change log records the window as reported to 31-03-2026; no extension found in the Budget 2026-27 papers or press. | Schemes Master v5.11 change log; Haryana Budget Speech 2026-27 (opened 02-12-2026) |
| WCD-009 Mukhyamantri Doodh Uphar Yojana | link | A page specific to the scheme, in place of no link or the department home page. | wcdhry.gov.in/schemes-for-children/poshan-abhiyan/ – department page describing the fortified milk scheme (opened 02-12-2026) |
| WCD-014 State After Care Home for Girls (Nari Niketan) | link | A page specific to the scheme, in place of no link or the department home page. | wcdhry.gov.in/dbt-schemes/ – department DBT scheme list naming the scheme (opened 02-12-2026) |
| WCD-015 Widows and Destitute Women Homes (Mahila Ashram) | link | A page specific to the scheme, in place of no link or the department home page. | wcdhry.gov.in/mahila-ashram-karnal/ – department notice of 07-07-2026 with the admission advertisement and guidelines (opened 02-12-2026) |
| SEWA-014 Pradhan Mantri Adarsh Gram Yojana (PMAGY) – now un | link | A page specific to the scheme, in place of no link or the department home page. | haryanarural.gov.in/pradhan-mantri-adarsh-gram-yojana-pmagy/ – department scheme page (opened 02-12-2026) |
| RD-014 Mahatma Gandhi Gramin Basti Yojana Scheme (MGGBYS) | link | A page specific to the scheme, in place of no link or the department home page. | haryanarural.gov.in/mahatama-gandhi-gramin-basti-yojna-scheme-mggbys/ – department scheme page (opened 02-12-2026) |
| FOR-005 F.F. Clone – Farm Forestry (Quality/Clonal Seedlin | link | A page specific to the scheme, in place of no link or the department home page. | haryanaforest.gov.in/agro-forestry/ – department agro-forestry page (opened 02-12-2026) |
| FISH-004 Scheme for Ornamental Fisheries | link | A page specific to the scheme, in place of no link or the department home page. | harfish.gov.in/scheme/pradhan-mantri-matsya-sampada-yojana-pmmsy-27/ – department page for the ornamental fish unit under PMMSY (opened 02-12-2026) |
| HSFDC-014 Drone Udyami | note | Sheet says the window is closed; the HSFDC portal carries a notice dated 06-10-2026 that online applications are open from that date. | hscfdc.org.in (opened 02-12-2026) |

## Summary by outcome

| Outcome | Rows |
|---|---|
| Sheet needs correcting | 19 |
| Looks closed or inactive | 3 |
| Partly settled | 59 |
| Sheet confirmed | 25 |
| Nothing found | 3 |

## Page checks that contradicted the first pass

Where the opened page disagreed with the snippet-based finding, the page wins. These first-pass proposals should **not** be used:

- **EDU-006**: "No school-level scheme/rate for grandchildren of freedom fighters could be found; every result points to the college scheme". Page says: "(v) Providing the incentives to the students (Boys & Girls) of grand children of freedom fighter in the state for the classes 1st to 12th."
- **EDU-006**: "Sheet's eligibility 'SC BC A students' and Gender 'F'". Page says: "Notification of Monthly Stipend to Grandson and Granddaughter of Freedom Fighters studying in classes Ist to XIIth"
- **EDU-017**: "No official order found". Page says: "Notification of Providing Free Bicycles to SC Students Boys and Girls studying in classes IX and XI under Section-7 of the Aadhaar Act, 2016"
- **HED-004**: "Applicant must be SC (Buddy4Study listing)". Page says: "Eligibility page row: 'Consolidated Stipend Scheme For Grand Children of Freedom Fighters (2010-11) \| Govt & Aided \| Any \| N/A \| Haryana \| >=50%' (Category = Any)"
- **HED-005**: "One aggregator shows this scheme's 2026-27 date as 'to be announced'". Page says: "Free Books For SC Students \| Open till 31/12/2026"
- **HED-010**: "Second income slab is Rs 20,000 / Rs 24,000 (sheet's '2,0000'/'2,4000' assumed to be typing slips)". Page says: "other with income over Rs. 12,000/- but not exceeding Rs.2000/- per annum, except in the case of technical degree courses ... where the limit way be Rs.2,400 per annum."
- **HED-010**: "Aggregators: scheme closed / 2025-26 round closed". Page says: "Lower Income Group Scheme \| Open till 31/12/2026"
- **TECH-001**: "To 15% of the students enrolled in the semester". Page says: "to 15% students of the total sanctioned admission capacity on the basis of merit in that semester or actual intake whichever is less"
- **FISH-002**: "SC net example: 60% of Rs 40,000, max Rs 24,000 (given in sheet under IFDP)". Page says: "Intensive Fisheries Development Programme – Subsidy on Purchase of Fishing Nets: 1. Project Cost Rs. 40,000/- 2. Subsidy of 50% or an amount of ₹20,000 per beneficiary, whichever is lower."
- **FISH-002**: "best_link .../scheme/intensive-fisheries-development-programme/ is the IFDP scheme page". Page says: "Intensive Fisheries Development Programme – Subsidy on Renovation of ponds"
- **FOR-006**: "Minimum of 10 pits is NOT in the scheme document (finding proposes dropping it)". Page says: "given opportunity to plant minimum of 10 and upto 1000 saplings on non-forest land"
- **FOR-006**: "'65 plants per acre' is NOT in the scheme document (finding proposes dropping it)". Page says: "The minimum plant-to-plant distance will be around eight meters. With this spacing, about 65 plants per acre can be planted."
- **FOR-006**: "Written consent of landowner plus a 10-year no-felling agreement". Page says: "he will obtain consent from the owner/authorised person in writing. [gazette has no 10-year no-felling agreement; that is only in the Feb-2024 draft]"
- **FOR-006**: "Timeline: registration Feb/March; pits by 10 June; planting 1 July-15 August". Page says: "i. February/March: Registration, selection and training. ii. July 15th to August 31st: Pit digging and Plantation along with geotagging."
- **FOR-006**: "Honorarium credited in the last week of each month". Page says: "in the first week of every following month of maintenance/ protection works"
- **FOR-006**: "The 30-07-2024 gazette notification was not found". Page says: "Haryana Government Gazette ... No. 31–2024] CHANDIGARH, TUESDAY, JULY 30, 2024 ... Notification The 19th July, 2024 No. 2045-Ft-1-2024/3971.— Van Mitra Scheme"
- **FOR-006**: "Whether registration is open". Page says: "Portal closed for Registration on 27.03.2024"
- **WCD-003**: "Funding source (District Child Welfare Fund / DLSA fund) not visible". Page says: "CWC may recommend immediate payment ... to any of the followings:- (i) the DLSA under Section 357A; or; (ii) the DCPU out of such funds placed at their disposal by state or; (iii) funds maintained under section105 of the Juvenile Justice (Care and Protection o"
- **WCD-008**: "Kasturba Gandhi Vidyalaya item is not from the page (only from 2021 launch reports)". Page says: "Adolescent girls orphaned due to Covid, preference will be given for education in Kasturba Gandhi Balika Vidyala’s (KGBVs) and an additional financial assistance of Rs. 1500/- will also be provided. (Nodal – Education Department for implementation)"
- **WCD-012**: "HSFDC Mahila Samridhi Yojana: Rs 60,000 at 5% (sheet) – could not be confirmed". Page says: "महिला अधिकारिता योजना (केवल महिलाओं के लिए) में लाभार्थी अधिकतम 1.00 लाख रुपये तक का ऋण प्राप्त कर सकते हैं ... राशि (रु.) 100000/- लिंग महिला ब्याज% प्रति वर्ष 6% दंड ब्याज% 4%"
- **WCD-012**: "HMSY is for SC women (BPL / income up to Rs 3 lakh)". Page says: "स्वरोजगार हेतु एनएसकेएफडीसी सहायता प्राप्त योजनाएँ (केवल सफाई कर्मचारियों और उनके आश्रितों के लिए) ... एनएसकेएफडीसी योजनाओं के तहत कोई आय सीमा नहीं है, केवल व्यवसाय ही पात्रता के लिए मानदंड है।"
- **WCD-012**: "Other sources: Rs 1,00,000 at 4% or Rs 1,40,000". Page says: "100000/- महिला 6% 4%"
- **WCD-015**: "Admission rules, documents and allowances paid to residents were not found online". Page says: "(Public Advertisement PDF linked from https://wcdhry.gov.in/mahila-ashram-karnal/, published July 7, 2026) 'Maintenance allowance Family Rs.600/- per month per head. Single widow/destitute women Rs.700/- per month. Clothing allowance to the family Rs.150/- per"
- **SEWA-018**: "Rs 1,700 is with effect from 01-11-2025". Page says: "@ Rs. 1700/- p.m. per member of the family(w.e.f 1.01.2024)  [the reachable Social Justice page couples Rs 1700 with 1.01.2024; the sewa.haryana.gov.in page that reportedly says 1.11.2025 could not be opened]"
- **SEWA-018**: "The Social Justice page is an older page showing Rs 1,500 from 01-01-2024". Page says: "@ Rs. 1700/- p.m. per member of the family(w.e.f 1.01.2024) ... Last Updated: 30.07.2026"
- **DWO-007**: "Application is on NSP (scholarships.gov.in) for Haryana students". Page says: "NSP 'Schemes on NSP' for Academic Year 2026-27, State of Haryana, lists only: 'PM YASASVI Post Matric Scholarship Scheme For OBC EBC And DNT - Haryana' and 'Post Matric Scholarship For SC Students - Haryana' (Scheme Open from : 09-09-2026; Student Application "
- **RD-006**: "Whether any WDC project is sanctioned in Karnal (open question)". Page says: "five districts of the state i.e. Bhiwani, CharkhiDadri, Gurugram, Mahendragarh and Y/Nagar ... PMKSY-WDC 1.0 Batch-VI (100% state funded) ... in district of Ambala, Hisar, Bhiwani, Rewari, Mahendergarh and Yamuna-Nagar"
- **HSFDC-013**: "Loan ceiling Rs 30 lakh for study in India and Rs 40 lakh abroad (secondary sources)". Page says: "भारत में अध्ययन के लिए : रु. 40.00 लाख तक ; विदेश में अध्ययन के लिए : रु. 40.00 लाख तक"
- **HSFDC-013**: "Scheme is being offered / publicised (Tribune report)". Page says: "फिलहाल यह योजना सक्रिय नहीं है!"
- **HSFDC-014**: "Sheet remark: 'No later round is shown on the portal as of 02-12-2026' / application window closed". Page says: "06.10.2026 — ऑनलाइन आवेदन पोर्टल पंजीकरण एवं आवेदन जमा करने हेतु दिनांक 06 अक्टूबर 2026 से खुला रहेगा।  Top ticker: सूचना: ऑनलाइन रजिस्ट्रेशन और एप्लीकेशन अब खुले हैं। अभी अप्लाई करें!"

## Sheet needs correcting (19)

### HLWB-001 Scholarship Scheme for children of contributory workers.

*Basis: search snippet only; source quality official*

The 'conflict' is a punctuation slip in the sheet, not a real disagreement: the sheet's text was copied with each amount attached to the wrong (following) class. Read correctly – amount after the class, as on the Hindi page – it agrees with the official hrylabour.gov.in page (schemeDetailFront/73) and with myScheme: Class 9-10 Rs 10,000, Class 11-12 Rs 12,000, graduation Rs 15,000, engineering Rs 20,000. The official page also shows the Rs 27,000 salary limit and the 31 December deadline, matching the sheet (myScheme's Rs 25,000 is older).

Proposed for the sheet (first pass):

- **Benefit Provided** → Scholarship per year: Class 9th-10th – Rs 10,000. ITI diploma – Rs 10,000. Class 11th-12th – Rs 12,000. All types of graduate degrees – Rs 15,000. Polytechnic diploma, CA, D.Pharmacy, ANM, GNM and other undergraduate diplomas – Rs 15,000. All types of engineering degrees, B.Pharmacy – Rs 20,000. All postgraduate degrees/diplomas, B.Sc. Nursing – Rs 20,000. All types of medical degrees (MBBS, BDS, BAMS etc.) – Rs 21,000.

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/73> (not opened)

**Department to confirm:** (1) The official snippet labels the amounts as 'for boys' – confirm whether girls get the same or higher amounts. (2) Polytechnic, postgraduate and medical slabs (Rs 15,000 / 20,000 / 21,000) come from the sheet's own text re-read in the right order; one garbled snippet read engineering as Rs 15,000 – HLWB rate card should settle these. (3) A snippet mentions an amended version dated 09-10-2024 with different wording on number of children and on self-employed workers – confirm '2 boys + 3 girls' still holds.

### BOCW-027 

*Basis: search snippet only; source quality official; not shown on the website*

Confirmed with one refinement: the Board's page (snippet) says it bears the actual hostel expenses of dependent children of registered workers studying in government or private institutions up to a maximum of Rs 1,20,000 per year – the candidate row omits 'actual expenses' and 'per year'. myScheme carries the same scheme (fahfptihbocwwb). The one-year membership condition comes from related scheme pages and secondary sources, not from a snippet of this scheme's own page.

Proposed for the sheet (first pass):

- **Benefit (as found)** → Actual hostel expenses up to Rs 1,20,000 per year for children studying professional/technical courses in recognised government or private institutions

Link: <https://www.myscheme.gov.in/schemes/fahfptihbocwwb> (not opened)

**Department to confirm:** Exact hrylabour.gov.in page number (the candidate cites schemeDetail/149, which the master sheet also cites for the home-town fare scheme – one is wrong). Membership period (1 year – secondary only), limit on number of children (one source says three), and whether payment goes to the institution. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### EDU-025 Award for Punjabi as Second Language (Board Matric exam) – Classes 11–12

*Basis: page; source quality secondary*

This row can be filled in. The scheme is the 'Punjabi Language Scholarship Scheme' on myScheme, started in 2005-06 by the Haryana Education Department: students who secure merit in the Punjabi subject in the HBSE Class 8 or Class 10 exam and continue Punjabi in Class 9 or 11 get a monthly scholarship, renewed in the next class on satisfactory performance. Third-party pages that mirror the scheme agree on Rs 50 a month in Classes 9-10 and Rs 75 a month in Classes 11-12, for Govt-school students, with no separate application. The amounts were not seen on the official page itself, and no 2026 order was found.

**Read on the official page:** The Rs 50 / Rs 75 rates are now read on official department pages (Plan 2010-11 scheme note, and the 2006-07 note at https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2020/12/2020123098.pdf: 'Rs.50/- per month during 9th and 10th class and Rs.75/- per month per student during 11th and 12th class'). Number of awards, which the finding left open: 'There are 30 Scholarships on the basis of 8th Class and 30 Scholarship on the basis of 10th Class examination' - 60 in the whole State ('awarded to 30 students in each class from 9th to 12th in the State Merit'), not per district; outlay only Rs 0.90 lakh. So it is a State merit list; very few Karnal students would get it. The 2021 DBT list names only the Class XI-XII leg (on Matric exam).

Proposed for the sheet (first pass; check against the page reading above):

- **Eligibility & Target Beneficiaries** → Target: Govt-school students who secured merit in the Punjabi subject in the Haryana Board Class 10 exam and continue to study Punjabi in Classes 11–12 (a similar award covers Classes 9–10 on Class 8 merit). Eligibility: Selected on merit from board results; renewed in the next class on satisfactory performance.
- **Benefit Provided** → Scholarship of ₹75 per month in Classes 11–12 (₹50 per month in Classes 9–10), paid to the student's bank account (rates from scheme mirror pages – DEO to confirm).
- **How to avail** → No separate application. The school identifies eligible students from the board result and sends the names through the DEO.
- **Portal / Link** → https://www.myscheme.gov.in/schemes/eeepl

Link: <https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/06/2021060221.pdf>

**Department to confirm:** DEO to confirm the Rs 75 / Rs 50 rates are current and how many students per district are selected. Amounts were not read on an official page.

### SCI-002 Promotion of Science Education (POSE) Scholarship

*Basis: page; source quality official*

The amount can now be filled in from the official 2025 guidelines and myScheme: Rs 4,000 a month in years 1-3 and Rs 6,000 a month in years 4-5, plus a one-time mentorship grant of Rs 12,000 (3-year B.Sc.), Rs 17,000 (4-year B.S.) or Rs 22,000 (5-year integrated M.Sc.). Applicants must have passed Classes 10 and 12 from a school in Haryana; aggregators add a minimum of 80% (Haryana Board) or 85% (other boards). The 2026-27 round is open on Har-Chhatravratti until 12 January 2027.

**Read on the official page:** These are the 2026-27 guidelines (the finding had only seen 2025): rates unchanged. 'Number of Scholarships- 250 (up to post-graduate level)'. Students who passed X or XII outside Haryana are not excluded: 'have to produce Haryana Residence Certificate'. Marks condition waived for IIT/ISI/IISER/NISER/DAE-CBS/IISc admits. Continuation needs 'at least 60% marks in each semester'; 'will not be entitled for any other scholarship'; paid 12 months a year in 'two half yearly installments'. Merit = Class 12 English/Hindi (better) + best three of Physics/Chemistry/Maths/Biology; 2% extra weightage for rural non-elite school (11th and 12th).

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → ₹4,000 per month in years 1–3 and ₹6,000 per month in years 4–5, plus a one-time mentorship grant of ₹12,000 (3-year B.Sc.), ₹17,000 (4-year B.S.) or ₹22,000 (5-year Integrated M.Sc./M.S.).
- **Eligibility & Target Beneficiaries** → Target: Meritorious students admitted to first year of B.Sc./B.S./B.Stat/B.Math/Integrated M.Sc./M.S. in basic & natural sciences (22 listed subjects). Eligibility: Passed Class 10 and Class 12 from a school in Haryana, with at least 80% (Haryana Board) or 85% (other boards) as per the year's guidelines; selection on merit; PPP required.
- **How to avail** → Apply online on harchhatravratti.highereduhry.ac.in. For 2026-27 the last date is 12 January 2027.

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/POSEGuidelinesandAnnesures2026.pdf>

**Department to confirm:** Number of scholarships for 2026-27 and whether the 2026-27 guidelines changed any rate (only the 2025 guidelines were seen). Helpline in listing: 0172-2563439.

### AGR-020 Technology Mission on Sugarcane

*Basis: official PDF read; source quality official*

The row can now be filled from official documents. The Economic Survey 2025-26 lists the 2025-26 rates: wide-row planting Rs 3,000 per acre, single-bud sowing Rs 3,000 per acre, seed nursery Rs 5,000 per acre, tissue-culture seedlings Rs 8 per seedling, Rs 5,000 per acre for growing variety Co-15023 and Rs 5,000 per acre for selling it as seed, and a mini sugarcane harvester at 50% or Rs 1 lakh. The Budget Speech 2026-27 raises wide-row (4 feet) and single-bud incentives to Rs 5,000 per acre and makes tissue-culture seedlings free. The scheme runs since 2010-11 in sugar-mill areas, pays through DBT, and has Rs 200 crore in 2026-27 (most of it the SAP–FRP cane price subsidy routed through mills).

Proposed for the sheet (first pass):

- **Benefit Provided** → Wide-row planting (rows 4 feet apart): ₹5,000 per acre (raised from ₹3,000 in Budget 2026-27). Single-bud planting: ₹5,000 per acre (raised from ₹3,000). Seed nursery: ₹5,000 per acre. Growing variety Co-15023: ₹5,000 per acre; selling Co-15023 as seed: ₹5,000 per acre. Tissue-culture seedlings: free from 2026-27 (earlier ₹8 per seedling subsidy). Mini sugarcane harvester for farmer/CHC: 50% or ₹1 lakh, whichever is less. Also training camps and exposure visits. Paid by DBT.
- **Eligibility & Target Beneficiaries** → Target: Sugarcane growers. Eligibility: Cane grower in the assigned area of a sugar mill (all categories of farmers) who adopts the notified method or variety.
- **Status** → Active – Rs 200 crore in Budget 2026-27; enhanced ₹5,000 rates announced in Budget 2026-27 (DDA to confirm the order implementing them).

**Department to confirm:** DDA / Cane Manager, Karnal Cooperative Sugar Mill to confirm that the Rs 5,000 rates are in force for 2026-27 planting, the per-farmer acreage limit, and whether the claim is filed at the mill or on agriharyana.gov.in. No online application page was found.

### FISH-004 Scheme for Ornamental Fisheries

*Basis: page; source quality official*

The State 'Scheme for the Ornamental Fisheries' is not a unit subsidy. The budget memorandum describes it as running the ornamental fish hatchery and giving in-house training in ornamental fish breeding and rearing to educated youth at Government Fish Seed Farm Saidpura (Karnal), the Jyotisar sub-centre and the Aquaculture Research and Training Institute, Hisar, plus district awareness camps and public aquariums. It has Rs 3.60 crore in 2025-26 and Rs 4.00 crore in 2026-27. Subsidy for setting up an ornamental unit comes from PMMSY, as the sheet already says; the PMMSY 40%/60% figure was not re-checked in this pass.

**Read on the official page:** PMMSY ornamental components on the department site (dated 13/11/2024, apply on SARAL), all '40% ... for General Category and 60% ... for SC/ Women Beneficiary': Medium Scale Ornamental fish Rearing unit - Rs 8.00 lakh per unit (/pradhan-mantri-matsya-sampada-yojana-pmmsy-27/); Integrated Ornamental fish unit - 'Project Cost Rs. 25.00 lakh Per Unit' (/pmmsy-28/); Freshwater Ornamental Fish Brood Bank - 'Project Cost Rs. 100.00 lakh Per Unit' (/pmmsy-30/); also fish kiosk incl. aquarium/ornamental kiosk and retail markets. Training: https://harfish.gov.in/farmers-training/ has 2026-27 schedules for 'Principal ARTI Hisar' and 'Training Sub-Centre ARTI Hisar, Jyotisar' (scanned PDFs; 5-day batches for farmers from 20/04/2026). No Saidpura (Karnal) schedule and no stipend/fee statement is posted there.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → State scheme: free in-house training in ornamental fish breeding and rearing for educated youth at Government Fish Seed Farm, Saidpura (Karnal), the Jyotisar sub-centre and the Aquaculture Research and Training Institute, Hisar; district awareness camps and workshops. It does not itself give a unit subsidy. For setting up a unit, subsidy is under PMMSY: a medium-scale ornamental unit (cost ₹8 lakh) gets 40% (general) / 60% (SC, women).
- **Remarks** → State scheme is training and awareness (training site at Saidpura, Karnal) – see Haryana Budget 2025-26 Explanatory Memorandum; unit subsidy is through PMMSY. Training schedule and any stipend to be confirmed with DFO.

Link: <https://harfish.gov.in/scheme/pradhan-mantri-matsya-sampada-yojana-pmmsy-27/>

**Department to confirm:** DFO Karnal to confirm the training calendar at Saidpura, duration, whether a stipend is paid, and the current PMMSY ornamental unit rates.

### FISH-005 Scheme for Agriculture Human Resource Development (Fisheries training)

*Basis: page; source quality official*

This does not look like a citizen benefit. The Fisheries Department's budget table lists it as 'Scheme for Agriculture Human Resources Development – Establishment Expenses' (revised budget 2025-26 Rs 779 lakh, expenditure Rs 735 lakh), i.e. a head that pays the department's training/extension establishment. No stipend, course list or application route was found, and the scheme is not described in the 2025-26 welfare-schemes memorandum. The training a citizen can actually get is the ornamental fisheries training (FISH-004) and PMMSY training.

**Read on the official page:** The department's public scheme list (51 scheme pages opened) contains no 'Human Resources Development' scheme, which is consistent with the finding that it is a budget/establishment head. What the public sees is the Farmers Training page: 2026-27 schedule of ARTI Hisar shows 5-day 'Training Programme' batches for 'Farmers' (e.g. '20/04/2026 to 24/04/2026 ... Preparation of Nursery and Management for stoking of fish seed and shrimp seed'), plus batches for Govt fishermen and departmental staff. Stipend or travel allowance: not stated on page.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → No direct benefit to apply for – this budget head pays the Fisheries Department's training and extension staff. Fish-farmer training itself is given free through the District Fisheries Officer (see the Ornamental Fisheries and PMMSY rows); any stipend to be confirmed by DFO.
- **Status** → Departmental establishment head (funded in 2025-26) – not a citizen-facing scheme; recommend hiding from the finder unless DFO confirms a stipend.

Link: <https://harfish.gov.in/farmers-training/>

**Department to confirm:** DFO Karnal to confirm whether any stipend or travel allowance is paid to trainees under this head. No dedicated web search could be run (search limit reached).

### FOR-006 Van Mitra Scheme (Gazette Notification 30.07.2024)

*Basis: page; source quality official*

I read the Haryana Government's Van Mitra scheme document (English and Hindi, February 2024). The payment schedule in the sheet is right: Rs 20 per pit, Rs 30 per planted sapling, then Rs 10 / Rs 8 / Rs 5 / Rs 3 per surviving sapling per month in years 1 to 4, paid by DBT; one family member aged 18–60, PPP income below Rs 1.8 lakh, maximum 1,000 saplings, 7,500 Van Mitras. Three points in the sheet are not in the document: a minimum of 10 pits, '65 plants per acre' (the document says minimum 8 metres plant-to-plant), and priority for minority/SC families (the document gives priority to lower income and younger applicants). The document adds Rs 25 per plant when plants on someone else's land are handed over after four years. The 30-07-2024 gazette notification itself was not found; the 2025-26 budget memorandum still lists the scheme, and a September 2026 UNI headline about clearing Van Mitra dues suggests it is running with payment delays.

**Read on the official page:** IMPORTANT: the gazette notification (notification dated 19 July 2024, published 30 July 2024) is posted on the Forest Department's Van Mitra page and supersedes the Feb-2024 document the finding relied on. On three points the SHEET was right and the finding's proposed corrections are wrong: (1) minimum 10 - 'minimum of 10 and upto 1000 saplings'; (2) 'about 65 plants per acre can be planted'; (3) the sheet's 'only native and multipurpose tree' wording is the gazette's own. Points in the finding's proposed text that are NOT in the gazette: priority to lower-income/younger applicants, 7,500 Van Mitras, the 10-year no-felling agreement, pits by 10 June / planting 1 July-15 August, payment in the last week of the month. Gazette instead says: pit digging and plantation 'July 15th to August 31st'; Rs 10/8/5/3 paid 'in the first week of every following month'; registration on 'Van Mitra Portal/app'; land to be 'Panchayat land, institutional land, and government land (e.g., schools, colleges, dispensaries, government offices, water-works etc.), as well as village ponds, panchayat buildings, shamshaan ghaats, non-notified roads'; 'If more than 10% of claimed work is found to be false, Van Mitra shall be disengaged'; Ek Ped Maa Ke Naam trees can be handed to a Van Mitra who then gets the Rs 10/month maintenance incentive; Forest Dept supplies saplings (plus 10% for replacing dead ones). Status: the official page says 'Portal closed for Registration on 27.03.2024' - new registrations are not open. Portal for registered applicants: http://164.100.137.122/vanMitra (returned 403 from here).

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Community-led plantation on non-forest land with performance-linked honorarium to registered ‘Van Mitra’. Eligibility: one member (age 18–60) of a PPP-verified family with annual income below ₹1.80 lakh; up to 1,000 saplings; geo-tagging on the Van Mitra app is mandatory. Payments: first year – ₹20 per pit after geo-tagging (end June); ₹30 per planted sapling (end July/August); ₹10 per surviving sapling per month from September. Second year – ₹8, third year – ₹5, fourth year – ₹3 per surviving sapling per month. If planted on someone else's land, ₹25 per plant when handed over to the owner after 4 years. Paid by DBT.
- **Required Documents** → Parivar Pehchan Patra (income below ₹1.80 lakh), Aadhaar-seeded bank account, mobile phone with the Van Mitra app; written consent of the landowner and a signed agreement not to fell for at least 10 years if the land is not your own. Only tree species may be planted (not eucalyptus or poplar), at least 8 metres apart.
- **How to avail** → Register one family member on the Van Mitra mobile app (February–March) → department training → arrange land and dig pits by 10 June, upload geo-tagged photos → collect saplings from the Forest Department and plant 1 July–15 August, upload geo-tags → upload survival every month → honorarium credited by DBT in the last week of each month. Priority goes to lower-income families and younger applicants. Eucalyptus and poplar are not allowed.
- **Status** → Active – terms verified against the Government scheme document (Dec-2026); DFO to confirm whether new registrations are open for 2027 planting and the position on pending payments.

Link: <https://haryanaforest.gov.in/van-mitra-scheme/>

**Department to confirm:** The gazette notification dated 30-07-2024 named in the scheme title was not found (a later notification could have changed terms such as the pit minimum). DFO Karnal to confirm it, the current app/portal address, and whether registration is open.

### WCD-012 Women self-employment loans – HWDC Individual Loaning Scheme & Haryana Mahila Samridhi Yojana (HSFDC)

*Basis: page; source quality official*

HWDC's own pages (hwdcl.org) give the Individual Loan Scheme terms: woman aged 18-60, family income up to Rs 1.80 lakh (an older version of the page says Rs 1.50 lakh), spouse/parents not income-tax payers, project cost up to Rs 1.5 lakh, subsidy 25% capped at Rs 10,000 for general categories and Rs 25,000 for SC women (from 15-11-2019), beneficiary share 10%, rest bank loan. The sheet's age 18-55, income Rs 3 lakh and a flat Rs 25,000 cap are therefore wrong for this component; the Rs 3 lakh figure belongs to HWDC's separate widow loan scheme. Matrushakti Udyamita figures in the sheet are confirmed. The HSFDC Mahila Samridhi Yojana figures (Rs 60,000 at 5%) could not be confirmed: sources give Rs 60,000 at 5%, Rs 1,00,000 at 4% and Rs 1,40,000.

**Read on the official page:** HSFDC home page, panel 'महिला समृद्धि योजना' (listed only under NSKFDC-assisted schemes, i.e. for safai karamcharis and their dependents, not all SC women): loan up to Rs 1.00 lakh, interest 6% p.a. for women, penal interest 4%; no income limit for eligibility ('केवल व्यवसाय ही पात्रता के लिए मानदंड है') but the up-to-50% subsidy is only for SC beneficiaries with PPP-verified family income up to Rs 3.00 lakh; age 18-55, woman, permanent resident of Haryana; guarantee needed above Rs 1.00 lakh; approval level NSKFDC; activities: kiryana/cloth shop, boutique, maniyari shop, beauty parlour, readymade garments. The panel is NOT marked 'not active'. WCD RTS Notice Board also lists 'Education Loan Scheme' (30 days) and 'Subsidized Scheme for Widows' (30 days), all on SARAL.

Proposed for the sheet (first pass; check against the page reading above):

- **Eligibility & Target Beneficiaries** → Target: Women micro-entrepreneurs; SC women. Eligibility: HWDC Individual Loan Scheme: Haryana women aged 18–60, family income ≤ ₹1.80 lakh a year, husband/parents not income-tax payers. HWDC scheme for widows: annual income ≤ ₹3 lakh. Matrushakti Udyamita: women 18–60, family income ≤ ₹5 lakh (PPP-verified). HMSY (HSFDC): SC women for micro-enterprise (boutique, dairy, beauty parlour, shop etc.) – income limit to be confirmed by District Manager HSFDC.
- **Benefit Provided** → Matrushakti Udyamita (HWDC): collateral-free loan up to ₹5 lakh, 7% interest subvention for 3 years, 3-month moratorium. HWDC Individual Loan Scheme: bank loan for a project up to ₹1.5 lakh with 25% subsidy from HWDC (maximum ₹10,000 for general categories, ₹25,000 for SC women); beneficiary's own share 10%. HWDC scheme for widows: loan up to ₹3 lakh with 100% interest subvention for 3 years (maximum ₹50,000). HMSY (HSFDC): small loan for SC women – amount and interest rate to be confirmed by District Manager HSFDC (sources give ₹60,000 at 5% and ₹1,00,000 at 4%).
- **Max age** → 60
- **Income cap (₹ p.a.)** → 500000
- **Portal / Link** → https://www.hwdcl.org/schemes.php (scheme details) / https://saralharyana.gov.in (apply)

Link: <https://hscfdc.org.in/>

**Department to confirm:** HSFDC to confirm the current Mahila Samridhi Yojana loan ceiling, interest rate and income limit; HWDC to confirm that Rs 1.80 lakh (not Rs 1.50 lakh) is the current income limit for the individual loan. The proposed income cap of 500000 is the widest component limit so that the finder does not wrongly exclude Matrushakti applicants.

### SEWA-018 Financial Assistance to Kashmiri Migrant Families

*Basis: page; source quality official*

The conflict is resolved in favour of Rs 1,700: the SEWA Haryana scheme page now shows Rs 1,700 per month per family member with effect from 01-11-2025. The older Social Justice page (Rs 1,500 from 01-01-2024) and the myScheme page (Rs 1,250, family ceiling Rs 6,250) are out of date. Press reports of the pension revision (ThePrint, Outlook Money) give the family ceiling as Rs 8,500. Income limit Rs 2 lakh and the 5-year period are confirmed on the official page.

**Read on the official page:** Social Justice page (last updated 30.07.2026) now shows Rs 1700 but with the date '(w.e.f 1.01.2024)' – the amount was evidently updated without the date, so the effective date of the Rs 1,700 rate is not reliably stated here. Very small scheme: 'At present, 9 beneficiaries'; table shows 4 beneficiaries in 2022-23. RTS page (https://socialjusticehry.gov.in/services-under-rts/): 'Financial Assistance to Kashmiri Migrants – Form – 60 days – https://saralharyana.gov.in'; designated officer is the District Social Welfare Officer.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → ₹1,700 per month for each family member (w.e.f. 01-11-2025), up to ₹8,500 per family per month, for a total of 5 years.
- **Portal / Link** → https://sewa.haryana.gov.in/financial-assistance-to-kasmiri-migrants-families-schemes/

Link: <https://socialjusticehry.gov.in/financial-assistance-to-kasmiri-migrants-families-schemes/>

**Department to confirm:** The Rs 8,500 family ceiling comes from press reports, not from the official page snippet or the order – DSWO to confirm from the notification.

### HLTH-011 Family Planning Compensation Scheme – wage-loss compensation to sterilisation acceptors

*Basis: search snippet only; source quality official*

The sheet treats Haryana as a non-high-focus State (vasectomy Rs 1,100; tubectomy Rs 600 / Rs 250). A CAG audit report on Haryana (2024, chapter 7) states that under the Enhanced Compensation Scheme 2014 Haryana was included among the High Focus States and that at a Government hospital a woman receives Rs 1,400 for tubectomy and a man Rs 2,000 for vasectomy. The Rs 1,100/600/250 figures are from the older (2007-09) package. No NHM Haryana order with the current rates was found, so the department should confirm before publishing.

Proposed for the sheet (first pass):

- **Benefit Provided** → Acceptor compensation at a Government facility: Vasectomy ₹2,000; Tubectomy ₹1,400 (enhanced compensation package, as quoted in the CAG audit report 2024). Rate for post-delivery tubectomy and for accredited private facilities to be confirmed by Dy. CMO (Family Welfare).
- **Eligibility & Target Beneficiaries** → Target: Persons undergoing sterilisation at public health facilities. Eligibility: Any man or woman who undergoes vasectomy or tubectomy at a Government health facility (Haryana is covered by the enhanced compensation package of 2014).
- **Portal / Link** → https://www.haryanahealth.gov.in/FamilyWelfare.html

Link: <https://www.haryanahealth.gov.in/FamilyWelfare.html> (not opened)

**Department to confirm:** NHM Haryana / Dy. CMO to confirm the rates paid today (including post-partum sterilisation and private accredited facilities) and whether any BPL/APL distinction still applies.

### DWO-007 Pre-Matric Scholarship for Minority students (Class 9–10) and for BC/EBC/DNT (State)

*Basis: page; source quality secondary*

The sheet's minority figure 'tuition fee up to Rs 7,000 p.a.' is not supported. Secondary sources (Buddy4Study and others quoting the NSP guidelines) consistently give, for Classes 9-10: admission fee up to Rs 500 a year, tuition fee up to Rs 350 a month (10 months), maintenance Rs 100 a month for day scholars and Rs 600 a month for hostellers. For BC/EBC/DNT, the PM-YASASVI pre-matric component covers Class 9-10 students of Government schools with a consolidated Rs 4,000 a year (figure seen in a listing for another State; funding 60:40 from 2022-23 per a Haryana Assembly reply). The official guideline PDFs could not be opened.

**Read on the official page:** Income limit in the PM-YASASVI pre-matric guidelines: '3.2 ... parents/guardians income from all sources does not exceed Rs.2,50,000/- per annum.' On NSP for AY 2026-27 (page footer 'Last update on November 2026'): (a) no Haryana pre-matric scheme of any kind is listed – only the two post-matric schemes above; (b) the Central Sector ministry list has no Ministry of Minority Affairs, and the word 'Minority' does not appear anywhere in the Central Sector, Centrally Sponsored or Haryana listings; other States do list 'PM YASASVI Pre Matric Scholarship Scheme For OBC Students (Class Ix And X)' (e.g. Andaman & Nicobar, Assam). So neither the minority pre-matric nor the BC/EBC/DNT pre-matric scholarship appears to be open on NSP for Haryana in 2026-27.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Minority pre-matric (Class 9–10): admission fee up to ₹500 a year, tuition fee up to ₹350 a month, and maintenance allowance ₹100 a month (day scholar) or ₹600 a month (hosteller) for 10 months, through NSP. BC/EBC/DNT pre-matric (PM-YASASVI, Class 9–10 in Government schools): academic allowance ₹4,000 a year – DWO to confirm the Haryana rate.
- **Portal / Link** → https://scholarships.gov.in (apply) / https://www.myscheme.gov.in/schemes/presm (minority scheme details)

Link: <https://scholarships.gov.in/All-Scholarships>

**Department to confirm:** DWO to confirm (a) that the minority pre-matric scholarship is actually open on NSP for 2026-27, (b) the BC/EBC/DNT amount and income limit applied in Haryana for 2026-27 (the PM-YASASVI guidelines ran only to 2025-26), and (c) whether Haryana's own minority pre-matric scheme (myScheme 'hpmsm') is separate.

### DLSA-002 Free Legal Aid under Legal Services Authorities Act, 1987 (Sec. 12)

*Basis: search snippet only; source quality official*

HSLSA's 'Criteria for giving legal services' page confirms the Sec. 12 categories and gives the income ceiling the sheet left open: a person whose annual income is below Rs 3,00,000 is entitled to free legal services in Haryana (NALSA's State-wise table also shows Haryana at Rs 3,00,000). Women, children, SC/ST members, persons with disability, victims of trafficking or disaster, industrial workmen and persons in custody are entitled regardless of income. For Supreme Court matters HSLSA's pages give two figures (Rs 3,00,000 and Rs 1,25,000).

Proposed for the sheet (first pass):

- **Eligibility & Target Beneficiaries** → Target: Persons entitled under Sec. 12 LSA Act – women and children, SC/ST members, victims of trafficking or disaster, persons with disability, industrial workmen, persons in custody (all irrespective of income), and any other person with annual income below ₹3,00,000.
- **Remarks** → Income limit for general applicants in Haryana is ₹3,00,000 a year (HSLSA criteria page; NALSA table). Women, children, SC/ST and the other listed categories get free legal aid whatever their income.
- **Portal / Link** → https://hslsa.gov.in/criteria-for-giving-legal-services/

Link: <https://hslsa.gov.in/criteria-for-giving-legal-services/> (not opened)

**Department to confirm:** Income limit for Supreme Court matters (two figures on HSLSA pages) – not relevant to district-level applicants. Do not set a numeric income cap for this row in the finder, because most categories have no income test.

### IPR-002 Haryana Media Personnel Welfare Fund (assistance in illness, death, accident) and group insurance

*Basis: search snippet only; source quality secondary*

The department's Press Section page describes the Haryana Media Personnel Welfare Fund Administration Scheme (help in illness, death, accident or other urgent need for media persons, dependants or legal heirs), and the State DBT list carries it. The per-case ceiling the sheet could not find is now reported: UNI (10-10-2026) says the Government decided to double assistance under the fund from Rs 2.5 lakh to Rs 5 lakh; a report a day earlier shows the journalists' body asking for the notification, so the order itself is not confirmed. A Governor's-office page states accredited media persons get insurance cover up to Rs 10 lakh (and a monthly pension of Rs 15,000 under the separate pension scheme).

Proposed for the sheet (first pass):

- **Benefit Provided** → Financial assistance from the welfare fund for serious illness, death, accident or other emergencies – up to ₹5 lakh per case (raised from ₹2.5 lakh, decision reported October 2026 – notification to be confirmed); insurance cover up to ₹10 lakh for accredited journalists.
- **Remarks** → Per-case ceiling was ₹2.5 lakh; Government decision to raise it to ₹5 lakh reported on 10-10-2026 (UNI) – DIPRO to confirm the notification. Separate scheme: monthly pension of ₹15,000 for media persons above 60.
- **Portal / Link** → https://www.prharyana.gov.in/en/press-section

Link: <https://www.prharyana.gov.in/en/press-section> (not opened)

**Department to confirm:** Whether the Rs 5 lakh ceiling has been notified, whether it applies to illness, death or both, and the application form/eligibility (accreditation period).

### SAI-006 Haryana Agniveer Policy – reservation, age relaxation, interest-free business loan

*Basis: search snippet only; source quality secondary*

The reservation part of the row is out of date. Press reports (ThePrint, UNI, 17-19 October 2026) say the Human Resources Department issued consolidated instructions on 16/17-10-2026, effective 01-09-2026: 20% horizontal reservation for Haryana-domiciled ex-Agniveers in police constable, IRB and SDRF constable, forest guard, wildlife guard, mining guard, jail warder and fire operator-cum-driver posts (the sheet shows 10% for guards/warders); 5% in other Group C posts (1% SC, 1% BC-A/BC-B, 3% unreserved/EWS); 1% in skill-related Group B posts; and exemption from the written examination and physical tests for Group C posts. Age relaxation of 3 years (5 for the first batch) is confirmed. The Rs 5 lakh interest-free loan is repeated in reports but no department or application route was found; the Rs 60,000 industry subsidy appears only in the July 2024 announcement.

Proposed for the sheet (first pass):

- **Benefit Provided** → • Horizontal reservation in direct recruitment for ex-Agniveers domiciled in Haryana (instructions of October 2026, effective 01-09-2026): 20% in police constable, IRB/SDRF constable, forest guard, wildlife guard, mining guard, jail warder and fire operator-cum-driver posts; 5% in other Group C posts; 1% in skill-related Group B posts. • Exemption from the written examination and physical tests for the covered Group C posts (as reported). • Age relaxation of 3 years (5 years for the first batch) in Group B/C recruitment. • Interest-free loan up to ₹5 lakh to start own business (announced; operating department to be confirmed). • ₹60,000 per year subsidy to an industrial unit that employs an 
- **Remarks** → Reservation now governed by Human Resources Department consolidated instructions of 16/17-10-2026 (effective 01-09-2026). Loan and industry-subsidy components: operating department and current status still to be confirmed – announced July 2024.
- **Portal / Link** → https://csharyana.gov.in/WriteReadData/Instructions/Human-Resources-III/15464.pdf (earlier HR Dept order on horizontal reservation – replace with the October 2026 instructions when located) / HSSC and Haryana Police recruitment portals

Link: <https://csharyana.gov.in/WriteReadData/Instructions/Human-Resources-III/15464.pdf> (not opened)

**Department to confirm:** The text of the October 2026 instructions (exact list of 20% posts, sub-quotas, exam exemption) and its URL; which department gives the Rs 5 lakh loan and how to apply; whether the industry subsidy and HKRN priority are operational. Zila Sainik Board to confirm.

### SPT-004 Sports Gradation Certificate (Grades A/B/C/D)

*Basis: search snippet only; source quality official*

The Sports Department's 'Sports Gradation Policy' page lists the policy of 25-05-2018, a corrigendum of 16-07-2018 and a revised version of 15-11-2018, and the certificate format confirms that Grade A/B certificates are signed by both the DSYAO and the Director while C/D are signed by the DSYAO. The grade criteria in the sheet could not be re-read from the PDF. One point differs from the sheet: the SARAL portal has an online 'Haryana Gradation Certificate' application form (asks for Aadhaar, domicile, discipline, tournament details, photo and signature), so the service is not offline-only.

Proposed for the sheet (first pass):

- **How to avail** → Apply online on the SARAL portal (service: Haryana Gradation Certificate) or through the District Sports & Youth Affairs Officer; DSYAO verifies the sports certificates and issues the certificate (Grade A/B countersigned by the Director).
- **Application Mode** → Online (SARAL) / Office
- **Portal / Link** → https://haryanasports.gov.in/sports-gradation-policy/ (policy) / https://saralharyana.gov.in (apply)

Link: <https://haryanasports.gov.in/sports-gradation-policy/> (not opened)

**Department to confirm:** DSYAO to confirm that the SARAL form is the live route in Karnal and that the grade criteria in the sheet match the revised policy of 15-11-2018. Only one search round was possible for this row.

### DIC-021 Research and Development Center Scheme

*Basis: search snippet only; source quality secondary; not shown on the website*

A successor exists in two parts. For MSMEs, press reports of the Progressive MSME & Export Promotion Policy 2026 give an R&D centre grant of 50% of project cost up to ₹5 crore (same headline rate and ceiling as the old row; one outlet words it differently). For Large, Mega and Ultra-Mega projects, the Make in Haryana Industrial Policy 2026 reimburses 50% of capital expenditure excluding land for recognised R&D centres, up to ₹10 crore (Large) rising to ₹50 crore (Ultra-Mega). Operative guidelines and the application route were not seen. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Status** → Superseded – successor R&D centre support exists under the 2026 MSME policy and Make in Haryana Industrial Policy 2026 (secondary sources; operative guidelines to be confirmed by DIC)
- **Sep-2026 Update Notes** → 02-12-2026: Successor mapping (secondary sources only, gazette not seen): MSMEs – R&D centre grant of 50% of project cost up to ₹5 crore under the Progressive MSME & Export Promotion Policy 2026 (Tribune / Business Standard). Large, Mega and Ultra-Mega projects – 50% of capital expenditure excluding land for recognised R&D centres, up to ₹10 crore (Large) to ₹50 crore (Ultra-Mega) under Make in Haryana Industrial Policy 2026 (Grant Thornton alert). Application route and conditions to be confirmed by DIC.

**Department to confirm:** Official text not seen: msme.haryana.gov.in and investharyana.in could not be opened and no gazette copy surfaced. DIC to confirm from the gazette: exact scheme name, rates/caps, eligibility, application portal and time limit. Policy notification date conflicts between sources (29-07-2026 vs 08-08-2026 in the sheet). The rule that HEEP-2020 claims already in the pipeline continue under the old guidelines is reported only by secondary sites; no source says the old scheme takes fresh applications. Whether DSIR recognition is still required for MSME R&D centres.

### DIC-022 Interest Subsidy Term Loan Scheme

*Basis: search snippet only; source quality secondary; not shown on the website*

A direct successor is reported: the Haryana Interest Subsidy Scheme 2026, notified on 16-11-2026 under the Progressive MSME & Export Promotion Policy 2026, for manufacturing micro and small enterprises on term loans for new machinery. Reported rates are 5% (Core areas), 6% (Intermediate) and 7% (Sub-Prime and Prime/Focus), with caps of about ₹20–25 lakh a year for three years, against the old 3%/5% with a ₹10 lakh cap. Another headline says 'up to 8%', so the figures need the gazette. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Status** → Superseded – successor: Haryana Interest Subsidy Scheme 2026, reported notified 16-11-2026 (secondary sources; DIC to confirm from gazette)
- **Sep-2026 Update Notes** → 02-12-2026: Successor mapping (secondary sources only, gazette not seen): Haryana Interest Subsidy Scheme 2026 (reported notified 16-11-2026) for manufacturing micro and small enterprises – interest subsidy on term loans for new machinery at 5% in Core areas, 6% in Intermediate areas and 7% in Sub-Prime and Prime/Focus areas, capped at about ₹20–25 lakh a year for 3 years; not available with any other State interest subsidy (TaxGuru and consultant blogs; one headline says up to 8%). Rates, caps and portal to be confirmed by DIC.

**Department to confirm:** Official text not seen: msme.haryana.gov.in and investharyana.in could not be opened and no gazette copy surfaced. DIC to confirm from the gazette: exact scheme name, rates/caps, eligibility, application portal and time limit. Policy notification date conflicts between sources (29-07-2026 vs 08-08-2026 in the sheet). The rule that HEEP-2020 claims already in the pipeline continue under the old guidelines is reported only by secondary sites; no source says the old scheme takes fresh applications. Which zone Karnal's blocks fall in.

### DIC-027 Assistance under Export Credit guarantee Corporation Scheme

*Basis: search snippet only; source quality secondary; not shown on the website*

A successor is reported under the Progressive MSME & Export Promotion Policy 2026: export credit insurance premium support of 40% of the ECGC premium, up to ₹5 lakh a year for five years (old row: 50%, up to ₹1.5 lakh a year). Related new items are an interest subvention of 3% on pre- and post-shipment export credit up to ₹10 lakh a year and export freight assistance up to ₹30 lakh a year. Eligibility conditions (such as ZED certification) were not found. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Status** → Superseded – successor ECGC premium support exists under the 2026 MSME policy (secondary sources; DIC to confirm)
- **Sep-2026 Update Notes** → 02-12-2026: Successor mapping (secondary sources only, gazette not seen): export credit insurance premium support of 40% of the ECGC premium, up to ₹5 lakh a year for 5 years, under the Progressive MSME & Export Promotion Policy 2026 (consultant sites). Also reported: 3% interest subvention on pre- and post-shipment export credit up to ₹10 lakh a year, and export freight assistance up to ₹30 lakh per unit a year. Eligibility and portal to be confirmed by DIC.

**Department to confirm:** Official text not seen: msme.haryana.gov.in and investharyana.in could not be opened and no gazette copy surfaced. DIC to confirm from the gazette: exact scheme name, rates/caps, eligibility, application portal and time limit. Policy notification date conflicts between sources (29-07-2026 vs 08-08-2026 in the sheet). The rule that HEEP-2020 claims already in the pipeline continue under the old guidelines is reported only by secondary sites; no source says the old scheme takes fresh applications. Whether ZED certification or 'new unit' status is still a condition.

## Looks closed or inactive (3)

### AGR-015 Haryana Fasal Suraksha Yojana (HFSY) – State crop cover where PMFBY insurer is unavailable

*Basis: official PDF read; source quality official*

The State budget memorandum describes HFSY only as a Kharif 2023 measure, taken because PMFBY was not implemented that season: cotton in the cluster of Ambala, Karnal, Sonipat, Hisar, Jind, Mahendragarh and Gurugram, registration fee Rs 1,500 per acre, 17,806 farmers and 61,417.8 acres registered. No later season is described, and the budget provision has fallen from Rs 10 crore (2025-26) to Rs 1 crore (2026-27) while PMFBY has Rs 710 crore. A Tribune search snippet (not opened) says PMFBY was notified again for Kharif 2024 to Rabi 2025-26 in clusters 2 and 3, which removes the reason for HFSY. No 2026 HFSY notification was found; the Rs 30,000 per acre ceiling is from press reports only.

Proposed for the sheet (first pass):

- **Status** → Not open at present – one-season State cover (cotton, Kharif 2023) used when PMFBY had no insurer; no 2026 notification found. Cotton growers should check PMFBY cover for the season with DDA.
- **Benefit Provided** → As notified for Kharif 2023 only (cotton; Ambala, Karnal, Sonipat, Hisar, Jind, Mahendragarh, Gurugram): farmer registration fee ₹1,500 per acre; State assistance up to ₹30,000 per acre based on crop-cutting experiments (ceiling as reported in the press). Not notified for later seasons as far as could be found.

**Department to confirm:** DDA to confirm that HFSY is not notified for Kharif 2026 / Rabi 2026-27 and that Karnal cotton is covered under PMFBY. If confirmed, consider hiding the row from the citizen finder.

### COOP-002 Ekmusht Niptan Yojana – one-time settlement of PACS crop loans

*Basis: official PDF read; source quality secondary*

All sources found (search snippets from ThePrint/PTI, Global Agriculture, CMV360 and Vikaspedia; none could be opened) say the scheme for overdue PACS loans was launched in December 2025 and ran until 31 March 2026. One targeted search found no extension; the only 'extended to 30 November 2026' result is the unrelated tax-dues OTS of the Excise and Taxation Department. The Budget Speech 2026-27 and the Economic Survey 2025-26, which I read in full-text search, do not mention an extension either. On this evidence the window is closed as of December 2026.

Proposed for the sheet (first pass):

- **Status** → Closed – window ended 31-03-2026; no extension found (checked Dec-2026). ARCS to confirm before removing.
- **Remarks** → Announced December 2025; valid up to 31-03-2026. No extension found online as of Dec-2026 (the 30-11-2026 date seen online is for the separate tax-dues OTS 2026, not PACS loans). ARCS Karnal to confirm closure.

**Department to confirm:** ARCS Karnal to confirm in writing that the scheme closed on 31-03-2026 and was not extended or relaunched by a department order not published online.

### DIC-019 Safety Compliance Scheme- for promotion adoption of statutory and best-practice industrial safety infrastructu

*Basis: search snippet only; source quality secondary; not shown on the website*

The HEEP-2020 Safety Compliance Scheme has ended with the policy. No safety-audit or safety-equipment incentive was found among the reported incentives of the Progressive MSME & Export Promotion Policy 2026. The nearest reported items are quality measures: a testing-equipment subsidy (50%, up to ₹25 lakh a year) and certification support (up to ₹10 lakh a year for BIS/ISO/WHO-GMP). Consultant sites say 20 operative schemes were notified on 16-11-2026, but the list was not seen. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Status** → Closed – HEEP 2020 scheme; no equivalent safety-compliance incentive found under the 2026 MSME policy (secondary sources, 02-12-2026) – DIC to confirm

**Department to confirm:** Official text not seen: msme.haryana.gov.in and investharyana.in could not be opened and no gazette copy surfaced. DIC to confirm from the gazette: exact scheme name, rates/caps, eligibility, application portal and time limit. Policy notification date conflicts between sources (29-07-2026 vs 08-08-2026 in the sheet). The rule that HEEP-2020 claims already in the pipeline continue under the old guidelines is reported only by secondary sites; no source says the old scheme takes fresh applications. Specifically: whether any of the 20 notified schemes covers safety audit / fire-safety equipment.

## Partly settled (59)

### BOCW-013 Financial Assistance for Treatment of Chronic Diseases

*Basis: search snippet only; source quality official*

myScheme and the national services portal confirm financial assistance of up to Rs 1,00,000 for indoor treatment of chronic diseases such as cancer, TB and AIDS for registered workers, and say it can be claimed only once. The sheet's Rs 2,000 per month diet allowance does not appear in any source found (myScheme, services.india.gov.in, publicservicesmap, sarkariyojana, citizennest). The hrylabour.gov.in scheme page appears in search but its snippet shows no amount.

Proposed for the sheet (first pass):

- **Benefit Provided** → Up to Rs 1,00,000 for indoor (hospital) treatment of chronic diseases such as cancer, TB and AIDS. Can be claimed only once. (Rs 2,000 per month diet allowance shown earlier is not on any published listing – keep only if the Board confirms it.)

Link: <https://www.myscheme.gov.in/schemes/fatcdhbocwwb> (not opened)

**Department to confirm:** Does the Rs 2,000 per month diet allowance exist? Not found online. Searched: myScheme fatcdhbocwwb, hrylabour.gov.in (Hindi and English queries), aggregator sites. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### BOCW-021 Death/ Disability Assistance for the Un-registered Construction Workers

*Basis: search snippet only; source quality secondary*

Sources disagree. myScheme (official but often stale) shows Rs 2,50,000 to the legal heir of an unregistered worker who dies in a workplace accident. A secondary site (sarkariyojana.com) cites a 2025 Board order, HBOCWWB/2025/7/97-7236, giving up to Rs 4,00,000 on death and up to Rs 3,00,000 for serious disability – the death figure matches the sheet. The official hrylabour.gov.in list carries the scheme but no amount was visible. Separately, the sheet's Target line says 'Registered Construction Worker', which contradicts the scheme: it is for unregistered workers.

Proposed for the sheet (first pass):

- **Eligibility & Target Beneficiaries** → Target: Un-registered construction worker who dies or is disabled in an accident at the construction worksite (benefit goes to the worker or legal heir/dependent) Eligibility: (For Disability) 1. Certificate in regard to percentage of disability issued by the Government Medical Board. 2. Statement from employer regarding accident 3. Inquiry report from concerned area officer --------------------------------------------------------- (For Death) 1. Copy of FIR in regard to the accident. 2. Post-mortem Report. 3. Death Certificate. 4. Statement from employer regarding accident 5. Inquiry report from concerned area officer. 6. Certificate of being a nominee/legal heir

Link: <https://www.myscheme.gov.in/schemes/aduw-hbocwwb> (not opened)

**Department to confirm:** Board to confirm the current death amount (Rs 4,00,000 per sheet and one secondary source vs Rs 2,50,000 on myScheme) and the disability amount (sheet gives none; secondary source says up to Rs 3,00,000). The cited order could not be located on an official site. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### HLWB-003 Financial Assistance for Developing Sports Talent of Children of Contributory Workers

*Basis: search snippet only; source quality secondary*

The sheet's range of Rs 2,000 to Rs 31,000 is supported: a 2025 ETV Bharat report on HLWB schemes and aggregator copies of the myScheme page give Rs 2,000-31,000 by level (district, division, state, national, international). The Rs 1,000-10,400 range seen in September is the older slab. The per-level table could not be read, and the official hrylabour.gov.in page for this scheme was not found in search (page 74 is listed as sports but its text is about school uniform).

Link: <https://myscheme.gov.in/schemes/faewcpsa-hlwb> (not opened)

**Department to confirm:** Per-level amounts (district/division/state/national/international; participation vs 1st/2nd/3rd place). Not found: official hrylabour.gov.in scheme page with the table.

### HLWB-004 Financial Assistance for Developing Talent in the Cultural Field of Children of Contributory Workers

*Basis: search snippet only; source quality secondary*

A secondary site (egovtschemes.com) headlines up to Rs 31,000 for workers' children in cultural competitions, consistent with the sheet's Rs 2,000-31,000; the older Rs 1,000-10,400 range is outdated. The myScheme page lists amounts by level but they could not be read. myScheme also states a monthly salary limit of Rs 25,000 for this scheme, whereas the sheet says no salary limit is fixed.

Link: <https://myscheme.gov.in/schemes/faewcpca-hlwb> (not opened)

**Department to confirm:** Per-level amounts; whether a salary limit applies (myScheme says Rs 25,000, sheet says none). Official hrylabour.gov.in page for this scheme not found.

### HLWB-014 Financial assistance for hearing aids to contributory deaf workers and their deaf dependents.

*Basis: search snippet only; source quality official*

The sheet's Rs 10,000 and Rs 27,000 salary limit could NOT be confirmed. The official hrylabour.gov.in page (schemeDetailFront/85) and myScheme both show Rs 5,000 or the actual cost of the hearing aid, whichever is less, once in a block of 5 years, with 1 year's service and monthly salary up to Rs 25,000. No source of any kind showed Rs 10,000. Other HLWB pages in the same search index already carry the October-2024 revisions, so this page may well be current; but the sheet's figures may equally come from a newer Board order not yet online.

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/85> (not opened)

**Department to confirm:** HLWB must confirm the amount before this row is shown to citizens: Rs 10,000 (sheet) or Rs 5,000 / actual cost whichever less (official page and myScheme); and salary limit Rs 27,000 (sheet) or Rs 25,000 (official page). If no order for Rs 10,000 can be produced, the row should read: Rs 5,000 or actual cost of the hearing aid, whichever is less, once in 5 years; salary up to Rs 25,000. Official page also asks for the purchase bill – not in the sheet's document list.

### BOCW-026 

*Basis: search snippet only; source quality official; not shown on the website*

The scheme is real but it is not a standing benefit with one fixed rate: the Board opens a separate 'phase' each time GRAP-IV stops construction in NCR, and the rate differs by phase. Official pages show Phase 1 at Rs 2,539 per week (schemeDetail/163), Phase 2 for 16-24 Dec 2024 at Rs 2,962 (164) and Phase 3 from 16 Jan 2025 at Rs 423 per day (165), paid by DBT to Aadhaar-linked accounts. Secondary sites report a further round with applications from 09-02-2026 at about Rs 434 per day / Rs 2,602 per week, which I could not confirm on an official page.

Proposed for the sheet (first pass):

- **Benefit (as found)** → Subsistence allowance roughly equal to the unskilled minimum wage for the days construction is stopped under GRAP-IV, paid by DBT. The amount is notified separately for each phase (earlier phases: Rs 2,539 per week; Rs 2,962; Rs 423 per day). Open only when the Board announces a phase – check the portal for the current phase and rate.
- **Source** → hrylabour.gov.in/bocw/settings/schemeDetail/163 (Phase 1), /164 (Phase 2), /165 (Phase 3)

Link: <https://hrylabour.gov.in/bocw/settings/schemeDetail/163> (not opened)

**Department to confirm:** Whether a phase is open now (winter 2026-27) and its rate; whether workers must apply or are paid automatically; whether Phase 2's Rs 2,962 is per week or for the 9-day period. I did not independently verify that Karnal is in the notified list for each phase (Karnal is one of Haryana's 14 NCR districts).

### EDU-001 Monthly Stipend – Class 9–12 (SC / BC / BPL)

*Basis: page; source quality official*

The SC rate that was open is shown on two Haryana district websites (Hisar and Mahendragarh education pages): SC students of Classes 9-12 get Rs 250 a month (boys) and Rs 400 a month (girls), and Rs 400 / Rs 600 in the science stream. The same pages list Rs 1,450 as the separate one-time yearly SC cash award, which agrees with the sheet's reading of '1450'. Both pages are old (the Hisar page is about 7 years old) and a 2013 Tribune report gives the same figures, so these are long-standing rates, not a 2026 order. The State DBT list still shows the SC monthly stipend, the SC one-time allowance and the BC-A and BPL stipends for Classes 9-12 as separate live schemes.

**Read on the official page:** Official sources on schooleducationharyana.gov.in: (1) Govt letter No. 3/41/2009-3 Edu dated 2 March 2009 (BPL & BC-A scheme) gives the BC-A/BPL rates exactly as in the sheet, and adds lower classes - girls: 'Class 1 to 5 Rs. 150/- P.M., Class 6 to 8 Rs. 200/- P.M.'; boys: Class 1 to 5 Rs. 75. It also says 'students shall be eligible only under one scheme i.e SC, BC-A or BPL scheme' and that it is for 'Haryana Government schools'. (2) Govt letter dated 7 February 2008 (SC scheme, https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/06/2021060247-1.pdf) confirms a monthly allowance plus a one-time allowance for SC students in Government schools, 'monthly allowance shall be disbursed in four quarterly instalments', but gives no rates. (3) DSE memo 12/3-2021 Exam(1) dated 24.8.2021 (https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/08/2021082523.pdf) lists 9 current State schemes for Classes 9-12 paid by DBT/PFMS. (4) Elementary Education notice dated 23/10/2026 shows the Class 1-8 quarterly schemes '(SC, BC-A & BPL)' are running in 2026-27, paid on attendance entered on the MIS School Portal. The SC amounts (250/400, 400/600, 1,450) are not on any page I could open.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → BC-A and BPL students (Class 9–12): Girls ₹300 p.m. (₹400 for Class 11–12 Science); Boys ₹150 p.m. (₹200 for Class 11–12 Science). SC students (Class 9–12): Girls ₹400 p.m. (₹600 in Science stream); Boys ₹250 p.m. (₹400 in Science stream), plus a separate one-time SC cash award of ₹1,450 a year. SC rates are from the district education pages (older table) – DEO to confirm they are still current.

Link: <https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/06/2021060257.pdf>

**Department to confirm:** DEO to confirm the SC rates (Rs 250/400, science Rs 400/600, cash award Rs 1,450) are the current-year rates, and whether the science rate applies to Classes 11-12 only. No myScheme page for the SC school stipend was found.

### EDU-003 Medhavi Students Scholarship Scheme

*Basis: search snippet only; source quality secondary; not shown on the website*

No source gives Rs 1,800 a month. What was found is a scholarship run by the Haryana Board (HBSE) itself for students with 95% or more in the Class 10 board exam: for the March 2025 exam the Board published a list and sent forms to school principals, to be passed through the DEO to the Directorate by 8 September 2025. That matches the sheet's eligibility and route ('form sent to concerned school by HBSE'), so the scheme appears to be running, but none of the pages state the amount. All of this is from job/scholarship blogs; the official notice would be on bseh.org.in.

Proposed for the sheet (first pass):

- **How to avail** → HBSE publishes the list of eligible students and sends the form to the school. The school principal submits it through the DEO to the Directorate of School Education; forms sent directly by students or parents are not accepted (2025 cycle, press/blog reports – confirm with DEO).

Link: <https://bseh.org.in> (not opened)

**Department to confirm:** Amount (sheet says Rs 1,800 p.m.) not found anywhere; DEO/HBSE to confirm the amount, whether it is monthly, and whether it is limited to students continuing in Classes 11-12. Searched: 'Medhavi 1800', Hindi 'मेधावी छात्रवृत्ति 10वीं 95% 1800', 'HBSE scholarship 95%'.

### EDU-014 Stationery Grant

*Basis: page; source quality secondary*

An old Tribune archive report (undated in results) says Govt-school students of Classes 1-8 got, at the start of the session, Rs 120 for a bag and Rs 100 for stationery in Classes 1-5, and Rs 150 for a bag and Rs 100 for stationery in Classes 6-8. No current (2025-26 or 2026-27) rate or order was found; SC students are covered by a separate one-time SC cash award (Rs 740 to Rs 1,250 for Classes 1-8). The sheet has no Benefit Provided text at all for this row, so a cautious fill is proposed.

**Read on the official page:** Only an old (2006-07) departmental note 'Scholarship Schemes (Incentive)' on schooleducationharyana.gov.in mentions stationery, and with different figures and target groups: 'studying in 6th to 8th classes and belonging to SC and economically weaker sections, are eligible for free stationery @Rs.150/- p.a. per student'; and 'Grant for purchase of stationery articles to Scheduled Castes / Denotified / Tapriwas students ... Rs.80/- p.a. per student in VI to VIII class ... Rs.120/-p.a. per student in IX to XII class'. Nothing for general Classes 1-5, nothing current.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Grant for stationery at the start of the session for Govt-school students of Classes 1–8 (State DBT list: non-SC students; SC students get a separate one-time cash award). Current amount is not published online – an older press report gave ₹100 per student; DEEO to confirm.

**Department to confirm:** Current-year stationery amount and whether it is paid by DBT to the parent's account; whether SC students are excluded.

### EDU-015 Bag Grant

*Basis: page; source quality secondary*

An old Tribune archive report (undated in results) says Govt-school students of Classes 1-8 got, at the start of the session, Rs 120 for a bag and Rs 100 for stationery in Classes 1-5, and Rs 150 for a bag and Rs 100 for stationery in Classes 6-8. No current (2025-26 or 2026-27) rate or order was found; SC students are covered by a separate one-time SC cash award (Rs 740 to Rs 1,250 for Classes 1-8). The sheet has no Benefit Provided text for this row, so a cautious fill is proposed.

**Read on the official page:** No page or order about a school-bag grant on schooleducationharyana.gov.in (site search 'school bag' -> 'No post found.'; the 2006-07 scheme note has no bag scheme).

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Grant for a school bag at the start of the session for Govt-school students of Classes 1–8 (State DBT list: non-SC students; SC students get a separate one-time cash award). Current amount is not published online – an older press report gave ₹120 (Classes 1–5) and ₹150 (Classes 6–8); DEEO to confirm.

**Department to confirm:** Current-year bag amount; whether SC students are excluded.

### EDU-017 Cycle Grant

*Basis: page; source quality secondary*

Press reports now cover both slabs the sheet was unsure about. A Tribune report on a Sirsa cycle fair says the 'Meri Pasand-Meri Cycle' scheme credits Rs 2,800 for a 20-inch bicycle and Rs 3,000 for a 22-inch bicycle, and that it is for SC students from Class 6 who have no school in their village or ward and travel more than 2 km. Hindustan Times (21-04-2023) gives Rs 2,800 for Class 6, Rs 3,100 for Class 9 and Rs 3,300 for Class 11. No official order or 2025-26 rate was found, and the sheet currently has no Benefit Provided text.

**Read on the official page:** Official confirmation that the bicycle scheme covers SC boys and girls of Classes IX and XI (School Education Department Aadhaar notification, 2021, under the Secondary directorate). The Class 6 leg (Elementary Education) is not in this document. No amount, cycle size or 2 km condition is stated: 'as per the extant Scheme guidelines'. Site search 'bicycle' / 'cycle' -> 'No post found.'

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Meri Cycle Meri Pasand: the student buys a bicycle of own choice and the amount is credited to the bank account – ₹2,800 for a 20-inch bicycle or ₹3,000 for a 22-inch bicycle (press reports; DEEO to confirm current rate).
- **Eligibility & Target Beneficiaries** → Target: Class 6th SC students Eligibility: Govt. School student who has no Govt school in own village/ward and travels more than 2 km to school (as per press reports – DEEO to confirm).

Link: <https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/08/2021082523.pdf>

**Department to confirm:** DEEO to confirm the current amount, whether Classes 9 and 11 are also covered (Rs 3,100 / Rs 3,300 in a 2023 report) and whether the 2 km condition still applies.

### EDU-021 e-Adhigam – free tablets with data to Govt-school students

*Basis: page; source quality secondary*

The scheme exists but has not been working as the sheet describes. ThePrint reported in March 2026 that about five lakh tablets were lying in school cupboards nearly a year after the Government stopped internet connectivity, and Tribune reports say tablets were taken back from students in Karnal and Kaithal and that about 15,000 Class 10 students in the two districts were waiting for tablets because of SIM delays. The only later development found is the one already in the sheet (purchase of 5 lakh data SIMs approved in September 2026); nothing found confirms that distribution or data actually resumed.

**Read on the official page:** Nothing current on schooleducationharyana.gov.in: site search 'tablet' returns only two gallery videos titled 'Tablet' and a 2021 tender item '[CORRIGENDUM] Regarding extension of EMD and Technical Bid for purchase of Tablets (16.08.2021)'; search 'e-adhigam' returns one photo-gallery item. No order on distribution, withdrawal or SIMs.

Proposed for the sheet (first pass; check against the page reading above):

- **Remarks** → Launched May-2022. Press reports (Mar-2026) say data connectivity was stopped in 2025 and many tablets were lying unused or taken back, including in Karnal; fresh SIMs were approved in Sep-2026. Confirm with DEO whether tablets and data SIMs are actually being issued this session before telling students to expect one.

**Department to confirm:** Whether tablets and SIMs are being issued in Karnal in 2026-27, and to which classes (sources vary between Classes 8-12 and 10-12).

### EDU-026 Samagra Shiksha – Inclusive Education: kind benefits for Children with Special Needs (CWSN)

*Basis: page; source quality official*

Haryana-specific rates were found in a May 2025 Haryana note on schemes for children with disabilities (hosted on the Punjab and Haryana High Court juvenile-justice committee site): escort allowance Rs 200 a month for 10 months and reader allowance Rs 300 a month for 10 months for readers of blind/low-vision students. A Lok Sabha reply gives the national Samagra Shiksha norm of Rs 3,500 per enrolled child with special needs per year for aids, appliances, transport, escort and scribe support. No Haryana transport-allowance rate was found.

**Read on the official page:** The department's CWSN(IED) page (4 pages of documents) holds only the old IEDSS information booklet, IED guidelines, and staff/recruitment papers. The booklet (https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/05/2021051973.pdf) states free transport and 'Identified CWSN will be provided transport facility to reach at the school' but gives no rupee rates for escort, reader or transport allowance. Site searches 'escort', 'reader', 'divyang', 'inclusive' return no allowance order.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Aids, appliances and assistive devices, therapy and other support as per Samagra Shiksha norms (up to ₹3,500 per child a year). Escort allowance ₹200 per month for 10 months; reader allowance ₹300 per month for 10 months for blind / low-vision students. Transport allowance rate – confirm with DPC.

**Department to confirm:** Transport allowance rate, disability-percentage and attendance conditions for the allowances, and the 2026-27 approved figures – DPC Samagra Shiksha to confirm.

### EDU-024 Mukhyamantri Saksham merit-based scholarship – Classes 9–12 (Govt schools)

*Basis: page; source quality official*

The scheme's existence is confirmed from two official listings seen in search results: the State DBT list has a separate entry 'Mukhyamantri Saksham Scheme merit based scholarship for students studying in Classes 9th to 12th', and SCERT Haryana's examination wing lists the Mukhyamantri Saksham merit scholarship (Classes 6-12, Govt schools) among the exams it runs. No page found gives the amounts, so the sheet's Rs 7,500 / 5,000 / 2,500 slabs remain supported only by the 2022-23 SCERT training module. No 2026 test notice was found.

**Read on the official page:** School Education Department notification No. 12/3-2021 Exam(1) dated 10/01/2022 (forwarded 23.02.2022) confirms the scheme for Classes 9-12, 'all Categories students', 'Government Schools', aim 'to motivate more and more students to become High Achievers', paid through 'Principal/Head Master Government Schools'; Aadhaar required. Amounts are not given ('at different rates ... as per the extant scheme guidelines').

Link: <https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2022/02/2022022475.pdf>

**Department to confirm:** Current slab amounts for Classes 9-10 and 11-12, and the date/notice of the selection test for this session. Searched in English and Hindi; only NMMS notices came up.

### HED-010 Post-Matric Scholarship to Lower Income Group (LIG) Students- Assist students in completing post-matric educat

*Basis: page; source quality official*

The scheme and its Rs 12,000 income slab are confirmed from the Har-Chhatravratti eligibility table and the official scheme notice, but the rate table (the sheet's Rs 27 to Rs 75 a month) could not be read, so the rates remain unverified. Aggregators show the 2025-26 round as closed, and one site calls the scheme closed altogether; the official portal reopened for 2026-27 State schemes until 31-12-2026 according to secondary listings.

**Read on the official page:** Full official rate table (monthly, hostel / day scholar): Pre-University, B.A./B.Sc./B.Com. 40/27; M.A./M.Sc./M.Com./LL.B. 50/35; D.Sc./D.Litt./Ph.D. 60/45; diploma/certificate in agriculture, veterinary etc. 40/27; teacher training UG 40/27, PG 50/35; B.Sc.(Agr.), B.V.Sc. 50/35; PG agriculture 60/45; B.Nursing/B.Pharmacy 65/50; engineering/medical diploma 65/50; engineering/medical degree 75/60; ITI trade courses 'Ad-hoc grant of Rs. 20/- P.M. (inclusive of fees)'. So Rs 27 is the lowest day-scholar rate and Rs 75 the highest hostel rate. The second slab figures are garbled in the official PDF itself ('not exceeding Rs.2000/- per annum', 'Rs.2,400 per annum'); the page does not say 20,000/24,000, and the portal's Eligibility page applies only 'Less than or Equal to Rs. 12,000 Per annum'. 'Students from the first slab will be considered first'. Awarded 'not on the basis of caste'. Fees also paid; study tour up to Rs. 100 a year.

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Lower%20Income%20Group%20Scheme.pdf>

**Department to confirm:** Monthly maintenance rates and the second income slab (the sheet's '₹2,0000' / '₹2,4000' look like typing slips for ₹20,000 / ₹24,000 – confirm). DHEO to confirm the scheme is accepting 2026-27 applications.

### ITI-001 Girl Trainees Promotion Scheme (Government ITIs)

*Basis: search snippet only; source quality secondary; not shown on the website*

There is now an online trace, but sources conflict. An Amar Ujala Karnal report of 4 June 2026 says girls admitted to ITIs get a Rs 2,500 incentive during training, which it describes as monthly; the sheet says Rs 2,500 a year. Other reports describe a different benefit of Rs 500 a month for girls in specified engineering trades, with a free toolkit and tuition-fee waiver (a 2020 report tied this to a project ending 30-11-2022; a 2026 report repeats it). No official order was found, so the sheet should not be changed yet.

**Department to confirm:** Principal Govt ITI Karnal to confirm: Rs 2,500 per year or per month; the Rs 3 lakh income condition; whether a separate Rs 500 a month incentive for girls in engineering trades is in force.

### ITI-002 Free Passport Fee Reimbursement for ITI Trainees

*Basis: search snippet only; source quality secondary*

Only secondary support: a Haryana news site and several ITI admission guides say ITI trainees get a free passport, with the department paying the Rs 1,500 fee. The official free-passport pages found (myScheme and the Higher Education ERP page) describe the scheme for final-year college students and do not mention ITI trainees. No SDIT order was found. The search budget ran out before a last ITI-specific search could be run.

**Department to confirm:** SDIT / Principal to confirm that ITI trainees are covered, in which year of training, and whether all categories qualify (the sheet's Category column says SC but the text says all eligible trainees).

### ITI-004 Tool Kit Scheme

*Basis: search snippet only; source quality secondary*

The Rs 1,000 figure is repeated by several ITI admission-guide sites, which say SC trainees get a free toolkit worth Rs 1,000; a 2026 report also mentions a free toolkit for girls in engineering trades. No official page with the amount could be read, so the sheet's figure is supported only by secondary sources. The sheet's Rs 2.5 lakh income condition was not seen in any source.

**Department to confirm:** Principal to confirm the Rs 1,000 amount, the income condition and that all girls are covered.

### ITI-006 Scholarship to 25% of admitted trainees (poverty-cum-merit) in Govt ITIs

*Basis: search snippet only; source quality secondary*

The rate is confirmed by press only: Amar Ujala reported (2017) that the monthly scholarship for general and backward-class trainees of Govt ITIs and Govt Women ITIs was raised from Rs 45 to Rs 200, and that the family income limit was raised from Rs 1 lakh to Rs 2.5 lakh a year, by a circular to all ITIs. The 25% ceiling and poverty-cum-merit wording come from the DBT scheme name and were not seen in any other source.

Proposed for the sheet (first pass):

- **Benefit Provided** → Scholarship of ₹200 per month (raised from ₹45 in 2017, as per press report), for up to 25% of admitted trainees – Principal to confirm the current rate.
- **Eligibility & Target Beneficiaries** → Target: General and backward-class trainees in Govt ITIs and Govt Women ITIs. Eligibility: Selected on poverty and merit basis up to 25% of admitted trainees; family income up to ₹2.5 lakh a year (as per 2017 press report – confirm).

**Department to confirm:** Whether Rs 200 and the Rs 2.5 lakh limit are still current, and the 25% ceiling.

### TECH-001 Merit Scholarship in Government and Govt-aided Polytechnics

*Basis: page; source quality official*

The closest official match is the Technical Education Department's Merit-cum-Means Scholarship for students of Govt / Govt-aided polytechnics: Rs 500 a month, paid semester-wise, to 15% of the students enrolled in the semester, with Govt Polytechnic Hisar as nodal institute (official 2024 notice on Har-Chhatravratti). The portal shows this scheme as closed on 30-06-2024 (one aggregator says June 2025) and no 2025-26 or 2026-27 notice was found. It is not certain that the DBT entry 'Merit Scholarship in Government and Govt-aided Polytechnics' is this same scheme.

**Read on the official page:** The letter (DG Technical Education, memo dated 28/02/2024, scanned - read as image) calls the award a 'Merit Scholarship' and says selection is 'on the basis of merit'; it cites 'notification no. 44/53/2016-4TE dated 22.12.2016'. It also says 'there are two State Sponsored DBT Schemes of this department' on the portal. The enclosed guidelines are not part of the published PDF (1 page only), so no income limit could be read. The 15% is of sanctioned capacity or actual intake (whichever is less), by merit - not simply 15% of enrolled students. Portal status on 02-12-2026 is still 'Closed on 30/06/2024'; no 2025-26 or 2026-27 window is shown.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → ₹500 per month, paid semester-wise, to up to 15% of the students enrolled in each semester (Merit-cum-Means Scholarship, 2024 notice – Principal to confirm it is the same scheme and still running).
- **How to avail** → Apply on the Har-Chhatravratti portal when the scheme is opened; the polytechnic verifies the application. Ask the polytechnic principal whether this year's round is open.
- **Portal / Link** → https://harchhatravratti.highereduhry.ac.in

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Merit_cum_means_2024.pdf>

**Department to confirm:** Principal Govt Polytechnic to confirm that the DBT 'Merit Scholarship' is the Merit-cum-Means scheme, the income/marks conditions, and whether a 2026-27 round will open.

### TECH-002 Tuition-fee reimbursement and transport facility for SC students in technical institutions

*Basis: page; source quality official*

The official Har-Chhatravratti notice (2022-23 session) fills most gaps: SC students with annual parental income between Rs 2.5 lakh and Rs 3.5 lakh, admitted through centralised counselling to regular diploma, B.Tech, M.Tech, MBA or MCA courses in approved institutions, get tuition fee reimbursed – actual fee or Rs 20,000 for diploma (mirror pages add Rs 40,000 for degree), whichever is less – and the actual cost of a State bus or train pass. The portal home page shows both the tuition and transport schemes as closed on 30-03-2024, and no later round was found, so current status is unclear.

**Read on the official page:** Two points the finding left open are settled by the official notice: (1) the degree cap of Rs 40,000 is in the official text, not only on mirror pages; (2) hostel residents are excluded from the transport benefit: 'All Schedule Castes Students (Except Schedule Castes Students Residing in Campus Hostel) pursuing study in AICTE Approved Courses'. The income band (2.5-3.5 lakh) and centralised counselling are written only for the tuition component; the transport component is for all SC students in AICTE-approved diploma/UG/PG technical courses. Course list is wider than in the finding (D-Pharmacy, B-Pharmacy, M.E., Ph.D. in engineering). That round ran '15.01.2023 to 14.02.2023'. Portal on 02-12-2026 still shows 'Closed on 30/03/2024'.

Proposed for the sheet (first pass; check against the page reading above):

- **Eligibility & Target Beneficiaries** → Target: SC students in technical institutions in Haryana. Eligibility: Annual parental income between ₹2.5 lakh and ₹3.5 lakh; admitted through centralised counselling to a regular diploma, B.Tech, M.Tech, MBA or MCA course in an approved institution.
- **Benefit Provided** → Tuition fee reimbursed: actual fee or ₹20,000 a year for diploma and ₹40,000 a year for degree courses, whichever is less. Transport: actual cost of the State bus or train pass (degree cap is from scheme mirror pages – confirm).
- **Required Documents** → SC certificate, family income certificate, admission proof and original fee receipt, copy of bus / train pass (for transport claim), Aadhaar, PPP, bank account
- **Portal / Link** → https://harchhatravratti.highereduhry.ac.in

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Reimbursement%20of%20Tuition%20Fee%20and%20Transport%20Facility.pdf>

**Department to confirm:** Whether the scheme has run since 2023-24 and will open for 2026-27; the degree-course cap; whether hostel residents are excluded from the transport benefit.

### SCI-003 Haryana Science Talent Search Scheme

*Basis: search snippet only; source quality secondary*

The scheme is real and school-level, not a college scheme. A Tribune report on the India International Science Festival 2025 says 1,500 science students of Classes 11 and 12 get Rs 1,000 a month under the Science Talent Search scholarship, and SCERT Haryana's examination wing lists the Haryana Science Talent Search Scholarship (HScTSS) among the tests it conducts; an older listing shows the test is taken by Class 10 students. No current notice, HSCSIT scheme page or 2026 test date was found.

**Read on the official page:** Nothing on this scheme on the reachable official sites. schooleducationharyana.gov.in site search for 'science talent' and 'talent' returns 'No post found.' The Har-Chhatravratti portal lists only two Science & Technology student schemes besides Kalpana Chawla: 'HSCST Fellowship Programme' and 'Promotion of Science Education (POSE) Scholarship Scheme' - no Science Talent Search scheme there.

Proposed for the sheet (first pass; check against the page reading above):

- **Eligibility & Target Beneficiaries** → Target: Students selected through the Haryana Science Talent Search test (taken in Class 10, conducted by SCERT Gurugram) who go on to study science in Classes 11–12.
- **Benefit Provided** → Scholarship of ₹1,000 per month in Classes 11–12 for about 1,500 selected science students (as per 2025 press report – HSCSIT to confirm).
- **How to avail** → Appear in the Haryana Science Talent Search test notified by SCERT Haryana (apply through the school); scholarship is released by HSCSIT.

Link: <https://scertharyana.gov.in/examination-department/> (not opened)

**Department to confirm:** HSCSIT to confirm the current rate, number of scholarships, marks conditions and the date of this session's test; whether applications go through school or a portal.

### AGR-012 Crop Residue Management (CRM) – Operational Incentive

*Basis: official PDF read; source quality official; not shown on the website*

The Rs 1,200 per acre figure is now confirmed officially: the Budget Speech 2026-27 says the subsidy of Rs 1,200 per acre for managing paddy straw 'will be continued in the year 2026-27', and the 2026-27 budget keeps Rs 300 crore for the State 'Scheme for management of crop residue' (the 2025-26 memorandum still printed the older Rs 1,000). The Economic Survey confirms CRM machinery subsidy at 50% for individual farmers and 80% for Custom Hiring Centres (the sheet's notes say 40-50%). The Gaushala transport charge, the Rs 1,000/MT IOCL cluster payment and the panchayat awards were not found in any document I could read, and the 2026 registration window was not found (earlier seasons closed on 30 November per press snippets).

Proposed for the sheet (first pass):

- **Status** → Active – Rs 1,200 per acre confirmed for 2026-27 (Budget Speech 2026-27). Registration window for the 2026 paddy season to be confirmed with DDA (earlier seasons closed 30 November).
- **Sep-2026 Update Notes** → In-situ/ex-situ incentive is Rs 1,200 per acre and continues in 2026-27 (Budget Speech 2026-27). CRM machinery subsidy: 50% for individual farmers, 80% for Custom Hiring Centres (Economic Survey of Haryana 2025-26). Gaushala transport, IOCL cluster and panchayat award amounts not found online – DDA to confirm.

Link: <https://agriharyana.gov.in> (not opened)

**Department to confirm:** DDA to confirm: Gaushala transport charge (Rs 500/acre, max Rs 15,000), Rs 1,000/MT for IOCL clusters, panchayat awards (Rs 1 lakh / Rs 50,000), the non-basmati/muchhal condition, and the 2026 season registration dates. Department sites (agriharyana, harfish, haryanaforest, hareda, harcoop, pashudhanharyana, hortharyana), myscheme.gov.in, saralharyana, dbtharyana, pib.gov.in and all press sites could not be opened from this session (network allow-list); only documents on the government CDN cdnbbsr.s3waas.gov.in could be read.

### AGR-017 Scheme for providing implements / machinery on subsidy to groups of farmers and SC farmers (State)

*Basis: official PDF read; source quality secondary*

The scheme exists and is funded: 'Scheme for Providing Implements/Machinery on Subsidy to the Group of Farmers and SC Farmers' has Rs 20 crore in both 2025-26 and 2026-27; the budget memorandum gives objectives only, no rates. Press reports (search snippets, not opened) show the working component is a tractor subsidy for Scheduled Caste farmers under scheme code SB-89: 50% of cost or Rs 3 lakh, whichever is less, on tractors of 45 HP and above, applied for on agriharyana.gov.in, with a draw if applications exceed the target. The 2025-26 round ran 27-12-2025 to 15-01-2026; one news item says a round is open until 15-12-2026, which I could not confirm.

Proposed for the sheet (first pass):

- **Benefit Provided** → Tractor subsidy for Scheduled Caste farmers: 50% of the cost or ₹3,00,000, whichever is less, on a tractor of 45 HP or more (as reported in the press from the department notice – DDA to confirm). Beneficiaries are picked by draw if applications exceed the district target. Other implements for farmer groups as notified each year.
- **Eligibility & Target Beneficiaries** → Target: Scheduled Caste farmers (tractor subsidy) and groups of farmers. Eligibility: SC farmer resident in Haryana; farm land in the name of a family member on the Parivar Pehchan Patra; registered on Meri Fasal Mera Byora; no family member has taken a tractor subsidy from the department in the last 5 years (as reported in the press – DDA to confirm).
- **How to avail** → Apply online on agriharyana.gov.in during the notified window (last round reported: 27-12-2025 to 15-01-2026; a round open till 15-12-2026 is reported by one news source – check the portal). Selected farmers buy the tractor and the subsidy is paid after verification.
- **Status** → Active – Rs 20 crore provided in Budget 2026-27; application window to be confirmed with DDA/Assistant Agricultural Engineer.

Link: <https://agriharyana.gov.in> (not opened)

**Department to confirm:** Official notice not seen. DDA / Assistant Agricultural Engineer to confirm the Rs 3 lakh / 50% / 45 HP terms, the documents list, whether a round is open until 15-12-2026, and what the 'group of farmers' component currently offers.

### AGR-018 Paramparagat Krishi Vikas Yojana (PKVY) – organic farming clusters

*Basis: official PDF read; source quality official*

PKVY is running in Haryana as a 60:40 scheme: Rs 8.40 crore in 2025-26 and Rs 8.00 crore in 2026-27, covering cluster formation, PGS/NPOP certification, DBT incentive to farmers and marketing support. The Economic Survey says the Haryana State Seed Certification Agency is the PGS-India Regional Council and had registered 534.75 acres (11 local groups, 65 individual farmers). The central rate, seen only in search snippets of a PIB factsheet and explainers, is Rs 31,500 per hectare over three years, of which Rs 15,000 per hectare goes to the farmer by DBT for organic inputs. Separately, Budget 2026-27 proposes a new State grant of Rs 10,000 per acre per year for five years for certified natural/organic farmers.

Proposed for the sheet (first pass):

- **Benefit Provided** → ₹31,500 per hectare over 3 years for farmers in an organic cluster, of which ₹15,000 per hectare is paid directly to the farmer (DBT) for organic inputs; the rest is spent on training, PGS-India certification, and marketing/value addition (central PKVY norm as reported by PIB – DDA to confirm Haryana's release).
- **Status** → Active – Rs 8 crore provided in Budget 2026-27 (60:40).

**Department to confirm:** DDA to confirm whether any PKVY cluster is active in Karnal, the land ceiling per farmer, and how a farmer joins. The sheet's link pgsindia-ncof.gov.in could not be tested. The new Rs 10,000/acre State grant for certified organic farmers may need its own row once notified.

### AGR-019 National Mission on Edible Oils – Oilseeds (earlier NMOOP)

*Basis: official PDF read; source quality official*

The scheme is confirmed as current. The Economic Survey states that in 2022-23 the Government of India renamed NFSM (Oilseeds and Oil Palm) as National Mission on Edible Oils–Oilseeds, and that an action plan of Rs 2,416.67 lakh was approved for Haryana for 2025-26. The State budget still carries it under the head 'Food and Nutrition Security (FNS) – Oilseeds and Oil Palm' with Rs 10.60 crore plus Rs 2.70 crore for Scheduled Castes in 2026-27, and says it has run in the whole State since 2018-19. No Haryana component rates (seed minikits, demonstrations, input subsidy) were found in any readable document.

Proposed for the sheet (first pass):

- **Status** → Active – funded in Budget 2026-27; component rates not published online, DDA to supply.

**Department to confirm:** DDA to give the 2026-27 component rates for Karnal (seed minikits, cluster demonstrations, seed/input subsidy) and how farmers are selected. One targeted web search found nothing; further searches were not possible (search limit reached).

### AGR-021 Scheme for Agricultural Engineering and Trial Boring

*Basis: official PDF read; source quality official*

No scheme with the words 'Trial Boring' appears in the 2025-26 or 2026-27 State budget; the matching head is 'Scheme for Agriculture Engineering Service' (Rs 7 crore in 2025-26, Rs 5 crore in 2026-27). Its stated purposes are: helping farmers install tube-wells by providing operators, boring machinery and casing pipe; tractors on custom hiring; family-type biogas plants linked to toilets; upkeep of machinery bought under central schemes; and promotion of and training in drone technology. It is a departmental service rather than a cash benefit; no fees, rates or application form were found.

Proposed for the sheet (first pass):

- **Name of Scheme** → Scheme for Agriculture Engineering Service (tube-well boring and farm engineering support; listed on DBT Haryana as 'Agricultural Engineering and Trial Boring')
- **Benefit Provided** → Department engineering service: help in installing a tube-well by providing operators, boring machinery and casing pipe; tractors on custom hiring; family-type biogas plants (can be linked to the household toilet); drone technology promotion and training. Charges and any subsidy are not published – ask the Assistant Agricultural Engineer.
- **Eligibility & Target Beneficiaries** → Target: Farmers installing a tube-well on their own field or needing farm engineering support; rural households for family biogas plants.
- **Status** → Active – Rs 5 crore in Budget 2026-27; service terms to be confirmed with the Assistant Agricultural Engineer, Karnal.

**Department to confirm:** Assistant Agricultural Engineer, Karnal to confirm whether boring is actually offered in Karnal, the charges, the biogas component's subsidy, and how to apply. No web search was run for this row beyond the budget documents (search limit reached).

### AGR-022 Scheme for Promotion of Sustainable Agriculture – Strategic Initiatives

*Basis: official PDF read; source quality official*

The full budget name is 'Scheme for Promotion of Sustainable Agriculture Strategic Initiatives and Kisan Kalyan Kosh', with Rs 80 crore in both 2025-26 and 2026-27. The memorandum describes it as extension through print and electronic media, a subsidy component, awards to outstanding farmers, villages and districts, officers' workshops, Kisan Gosthis, exhibitions, awareness camps and State/district Kisan Melas. No rates, award amounts or application route are published. As described it is mostly departmental extension activity, not something an individual applies for.

Proposed for the sheet (first pass):

- **Name of Scheme** → Scheme for Promotion of Sustainable Agriculture – Strategic Initiatives and Kisan Kalyan Kosh
- **Benefit Provided** → Farm extension activities – Kisan Melas, Kisan Gosthis, exhibitions, awareness camps, farm literature and radio/TV programmes – plus awards to outstanding farmers, villages and districts and a subsidy component as notified. Award and subsidy amounts are not published – ask DDA.
- **Status** → Active – Rs 80 crore in Budget 2026-27; mainly departmental extension work.

**Department to confirm:** DDA to say what, if anything, a farmer can apply for under this head (farmer awards, the 'subsidy component', Kisan Kalyan Kosh relief). If nothing, mark the row as not citizen-facing.

### FISH-002 Intensive Fisheries Development Programme

*Basis: page; source quality official*

The Fisheries Department's own budget table shows the 'Scheme for the Intensive Fisheries Dev. programme' was funded and spent in 2025-26 (revised budget Rs 2,194 lakh, expenditure Rs 2,140 lakh), so it was running last year; a 2026-27 figure was not found. Search snippets of harfish.gov.in scheme pages (not opened – site blocked) list IFDP components: subsidy on fishing nets, on inputs (project cost Rs 1.50 lakh per hectare), on a solar system for aquaculture, and on a loading auto/four-wheeler/mini tractor with trolley, with applications on saralharyana.gov.in. The sheet's SC net example (60% of Rs 40,000, max Rs 24,000) was not re-verified; note the State budget lists 'purchase of fishing nets' for SC families under a different head, 'Scheme for Welfare of Scheduled Caste Families under Fisheries Sector'.

**Read on the official page:** The department site has one page per component, each with the subsidy rate (all dated 10/11/2024, apply on SARAL). IFDP (general): Nets - 'Project Cost Rs. 40,000/- ... Subsidy of 50% or an amount of ₹20,000 per beneficiary, whichever is lower' (/intensive-fisheries-development-programme-4/); Inputs - Rs 1.50 lakh/ha, 50%, 'Maximum limit 4 hectare per beneficiary and 20 hectares for Co-operative socities/FFPOs/Self Help Group(SHG)/Shrimp Cluster' (/intensive-fisheries-development-programmeeee/); Renovation of ponds - 'Project Cost Rs. 2.00 lakh per Hectare ... 50%', ponds 'under aquaculture for past three years or more' (/intensive-fisheries-development-programme/); Solar - '@60% on total project cost of amounting to Rs. 50,000/- per KW or Rs. 15,00,000/30KW' (/intensive-fisheries-development-programmeee/); Vehicle - 'subsidy @30% of the actual cost or Rs. 2.25 lakh, whichever is less ... loading auto/ four-wheeler or mini tractor with trolley (28 HP)' (/intensive-fisheries-development-programme-6/); Insurance - '50% subsidy on Insurance Premium for shrimp/fish crop insurance' (/intensive-fisheries-development-programmee/). SC welfare scheme (separate): nets 60% of Rs 40,000 max Rs 24,000 (/welfare-of-scheduled-caste-families-under-fisheries-sector-3/); inputs '60% subsidy ... Rs. 1,50,000/- or Rs. 90,000/- per hectare whichever is less with maximum limit of 4.00 hectare per SC farmer'; 1st-year lease '@50% of the actual lease amount or Rs. 50,000/hectare'; later years '40% ... or Rs.40,000/hectare'; rehri with stove etc. '60% ... project cost of Rs. 60,000/- or ... Rs. 36,000/-'; notified-water auction '@50% ... maximum limit of Rs. 5,00,000/-'.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Subsidy on several components: fishing nets; fish-culture inputs (unit cost ₹1.50 lakh per hectare); solar system for power at fish/shrimp farms; loading auto / four-wheeler / mini tractor with trolley for carrying fish. Subsidy percentage for each component as notified by the Fisheries Department (net example on myScheme: 60% of ₹40,000, maximum ₹24,000, once in two years, for SC families – DFO to confirm).

Link: <https://harfish.gov.in/schemes-programmes/>

**Department to confirm:** DFO Karnal to confirm the subsidy percentage for each IFDP component in 2026-27 (general / SC / women), whether the SC net subsidy is paid under IFDP or under the SC welfare scheme, and the exact SARAL service name.

### HORT-003 Mission for Integrated Development of Horticulture (MIDH) – (CSS- 60:40)- includes NHM, NBM, NHB, CDB.

*Basis: official PDF read; source quality official*

The State budget confirms the scheme is running in 2026-27 as 'Scheme for National Horticulture Mission' (60:40), with Rs 158.37 crore (shared) plus Rs 32.30 crore (State) and a separate head for Scheduled Caste farmers. The 2025-26 memorandum says the benefit is given to general and SC category farmers through DBT and that the beneficiary must be a landowner or hold land on lease. That conflicts with the Sep-2026 note calling this 'not a benefit an individual applies for' – individual farmers do receive subsidy. The long list of MIDH cost norms in the sheet was not re-verified: no MIDH guideline document or hortnet page could be opened.

Proposed for the sheet (first pass):

- **Sep-2026 Update Notes** → MIDH/NHM continues in 2026-27 (State budget). Individual farmers do receive subsidy by DBT (general and SC categories; must own the land or hold it on lease) – keep Citizen-facing as Y for the farmer components; institutional components (cold chain, markets, labs) are project-based. Cost norms in this row not re-verified in Dec-2026 – DHO to confirm against the current MIDH guidelines.

**Department to confirm:** DHO Karnal to confirm the cost norms against the current MIDH operational guidelines and the correct application portal (the sheet's hortnet.hortharyana.gov.in link could not be tested; search limit reached before a dedicated search).

### FOR-001 Paudhagiri (School Plantation Drive)

*Basis: page; source quality official*

The scheme is confirmed as running. The Economic Survey 2025-26 says that under 'Paudhgiri Abhiyan' 122.29 lakh saplings have been given to students of classes 6 to 12 since 2018-19, including 12.77 lakh in 2025-26, and the 2025-26 budget memorandum lists 'implement Paudhagiri scheme by providing quality seedlings to students of class 6th to 12th' under the agro-forestry scheme. Neither document mentions the Rs 50 per surviving plant every six months, so that incentive remains supported only by the 2018 launch reports. Class range and free saplings match the sheet.

**Read on the official page:** haryanaforest.gov.in has no Paudhagiri scheme page or order (site search 'paudhgiri' -> 'No post found.'; 'paudhagiri' -> only the Useful Links page). The department's Useful Links page links 'Paudhagiri' to https://www.greenharyana.org.in/ - that is the official pointer to the portal, but the site did not open from this session (connection failed, tried once), so it is not given as link_ok. The Rs 50 incentive is not mentioned anywhere on the Forest Department site.

Proposed for the sheet (first pass; check against the page reading above):

- **Status** → Active – sapling distribution to classes 6–12 confirmed for 2025-26 (Economic Survey of Haryana); ₹50 incentive payment not confirmed in any current official document – DFO to confirm.

**Department to confirm:** DFO Karnal to confirm whether the Rs 50 per surviving plant (every six months, 3 years) is actually being paid, and the working portal/app address. The dedicated web search for this could not be run (search limit reached).

### FOR-003 Free/Concessional Sapling Supply (Public)

*Basis: page; source quality official*

The policy is confirmed: the 2025-26 budget memorandum lists 'to raise seedlings in nurseries for sale/distribution to public' as an aim of the agro-forestry scheme, and the Economic Survey reports large-scale distribution in 2025-26 (19.42 lakh saplings to Gram Panchayats under Jal Shakti Abhiyan; Ek Ped Maa Ke Naam target of 90 lakh exceeded with 146.98 lakh planted). No price list, free quota per person or app link was found in any readable document. The sheet's wording stands.

**Read on the official page:** Forest Department site statements: Agro Forestry page - 'The Forest Department has been distributing 2.5 crore seedlings every year to the farmers and other tree growers free of cost to promote agroforestry. Recently, the department has decided to sell the seedlings on subsidised cost.' (undated text, no price). Citizen Charter lists 'Seedling distribution \| Manual \| Within 3 days' as a service and says 'The department also supplies saplings from forest nurseries to institutions & panchayats.' The nursery stock list is at https://mis.haryanaforest.gov.in/forest/stock (linked as 'Forest Nurseries' on the home page) but that host was refused by the proxy. No e-Paudhshala mention found on the site.

Link: <https://haryanaforest.gov.in/citizen-charter/>

**Department to confirm:** DFO Karnal to give the 2026-27 sapling price list or free quota, and the correct name/link of the e-Paudhshala app. Dedicated web search could not be run (search limit reached); haryanaforest.gov.in not reachable from this session.

### FOR-005 F.F. Clone – Farm Forestry (Quality/Clonal Seedlings)

*Basis: page; source quality official*

The scheme is confirmed in the budget as 'Development of Agro-forestry Clonal and Non-Clonal' – Rs 100 crore in 2025-26 and Rs 110 crore in 2026-27 – and its components include agro-forestry on private farm lands and plantation of clonal eucalyptus on farmlands. Seedling prices are not published in any document I could read. A related cash incentive exists on the Agriculture side: under the Crop Diversification Programme (districts including Karnal) Rs 2,000 per acre is given for agro-forestry, i.e. poplar–wheat inter-cropping, with registration on agriharyana.gov.in (2025-26 memorandum).

**Read on the official page:** The Forest Department's Agro Forestry page supports the sheet's felling/transit line and says productivity 'has been enhanced to 25 to 30 cubic meters per hectare per year from poplar and clonal eucalyptus plantations'. Its Schemes page (State Plan 2016-17) says the three schemes 'Development of Agroforestry – clonal and nonclonal', 'Social and Farm Forestry' and 'Extension Forestry on Farmlands along highways' 'have been merged and renamed as "Development of Agro-forestry in Community / Farm lands"' (https://haryanaforest.gov.in/scheme/development-of-agro-forestry-in-community-farm-lands/), though the 2025-26 budget still uses the Clonal and Non-Clonal name. Caveat on felling: the Citizen Charter lists 'permission for felling of trees in areas under Section 4 of Punjab Land Preservation Act, 1900', so 'no restrictions' does not hold in PLPA-notified areas. No seedling price anywhere on the site.

Proposed for the sheet (first pass; check against the page reading above):

- **Status** → Active – Rs 110 crore in Budget 2026-27; seedling prices not published, DFO to supply.

Link: <https://haryanaforest.gov.in/agro-forestry/>

**Department to confirm:** DFO Karnal to give current clonal eucalyptus / poplar seedling prices and which Karnal nurseries stock them. The sheet's line 'no restrictions on felling or transit of farm-grown timber' was not checked.

### NRE-005 PM Surya Ghar Muft Bijli Yojana – rooftop solar with State top-up

*Basis: official PDF read; source quality secondary*

The two State top-up versions in the sheet are the same thing expressed differently: press reports of DISCOM statements (search snippets, not opened) give an additional State subsidy of Rs 25,000 for 1 kW and Rs 50,000 for 2 kW for Antyodaya families with income below Rs 1.80 lakh, and Rs 10,000 for 1 kW and Rs 20,000 for 2 kW for income Rs 1.80–3 lakh, for systems up to 2 kW, with no outstanding electricity bills and annual consumption below 2,400 units, first-come-first-served for 1 lakh families. The central subsidy of Rs 30,000 / Rs 60,000 / Rs 78,000 matches. Officially, the Budget Speech 2026-27 says 54,674 rooftop systems are installed, about 2.2 lakh households are targeted in 2026-27, and a new 'Saur Urja Protsaahan Yojana' (DISCOMs, 5 February 2026) gives interest-free gap funding from a Rs 200 crore revolving fund to non-defaulting consumers, Antyodaya families and government employees. The HAREDA/DISCOM order for the top-up was not seen, and the 'or 40% / 20%, whichever is lower' cap was not found in any snippet.

Proposed for the sheet (first pass):

- **Benefit Provided** → Central subsidy: ₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 for 3 kW and above. Haryana top-up for systems up to 2 kW: family income below ₹1.80 lakh (Antyodaya) – ₹25,000 for 1 kW or ₹50,000 for 2 kW; income ₹1.80–3 lakh – ₹10,000 for 1 kW or ₹20,000 for 2 kW (as reported in the press from DISCOM statements – HAREDA/UHBVN to confirm the order). Net-metering; collateral-free loan up to ₹2 lakh at about 7%. From 5 February 2026 the DISCOMs' Saur Urja Protsaahan Yojana gives interest-free gap funding for the upfront cost to non-defaulting consumers, Antyodaya families and government employees (Budget Speech 2026-27).
- **Eligibility & Target Beneficiaries** → Target: Residential consumers; priority Antyodaya households. Eligibility: Any domestic electricity consumer with own roof; for State top-up: PPP-verified family income below ₹1,80,000 (lower top-up for ₹1.80–3 lakh), no outstanding electricity bill, annual consumption below 2,400 units, system up to 2 kW; first-come-first-served within the State target (as reported – UHBVN to confirm); vendor from DISCOM-empanelled list.
- **Status** → Active – State target of about 2.2 lakh rooftop systems in 2026-27 (Budget Speech 2026-27).

Link: <https://pmsuryaghar.gov.in> (not opened)

**Department to confirm:** HAREDA / XEN UHBVN Karnal to supply the State top-up order (amounts, the 40%/20% cap if any, 2,400-unit limit, whether the first 1 lakh quota is exhausted) and the terms of Saur Urja Protsaahan Yojana gap funding.

### WCD-008 Mukhya Mantri Bal Sewa Yojana (MMBSY)

*Basis: page; source quality official; not shown on the website*

The WCD Haryana State Initiatives page confirms the scheme (notified 16.06.2021) and its benefits: Rs 2,500 per child per month till 18 for children in non-institutional care plus Rs 12,000 a year for education, Rs 1,500 per month till 18 for children in Child Care Institutions, Rs 51,000 for marriage of orphaned girls under Vivah Shagun Yojana and a tablet for classes 8-12 or vocational courses. This matches the sheet, except the sheet words the Rs 12,000 as 'one time' and omits the Rs 1,500 for children in institutions. The page reports roughly 86-92 beneficiaries a year for 2021-2024. No official statement was found on whether new cases are still admitted, and no SARAL service for it was found.

**Read on the official page:** Eligibility on page: 'children below 18 years of age who have lost both their parents/surviving parent/legal guardian/adoptive parent (s) due to Covid -19'. KGBV preference IS on the page, with 'an additional financial assistance of Rs. 1500/-' for those girls. Nodal departments named: WCD (monthly aid), Education (KGBV, tablet), SCBC (Rs 51,000). Year table stops at 2023-24; no 2024-25 or later figures. Page last updated December 05, 2024.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → ₹2,500 per child per month till age 18 for children living with family/guardian, plus ₹12,000 every year for education; ₹1,500 per month till 18 for children living in Child Care Institutions; adolescent girls' education in Kasturba Gandhi Balika Vidyalaya; ₹51,000 to orphaned girls for their marriage (under Mukhyamantri Vivah Shagun Yojana); computer tablet for children in class 8 to 12 or vocational courses.
- **Portal / Link** → https://wcdhry.gov.in/state-initiatives/

Link: <https://wcdhry.gov.in/state-initiatives/>

**Department to confirm:** Whether new COVID-orphan cases are still admitted in 2026 or only the existing cohort is paid; the application route and documents (no SARAL service found). Kasturba Gandhi Vidyalaya item comes from 2021 launch reports, not from the page snippet. Note: myscheme.gov.in/schemes/mcbsy appeared in results but may be another State's scheme of the same name, so it is not proposed as the link.

### WCD-014 State After Care Home for Girls (Nari Niketan)

*Basis: page; source quality official*

The WCD Haryana 'DBT Schemes' page lists 'State after care home for girls (nari niketan)' as a State scheme (code CZ21M), and the department's Who's Who directory lists a State After Care Home for Girls at Karnal in the Mahila Ashram complex. So the institution exists and is in Karnal. Admission rules, capacity and the documents needed were not found on any official page; older press reports (2008-2019) describe it as the State's only Nari Niketan with capacity of about 65.

**Read on the official page:** Who's Who (https://wcdhry.gov.in/whos-who/, 200) gives contact details for the Karnal home: phone 8950421454, email o.h.karnal@gmail.com, contact 9466037478. Nothing on admission, capacity or benefits.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Residential after-care at the State After Care Home for Girls (Nari Niketan), Mahila Ashram complex, Karnal: shelter, food, education/skilling support (capacity and admission rules to be confirmed by DCPO).
- **Portal / Link** → https://wcdhry.gov.in/dbt-schemes/

Link: <https://wcdhry.gov.in/dbt-schemes/>

**Department to confirm:** Who can be admitted (age, referral by CWC/court/police), current capacity, documents and what support is given. Searched wcdhry.gov.in, myscheme, dbtharyana, karnal.gov.in for 'State After Care Home for Girls / Nari Niketan'.

### WCD-015 Widows and Destitute Women Homes (Mahila Ashram)

*Basis: page; source quality official*

WCD Haryana has a 'Mahila Ashram' dashboard page showing two ashrams, Karnal (capacity 72 families, 42 residing) and Rohtak (capacity 116 families, 38 residing), and the DBT Schemes page lists 'Widows and Destitute homes (Mahila Ashram)' as a State scheme (code C16PJ). This confirms the scheme is running and that one home is in Karnal. Admission rules, documents and allowances paid to residents were not found online.

**Read on the official page:** wcdhry.gov.in home page has a notice 'Regarding Mahila Ashram Karnal' (https://wcdhry.gov.in/mahila-ashram-karnal/, Publish Date July 7, 2026) linking a scanned 8-page Public Advertisement: https://cdnbbsr.s3waas.gov.in/s34c144c47ecba6f8318128703ca9e2601/uploads/2026/07/20260707573721894.pdf (200; image-only PDF, read visually). Page 1 (Hindi advertisement, Joint Director WCD): the home gives young widows and destitute women temporary shelter, food, clothing, education and training; eligible (Haryana domicile): (1) widows whose families have severed all ties and who have no earning son/male relative able to support them; divorced women with family income not above Rs 2.50 lakh a year; (2) women from families of TB / mental-illness patients with no carer and no income; (3) women with children under 16 (orphan girls may stay till marriage or gainful work). Process: prescribed form to DPO (WCD) Karnal / Superintendent Mahila Ashram Karnal, passport photo, attested Haryana domicile certificate; phone 0184-2270175, 9467286336. Pages 2-3 reproduce the Operational Guidelines notified 5 July 2013 (Gazette 16 July 2013): 'temporary shelter (initially for three years extendable by another maximum of 2 years in exceptional circumstances, with the maximum period of 5 years)'; also 'Deserted Women left without help or support' and 'Orphans/ unattached girls'; 'Deputy Commissioner will be competent to give admission'; application at 'Appendix A' addressed to DC Karnal/DPO/Superintendent; 'Maintenance allowance: Family Rs.600/- per month per head; Single widow/destitute women Rs.700/- per month; Clothing allowance to the family Rs.150/- per month per head; Clothing allowance to the Single widow/destitute women Rs. 150/- per month'; one room 12'x10' per family of mother and two children; schooling through Government schools; compulsory training courses. Allowance rates are the 2013 figures ('may be revised/notified at any time').

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Residential care for widows and destitute women (with their families) in the State Mahila Ashrams at Karnal (capacity 72 families) and Rohtak (capacity 116 families); admission rules and allowances to be confirmed by DPO (WCD).
- **Portal / Link** → https://wcdhry.gov.in/dashboard/mahila-ashram/

Link: <https://wcdhry.gov.in/mahila-ashram-karnal/>

**Department to confirm:** Admission conditions, documents, monthly ration/cash allowance for residents and the contact officer at Mahila Ashram Karnal.

### SEWA-014 Pradhan Mantri Adarsh Gram Yojana (PMAGY) – now under “PM-AJAY (Ambedkar Jayanti Anudan Yojana)” framework

*Basis: page; source quality official*

The official PMAGY/PM-AJAY site (pmagy.gov.in) carries the guidelines, eligibility criteria and circulars; a ministry letter of August 2025 on that site describes 2025-26 as the terminal year of the scheme. A report of 18-10-2026 quoting the Ministry gives progress up to 8-9-2026 (18,093 villages declared Adarsh Gram), so the scheme is still being reported on, but no order continuing it for 2026-31 and no revised per-village norm was found. The Rs 20 lakh + Rs 1 lakh per-village figure in the sheet could not be re-checked because the guideline PDFs could not be opened.

**Read on the official page:** Haryana Rural Development Dept page: 'Started in Haryana in 2015-16'; '353Villages have been identified by the MOSJE in 3 phases out of which 9 village of 1st phase in Faridabad and Palwal are declared as Adarsh Villages'. No continuation/2026-31 information on the page; page is undated.

Proposed for the sheet (first pass; check against the page reading above):

- **Portal / Link** → https://www.pmagy.gov.in/Guidelines-All-Languages

Link: <https://haryanarural.gov.in/pradhan-mantri-adarsh-gram-yojana-pmagy/>

**Department to confirm:** Ministry order continuing PM-AJAY beyond 31-03-2026 and any revised per-village amount. Searched: 'PM-AJAY Adarsh Gram continuation 2026-27 to 2030-31', pmagy.gov.in circulars. Not a scheme an individual applies for.

### HLTH-010 Devi Rupak Scheme (Chaudhary Devi Lal Rashtriya Utthan Evam Parivar Kalyan Yojana)

*Basis: search snippet only; source quality secondary*

The scheme is still listed on the State DBT portal under the Health Department as 'Chaudhary Devi Lal Rashtriya Utthan Evam Parivar Kalyan Yojana (Devi Rupak Scheme)', so it has not been formally dropped from the list. No official page with current rates, eligibility or an application route was found on haryanahealth.gov.in, nhmharyana.gov.in, myScheme or SARAL. A 2008 Health Department blog post repeats the original design (up to Rs 500 a month: Rs 500 if first child is a girl, Rs 200 if first child is a boy, Rs 200 for two girls; age limits of about 45 for husband and 40 for wife), which agrees with the sheet's 2002 rates.

Proposed for the sheet (first pass):

- **Portal / Link** → https://dbtharyana.gov.in/scheme/schemelist (scheme name only – no scheme page found)

Link: <https://dbtharyana.gov.in/scheme/schemelist> (not opened)

**Department to confirm:** Whether new couples are still enrolled or only old cases are paid, current monthly rates, age limits and the application form. Searched: 'Devi Rupak' on haryanahealth.gov.in, nhmharyana.gov.in, myscheme, dbtharyana, plus general web (3 searches).

### RCS-001 Providing free of cost Tricycles, wheel chairs, Hearing Aids, Aids/Appliances

*Basis: search snippet only; source quality secondary*

No page of the District Red Cross Society Karnal itself came up in search (redcrosskarnal.in did not surface). What was confirmed: the free aids flow through the central ADIP scheme, whose beneficiary registration portal is the ARJUN / ADIP-MIS portal, and Red Cross societies are eligible implementing agencies; a profile of the Karnal society mentions its District Welfare Centre for Disabled Persons giving free aids. Local eligibility, income limits and stock are still unpublished. myScheme has an official ADIP page that can serve as the citizen link.

Proposed for the sheet (first pass):

- **Portal / Link** → https://www.myscheme.gov.in/schemes/sadppfaa (ADIP scheme details) / District Red Cross Society office, Karnal

Link: <https://www.myscheme.gov.in/schemes/sadppfaa> (not opened)

**Department to confirm:** Secretary, Red Cross Karnal to give the society's own web address (if any), the income limit applied (ADIP has income slabs), disability percentage needed and how camps are announced.

### DC-003 Mukhyamantri Antyodaya Parivar Utthan Yojana (MMAPUY)

*Basis: search snippet only; source quality official*

SEWA Haryana has an official scheme page for MMAPUY stating the aim of raising family income to at least Rs 1.80 lakh. Press reports confirm the scheme is active: 'MMAPUY 2.0' and a State-level Antyodaya Utthan Mela were launched by the CM at Sonipat on 11-12-2025. Third-party sites name parivarutthan.haryana.gov.in as the scheme portal; the sheet's antyodayamela.haryana.gov.in address did not come up in any result. Sources still differ on the eligibility threshold (Rs 1 lakh vs Rs 1.80 lakh).

Proposed for the sheet (first pass; check against the page reading above):

- **Remarks** → Launched Nov-2021; several phases of melas held; MMAPUY 2.0 launched on 11-12-2025 (Sonipat) with Antyodaya Utthan Melas. District MIS: number of families 'uplifted' is a CM-monitored KPI.
- **Portal / Link** → https://sewa.haryana.gov.in/mukhyamantri-antyodaya-parivar-utthan-yojana/

Link: <https://sewa.haryana.gov.in/mukhyamantri-antyodaya-parivar-utthan-yojana/> (not opened)

**Department to confirm:** ADC to confirm the working portal address (parivarutthan.haryana.gov.in vs antyodayamela.haryana.gov.in) and the income threshold used for selection under 2.0. Only one search round was possible for this row.

### DLSA-001 Haryana Victim Compensation Scheme, 2020 (Part-I all victims; Part-II women victims of sexual assault / acid a

*Basis: search snippet only; source quality official*

HSLSA has an official scheme page for the Haryana Victim Compensation Schemes 2020 (Part I and II), notified on 1 June 2020 under Sec. 357-A CrPC, and the online portal vcs.hslsa.gov.in in the sheet is correct. Snippets confirm the coverage of Part I and Part II, that Part II does not apply to minor victims under POCSO (their compensation is decided by the Special Court), and that an acid-attack victim is paid Rs 1 lakh within 15 days and the balance Rs 2 lakh within two months. The schedule of minimum/maximum amounts could not be read, so the amounts in the sheet remain examples from press reports.

Proposed for the sheet (first pass):

- **Benefit Provided** → Compensation as per the schedules of HVCS 2020 (Part-I & II), including interim relief; amounts vary by injury/offence. Acid-attack victims: ₹1 lakh within 15 days and a further ₹2 lakh within two months. For child victims under POCSO the Special Court decides compensation. (Schedule of amounts to be attached from HSLSA.)

Link: <https://hslsa.gov.in/scheme/haryana-victim-compensation-schemes-2020-part-i-ii/> (not opened)

**Department to confirm:** The schedule amounts (minimum and maximum for loss of life, rape, disability etc.) – DLSA Karnal to supply the notified schedule. Searched hslsa.gov.in and general web for the schedule figures (2 searches).

### TPT-001 Free/Concessional Travelling — Cancer Patient with one attendant

*Basis: search snippet only; source quality official*

Haryana Roadways' site has a document titled 'Free / Concessional Travelling instructions w.r.t. cancer-with-attendant' in its Free/Concessional Travelling section, and its RTI page refers to 'Free Attendant with Cancer Patient vide instructions dated 25.11.2019'; the PDF text could not be read. A UNI report of 07-11-2026 states that cancer patients and one attendant are entitled to free travel on ordinary Haryana Roadways buses, and 2012 reports say the identity card is issued by the Civil Surgeon. No source mentions an income limit for this travel facility, although the sheet carries an income cap of 300000.

Proposed for the sheet (first pass):

- **Benefit Provided** → Free travel for the cancer patient and one attendant in ordinary Haryana Roadways buses, on the cancer-patient identity card issued by the Civil Surgeon.
- **Portal / Link** → https://hartrans.gov.in/document/free-concessional-travelling-instructions-w-r-t-cancer-with-attendant/

Link: <https://hartrans.gov.in/document/free-concessional-travelling-instructions-w-r-t-cancer-with-attendant/> (not opened)

**Department to confirm:** GM Roadways to confirm from the 25.11.2019 instructions: whether travel is limited to journeys for treatment, validity of the card, and whether any income limit applies. The sheet's income cap of 300000 has no source – it may have been carried over from the Stage III/IV cancer pension scheme; recommend removing it unless the circular says otherwise.

### TPT-002 Haryana Antyodaya Parivar Parivahan Yojana (HAPPY Card)

*Basis: search snippet only; source quality secondary*

The announcement is confirmed but not its implementation. On 28-05-2026, at the inauguration of the Panipat electric bus depot, the CM announced that students would get the bus-pass facility in the State's electric city buses on the lines of Haryana Roadways; one report words this as 'free travel for school and college students'. City e-bus services run in 10 cities including Karnal. No notification, order or pass procedure for e-buses was found up to December 2026, and the Roadways pass page shows only the existing student pass rules (up to 150 km from 05-07-2024; girl students free).

Proposed for the sheet (first pass):

- **Benefit (as found)** → Student bus-pass facility in electric city buses on the lines of Haryana Roadways student passes (reported by some as free travel) – terms not yet notified.
- **Source** → CM announcement at Panipat e-bus depot, 28-05-2026 (Tribune-sourced report; 5 Dariya News); no notification found up to 02-12-2026.

**Department to confirm:** GM Roadways Karnal to confirm whether student passes are actually honoured in Karnal city e-buses and whether travel is free or on a paid/concessional pass. Recommend keeping this as 'Announcement – await notification' and not adding it as an active scheme yet.

### RD-004 Deen Dayal Upadhyaya–Gramin Kaushalya Yojana (DDU-GKY) – Placement linked skilling

*Basis: page; source quality secondary*

The scheme is running as DDU-GKY 2.0: news reports of a Ministry of Rural Development release (25-09-2026) say training batches start from October 2026 and States have targets for 2026-28. Age 15–35 and post-placement support of ₹1,270 a month match the sheet. Secondary summaries of the 2.0 guidelines give that support for six months (₹7,620) and a ₹5,000 retention incentive after 365 days in work, which differs from the sheet's ₹1,000 retention and ₹1,667 career-progression figures (older norms). No Cabinet order for 2026-31 was found. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** State page (Publish Date October 23, 2024): 'During 2024-25 (upto 18.10.2024), an amount of Rs.14.04 crore has been incurred and 2184 candidates have been trained.' Dept session note (https://cdnbbsr.s3waas.gov.in/s3c3614206a443012045cfd75d2600af2d/uploads/2025/07/202507041272381443.pdf, 200): 'During 2024-25 an amount of Rs.34.55 crore has been incurred and 4598 candidates have been trained.' Neither mentions DDU-GKY 2.0, age limits or candidate entitlements.

Proposed for the sheet (first pass; check against the page reading above):

- **Status** → Active – DDU-GKY 2.0 batches running from Oct-2026 (press reports of MoRD release, checked 02-12-2026)

Link: <https://haryanarural.gov.in/deen-dayal-upadhaya-gramin-kaushal-yojana-ddu-gky/>

**Department to confirm:** Candidate entitlements under the 2.0 guidelines (months of post-placement support, ₹5,000 retention incentive, whether ₹1,000 retention / ₹1,667 career progression still apply) to be read from the MoRD 2.0 guidelines; active training centres for Karnal youth; ddugky.gov.in link in the sheet not re-tested (network blocked).

### RD-006 Pradhan Mantri Krishi Sinchayee Yojana – Watershed Development Component (WDC 2.0)- Area-based watershed proje

*Basis: page; source quality secondary*

WDC-PMKSY 2.0 was approved for 2021-26; search snippets say the project period under 2.0 is 3–5 years (the sheet says 4–6). Completion dates are being extended State by State (to 30-09-2026 and 31-03-2027 elsewhere) and a five-year PMKSY extension for 2026-31 was reported in late November 2026 as still awaiting Cabinet approval. Unit cost per hectare and Haryana project details were not re-confirmed. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** Karnal is NOT among the districts named for either the 9 centrally sponsored WDC 2.0 projects (Bhiwani, Charkhi Dadri, Gurugram, Mahendragarh, Yamunanagar) or the State-funded Batch-VI (Ambala, Hisar, Bhiwani, Rewari, Mahendergarh, Yamunanagar). Rs 80.59 crore / 31,221 ha works out to about Rs 25,800 per ha (my arithmetic, not stated). Session note for 2025-26: 'During 2024-25, an amount of Rs.14.40 crore has been incurred ... An outlay of Rs.39.00 crore has been approved as Centre share and State Share for the year 2025-2026.'

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Unit cost: ₹22,000 per hectare (plains) and ₹28,000 per hectare (difficult/hilly areas); Fund sharing: Centre:State = 60:40 (General States like Haryana); Project duration 3–5 years under WDC 2.0, with phased fund releases tied to progress. Activities include soil & water conservation, water harvesting, afforestation, spring rejuvenation and livelihood support.

Link: <https://haryanarural.gov.in/pradhan-mantri-krishi-sinchayee-yojana-erstwhile-watershed-management-programme-iwmp-now-pmksy/>

**Department to confirm:** Whether any WDC project is sanctioned in Karnal, unit cost and release percentages, and the post-March-2026 continuation order – ADC (Watershed Cell) / DoLR. Not an individual-application scheme.

### RD-014 Mahatma Gandhi Gramin Basti Yojana Scheme (MGGBYS)

*Basis: page; source quality secondary*

Vidhan Sabha replies confirm the basics (launched 02-10-2008; free 100 sq yd plots for BPL, SC and BC-A families, allotted by Gram Panchayats, with streets, power and water added). Press reports confirm possession letters to over 7,500 listed beneficiaries on 10-06-2024, and the 2024 Cabinet decision that listed families who cannot get possession are covered under Mukhyamantri Gramin Awas Yojana with up to ₹1 lakh for a plot. This matches the sheet; nothing found says MGGBY takes new applications. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** On the Rural Development Dept site the scheme is now described only as a funding head for annuity and basic amenities in existing bastis ('100% State'), not as a plot-allotment scheme taking applications. 'A Special Task Force has been constituted under the chairmanship of the Block Development & Panchayats Officer ... will also conduct a survey of these bastis'. 2024-25: 'a fund Rs. 30 crores has been approved ... Rs. 13.50 Crore has been allocated' (page, 23-10-2024); session note: 'During FY 2024-25, an amount of Rs. 19.36 crore has been released ... An amount of Rs. 30.27 crore has been approved for the year 2025-26.'

Link: <https://haryanarural.gov.in/mahatama-gandhi-gramin-basti-yojna-scheme-mggbys/>

**Department to confirm:** Formal confirmation that MGGBY is closed to new cases; annuity to Gram Panchayats (₹10,000 per acre) not re-verified.

### RD-018 Start-up Village Entrepreneurship Programme (SVEP) – Non-farm micro-enterprise promotion

*Basis: page; source quality official*

SVEP continues as a sub-scheme of DAY-NRLM: a government release in search results says 4.32 lakh rural enterprises had been supported by 30-06-2026, and Haryana's Rural Development plan shows ₹196.35 crore (60:40) approved for DAY-NRLM, SVEP and DDU-GKY together in 2025-26. The per-block budget (₹650 lakh), 2,400-enterprise ceiling and Community Enterprise Fund terms in the sheet were not re-confirmed, and no list of Haryana SVEP blocks was found. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** Same Rural Development Department PDF; it has a 'Start-up Village Entrepreneurship Programme (SVEP)' section and the combined outlay line. No block list or CEF terms in it.

Link: <https://cdnbbsr.s3waas.gov.in/s3c3614206a443012045cfd75d2600af2d/uploads/2025/07/202507041272381443.pdf>

**Department to confirm:** Whether any Karnal block is an SVEP block, and the CEF loan size/terms there – HSRLM / ADC-cum-CEO DRDA. Reaches individuals only through SHG/CLF membership.

### RD-020 Mukhyamantri Gramin Awas Yojana (MMGAY) – 100 sq. yd plots (Phase-II of MGGBY)

*Basis: search snippet only; source quality secondary*

The ₹1 lakh element is supported by press reports of the 2024 Cabinet decision: rural beneficiaries who could not get a plot under MGGBY get financial aid of up to ₹1 lakh to buy a plot of up to 100 sq yd. It is tied to the MGGBY left-out list, not stated as a general 'no Panchayat land' rule. Plot sizes (100 sq yd; 50 sq yd in Mahagram) are confirmed; unofficial Hindi sites report a further draw on 13-04-2026 covering 55 panchayats in 11 districts including Karnal. One outlet describes plots 'for ₹1 lakh', which conflicts and is unconfirmed. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** Mukhyamantri Gramin Awas Yojana is not on haryanarural.gov.in at all: it is absent from the Schemes list (https://haryanarural.gov.in/schemes/) and site search for 'Gramin Awas' returns only the Online Applications page. The Rural Development Dept session note listing its 18 schemes for 2025-26 does not include it either (the scheme belongs to the Housing for All Department).

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Free 100 sq. yd residential plot (50 sq. yd in Mahagram villages) with basic amenities. Families on the MGGBY list who could not be given possession of a plot may get financial assistance up to ₹1 lakh to buy a plot of up to 100 sq. yd (2024 Cabinet decision, as reported in the press – confirm with DRDA). House construction help comes separately under PMAY-Gramin.
- **Remarks** → Read with MGGBY row above (same objective; MMGAY is the 2024 revival for left-out families). Allotment is by draw in phases: first phase 4,533 plots in 20 districts; a further draw on 13-04-2026 is reported for 55 panchayats in 11 districts including Karnal (unofficial sites – confirm village list with DDPO).

Link: <https://hfa.haryana.gov.in> (not opened)

**Department to confirm:** Whether the ₹1 lakh assistance is actually being paid and to whom; whether any charge is levied on the plot; Karnal villages in each phase; whether registration is open now; the ₹1.8 lakh income limit was not re-confirmed. hfa.haryana.gov.in is the sheet's link, named in results as official, but could not be opened.

### ULB-004 Shelter for Urban Homeless (SUH) & Labour Sheds (under DAY-NULM)

*Basis: search snippet only; source quality secondary*

Planning norms in the sheet (shelter space for 100 persons per lakh urban population, 50 sq ft per person, shelters of 50–100 persons, round-the-clock) match the MoHUA SUH guideline as quoted in search results. The successor mission (Deendayal Jan Aajeevika Yojana – Shehari) is described in an April-2026 note as still awaiting Cabinet approval, so the sheet's 'NULM 2.0 – Cabinet 04-05-2026' note could not be confirmed. The old guideline text quotes 75:25 sharing; the sheet's 60:40 was not re-confirmed. (Search-result snippets only – no page could be opened in this session.)

Link: <https://mohua.gov.in/upload/uploadfiles/files/7NULM-SUH-Guidelines.pdf> (not opened)

**Department to confirm:** Current funding pattern and Cabinet/guideline status of the NULM successor; list and addresses of working shelters in Karnal (the only part useful to a citizen) – Commissioner MC / City Mission Manager.

### ULB-005 Shifting of Milk Dairies out of Municipal Limits (State)- because illegal to keep/rear quadruped animals withi

*Basis: search snippet only; source quality secondary*

No State policy document was found, but Tribune reports give the Karnal position: dairies inside the city must move to the MC's Pingli Dairy Complex (231 plots; 137–144 allotted in different reports), plots are allotted by draw in sizes linked to herd size, and dairies that do not move are sealed under the Haryana Municipal Corporation Act, 1994. This fits the sheet's general description and adds local detail. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Remarks** → Administrative approvals per Delegation of Powers; planning conformity with TCP/HSVP norms. Karnal: dairies are to shift to the MC's Pingli Dairy Complex (231 plots; plots of 250 / 355 / 500 sq yd by herd size, allotted by draw on application to MC Karnal). Dairies that do not shift are sealed; allottees who do not build can lose the plot and security deposit (Tribune reports – confirm current draw dates and plot price with MC Karnal).

**Department to confirm:** Plot price/terms, whether a fresh draw is open, and the State notification under which dairies are shifted – Commissioner MC Karnal. Report dates were not clear in the search results.

### EMP-002 HKRN – contractual deployment portal (replacing outsourcing contractors)

*Basis: search snippet only; source quality secondary*

Search results consistently name hkrnl.itiharyana.gov.in as the official HKRN portal, with free registration using the Family ID (PPP), and describe the jobs as contractual. One listing reports applications open 28-11-2026 to 04-12-2026 for some posts. The merit criteria and the ₹1.8 lakh income priority in the sheet were not re-confirmed. (Search-result snippets only – no page could be opened in this session.)

Link: <https://hkrnl.itiharyana.gov.in> (not opened)

**Department to confirm:** Current merit-score criteria, age limits (sources differ: 18–42 vs 18–45) and whether new registration is open to all – HKRN. Unofficial look-alike sites (hkrn.in, hkrnportal.com) exist; citizens should use only the itiharyana.gov.in address. Portal named in results but not opened.

### EMP-003 Unemployment Allowance Scheme for Educated Unemployed Youth (2005)

*Basis: search snippet only; source quality secondary*

The scheme is the 'Unemployment Allowance for the Educated Unemployed Scheme, 2005' of the Employment Department; a mirror of the department text says applications are invited every November and the applicant must be a Haryana domicile. Secondary sites give current rates of ₹1,200 a month (10+2 / two-year diploma after Matric) and ₹2,000 a month (graduates and above), age 21–35, at least three years' continuous registration at an employment exchange as on 1 November, and exclude those registered under Saksham Yuva. No official page could be read, so the rates remain unconfirmed. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Eligibility & Target Beneficiaries** → Target: Educated unemployed youth registered with an employment exchange. Eligibility (as reported on secondary sites – confirm with DEO): Haryana domicile; age 21–35; 10+2 or above; on the live register of a Haryana employment exchange for at least 3 continuous years as on 1 November of the year; not a student, trainee, employed or self-employed; not registered under Saksham Yuva (EMP-001).
- **Benefit Provided** → Monthly unemployment allowance, reported as ₹1,200 for 10+2 pass / two-year diploma holders and ₹2,000 for graduates and above (secondary sources – rates to be confirmed with the District Employment Officer). Applications are invited every year in November.

**Department to confirm:** Official current rates and income limit; whether the November 2026 round is open and on which portal (results point to hrex.gov.in as the source of the scheme text; hreyahs.gov.in in the sheet is the Saksham portal – neither could be opened); documents list. For reference, Saksham Yuva allowance is reported as ₹1,200 (10+2), ₹2,000 (graduate), ₹3,500 (post-graduate) plus honorarium up to ₹6,000 for 100 hours – also secondary.

### TCP-001 Deen Dayal Jan Awas Yojana (DDJAY) – affordable plotted housing policy

*Basis: search snippet only; source quality secondary*

Search results only confirm the basics: DDJAY is the Affordable Plotted Housing Policy 2016 for high-density plotted colonies in low and medium potential towns, with a 2023 amendment listed. Colony area limits, plot sizes and any 2025-26 amendment were not confirmed. Many results are private look-alike 'DDJAY portal' sites selling plots, which citizens should not mistake for the department. (Search-result snippets only – no page could be opened in this session.)

**Department to confirm:** Current colony-area and plot-size norms and the list of licensed DDJAY colonies in Karnal – District Town Planner. tcpharyana.gov.in did not surface in results and could not be opened; sheet link not re-tested.

### REV-002 SVAMITVA / Lal Dora-free villages – property cards for rural abadi owners

*Basis: search snippet only; source quality official*

An official link exists: the Ministry of Panchayati Raj's SVAMITVA portal (svamitva.nic.in), whose download page carries the Haryana property-card format. No public Haryana page for downloading an individual card by name was confirmed; some district sites publish village-wise lists. A Haryana ordinance of 2025 and an Act of 2026 refer to a 'SVAMITVA Rights Certificate', and a secondary site says the CM announced a SVAMITVA grievance portal on 17-11-2026 with no public link yet. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Portal / Link** → https://svamitva.nic.in (national SVAMITVA portal); property card also available in DigiLocker

Link: <https://svamitva.nic.in/svamitva/download.html> (not opened)

**Department to confirm:** How a Karnal owner gets a copy or correction of the card (tehsil / Gram Sachivalaya / portal), the link of the newly announced State portal, and whether the 2026 Act changes the legal basis quoted in the sheet (Sec. 26, Panchayati Raj Act) – DRO / DDPO.

### DIC-024 Haryana Udyogik Vikas Yojna Scheme

*Basis: search snippet only; source quality secondary; not shown on the website*

No scheme with this name or a rural-micro-enterprise-only design was found under the 2026 policies. The nearest reported successors are the general capital investment subsidy (reported 15% up to ₹2 crore in Core areas rising to 30% up to ₹4 crore in Prime/Focus areas) and the Interest Subsidy Scheme 2026 (5–7%). No successor to the generating-set subsidy or the higher cap for women/SC was found, and one July-2026 consultant PDF still lists the old rural scheme, so its status is unclear. (Search-result snippets only – no page could be opened in this session.)

Proposed for the sheet (first pass):

- **Status** → Superseded – no same-name successor found; nearest are the capital investment subsidy and Interest Subsidy Scheme 2026 under the 2026 MSME policy (secondary sources; DIC to confirm)
- **Sep-2026 Update Notes** → 02-12-2026: Successor mapping (secondary sources only, gazette not seen): no separate rural micro-enterprise scheme found. Nearest: capital investment subsidy of 15% of eligible capital expenditure up to ₹2 crore in Core areas, rising to 30% up to ₹4 crore in Prime/Focus areas, and the Interest Subsidy Scheme 2026 (5–7% on term loans). No successor found for the generating-set subsidy or the higher cap for women/SC entrepreneurs. DIC to confirm what a new micro unit in a Karnal village can claim.

**Department to confirm:** Official text not seen: msme.haryana.gov.in and investharyana.in could not be opened and no gazette copy surfaced. DIC to confirm from the gazette: exact scheme name, rates/caps, eligibility, application portal and time limit. Policy notification date conflicts between sources (29-07-2026 vs 08-08-2026 in the sheet). The rule that HEEP-2020 claims already in the pipeline continue under the old guidelines is reported only by secondary sites; no source says the old scheme takes fresh applications. Whether micro units in Gram Panchayat areas get any special rate, and the fate of the generating-set subsidy.

### HSFDC-010 Education Loan Scheme – NSKFDC through HSFDC

*Basis: page; source quality secondary*

The 'not active' status could not be re-checked because the HSFDC site was unreachable. A myScheme entry for the Haryana NSKFDC education loan appears in search results with the same limits as the sheet (up to ₹10 lakh in India and ₹20 lakh abroad). Nothing was found saying the scheme has been formally closed, and nothing saying it is taking applications. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** The PDF is the Economic Survey of Haryana 2025-26 (201 pages, para 8.13). It describes the NSKFDC schemes in the present tense ('are being run with the help of NSKFDC') and confirms the Rs 10 lakh / Rs 20 lakh limits, which contradicts the secondary site that gave Rs 10 lakh for both. Its progress table shows NSKFDC-assisted schemes with small numbers (row 'NSKFDC assisted Schemes 43 42.10 23 23 29 33.00') but does not break out education loans, so it does not settle whether education-loan applications are being accepted.

Link: <https://cdnbbsr.s3waas.gov.in/s32b0f658cbffd284984fb11d90254081f/uploads/2026/04/2026041756492302.pdf>

**Department to confirm:** hscfdc.org.in could not be opened from this session (host not reachable), so the 'currently not active' panel could not be re-read. District Manager to confirm whether applications are being accepted, current interest rates and security required. One secondary site gives ₹10 lakh as the cap for both India and abroad at 6%.

### HSFDC-013 Education Loan Scheme – NSFDC through HSFDC

*Basis: page; source quality secondary*

The 'not active' status could not be re-checked. Against it, a Tribune report (date not shown in results) says the Higher Education Directorate has told universities and colleges to publicise the HSFDC education loan for SC students, which suggests the scheme is being offered. National NSFDC terms in secondary sources differ from the sheet: most give ₹30 lakh for study in India and ₹40 lakh abroad (90% of cost), and one says the family income limit was raised to ₹5 lakh from 07-01-2026 (the sheet says ₹3 lakh). (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** HSFDC page: scheme marked not active. Income limit Rs 3.00 lakh (not Rs 5 lakh). Max loan Rs 40.00 lakh for BOTH India and abroad. Age: 'आवेदक की आयु 18 वर्ष से अधिक होनी चाहिए'. SC and permanent resident of Haryana. Student share 5%. Security: immovable property mortgage or government-employee surety; loan must be insured. Principal recovery starts 6 months after course completion or on getting a job, whichever is earlier. Apply through District Managers. Penal interest 4% p.a.; interest rate not stated.

Link: <https://hscfdc.org.in/>

**Department to confirm:** hscfdc.org.in could not be opened from this session (host not reachable), so the 'currently not active' panel could not be re-read. District Manager to confirm: active or not; income ceiling (₹3 lakh vs ₹5 lakh reported from Jan-2026); loan ceiling for study in India (₹30 lakh vs ₹40 lakh); interest rate. The income-cap filter for this row should not be relied on until confirmed.

### HSFDC-014 Haryana Drone Udyami Yojana (Drone Entrepreneur Scheme) – HSFDC

*Basis: page; source quality secondary*

Eligibility in the sheet is repeated on the application page linked from the HSFDC site (droneplanet.in/hduy, as quoted in search results): Scheduled Caste, Haryana resident, age 18–45, Class 10 pass, family income up to ₹3 lakh, 500 seats. The benefit is free training, DGCA certification and a subsidised loan/grant to buy a drone; no source states the amount. Local press on 26–28 November and 2 December 2026 (Karnal, Sirsa, Jhajjar) again invites eligible SC youth to apply, which points to a new or reopened round, but no closing date appears in the snippets. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** HSFDC home page (opened 02-12-2026) public-notice list, newest first: '06.10.2026 ऑनलाइन आवेदन पोर्टल पंजीकरण एवं आवेदन जमा करने हेतु दिनांक 06 अक्टूबर 2026 से खुला रहेगा' (the notice itself does not name the drone scheme and gives no last date); then an undated line 'इच्छुक उम्मीदवार ड्रोन एंटरप्रेन्योर स्कीम के लिए ऑनलाइन आवेदन कर सकते हैं'; 30.06.2026 (last date extended to 15.08.2026, 5 pm); 26.05.2026 (extended to 25.06.2026); 07.05.2026 (portal open 07.05.2026-25.05.2026). The site-wide ticker says online registration and applications are open now, and the first three home-page banners link to droneplanet.in/hduy. A separate 01.02.2026 notice (portal open 02-12 Feb 2026) appears to concern the general loan portal. Eligibility, seats, training length and subsidy/loan amount are NOT on the HSFDC page. The 28.08.2026/14.09.2026 EOI notices are about a skill development centre at Panchkula, not the drone scheme.

Proposed for the sheet (first pass; check against the page reading above):

- **Remarks** → First window: opened 07-05-2026, extended twice, last date 15-08-2026 (portal notices). District press notes of 26-11-2026 (Karnal) to 02-12-2026 again invite eligible SC youth to apply, so a new round may be open – no closing date found; confirm with District Manager, HSFDC Karnal before publicising. The application link is a non-government domain linked from the official HSFDC site. Scheme helpline 0172-2584438.
- **Benefit Provided** → • Free 8-day drone pilot training at a DGCA-approved training centre, with free boarding, lodging and travel, and DGCA remote pilot certification (as reported). • Loan and grant for buying a drone after training 'as per rules' – no amount is published in any source found; confirm with HSFDC.

Link: <https://hscfdc.org.in/>

**Department to confirm:** hscfdc.org.in could not be opened from this session (host not reachable), so the 'currently not active' panel could not be re-read. Whether a new application round is open now and its last date; subsidy/loan amount and terms for drone purchase; official eligibility text (one site says age 15–45). No official eligibility document was found.

## Sheet confirmed (25)

### BOCW-005 Grant for purchase of tools (Rule 55)

*Basis: search snippet only; source quality official*

The official HBOCW scheme page (Rule 55, schemeDetail/100) states a grant of Rs 8,000 for new tools once in 5 years, payable at most five times in the working life, with one year's regular membership and an undertaking listing tools with price, source and date. This matches the sheet exactly. myScheme's page says 'once in 3 years', which disagrees with the Board's own page and looks stale.

Link: <https://hrylabour.gov.in/bocw/settings/schemeDetail/100> (not opened)

**Department to confirm:** None on the amount. myScheme shows 3 years instead of 5 – Board may wish to get myScheme corrected. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### BOCW-009 Fare for visiting Home Town.

*Basis: search snippet only; source quality official*

myScheme (official national portal) describes the scheme as the sheet does: once a year, for a family of not more than 5 members, reimbursement of the actual 2nd-class rail fare or Haryana Roadways ordinary bus fare for visiting the home town; two years' regular membership; original tickets and a signed undertaking. There is no fixed rupee amount – it is the actual fare. The specific hrylabour.gov.in scheme page number could not be identified (the sheet cites schemeDetail/149, which the candidate row BOCW-027 also cites for the hostel scheme – one of the two is wrong).

Proposed for the sheet (first pass):

- **Required Documents** → Original travel tickets (rail 2nd class / ordinary bus) and a signed undertaking

Link: <https://www.myscheme.gov.in/schemes/fvhthbocwwb> (not opened)

**Department to confirm:** Whether the 5-member limit includes the worker (sheet says it does; myScheme is not explicit). Correct hrylabour.gov.in scheme page number. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### BOCW-016 Pension Scheme [Rule 51]

*Basis: search snippet only; source quality official*

The conflict is resolved in favour of the sheet: the Board's own scheme page (Rule 51, schemeDetail/104) states a pension of Rs 3,500 per month after age 60, with three years' regular membership before turning 60. myScheme still shows Rs 3,250 and some aggregators Rs 3,000 / Rs 2,750, which are older rates. The figure was read from a search snippet of the official page, not the opened page.

Link: <https://hrylabour.gov.in/bocw/settings/schemeDetail/104> (not opened)

**Department to confirm:** Board to confirm Rs 3,500 is the rate currently being paid and whether it moved when the State social-security pension rose to Rs 3,200 from 1 Nov 2025 (no source found linking the two). Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### BOCW-022 Financial Assistance for Coaching (children of registered construction workers)

*Basis: search snippet only; source quality official*

The Board's own scheme pages on hrylabour.gov.in (seen as snippets) give Rs 20,000 for coaching for professional-course entrance exams and Rs 1,00,000 for UPSC/HPSC mains preparation after clearing the prelims, with one year's regular membership and for up to three children; myScheme adds that it is given only once per child. This matches the sheet's HBOCW amounts, so the open point is closed. One secondary source says 'Rs 20,000 or 75% of fee, whichever is less', which I could not confirm for the HBOCW version.

Proposed for the sheet (first pass):

- **Benefit Provided** → Up to Rs 20,000 for coaching for entrance exams of professional courses (medical, engineering, management, MCA, law, fashion designing etc.) and Rs 1,00,000 for UPSC/HPSC mains coaching after clearing the preliminary exam. For up to three children, once for each child.

Link: <https://www.myscheme.gov.in/schemes/facchbocwwb> (not opened)

**Department to confirm:** Exact hrylabour.gov.in page number for this scheme; whether the Rs 20,000 is capped at 75% of the fee. Required documents (coaching continuation certificate etc.) not seen in snippets. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### HLWB-011 Financial assistance to contributory workers in case of disability due to accident or other reasons during ser

*Basis: search snippet only; source quality official*

The official page (schemeDetailFront/82) states the amounts were raised with effect from 09.10.2024: Rs 1 lakh for disability up to 50%, Rs 2 lakh for 51-70% and Rs 3 lakh above 71%, for disabilities occurring on or after that date (earlier Rs 1-1.5 lakh). This matches the sheet; the Rs 20,000/30,000 figures seen in September are obsolete. The NGO site safeinindia.org reports the same revision. One difference: the page snippet says monthly wage should not exceed Rs 25,000, while the sheet says salary is not fixed.

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/82> (not opened)

**Department to confirm:** Salary condition: official snippet says wage up to Rs 25,000; sheet says not fixed. Sheet also says apply within 2 years – not seen in the official snippet (one secondary source agrees).

### HLWB-018 Financial assistance to disabled (blind, mentally retarded, mute and deaf) children of contributing workers.

*Basis: search snippet only; source quality official*

myScheme (official) gives Rs 20,000 per year for 70-90% disability and Rs 30,000 per year for 91-100%, and the hrylabour.gov.in page (schemeDetailFront/90) snippet shows Rs 20,000 per year for 70-90%. This matches the sheet; the Hisar district page's Rs 15,000/20,000 is the old rate. Two extra conditions appear in the sources: annual proof that the child is alive, and no second claim for the same child in the same financial year.

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/90> (not opened)

**Department to confirm:** Minor: consider adding 'life certificate of the child each year' to documents once HLWB confirms.

### HLWB-019 Financial assistance to widows/dependents of the contributing deceased employee.

*Basis: search snippet only; source quality official*

The conflict is resolved in favour of the sheet: the official page (schemeDetailFront/91) says the assistance to the widow/dependent was raised from Rs 2 lakh to Rs 3 lakh with effect from 09-10-2024. myScheme, the Hisar district page and an 'audit' mirror of the portal still show the old Rs 2,00,000. Application within two years of death is also confirmed. Note that workplace deaths are covered separately by the Mukhya Mantri Shramik Suraksha Yojana (Rs 5 lakh).

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/91> (not opened)

**Department to confirm:** Wording only: official page says death 'due to any reason'; the sheet adds 'outside the workplace'. HLWB to confirm whether a workplace death gets this Rs 3 lakh, the Rs 5 lakh MMSSY, or both.

### HLWB-020 Regarding providing financial assistance for cremation and other rituals on death of a contributing worker due

*Basis: search snippet only; source quality official*

The official page (schemeDetailFront/92) and the department FAQ both state Rs 15,000 to the widow or dependent for cremation and last rites when a contributory worker dies of any cause outside the workplace. Conditions and form are the same as the widow/dependent assistance scheme and no separate certificate is needed. This matches the sheet.

Link: <https://hrylabour.gov.in/welfare/users/schemeDetailFront/92> (not opened)

### BOCW-028 

*Basis: search snippet only; source quality official; not shown on the website*

The Board's page (schemeDetail/153, snippet) confirms an incentive of Rs 50,000 or the actual ex-showroom price, whichever is lower, for a daughter of a registered worker who is in higher education, limited to one electric scooter per family. myScheme carries the scheme too (ipesdrcwhbocwwb). The e-RUPI payment mode, age 18+, unmarried status and one-year membership come from secondary sources only; one aggregator also mentions 60% marks in Class 12 and uploading the purchase bill within a month.

Link: <https://hrylabour.gov.in/bocw/settings/schemeDetail/153> (not opened)

**Department to confirm:** Confirm from the Board: age 18+, unmarried, 'studying in a Haryana college' wording, 1-year membership, e-RUPI mode, any marks condition, and add 'one scooter per family' to the row. Also to confirm with the Board: one secondary site (sarkariyojana.com) mentions general Board directions holding benefits/registrations in 2025 – I could not verify whether any hold is still in force. Application route: third-party guides and myScheme point to the Antyodaya-SARAL portal (saralharyana.gov.in) as well as hrylabour.gov.in – confirm which the citizen should use.

### EDU-005 Hon'ble C.M. One time Scholarship

*Basis: search snippet only; source quality secondary; not shown on the website*

The sheet is right and the scheme is running. An Amar Ujala report from Narnaul dated 15 December 2025 says SC students who score 90% or more in Class 12 get a one-time scholarship of Rs 1.11 lakh, and that schools were told to send correct data of eligible students to the department. This is the first online confirmation of the Rs 1,11,000 figure; no official order or portal page was found, and the scheme's formal name is not given in the report.

**Department to confirm:** DEO to confirm the official scheme name, whether it covers only Govt-school / HBSE students, and the 2026 data-submission dates. No official notification found.

### EDU-027 Samagra Shiksha – Stipend for Girls with Disabilities

*Basis: page; source quality official*

The sheet's rate is right. A Lok Sabha reply states the Samagra Shiksha stipend for girls with special needs is Rs 200 a month for 10 months (Rs 2,000 a year), and a May 2025 Haryana note on schemes for children with disabilities gives the same Rs 200 a month for 10 months in Haryana. Only the 'confirm Haryana rate' caveat needs to come off.

**Read on the official page:** No stipend rate for CwSN girls on schooleducationharyana.gov.in (CWSN(IED) page and site search 'stipend' -> 'No post found.').

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Stipend of ₹200 per month for 10 months (₹2,000 a year), paid by DBT to the girl's bank account.

**Department to confirm:** Minimum disability percentage / attendance condition, if any, in Haryana.

### HED-004 Stipend Scheme for Grandchildren (3rd Generation) of Freedom Fighters

*Basis: page; source quality secondary*

The sheet's rates stand: scheme pages agree on Rs 1,000 a month for 12 months plus Rs 2,000 a year for books, for third-generation descendants of freedom fighters in Govt / aided colleges and non-professional university courses. The Har-Chhatravratti home page shows the scheme open until 31-12-2026. One point differs between sources: some listings (Buddy4Study 2023-24) say the applicant must be SC, while myScheme and the original 2010-11 notice do not.

**Read on the official page:** No SC condition and no income limit (Eligibility page: Category 'Any', Family Income 'N/A', Domicile 'Haryana', Attendance '>=50%'). Guideline: 'The students who failed in the last year University Examination will not be eligible'. Payment now 'through PFMS by Head Quarter in two half yearly installments in the first week of November and January'; books amount 'in yearly installment in October'. Documents: Haryana domicile, matric certificate, previous exam certificate. Notice dated 18-11-2026 (Notices/Notice41.pdf): colleges must clear pending verification for 2021-22 to 2025-26 'positively by 15.12.2026', 'no claim/case ... shall be entertained by the Department after 15.12.2026'.

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Stipend%20Scheme%20for%20Grand%20Children%20for%20Freedom%20Fighter.pdf>

**Department to confirm:** DHEO to confirm whether an SC-category condition applies (sources disagree). The sheet could also add that proof of being a grandchild must be recommended by the district administration.

### HED-005 Free Books for SC Students (Higher Education)

*Basis: page; source quality official*

The sheet is right: the myScheme entry for the Free Books scheme gives Rs 2,000 per student per year for books to SC students in Govt colleges, separate from the Consolidated Stipend (Rs 1,000 a month, plus Rs 500 a month for hostellers). For 2026-27 the Higher Education Department reopened the portal for its State schemes with a last date of 31-12-2026 according to secondary listings; one aggregator still shows this scheme's 2026-27 date as 'to be announced'.

**Read on the official page:** still_open is answered: the 2026-27 window for Free Books is open now, till 31/12/2026 (portal home page; Hindi pop-up: 'स्कॉलरशिप के लिए आवेदन जमा करने की आखिरी तारीख 31.12.2026 है'). Eligibility page: 'Free Books For SC \| Govt Only \| SC \| N/A (income) \| Haryana'. 'The students who failed in the last year university examination will not be eligible for the stipend.' Books amount paid 'through PFMS by Head Quarter in yearly installment in October'. The 60% attendance rule is written for the stipend; the Eligibility page leaves the attendance cell blank for Free Books.

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Consolidate%20Stipend%20and%20Free%20Books%20to%20SC%20Students%20Scheme.pdf>

**Department to confirm:** Whether the 2026-27 window for this scheme is open on the portal now.

### HED-008 Haryana State Meritorious Incentive Scheme (CBSE 10th & 12th Toppers)

*Basis: page; source quality official*

The sheet matches the sources. The official Har-Chhatravratti notice says one boy and one girl who top the CBSE Class 10 and Class 12 exams get an annual incentive equal to the fees they pay; the scheme entry mirrors give the caps of Rs 25,000 a year up to 10+2 and Rs 1,00,000 a year up to graduation, and myScheme mentions 90% or above in English and best four subjects for Class 12. The portal lists the scheme as open for 2026-27 (till 31-12-2026).

**Read on the official page:** The 92% Class 10 threshold in the sheet is confirmed by the official guideline. Extra conditions: 'The school Institution from where the examination has been passed should be situated in Haryana'; 'There is no income limit for these awards'; award holder 'will not be eligible for any other scholarship/stipend from the State Govt. or any other source'; 'The students studying in Vocational Courses shall not be eligible' (Class 12); ties: 'the award will be given to all such students'. Applications 'through Head of the Institution'. The Rs 25,000 cap applies only to the Class 10 topper while at 10+2 level; the Class 12 topper's cap is 'not exceeding Rs. 1 lac in a year'.

Link: <https://harchhatravratti.highereduhry.ac.in/Notices/Haryana%20State%20Meritorious%20Incentives%20Scheme%20(CBSE).pdf>

**Department to confirm:** The 92% minimum for Class 10 in the sheet was not seen in any snippet.

### AH-008 Scheme for Livestock Health and Disease Control (free vaccination and treatment)

*Basis: official PDF read; source quality official*

Confirmed from the Economic Survey and budget papers. The department vaccinates the entire livestock free of cost at the owner's doorstep against FMD, Haemorrhagic Septicaemia, swine fever, goat pox, sheep pox, PPR and enterotoxaemia (74.58 lakh animals in 2025-26 up to 31 December 2025), with brucellosis control and compensation for culling in notifiable diseases under the same umbrella. 70 mobile veterinary units run on call through toll-free 1962, and Budget 2026-27 adds 20 more so every Assembly constituency has one. The sheet's description is right; only the 'confirm' placeholder can go.

Proposed for the sheet (first pass):

- **Benefit Provided** → Free vaccination of all livestock at the owner's doorstep against Foot & Mouth Disease, Haemorrhagic Septicaemia, swine fever, goat pox, sheep pox, PPR and enterotoxaemia; brucellosis control; compensation when animals/birds are culled for a notified disease. Mobile veterinary units (vet, para-vet and driver) come on call – toll-free 1962 (70 units in the State; 20 more being added in 2026-27).
- **Status** → Active – funded in Budget 2026-27.

**Department to confirm:** Deputy Director AH, Karnal to give the current vaccination round dates and confirm 1962 hours of service. The sheet's link pashudhanharyana.gov.in could not be tested.

### COOP-001 Interest-free crop loan through PACS (on timely repayment)

*Basis: official PDF read; source quality official*

Confirmed from the Economic Survey of Haryana 2025-26: Government of India gives 3% interest subvention for timely repayment and the State gives a further 4% under the State Interest Subvention Scheme-2014 (since 01-09-2014), so the effective rate on PACS crop loans is zero for prompt payers ('7-4-3=0 percent. This scheme is still operative'). The 2026-27 budget provides Rs 250 crore for the interest rebate head. This matches the sheet. One oddity: the 2025-26 budget memorandum says the 4% rebate is for those who 'avail crop loans up to 28.02.2024', which may be a stale line.

Proposed for the sheet (first pass):

- **Status** → Active – zero effective interest for timely repayment confirmed (Economic Survey of Haryana 2025-26; Budget 2026-27 provision ₹250 crore).

**Department to confirm:** ARCS / DCCB Karnal to confirm the maximum loan amount covered by zero interest and the current season due dates; and that the '28.02.2024' cut-off printed in the 2025-26 budget memorandum does not limit new loans. The sheet's link harcoop.gov.in could not be tested.

### WCD-003 Special Relief under rule 8 of POCSO rules 2020 (State initiative)

*Basis: page; source quality official*

The WCD Haryana 'State Initiatives' page describes the Special Relief under Rule 8 of the POCSO Rules 2020 and the department circular dated 27.10.2020: up to Rs 10,000 and up to Rs 20,000, the exact amount fixed by the CWC, for food, clothes, transport and other essential needs. The amounts in the sheet are right. The page labels the two tiers differently from the sheet: Rs 10,000 is for less severe cases (sexual harassment and similar offences) and Rs 20,000 for severe cases (sexual assault, penetrative and aggravated offences). The funding source named in the sheet (District Child Welfare Fund / DLSA fund) was not visible in the snippet.

**Read on the official page:** The page DOES state the funding sources (quoting Rule 8): DLSA under Section 357A, or DCPU out of State funds, or the Juvenile Justice Fund under s.105 JJ Act 2015. The 747 children / Rs 1.2 crore figures are printed under the 'Less severe' tier. Page last updated December 05, 2024.

Proposed for the sheet (first pass; check against the page reading above):

- **Benefit Provided** → Up to ₹10,000 for less severe cases (sexual harassment and similar offences) and up to ₹20,000 for severe cases (sexual assault, penetrative or aggravated offences); the CWC decides the exact amount; to be released within one week of the CWC order.
- **Portal / Link** → https://wcdhry.gov.in/state-initiatives/

Link: <https://wcdhry.gov.in/state-initiatives/>

**Department to confirm:** Fund head used in Karnal (District Child Welfare Fund / JJ Fund / DLSA) and whether the 2020 rates have been revised since. Searched: wcdhry.gov.in + haryana.gov.in for 'Special Relief POCSO 10,000 20,000 27.10.2020'.

### WCD-009 Mukhyamantri Doodh Uphar Yojana

*Basis: page; source quality official*

The WCD Haryana Mission Poshan 2.0 page lists Mukhya Mantri Dudh Uphaar Yojana: 200 ml fortified skimmed milk (Vitamin A and D3) six days a week supplied to Anganwadi Centres, which matches the sheet. A UNI report of 17-10-2026 says the State also gives micronutrient-enriched kheer mix and protein milk bars twice a week to the same beneficiaries (children 1-6, pregnant and lactating women), so the scheme is running. The official page gives the row a link.

**Read on the official page:** 'Budget Provision: Rs. 150 Cr. Under scheme.' Beneficiary groups, kheer mix and milk bars are not mentioned on the page.

Proposed for the sheet (first pass; check against the page reading above):

- **Portal / Link** → https://wcdhry.gov.in/schemes-for-children/poshan-abhiyan

Link: <https://wcdhry.gov.in/schemes-for-children/poshan-abhiyan/>

**Department to confirm:** DPO (WCD) to confirm whether kheer mix and protein milk bars are now part of the scheme in Karnal and on which days; one secondary source gives the child age as 6 months-6 years instead of 1-6 years.

### SEWA-016 Mukhyamantri Tirth Yatra Yojana (Senior citizens' pilgrimage)

*Basis: search snippet only; source quality official*

myScheme (mtyy) and several reports confirm the sheet's eligibility: Haryana seniors aged 60+ with family income up to Rs 1.80 lakh, application on the SARAL portal, which lists 'Mukhyamantri Tirth Yatra Yojana' among its newly launched services. Trips did run in 2026: special free trains to Sri Hazur Sahib (Nanded) under the IRCTC MoU, with SARAL registration open till April/May 2026. No trip open for registration in December 2026 was found.

Proposed for the sheet (first pass; check against the page reading above):

- **Remarks** → Trips are episodic. In 2026 free special trains ran to Sri Hazur Sahib (Nanded) with registration on SARAL up to April–May 2026; check SARAL for the next notified trip. A person who registers but does not travel may be treated as having used the benefit (reported).
- **Portal / Link** → https://www.myscheme.gov.in/schemes/mtyy (details) / https://saralharyana.gov.in (apply)

Link: <https://www.myscheme.gov.in/schemes/mtyy> (not opened)

**Department to confirm:** DSWO/DC office to confirm the next trip and Karnal's quota. Only one search round was possible for this row.

### HLTH-006 Nirogi Haryana Yojana – free comprehensive health check-up for Antyodaya families

*Basis: search snippet only; source quality secondary*

Nothing found contradicts the sheet: free check-up for Antyodaya families (income up to Rs 1.80 lakh), six age groups, about 25 tests, about once in two years, launched 29-11-2022. The scheme page on the Health Department site is haryanahealth.gov.in/nirogi/ (the address was cited by a secondary site this time and was read in the September pass). A separate 'nirogiharyana.gov.in' domain could not be confirmed. The second official-site search for this row could not be run because the search limit was reached.

Proposed for the sheet (first pass):

- **Portal / Link** → https://haryanahealth.gov.in/nirogi/

Link: <https://haryanahealth.gov.in/nirogi/> (not opened)

**Department to confirm:** Civil Surgeon to confirm the link opens for citizens and whether reports can be downloaded there.

### DWO-005 Legal Aid to Scheduled Castes & Vimukt Jatis (50:50)

*Basis: search snippet only; source quality official*

The Welfare of SC & BC Department page for the scheme states that the District Welfare Officer can sanction an advocate's fee bill up to Rs 22,000 and the Deputy Commissioner sanctions anything above that (law manual rates), and refers to an amendment dated 21.06.2021. The SEWA Haryana page likewise says legal assistance of Rs 22,000 is provided. So the Rs 22,000 figure in the sheet is confirmed on official pages; the RTS time limit is 10 days.

**Read on the official page:** schemes.haryanascbc.gov.in (200) is only an application portal for four schemes – 'Mukhya Mantri Vivah Shagun Yojna', 'Dr. B.R. Ambedkar Awas Navinikarn Yojna', 'Mukhya Mantri Samajik Samrasta Antarjatiya Vivah Shagun Yojna', 'Dr. B.R. Ambedkar Medhavi Chhatar Yojana'. Legal aid is not listed there and the word 'legal' does not occur on the page.

Proposed for the sheet (first pass; check against the page reading above):

- **Portal / Link** → https://sewa.haryana.gov.in/legal-aid-to-scheduled-castes-and-vimukat-jatis-5050/ (details) / https://saralharyana.gov.in (apply)

Link: <https://sewa.haryana.gov.in/legal-aid-to-scheduled-castes-and-vimukat-jatis-5050/> (not opened)

### DC-006 Swatantrata Senani Samman Pension (State) – freedom fighters and dependants

*Basis: search snippet only; source quality secondary*

Press reports (Business Standard, India TV, Drishti, 25/26-06-2024) confirm Rs 40,000 per month for freedom fighters and their dependants from 01-07-2024 (earlier Rs 25,000). The Chief Secretary's site lists the matching instruction No. 16/63/2006-4Pro dated 26-06-2024 ('increase in pension for freedom fighters and their dependents'), but only its title was visible. No later increase (2025 or 2026) was found. The bus-travel concessions in the sheet were not re-checked.

Proposed for the sheet (first pass):

- **Portal / Link** → https://csharyana.gov.in/en-us/Branches/bid/21 (Protocol Branch – samman pension orders)

Link: <https://csharyana.gov.in/en-us/Branches/bid/21> (not opened)

**Department to confirm:** DC office to confirm from the 26-06-2024 instruction the exact amount, the eligible dependants and the travel concessions; no citizen-facing scheme page or SARAL service was found.

### DC-007 Loktantra Senani (Emergency Satyagrahi 1975–77) Samman Pension

*Basis: search snippet only; source quality secondary*

The scheme's official name is the Haryana State Shubhra Jyotsna Pension and Other Facilities Scheme, 2018 (effective 01-11-2017); it has a myScheme page (hsjps), which still shows the original Rs 10,000. Press reports confirm the increase to Rs 20,000 per month from 01-07-2024, and the 2019 announcement of up to Rs 5 lakh a year for treatment of a Loktantra Senani or spouse. Eligibility on myScheme: Haryana residents who took part in the struggle during the Emergency and were imprisoned, even for one day, under MISA or related laws.

Proposed for the sheet (first pass):

- **Eligibility & Target Beneficiaries** → Target: Haryana residents who took part in the struggle during the Emergency (1975–77) and were imprisoned, even for one day, under MISA or related laws; spouse as notified.
- **Remarks** → Official name: Haryana State Shubhra Jyotsna Pension and Other Facilities Scheme, 2018 (effective 01-11-2017). The myScheme page still shows the old ₹10,000 rate.
- **Portal / Link** → https://www.myscheme.gov.in/schemes/hsjps

Link: <https://www.myscheme.gov.in/schemes/hsjps> (not opened)

**Department to confirm:** DC office to confirm the order raising the pension to Rs 20,000 and whether widows/widowers receive the full amount.

### DC-008 Matribhasha Satyagrahi (Hindi Aandolan-1957) Samman Pension

*Basis: search snippet only; source quality secondary*

myScheme has an official page for the Matribhasha Satyagrahi Pension Scheme (msps). Press reports settle the date question in the sheet's remark: the CM announced Rs 20,000 in June 2024, the Cabinet formally approved the increase from Rs 15,000 to Rs 20,000 on 28-12-2024, and the Tribune reports that the new rate applies from 01-07-2024. Eligibility on myScheme: the person must have been imprisoned for taking part in the 1957 Hindi Aandolan; on death the pension passes to the surviving spouse.

Proposed for the sheet (first pass):

- **Eligibility & Target Beneficiaries** → Target: Matribhasha Satyagrahis who were imprisoned for taking part in the Hindi Aandolan of 1957; after the Satyagrahi's death the pension goes to the surviving spouse.
- **Benefit Provided** → ₹20,000 per month w.e.f. 01-07-2024 (was ₹15,000; Cabinet approval 28-12-2024); free Roadways travel on the pattern of freedom fighters.
- **Remarks** → ₹20,000 announced June 2024 and payable from 01-07-2024; Cabinet approved the scheme amendment on 28-12-2024 (press reports). Scheme began in 2017 at ₹10,000.
- **Portal / Link** → https://www.myscheme.gov.in/schemes/msps

Link: <https://www.myscheme.gov.in/schemes/msps> (not opened)

**Department to confirm:** The notification text was not found online; the free-travel entitlement was not re-checked.

### RD-007 Vidhayak Adarsh Nagar Avam Gram Yojana (VANGY)

*Basis: page; source quality official*

The Haryana Rural Development portal's VANGY page (seen in search results) gives the same terms as the sheet: ₹2 crore per constituency per year, per-village caps of ₹2 crore / ₹1 crore / ₹0.50 crore by population, 5% (₹10 lakh) for rain-water harvesting etc., works allowed in municipal areas, Deputy Commissioner as nodal officer. A department document shows ₹199.50 crore approved for 2025-26. No 2026 revision was found; the only changes proposed are the link and status. (Search-result snippets only – no page could be opened in this session.)

**Read on the official page:** The cdnbbsr PDF (Rural Development Department, 11 pages) opens and confirms the outlay, the 930 works, Rs 2 crore per constituency ('As per State Govt. decision dated 26.12.2018') and the village caps. It does not mention the 5% rain-water earmark or the DC as nodal officer.

Proposed for the sheet (first pass; check against the page reading above):

- **Portal / Link** → https://haryanarural.gov.in/vidhayak-adarsh-nagar-avam-gram-yojana-vangy/
- **Status** → Active – terms match haryanarural.gov.in (checked 02-12-2026)

Link: <https://cdnbbsr.s3waas.gov.in/s3c3614206a443012045cfd75d2600af2d/uploads/2025/07/202507041272381443.pdf>

**Department to confirm:** 2026-27 outlay. Not citizen-application based.

## Nothing found (3)

### EDU-006 Grand Son & Grand Daughter of freedom fighter

*Basis: page; source quality none*

No school-level (Class 9-12) rate for grandchildren of freedom fighters could be found. Every result points to the Higher Education college scheme (HED-004, Rs 1,000 a month plus Rs 2,000 for books). The sheet's Rs 1,000 a month is the same figure as the college scheme, so it may be correct, but nothing found states it for school students. The sheet's 'SC BC A students' eligibility and Gender 'F' also could not be supported by any source.

**Read on the official page:** A school-level scheme does exist officially: Directorate of School Education memo 12/3-2021 Exam(1) (dated 24.8.2021, notifications dated 09.08.2021) lists it among 9 State schemes and attaches the Aadhaar notification 'Monthly Stipend to Grandson and Granddaughter of Freedom Fighters studying in classes Ist to XIIth'. It covers boys and girls ('Grandson and Granddaughter'), 'studying in Government schools in the classes from 1st to 12th', with no SC/BC-A restriction mentioned. The amount is not stated ('as per the extant Scheme guidelines'). Site search for 'grand children' / 'freedom fighter' finds no rate order.

Link: <https://cdnbbsr.s3waas.gov.in/s3cf2226ddd41b1a2d0ae51dab54d32c36/uploads/2021/08/2021082523.pdf>

**Department to confirm:** DEO to confirm the monthly rate for Classes 9-12, and whether the scheme is really limited to SC/BC-A and to girls as the sheet's Category/Gender columns say. Searched: 'grandchildren of freedom fighters class 9 12 school Haryana', DBT scheme names, myScheme.

### NRE-001 Biogas Programme (Small/Medium) – CFA

*Basis: official PDF read; source quality none*

The open point – whether the MNRE Biogas Programme continues after the interim extension to 30-09-2026 – could not be resolved. The web search for it did not run because the session's search limit was reached, and mnre.gov.in, biogas.mnre.gov.in and hareda.gov.in are not reachable from this session. The only related facts found are on the State side: the 2025-26 budget memorandum lists family-type biogas plants (linked to toilets) under the Agriculture Department's 'Scheme for Agriculture Engineering Service', and compressed/integrated biogas plants under HAREDA's rooftop programme head. Nothing in the sheet is contradicted.

**Department to confirm:** HAREDA Project Officer / MNRE to confirm whether the Biogas Programme (National Bioenergy Programme) was approved beyond 30-09-2026 and whether the Phase-I CFA slabs still apply. Searches attempted: 'MNRE National Bioenergy Programme Phase II 2026 biogas programme continuation' (not executed – limit reached).

### RD-012 Haryana Rural Development Authority (HRDA) – Regulated Rural Development

*Basis: search snippet only; source quality none*

Nothing current on the Haryana Rural Development Authority was found: no notified rural development zones, fees or application procedure. The search returned only unrelated urban-area bills. (Search-result snippets only – no page could be opened in this session.)

**Department to confirm:** Whether HRDA is functional, which zones are notified, and whether any citizen-facing service exists – ADC-cum-CEO DRDA / Development & Panchayats Dept. Searched: 'Haryana Rural Development Authority HRDA 2026 notified rural development zones regulated development chairman status' (one search only; search budget ran out).


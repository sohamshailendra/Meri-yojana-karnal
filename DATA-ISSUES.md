# Data issues for the district team

**December 2026, v5.21:** the site now lists the `District Admin – Processable` sheet of `Karnal_Schemes_Master_v5_21_Dec2026.xlsx`: 398 schemes and 154 sub-rows that an office in Karnal can process. Each card says where the case is handled (DC's establishment, district office of the department, or district unit of a corporation, bank or board), from the sheet's Processing tier column.

- **Question flow:** up to 12 screens (was 8); a person sees 5 to 11. Category, occupation and events are each asked on two shorter screens: caste category then BPL / AAY / EWS; work then armed-forces family; recent events then standing situations. A screen is shown only while a scheme still open to the person depends on it.
- **Group headers** are not in the Processable sheet, but their sub-rows are. The site takes a header from the Schemes Master when at least one sub-row is processable, and gives it the tier of its first sub-row.
- **SCI-001, SCI-002 and SCI-003** are not in the Processable sheet and are no longer on the site.
- **The 54 new rows have the same blank columns as before** (occupation and class blank on almost all; beneficiary type and category blank on the 13 group headers). Values read from the eligibility text are in `scripts/master-extras.json` and marked `inferred` on the scheme.
- **Beneficiary type looks wrong on:** AGR-026 (Farmer; text says DPIIT-recognised start-ups), DC-015 freedom fighters' pension (Worker), IPR-003 and IPR-004 artists' scholarships and EMP-006 / EMP-007 (Student; they are for trainees and jobseekers), DWO-019 and DWO-024 (Individual; for SC-owned enterprises), FCS-005 LPG subsidy (Individual; a household benefit), LAB-007 traders' pension (Worker), TOUR-004 (Individual; an establishment). The site uses the type that fits the text.
- **Min / Max age not in the eligibility text:** AGR-026 / AGR-027 (18–90), AGR-029 (18–70), EDU-029 (12–18), DC-013 (14–50), FCS-005 (18–65), SPT-006 (18–80), TOUR-004 (18–60). Left out on the site.
- **Category blank where the text limits it:** SEWA-034 (minority communities), DWO-020 and DWO-023 (Scheduled Caste), DWO-022 (DNT), DWO-025 (SC / OBC), EMP-006 (sheet SC, text SC / ST).
- **RD-002 (Swachh Bharat Mission)** is typed Enterprise with occupation Farmer in the sheet; it is a household toilet grant. Not changed on the site; please correct in the workbook.
- New special situations in the questions: working abroad (DC-011, DC-012), artist or writer (IPR-003/004/005), took a road-accident victim to hospital (HLTH-015). The police-family situation now also covers CAPF, Assam Rifles and RPF (DC-013, DC-014).

**December 2026, v5.18:** the site now runs on `Karnal_Schemes_Master_v5_18_Dec2026.xlsx` (347 schemes and 106 sub-rows; 75 schemes are new). For the district team, on the new rows:

- **Structured columns are mostly blank on the 75 new rows.** Occupation is blank on all of them, Class / course on 74, Beneficiary type on 14 (the group rows) and Category on the same 14. A scheme with no beneficiary type is never shown by the questions, and one with no occupation, class or category is offered to everyone. Until the sheet carries them, the values are set in `scripts/master-extras.json` under `new`, read from each row's own eligibility text, and listed on the scheme in `data.json` as `inferred`. Please fill the columns in the workbook; the entries can then be deleted.
- **Min / Max age holds the wrong person's age on several rows.** BOCW-027, 028 and 029 carry the worker's 18–60 although the benefit goes to the child; NRE-006, 007 and 008 carry 18–60 on a household subsidy; SAI-008 (World War II veterans and widows) has Min age 21 and Gender F; DC-009, SAI-011, HED-013, HED-014 and DIC-036 carry ages the eligibility text does not state. The site leaves these ages out.
- **Category column disagrees with the eligibility text:** DWO-011 and DWO-013 (sheet SC, text SC or BC), DWO-012 and DWO-014 (sheet Any, text SC / ST and SC), HSFDC-015 to 023 (sheet Any, text Scheduled Caste), DWO-015 (sheet Any, text DNT communities), DIC-037 (sheet SC, text SC / ST).
- **Income caps are in the text but not in the Income cap column** on ITI-001, DWO-011/012/013/015, HSFDC-015 to 023, SEWA-022/023, WCD-016, HED-014, SAI-008 and HBCKN-001.
- **Beneficiary type changed on the site:** HSFDC-022 (sheet Enterprise) and DIC-037 (sheet Individual) are typed like their sister rows; SEWA-023 and AGR-025 are typed Student / Individual to match who applies.
- **SEWA-021 (National Family Benefit Scheme)** text reads as a benefit to an applicant aged 18–59; the scheme pays the family on the death of a breadwinner of that age. The site shows it as the sheet has it, with category BPL added. Please confirm the wording.
- **AGR-015, COOP-002, HSFDC-014** are marked "window closed / dormant" in the verification column; the site keeps them with a closed-at-present caution.
- New special situations in the questions, added for these rows: pilgrimage (TOUR-001/002/003, DWO-014), silicosis (LAB-002), rescued bonded labourer (LAB-005), family of a police personnel killed in a terror or Naxal attack (DC-009).

**December 2026:** the site now runs on `Karnal_Schemes_Master_v5_12_Dec2026.xlsx` (272 schemes; v5.11 plus the page-verified corrections, which the workbook now carries). The corrections below
are kept in `scripts/master-extras.json` and re-applied by `scripts/import-master.py` on every import. Online
research on the rows with open verification is in `research/GAPS-Dec2026.md`; the corrections it led to on the
site are listed there under *Applied to the website*. Counts further down this file describe the September export.

Things found in the scheme data (`Karnal_Schemes_Master_v6_0_Sep2026.xlsx`, built 24-09-2026) while
improving the website. The site only shows what the master sheet says; these need a decision or a correction
in the sheet so the next export carries them. Items marked **fixed in the page** were corrected directly in
`public/index.html` with the user's approval, and must also be corrected in the sheet or the next export will
undo them.

## Found while importing v5.11 (December 2026)

- **Ten citizen-facing rows stay off the site**, as in the September export: WCD-008, AGR-012, ITI-001, EDU-003 and
  EDU-005 ("Searched – not found online") and DIC-019, DIC-021, DIC-022, DIC-024, DIC-027 (HEEP-2020, superseded).
  The research found sources for several of them (WCD-008 amounts are on wcdhry.gov.in; AGR-012 ₹1,200 per acre is
  in the Budget Speech 2026-27); once the sheet's verification column is updated they will appear on the next import.
- **WCD-001** scheme name ends in "----" in the sheet; the import drops it.
- **DIC-003 PMEGP** is recorded as State / 100% State; it is a Central Sector scheme (the sheet's own remark on
  DIC-003a says so). Corrected on the site.
- **HSFDC-010 and HSFDC-013** are marked "Verified online" but the HSFDC portal shows both as not active. The site
  shows them with a caution note. Decide whether they should be listed at all until HSFDC reopens them.
- **HSFDC-001 to 004, 011, 012** have Beneficiary type = Individual, so a person who starts from "Business" on the
  first screen does not see them; they appear under "Myself / family" with the occupation "running or starting a
  business". Change the type to Enterprise in the sheet if that is not intended.
- **New occupation**: "Safai karamchari / dependant" (HSFDC-005 to 010) is now a choice on the occupation screen.

## Corrections already made in the page

| Scheme | Field | Was | Now | Why |
|---|---|---|---|---|
| FOR-001 Paudhagiri | Beneficiary type, class | Individual, no class rule | Student, classes 6–12 | Eligibility text: "School children of class 6–12". It was shown as eligible to every adult, first in the list. |
| SEWA-007 Non-school-going disabled children | Max age | none | 18 | Text: "Children 0–18 years". Was shown to adults as "check". |
| HLTH-003 RBSK child screening | Max age | none | 18 | Text: "Children 0–18 years". Was shown to adults. |
| AH-003 Livestock insurance | Canonical documents | includes *death certificate* | removed | The certificate is the animal's; the combined checklist told farmers to bring a death certificate. |
| FOR-005 Farm forestry (clonal seedlings) | Canonical documents | includes *caste* and *disability* certificate | removed | Listed "as applicable" for subsidy slabs; the checklist demanded them of every farmer. |
| SEWA-006 Assistance to widowers & unmarried persons | Special situation | none | `widower` | Text: "Widower age ≥ 40 … Unmarried 45–60, never married". Without the marker every man aged 40–60 was shown it as "yes, unless". The page now asks for it on the situations screen. |

## Hindi text (decision taken: leave in English for now)

Only `name_hi` is in Hindi. `benefit`, `benefit_short`, `docs`, `how`, `elig_text`, `nodal` and `dept` are
English for 254 of 258 schemes. The page shows "विवरण अंग्रेज़ी में हैं" on every card in Hindi. When Hindi
columns are added to the sheet, the page will use them without code changes if they are exported as
`benefit_hi`, `benefit_short_hi`, `how_hi`, `docs_hi` (list) and `nodal_hi`.

## Schemes with no website link (16)

| Id | Scheme |
|---|---|
| RCS-001 | Providing free of cost Tricycles, wheel chairs, Hearing Aids, Aids/Appliances |
| WCD-009 | Mukhyamantri Doodh Uphar Yojana |
| HLTH-006 | Nirogi Haryana Yojana – free comprehensive health check-up for Antyodaya families |
| EDU-021 | e-Adhigam – free tablets with data to Govt-school students |
| SAI-006 | Haryana Agniveer Policy – reservation, age relaxation, interest-free loans |
| REV-002 | SVAMITVA / Lal Dora-free villages – property cards |
| COOP-002 | Ekmusht Niptan Yojana – one-time settlement of PACS crop loans |
| DC-006 | Swatantrata Senani Samman Pension (State) |
| DC-007 | Loktantra Senani (Emergency Satyagrahi 1975–77) Samman Pension |
| DC-008 | Matribhasha Satyagrahi (Hindi Aandolan-1957) Samman Pension |
| HLTH-010 | Devi Rupak Scheme |
| WCD-014 | State After Care Home for Girls (Nari Niketan) |
| WCD-015 | Widows and Destitute Women Homes (Mahila Ashram) |
| EDU-025 | Award for Punjabi as Second Language (Board Matric exam) |
| EDU-026 | Samagra Shiksha – Inclusive Education: kind benefits for CwSN |
| EDU-027 | Samagra Shiksha – Stipend for Girls with Disabilities |

For these the card can only say "contact the nodal officer". A Saral/Antyodaya service-id link would do.

## Verification status (82 schemes not marked verified)

| `verif_raw` value | Schemes |
|---|---|
| NOT verified – entered from general knowledge | 18 |
| Partly verified (secondary source / sources) | 20 |
| Referred to department – area/institutional scheme | 11 |
| CONFLICT – online source differs | 4 |
| Policy status verified 24-09-2026; amount / rates not confirmed or not published | 14 |
| Searched – only outdated rates found online | 4 |
| Other partial notes | 11 |

The 18 "entered from general knowledge" and 4 "CONFLICT" rows deserve a departmental check before the
site is publicised. The page shows all 82 with a dashed "Confirm details with department" stamp.

## Names too long for a phone screen

46 English names exceed 90 characters; 13 exceed 120 (RD-001, DWO-001, DWO-004, HED-010, HLWB-002,
HLWB-005 at 213, HLWB-009, HLWB-013, HLWB-020, RD-006, ULB-005, HFA-001, SAI-002). The page now shows
the part before the first " – " or " (" as the title and the rest as a subtitle, but a short official name
column (`name_short`, `name_short_hi`) would be better.

## `benefit_short` is not short

125 schemes have a `benefit_short` over 160 characters; it is usually the first sentence of `benefit` cut
with "…". A hand-written one-line benefit ("₹3,000 per month pension", "Free treatment up to ₹5 lakh") would
make the card readable at a glance. Until then the page shows the first sentence only.

## Schemes with no canonical documents (37)

RD-001, AGR-004, AGR-007, BOCW-001, BOCW-004 to BOCW-010, BOCW-016, HLWB-007, HLWB-015, HLWB-017, FOR-001,
FOR-003, FOR-006, EDU-002, EDU-004, EDU-006, EDU-007, RD-007, SEWA-014, RD-012, ULB-005, HFA-001, WCD-009,
HLTH-007, TCP-001, HLTH-008, HLTH-009, SCI-003, WCD-013, WCD-014, WCD-015, AH-008. Their `docs_text` names
documents but they were not mapped to the canonical list, so they add nothing to the checklist.

## Schemes that match everyone

FOR-003 (sapling supply), FOR-006 (Van Mitra), RD-007 (VANGY), RD-012 (HRDA), HLTH-007 (Muft Ilaj) and
REV-002 (SVAMITVA) have no eligibility rule the questionnaire can test. They are correct as recorded, but the
page now lists them last under "For everyone in Karnal" instead of at the top of every person's results.

## Broad legal-aid entry

DLSA-002 (free legal aid) lists women, children, SC/ST, victims, persons with disability, industrial
workers and an income cap in one row. It lands in "check" for nearly everyone, which is acceptable, but
separate rows per entitlement category would let the site say "you qualify" outright.

## Hindi translation – check these first (Dec 2026)

All long text was machine translated from the English in the sheet. Where the English itself is garbled,
truncated or contradictory, the Hindi follows it literally rather than guessing; those are the places most
worth a reviewer's eye, and most of them are really fixes for the sheet:

- Amounts written oddly in the sheet and kept as written: DIC-036 (₹2,000,00/-, ₹3,000,00/- lakhs),
  HBCKN-003b (₹10,000,00/-), DIC-043c (₹15,000,00/-), HED-010 (₹2,0000 / ₹2,4000), FCS-001 (litre rates).
- Self-contradicting text: HLWB-002 ("two boys and all girls" vs "two sons and three daughters"),
  SEWA-035 (6 months vs three months validity), SEWA-009 (gender line), TECH-003 ("a–c" but four slabs),
  EDU-017 (22"/24" labels vs 20/22-inch benefit), HLWB-012 ("Rs 4,000 or Rs 10,000, whichever is less").
- Garbled or truncated English: DIC-003, DIC-044, AGR-001, AGR-007, AGR-012, RD-007, SEWA-029, SEWA-008,
  SEWA-012, SEWA-014, HSFDC-018, HSFDC-021, HSFDC-023, HLWB-001, HLWB-010, DWO-005, DWO-013, DWO-025,
  WCD-007, WCD-017, SPT-008, HLTH-012, EDU-028 ("Divisional Gead"), SAI-008 ("Raiya Sainik Board").
- Internal notes that reach citizens: AH-008, EDU-006, EDU-009, EDU-018 and HLTH-005 say "confirm current
  slab / components"; these should be resolved in the sheet, not translated.
- Terms to confirm: HLWB-009 "dowry" (दहेज; the department may use कन्यादान), DWO-011 "Harijan Widow",
  SEWA-011 (किन्नर), "District Elementary Education Officer" (ज़िला मौलिक शिक्षा अधिकारी).
- Already in Hindi in the sheet and left unchanged: BOCW-004, BOCW-009, BOCW-010, BOCW-019.
- Benefit lines that end in "…" in the sheet (about 25) cut at a slightly different word in Hindi.

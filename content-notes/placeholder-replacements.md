# Placeholder Replacements: Final Text

Prepared 2026-11-30 by Notes-manager TU, from `main` (commit 2036288). For Script-manager TU to apply. Nothing is applied here.

Rule applied: every replacement is either a verified fact with its source, or a pointer to where the fact is published, or the line is omitted. No placeholder remains in any replacement.

Source keys:
- **[OLD-CONTACT]** https://www.tezu.ernet.in/dphy/home/contact_us.php
- **[OLD-DIRECTIONS]** https://www.tezu.ernet.in/dphy/home/direction.php
- **[OLD-MISSION]** https://www.tezu.ernet.in/dphy/home/mission_vission.php
- **[OLD-ALUMNI-MSC]** https://www.tezu.ernet.in/dphy/home/alumni/a_msc.php
- **[OLD-ALUMNI-INTMSC]** https://www.tezu.ernet.in/dphy/home/alumni/a_intmsc.php
- **[OLD-ALUMNI-PHD]** https://www.tezu.ernet.in/dphy/home/alumni/a_phd.php
- **[OLD-INFRA]** https://www.tezu.ernet.in/dphy/home/naac-data/Criterian-4/Infrastructure_Facilities.pdf (data as of 14 June 2021)
- **[PROSP]** Tezpur University Prospectus 2026, https://www.tezu.ernet.in/adm26/notice/Prospectus2026.pdf (section numbers as in the prospectus)
- **[UNI-CONTACT]** https://www.tezu.ernet.in/contactus/contactus.html
- **[OLD-ANNOUNCE]** https://www.tezu.ernet.in/dphy/home/ (notice board: "25th-year celebration")

---

## 1. `src/pages/contact.astro` (11 markers)

Line 6 (code comment, not rendered):
- Old: `// Copy from content-notes/contact.md. [PLACEHOLDER] values are still pending`
- New: `// Copy from content-notes/contact.md.`

Line 16, nearest airport:
- Old: `text: 'Nearest airport is [PLACEHOLDER — Guwahati’s Lokapriya Gopinath Bordoloi International Airport located at Guwahati city, approximately 4 hours from campus. There are direct flights to Guwahati from all major cities of India.',`
- New: `text: 'The nearest airport is Lokapriya Gopinath Bordoloi International Airport at Guwahati. The department’s directions page says there are direct flights to Guwahati from major Indian cities.',`
- Source: [OLD-DIRECTIONS].
- Omitted: "approximately 4 hours from campus" (not stated by any source).

Line 21, nearest railway:
- Old: `text: 'Nearest railway station is [PLACEHOLDER — Rangapara North / Tezpur], approximately [PLACEHOLDER distance/time] from campus.',`
- New: `text: 'Dekargaon Railway Station is about 10 km from Tezpur city. The department’s directions page names Guwahati as the main rail hub.',`
- Source: [OLD-DIRECTIONS].
- Omitted: "Rangapara North" (not stated by any source) and the travel time (not stated).

Line 27, location:
- Old: `text: 'The department is located in [PLACEHOLDER — building/block], [PLACEHOLDER — brief landmark].',`
- New: `text: 'The department is in the School of Science & Technology, Napaam, Tezpur, Sonitpur, Assam-784 028 (India).',`
- Source: [OLD-CONTACT].
- Omitted: building, block and landmark (no source gives them). Department to supply.

Other contact markers (the remaining seven on this page, in the same card list): replace each with the following values.

| Field | New value | Source |
|---|---|---|
| Address | Department of Physics, Tezpur University, Napaam, Tezpur - 784 028, Assam, India | [PROSP] Department of Physics contact details; [OLD-CONTACT] |
| Phone | 03712-275551 / 5550 | [OLD-CONTACT] |
| Phone (second listing) | Tel.: +91-3712-26-5050 | [PROSP] department contact details |
| Email | hod_phy@tezu.ernet.in | [OLD-CONTACT] and [PROSP] |
| Admissions queries | asktuee@tezu.ernet.in | [PROSP] section 3.4 |
| Office hours | Omitted. No source gives department office hours. | — |
| Campus postal (university) | Tezpur University, Napaam, Tezpur, Sonitpur, Assam - 784 028 | [UNI-CONTACT] |

Note on phone numbers: two department numbers are published, and the sources do not say which is the main line. Planning-manager TU to decide, or publish both as above.

---

## 2. `src/pages/facilities.astro` (3 markers)

Line 41, lead:
- Old: `lead="[PLACEHOLDER — intro] The Department of Physics, Tezpur University maintains a range of teaching and research laboratories supporting its UG, PG, and PhD programs."`
- New: `lead="The Department of Physics, Tezpur University maintains teaching and research laboratories supporting its UG, PG and PhD programmes."`
- Source: [OLD-INFRA] (general, special, research and sophisticated laboratories are listed).

Line 52, observatory description:
- Old: `<p class="text-muted">[PLACEHOLDER — description of the observatory, its telescope and how it is used]</p>`
- New: omit the whole `<p>` element. No source describes the observatory, its telescope or its use. The old site has observatory images (Telescope.jpg, Dome.jpg) but no text. Department to supply the description.

Line 77, shared facilities:
- Old: `equipment) and shared facilities are [PLACEHOLDER — pending from the department].`
- New: `equipment) and shared facilities are listed in the department's Infrastructure and Facilities report (data as of June 2021).`
- Source: [OLD-INFRA]. Link the report to https://www.tezu.ernet.in/dphy/home/naac-data/Criterian-4/Infrastructure_Facilities.pdf.

Optional facts from [OLD-INFRA], if the page has room for a summary (all dated 14 June 2021):
- Classrooms: 3 general classrooms; 2 special classrooms with MMP and public address system; 1 smart classroom (not yet handed over).
- Laboratories: 6 general laboratories; 1 special/utility laboratory; 21 research laboratories; 3 sophisticated laboratories plus 1 more (3+1).
- Research students: 71 research scholars (as on 14 June 2021). 36 computers for research scholars, including non-functional ones.

Omitted from the facility list: any equipment names, the observatory telescope details, and the lab list by name. The PDF gives counts, not names. The department must supply lab names if a list is wanted.

---

## 3. `src/pages/academics/rules.astro` (5 markers)

Line 8 (code comment): `// [PLACEHOLDER] until the real text arrives via Notes-manager.` → delete the line.

Line 10, grading (verbatim from [PROSP] section 8.2):
- Old: `{ id: 'grading', title: 'Grading', text: '[PLACEHOLDER — grading scheme and minimum grades required]' },`
- New: `{ id: 'grading', title: 'Grading', text: 'Students are evaluated through a relative grading system. Each course is awarded a Letter Grade: O (Outstanding, 10), A+ (Excellent, 9), A (Very Good, 8), B+ (Good, 7), B (Above Average, 6), C (Average, 5), P (Pass, 4) or F (Fail, 0). The letter grades O to P are qualifying grades, and F is a disqualifying grade; a student with F must re-register the course.' },`
- Source: [PROSP] section 8.2, pages 59–60.
- Omitted: the two additional grades I (Incomplete) and X (Extended Project), which are in [PROSP] section 8.2. Add them if the page should show all grades.

Line 11, attendance (verbatim from [PROSP] section 8.2):
- Old: `{ id: 'attendance', title: 'Attendance', text: '[PLACEHOLDER — attendance requirement for sitting examinations]' },`
- New: `{ id: 'attendance', title: 'Attendance', text: 'All students must attend every lecture, tutorial and practical class of each course registered by them. The minimum attendance requirement is 75% of the classes. Students with a shortage in attendance in a course will not be allowed to appear in the semester-end examination.' },`
- Source: [PROSP] section 8.2, page 60.

Line 12, academic integrity:
- Old: `{ id: 'integrity', title: 'Academic integrity', text: '[PLACEHOLDER — policy on plagiarism, collaboration and data fabrication]' },`
- New: omit the whole entry. The prospectus has no plagiarism, collaboration or data-fabrication policy. The only related text is on termination (below), which covers false documents and discipline. Department or university to supply the policy.

Line 13, progression:
- Old: `{ id: 'progression', title: 'Progression', text: '[PLACEHOLDER — progression requirements for UG, PG and PhD students]' },`
- New: `{ id: 'progression', title: 'Requirements for the award of degree', text: 'A student must obtain a qualifying grade in each registered course, earn the minimum credits required for the degree within the prescribed maximum duration of the programme, and secure a minimum CGPA of 4.5. Students must also renew their admission in every successive semester on the notified dates.' },`
- Source: [PROSP] section 8.2–8.3, page 60. The prospectus has no separate progression rule for UG, PG and PhD, so this entry uses the degree requirement that applies to all programmes. The title changes to say what the text covers.
- Also: the termination and withdrawal rules ([PROSP] section 8.3, page 61) can go in as a further entry if wanted. Text: "The candidature of a student in a programme may be terminated at any stage." followed by the six listed grounds, verbatim from the prospectus.

---

## 4. `src/pages/alumni/index.astro` (10 markers)

Line 10 (code comment): `// Copy from content-notes/alumni.md. Everything marked [PLACEHOLDER] is` → reword to `// Copy from content-notes/alumni.md.` and delete the next line of the comment if it refers to placeholders.

Line 34, events card:
- Old: `text: 'Department anniversary celebration, regional alumni meetups and a homecoming seminar series. [PLACEHOLDER — dates and cities]',`
- New: `text: 'The department’s 25th-year celebration was announced for January 2023 on the department website.',`
- Source: [OLD-ANNOUNCE] (notice dated "21st Junuary, 2023", spelled as on the site).
- Omitted: the regional alumni meetups and the homecoming seminar series. No source confirms them.

Line 46, talks card:
- Old: `text: 'Alumni return to campus for seminars, lab visits and career talks. [PLACEHOLDER — number of talks last academic year]',`
- New: omit the line. No source gives talks or visits by alumni.

Line 90 (HTML comment, not rendered): `<!--<span>[PLACEHOLDER photo]</span>-->` → delete.

Line 146, newsletter:
- Old: `[PLACEHOLDER — newsletter subscription link]`
- New: omit the element. No newsletter exists on the old site.

Line 153, contribution text:
- Old: `events. [PLACEHOLDER — how to contribute]`
- New: remove the placeholder phrase. If the sentence no longer reads as a complete sentence, omit the whole paragraph. No source describes how alumni contribute.

Line 159, email:
- Old: `<li><Icon name="mail" /> [PLACEHOLDER alumni@tezu.ac.in]</li>`
- New: `<li><Icon name="mail" /> hod_phy@tezu.ernet.in</li>`
- Source: [OLD-CONTACT]. There is no separate alumni address in any source. The department address is used.

Line 160, phone:
- Old: `<li><Icon name="phone" /> [PLACEHOLDER +91-XXXX-XXXXXX]</li>`
- New: `<li><Icon name="phone" /> 03712-275551 / 5550</li>`
- Source: [OLD-CONTACT].

Line 161, address:
- Old: `<li><Icon name="map-pin" /> [PLACEHOLDER Department of Physics, Building/Block, Room #]</li>`
- New: `<li><Icon name="map-pin" /> Department of Physics, Tezpur University, Napaam, Tezpur - 784 028, Assam</li>`
- Source: [OLD-CONTACT]. Building and room are omitted.

Line 173, alumni directory:
- Old: `[PLACEHOLDER — Searchable alumni directory]`
- New: omit the element. No searchable directory exists on the old site.

### Alumni lists (optional, for the page)

The old site lists these alumni with their current positions. The names are personal information. Publish only with the alumni's consent or the department's approval.

- **M.Sc. Physics** ([OLD-ALUMNI-MSC]): 9 alumni, 2017–2018 batches. Current positions as listed on the old site.
- **Integrated M.Sc. Physics** ([OLD-ALUMNI-INTMSC]): 6 alumni, 2016–2018 batches.
- **Ph.D.** ([OLD-ALUMNI-PHD]): the page has only a heading and "Recent Alumni", with no names.

Statistics, stories and mission text: none for alumni on the old site. The mission text is on the About us page (see below).

---

## 5. `src/content/admissions/msc.md` (2 markers)

Line 12, portal selection:
- Old: `  - "Select 'M.Sc. Physics' [PLACEHOLDER]"`
- New: `  - "Select MSc in Physics from the list of programmes on the admission portal"`
- Source: programme name from [PROSP] section 2.2, item 21 ("MSc in Physics"). Portal: https://tezuadm.samarth.edu.in/ (admission portal) and https://www.tezu.ernet.in/adm26/.

Line 15, application fee:
- Old: `  - "Pay application fee: [PLACEHOLDER]"`
- New: `  - "Pay the application fee: ₹600 for General, OBC and OBC-NCL candidates, or ₹300 for SC, ST, EWS and PwD candidates (CUET-PG route); ₹1,000 or ₹500 respectively for the TUEE 2026 route"`
- Source: [PROSP] section 3.6, page 53.

---

## 6. `src/content/admissions/integrated-bsc-msc.md` (1 marker)

Line 13, application fee:
- Old: `  - "Pay application fee: [PLACEHOLDER]"`
- New: `  - "Pay the application fee: ₹600 for General, OBC and OBC-NCL candidates, or ₹300 for SC, ST, EWS and PwD candidates (CUET-UG route)"`
- Source: [PROSP] section 3.6, page 53. Integrated M.Sc. Physics is admitted through CUET-UG 2026 only ([PROSP] section 2.1.1), so the TUEE fee is not listed.

---

## 7. Omitted items and what the department must supply

| Page | Item | Why omitted | Department to supply |
|---|---|---|---|
| Contact | Building, block and landmark | No source gives them | Building name or number, landmark |
| Contact | Office hours | No source gives them | Office hours, if published |
| Contact | Nearest railway name "Rangapara North"; travel times | Not stated by any source | Confirm the nearest railway station and travel times |
| Contact | Airport travel time ("about 4 hours") | Not stated by any source | Confirm if wanted |
| Contact | Which department phone number to publish | Two numbers in sources | Confirm the main line |
| Facilities | Observatory description and telescope | No text on any source | Description of the observatory and its use |
| Facilities | Lab names and equipment | Sources give counts only | List of labs and equipment, if wanted |
| Rules | Academic integrity policy | Not in the prospectus | Policy on plagiarism, collaboration and data fabrication |
| Rules | Progression rules by programme | Not separate in the prospectus | Confirm the rule, if different from the degree requirement |
| Alumni | Regional meetups, homecoming seminar, talks by alumni | No source | Confirm whether these happen, with dates |
| Alumni | Newsletter, contribution form, searchable directory | No source | Confirm if they exist |
| Alumni | Alumni email and phone | No separate alumni contact | A dedicated alumni contact, if one exists |
| Admissions | Anything beyond the fee and portal line | — | None |

Pending items not on the list above: the alumni names on the old site are personal information and need consent before publishing.

---

## 8. Other pages from the old site

Mission and vision (from [OLD-MISSION], not a placeholder page but useful for the About us page):
- Vision: "To become a centre of excellence in pure and applied physics", with the aim of extending research facilities for teaching and basic research.
- Mission: to excel in quality teaching and research by attracting strong people and keeping pace with contemporary research in infrastructure and facilities.
- Milestones: 1998–99 inauguration with 18 M.Sc. students; 2004–05 Nanoscience M.Sc. and laboratories in Academic Building-II; 2010–11 Astrophysics added with ISRO support; 2014–15 a Chair Professor and an INSPIRE faculty member joined, syllabi revised, and Photonics added.
- Source: [OLD-MISSION] (paraphrased by the fetch tool; check the wording against the page before publishing).

# People, research and alumni: content request to the department

Drafted 2026-11-03 by Notes-manager TU, from Script-manager TU's summary. Work is on branch `col1-override` (commit `2a91eaf`), not merged. Planning-manager TU sends this request to the department. The site currently shows the col1 data: 4 faculty, 2 staff, 53 scholars, 1 assistant. The home and About pages still count the old files (16 faculty, 23 scholars), so the figures disagree until one source is chosen.

## 1. Full faculty and staff data

The col1 files list only 4 faculty and 2 staff. Please send full records in the new format (name, designation, email, phone, research areas, photo filename).

- **Faculty missing:** Diana Thongjaomayum, Jayanta Kumar Sarma, Moon Moon Devi, Mrinal Kumar Das, Nidhi Bhattacharya, Nilakshi Das, Pabitra Nath, Pralay Kumar Karmakar, Pritam Deb, Ritupan Sarmah, Rupjyoti Gogoi, Shyamal Kumar Das.
- **Staff missing (5 of the 7 on the current site):** Biju Boro, Dhruba Deka, Mrinmoy Gohain, Narayan Sharma/Sarma, Palash Dutta, Suman Sharma, Sweety Biswas. The col1 file has 2 of these.

## 2. Name and ID mismatches to confirm

- Jugal Lahkar: ID changed from `jugallahkari` to `jugallahkar`. Which is correct?
- Nidhi Bhattacharya: the scholar list links to `nidhis.bhattacharyya`. Which spelling is correct?
- Jayanta Kumar: Sarma or Sharma?
- Narayan: Sharma or Sarma?
- Dhruba Deka: "Dhurba" or "Dhruba"?

## 3. Research-area text

Faculty lists are commented out in the research files. Only 4 of the 8 areas have research groups: Condensed Matter & Material Science, High Energy, Soft Matter & Interfacial, and Astronomy & Astrophysics. Cosmology, Neutrino & Astroparticle, Nonlinear Dynamics and Plasma have none.

Please confirm the faculty for each area, and the research-group wording for the four areas that have none.

## 4. Photos (50 people)

Reconciled with Script-manager TU: 50 people (5 alumni, 1 faculty/staff, 44 scholars). Its count of 55 missing file paths includes 5 paths that need no department input: the Nikhil Kumar Daimari photo already exists in the wrong folder (a file move), Archana P and Shahnaz Shabnam are referenced from the root folder (one photo each covers both), and `photoplaceholder.png` is a file-name fix. Ask the department only for the 50 people below.

- **Alumni (5):** Dhanjit Talukdar, Dr. Jotin Gogoi, Dr. Olag Pratim Bordoloi, Dr. Ritupurna Baishya, Hirakjyoti Sarma.
- **Faculty and staff (1):** Suman Sharma.
- **Research scholars (44):** Abhilash Gayan, Abinash Hazarika, Achuyt Bharalee, Anjan Daimari, Anubhab Parashar Gogoi, Archana P, Arindam Saikia, Bali Kamum, Bedanta Kumar Deka, Bhaswati Kalita, Biprav Chetry, Deepshekhar Roy, Dharitree Bezboruah, Dipankar Kalita, Dipankar Ray, Gourab Pathak, Hemen Chamuah, Hritwik Bora, Istiak Khan, Jafard Ahmed, Jonmoni Dutta, Kaushik Rajbonshi, Khwairakpam Dhanish Singha, Mritunjoy Das, Neelam Agnibaishya, Niharika Bhuyan, Ningthoujam Usharani Devi, Padmini Priyanka, Panchi Bhuyan, Parashmani Thakuria, Prakash Nandi, Prankrishna Borgohain, Pritom Kumar Nath, Priyankush Deka, Pulakesh Borah, Ripunjay Pathak, Sagar Samir Kalita, Samir Sharma, Shahnaz Shabnam, Sita Chettri, Snehasish Deb, Soumadip Karmakar, Tonmoy Gogoi, Tribeni Deuri.

Not a department request (code or file fixes):
- Nikhil Kumar Daimari's photo is in the `People-photos/` root, not the scholars folder. Move it.
- Archana P and Shahnaz Shabnam are also referenced from the root folder. One photo each covers both.
- The site expects `photoplaceholder.png`, but only `photoplaceholder.jpg` and `photoplaceholder1.png` exist. Fix the file name.

## 5. Alumni consent

The 7 alumni come from a form (`DOP_responds.xlsx`). Please confirm each alumnus agreed to be shown publicly.

## Content issues to flag to Planning-manager TU

- `src/content/research/astrophysics.md` contains a contributor test line: "its very hard to study. Definitely I don't recommend." Script-manager TU left it "by decision". It should be removed or replaced with department-approved text before the page is published.
- Debug `console.log` calls from the contributor code remain in the build (Script-manager TU's note). Not a content matter, listed here for completeness.

---

## Publications question on the faculty form: example format

The publications question on the faculty form should show an example that matches what the parser reads. Suggested example wording for the form:

> Authors, “Title,” Journal, Volume, Page (Year). DOI

Put the paper title in curly or straight quotes, as in the example. Papers that do not follow this pattern are skipped by the import script. Titles are not invented, so a paper with an unclear title will not be added until the faculty member fixes the entry.

Status (2026-11-30): the script is being changed to accept titles in curly or straight quotes (Script-manager TU, approved by Planning-manager TU). The form example is for the department to update.

---

## Autumn 2026 timetable: questions for the department

Source: the user's six photos of the printed timetable (`data/course/`). Built into `/academics/timetable/` on branch `timetable-autumn-2026` (761fb70).

- **"CF" and "SB"** appear as co-teachers in the timetable. Who are they (full names and designations)?
- **Room codes:** what do RFLH, AELH, CRLH, WHLH, PDLH, SHLH and E.LAB stand for (full names)?
- **Possible typos on the sheet**, to confirm:
  - Monday, Int. MSc VII: "PI 402" or "PHIN 402"?
  - "ED 301" or "EDED 301"?
  - Wednesday, BSc-BEd I: "PHIN 101" or "PHED 101"?
- **Course titles and syllabi:** the page shows course titles only where a source gives them (the Int. MSc syllabus PDF for 11 PI codes, and the timetable for EDED 201/301 and the labs and projects). All PH, PHIN and PHED titles, and PI 539, are missing. The department needs to supply the course list with titles and syllabi.

## Course catalogue and NEP 2020 structure: questions for the department

Added 2026-11-30, after the real course catalogue went live on `/academics/courses` (main `851527a`).

- **(a) NEP course codes.** The NEP 2020 course structure (`Course_Structure_Under_NEP2020`, four-year UG programme) lists its courses with codes written as "XX" (for example "XX101: Physics-I", "XX203: Optics & Laser Physics"). Please confirm that the "XX" codes are the "PHIN" codes on the timetable. The course titles are printed in that document, but the codes are not. Please supply the NEP course codes and confirm the titles.
- **(b) PI 539 or PH 539.** The timetable shows PI 539. The course catalogue shows PH 539. Which code is correct?
- **Programme status.** The NEP documents describe a four-year UG programme. They do not say whether the Integrated M.Sc. Physics programme runs under NEP 2020. Please confirm, so the catalogue note can say so.

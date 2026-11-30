# Research Page: Final Copy for Script-manager TU

Updated 2026-11-30 by Notes-manager TU. Status: final copy for the research page, pending Planning-manager TU review. The user assigns faculty to categories, so no assignments appear here.

Source for every fact: the Department of Physics site, https://www.tezu.ernet.in/dphy/. Pages read: home/faculty.php, home/ex-faculty.php, home/research_areas.php, home/technical_group.php, home/office_assist.php. The site says "Last updated : 1st November 2017" and its footer reads "© 2020". Treat it as possibly out of date.

Conventions:
- Text in quotes is verbatim from the site. Typos are kept and flagged in section 5.
- "Not shown" fields are left out of the page copy.
- Repo comparisons: `src/data/Faculty-demo.json` (4 records) and `src/data/Non Teaching Staff-demo.json` (2 records) are the form-export files. `src/content/people/teaching.json` (16) and `non-teaching.json` (7) are the files the site currently reads.

---

## 1. Category descriptions (for the research page)

Each description is taken from the site's research-areas page, which lists these areas under the sentence "Currently our focus is on the following broad areas". The site gives no further detail for any area, so these lines name the area and nothing more. A fuller description needs the department.

| # | Category | Description for the page | Site area it corresponds to |
|---|---|---|---|
| 1 | Astronomy and Astrophysics | One of the department's broad research areas. | "Astronomy and Astrophysics" |
| 2 | Neutrino and Astroparticle Physics | No description yet. The site has no matching area. | none |
| 3 | Nanoscience, Soft Matter and Interfacial Physics | One of the department's broad research areas. | "Soft Matter Physics" (the site does not list "Nanoscience" or "Interfacial") |
| 4 | Cosmology | No description yet. The site has no matching area. | none |
| 5 | Condensed Matter Physics and Material Science | One of the department's broad research areas. | "Condensed Matter Physics" and "Materials Science" |
| 6 | Nonlinear Dynamics | One of the department's broad research areas. | "Nonlinear Dynamics" |
| 7 | High Energy Physics | One of the department's broad research areas. | "High Energy Physics" |
| 8 | Plasma Physics | One of the department's broad research areas. | "Plasma Physics" |
| 9 | Statistical Physics | No description yet. The site has no matching area. | none |
| 10 | Laser Physics and Photonics | One of the department's broad research areas. | "Optics and Photonics" (the site does not list "Laser Physics") |

Lead line for the research page (from the site's research-areas page): "The department of Physics, Tezpur university has widen its teaching and research in diverse areas of Physics. Currently our focus is on the following broad areas". Typo "widen" is the site's wording. Flag in section 5.

The site also lists "Electronics" as an area. It does not match any of the 10 categories and is not included above. Decision needed (section 5).

---

## 2. Faculty records

16 faculty. The site and `src/content/people/teaching.json` both have all 16. Photos are in `public/People-photos/faculty-photos/` with the filenames given below, and all 16 files exist.

Field key: `designation`, `email` (site), `email_extra` (other addresses on site), `phone` (office, site), `intercom`, `research_interests` (site, verbatim), `profile_url` (site), `photo` (repo filename), `in_src_data` (Faculty-demo.json), `differs_from_src_data`.

```json
[
  {
    "name": "Jayanta Kumar Sarma",
    "title": "Prof.",
    "designation": "Professor",
    "email": "jks@tezu.ernet.in",
    "phone": "03712-275554",
    "intercom": "5554",
    "research_interests": ["Theoretical High Energy Physics", "Particle Physics"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/jks_profile.php",
    "photo": "Jayanta_Kumar_Sarma.jpg",
    "in_src_data": false,
    "note": "Not in src/data. Repo teaching.json uses jks@tezu.ernet.in, which is also used for Dambarudhar Mohanta (see section 5)."
  },
  {
    "name": "Nidhi Bhattacharya",
    "title": "Prof.",
    "designation": "Professor",
    "email": "nidhi@tezu.ernet.in",
    "email_extra": ["nidhisbhatta@gmail.com", "nidhibhatta@gmail.com"],
    "phone": "03712-275555",
    "intercom": "5555",
    "research_interests": ["Microwave Materials & Technology", "Instrumentation"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/nidhi_profile.php",
    "photo": "Nidhi_Bhattacharya.jpg",
    "in_src_data": false,
    "note": "Not in src/data. Repo teaching.json has a placeholder email for her, which the site replaces."
  },
  {
    "name": "Gazi Ameen Ahmed",
    "designation": "Professor",
    "email": "gazi@tezu.ernet.in",
    "email_extra": ["gaziaahmed@yahoo.com"],
    "phone": "03712-275556",
    "intercom": "5556",
    "research_interests": ["Laser Physics,", "Computer Simulation", "Photonics", "Nanoscience"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/gazi_profile.php",
    "photo": "Gazi_Ameen_Ahmed.jpg",
    "in_src_data": true,
    "differs_from_src_data": "Site email gazi@tezu.ernet.in matches src/data. src/data has no phone and an extra researchArea list (Astronomy & Astrophysics, Materials Science, DFT, Optoelectronics & Photonics) that the site does not show. Site has the trailing comma in \"Laser Physics,\", kept verbatim."
  },
  {
    "name": "Nilakshi Das",
    "designation": "Professor",
    "email": "ndas@tezu.ernet.in",
    "email_extra": ["das.nilakshi1@gmail.com", "hod_phy@tezu.ernet.in"],
    "phone": "03712-275557",
    "intercom": "5557 / 5551",
    "research_interests": ["Strongly coupled complex plasma", "Laser - Plasma interaction"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/nilakshi_profile.php",
    "photo": "Nilakshi_Das.jpg",
    "in_src_data": false,
    "note": "Not in src/data. Site also lists hod_phy@tezu.ernet.in, which is the department's HoD address."
  },
  {
    "name": "Dambarudhar Mohanta",
    "designation": "Professor & Head of the Department",
    "email": "best@tezu.ernet.in",
    "email_extra": ["dmohanta1973@gmail.com"],
    "phone": "03712-275558",
    "intercom": "5558",
    "research_interests": ["Condensed Matter Physics", "Nanoscale and Soft Matter Physics", "Radiation Induced Effects"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/dm_profile.php",
    "photo": "Dambarudhar_Mohanta.jpg",
    "in_src_data": true,
    "differs_from_src_data": "Designation: site says \"Professor & Head of the Department\"; src/data says \"Professor\". Email best@tezu.ernet.in matches src/data. src/data phone is \"+913712275558\" (site: 03712-275558). src/data lists a \"researchGroups\" value and courses; those are not on the site. Repo teaching.json has jks@tezu.ernet.in for him instead (see section 5)."
  },
  {
    "name": "Pritam Deb",
    "designation": "Professor",
    "email": "pdeb@tezu.ernet.in",
    "phone": "03712-275560",
    "intercom": "5560",
    "research_interests": ["Surface and Interface", "Mesoscopic Physics", "Topological Quantum materials", "Quantum energy materials", "Low dimension magnetism", "Molecular Imaging"],
    "profile_url": "https://www.tezu.ernet.in/afml/group_leader.html",
    "profile_note": "External page (AFML group). The department site has no profile page for him.",
    "photo": "Pritam_Deb.jpg",
    "in_src_data": false
  },
  {
    "name": "Pralay Kumar Karmakar",
    "title": "Prof.",
    "designation": "Professor",
    "email": "pkk@tezu.ernet.in",
    "email_extra": ["pkk.766@live.com", "pkk.766@rediffmail.com"],
    "phone": "03712-275562",
    "intercom": "5562",
    "research_interests": ["Plasma Physics,", "Theoretical Physics", "Astrophysics"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/pkk_profile.php",
    "photo": "Pralay_Kumar_Karmakar.jpg",
    "in_src_data": false,
    "note": "Site photo file is PKK_new.jpg; repo photo is Pralay_Kumar_Karmakar.jpg."
  },
  {
    "name": "Mrinal Kumar Das",
    "designation": "Professor",
    "email": "mkdas@tezu.ernet.in",
    "email_extra": ["mkd.dlj@gmail.com"],
    "phone": "03712-275563",
    "intercom": "5563",
    "research_interests": ["High Energy Physics (Theory & Phenomenology)", "Physics beyond Standard Model", "Origin of Neutrino masses and mixing", "Matter-antimatter asymmetry of the universe", "Dark Matter"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/mkd_profile.php",
    "photo": "Mrinal_Kumar_Das.jpg",
    "in_src_data": false,
    "note": "Site spelled \"Matter-animatter\" and \"High Energy Physics(Theory & Phenomenology),\". Corrected per the user's decision (Script-manager commit 062b5d4)."
  },
  {
    "name": "Rajib Biswas",
    "designation": "Associate Professor",
    "email": "rajib@tezu.ernet.in",
    "email_extra": ["rajivb27@gmail.com"],
    "phone": "03712-275564",
    "intercom": "5564",
    "research_interests": ["Geophysics", "Seismic Microzonation", "Optoelectronics", "Fiber Optics and Instrumentation", "Nano materials"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/rajib_profile.php",
    "photo": "Rajib_Biswas.jpg",
    "in_src_data": true,
    "differs_from_src_data": "Designation and email match src/data. src/data researchArea is different (\"Material Photonics, Sensors and Instrumentation, Seismology, Communication Syste...\"). src/data has no phone; site gives 03712-275564."
  },
  {
    "name": "Pabitra Nath",
    "title": "Prof.",
    "designation": "Professor",
    "email": "pnath@tezu.ernet.in",
    "email_extra": ["pnath07@gmail.com"],
    "phone": "03712-275575",
    "intercom": "5575",
    "research_interests": ["Fiber optic sensors and instrumentation", "Photonic crystal modelling", "SERS", "Bio-medical imaging and instrumentation"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/pabitra_profile.php",
    "photo": "Pabitra_Nath.jpg",
    "in_src_data": false
  },
  {
    "name": "Rupjyoti Gogoi",
    "title": "Dr.",
    "designation": "Assistant Professor",
    "email": "rgogoi@tezu.ernet.in",
    "email_extra": ["rupjyotigogoi@gmail.com"],
    "phone": "03712-275577",
    "intercom": "5577",
    "research_interests": ["Infrared Astronomy", "Interstellar Dust"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/rup_profile.php",
    "photo": "Rupjyoti_Gogoi.jpg",
    "in_src_data": false,
    "note": "Site spelled \"Intersteller\". Corrected to \"Interstellar\" per the user's decision (Script-manager commit 062b5d4). Site photo file is Rupjyoti_new.jpg."
  },
  {
    "name": "Shyamal Kumar Das",
    "designation": "Assistant Professor",
    "email": "skdas@tezu.ernet.in",
    "phone": "03712-275586",
    "intercom": "5586",
    "research_interests": ["Materials Science and Engineering"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/skd_profile.php",
    "photo": "Shyamal_Kumar_Das.jpg",
    "in_src_data": false
  },
  {
    "name": "Ritupan Sarmah",
    "title": "Dr.",
    "designation": "Assistant Professor",
    "email": "ritupan@tezu.ernet.in",
    "phone": "03712-275591",
    "intercom": "5591",
    "research_interests": ["Theoretical Condensed Matter Physics", "Plasticity Theory", "Time Series Analysis", "Nonlinear Dynamics", "Theoretical Material Science"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/rs_profile.php",
    "photo": "Ritupan_Sarmah.jpg",
    "in_src_data": false
  },
  {
    "name": "Moon Moon Devi",
    "title": "Dr.",
    "designation": "Assistant Professor",
    "email": "devimm@tezu.ernet.in",
    "phone": "03712-275565",
    "intercom": "5565",
    "research_interests": ["Experimental High Energy & Astro-particle Physics", "Neutrino Physics", "UHE Cosmic Rays & Extensive Air Showers", "Detector Instrumentation & Data Acquisition"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/moonmoon_profile.php",
    "photo": "Moon_Moon_Devi.jpg",
    "in_src_data": false,
    "note": "Site spelled \"Consmic\". Corrected to \"Cosmic\" per the user's decision (Script-manager commit 062b5d4)."
  },
  {
    "name": "Jugal Lahkar",
    "designation": "Assistant Professor",
    "email": "shriyan@tezu.ernet.in",
    "phone": "03712-27XXXX",
    "intercom": "XXXX",
    "research_interests": ["Extra-dimensions", "Non Perturbative QCD", "Heavy Flavour mesons"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/jugal_profile.php",
    "photo": "Jugal_Lahkar.jpg",
    "in_src_data": true,
    "differs_from_src_data": "Email shriyan@tezu.ernet.in matches src/data, but it does not match his name (flagged in section 5). Site phone and intercom are masked (\"03712-27XXXX\", \"XXXX\"), so they are left out of the page. src/data has no phone and a different researchArea (\"QCD,HEAVY FLAVOUR MESONS,BEYOND STANDARD MODEL\")."
  },
  {
    "name": "Diana Thongjaomayum",
    "designation": "Assistant Professor",
    "email": "dianat@tezu.ernet.in",
    "phone": "03712-27XXXX",
    "intercom": "XXXX",
    "research_interests": ["Nonequilibrium Statistical Mechanics", "Disordered System", "Interacting quantum particles"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/diana_profile.php",
    "photo": "Diana_Thongjaomayum.jpg",
    "in_src_data": false,
    "note": "Site phone and intercom are masked; left out of the page."
  }
]
```

Not shown on the site for any faculty: office/room, education, bio. The site lists these only as intercom, phone, email, research areas and profile link.

---

## 3. Non-teaching staff records (current)

Five current staff on the site. Photos for all five are in `public/People-photos/faculty-photos/`. Former staff are in section 4.

```json
[
  {
    "name": "Palash Dutta",
    "designation": "Technical Assistant",
    "email": "duttapk@tezu.ernet.in",
    "phone": "03712-275550",
    "in_charge": null,
    "photo": "Palash_Dutta.jpg",
    "in_repo": true,
    "note": "Repo non-teaching.json has the same email. Not in src/data."
  },
  {
    "name": "Mrinmoy Gohain",
    "designation": "Laboratory Assistant",
    "email": "mgohain@tezu.ernet.in",
    "phone": "03712-275582",
    "intercom": "5582",
    "mobile_site": "+919707506461 (only office hours)",
    "in_charge": "UV-VIS Spectrophotometer",
    "photo": "Mrinmoy_Gohain.jpg",
    "in_repo": true,
    "note": "Repo non-teaching.json has the same email. Not in src/data. Mobile is published on the site; publish only if the department agrees."
  },
  {
    "name": "Biju Boro",
    "designation": "Laboratory Assistant",
    "email": "bbiju@tezu.ernet.in",
    "phone": "03712-275550",
    "intercom": "5550",
    "mobile_site": "+919706307708 (only office hours)",
    "in_charge": "Scanning Electron Microscope (SEM)",
    "photo": "Biju_Boro.jpg",
    "in_repo": true,
    "note": "Repo non-teaching.json has the same email. Not in src/data. Mobile is published on the site; publish only if the department agrees."
  },
  {
    "name": "Dhruba Deka",
    "designation": "Laboratory Assistant",
    "email": "ddeka@tezu.ernet.in",
    "phone": "03712-275550",
    "intercom": "5550",
    "in_charge": "General Laboratory",
    "photo": "Dhruba_Deka.jpg",
    "in_repo": true,
    "in_src_data": true,
    "differs_from_src_data": "src/data name is \"Dhruba Deka\" and it matches the site spelling. Repo non-teaching.json spells it \"Dhurba Deka\". src/data has no phone; src/data in_charge is \"Intgrated M.Sc. 1st and 2nd Semester Physics Lab\" (site: \"General Laboratory\")."
  },
  {
    "name": "Narayan Sarma",
    "designation": "Office Staff",
    "email": "narayan2@tezu.ernet.in",
    "phone": "03712-275550",
    "in_charge": null,
    "photo": "Narayan_Sarma.jpg",
    "in_repo": true,
    "note": "Site spells \"Sarma\". Repo non-teaching.json spells it \"Narayan Sharma\"."
  }
]
```

Not on the site, but in the repo: Suman Sharma (`ssumans@tezu.ernet.in`, in src/data and non-teaching.json, office assistant, no photo in the repo) and Sweety Biswas (in non-teaching.json, no email). These are left out of the record above. Confirm whether they still work in the department.

Project staff page: "Page Under Construction / Please Visit Later". No data.

---

## 4. Ex-faculty

Source: https://www.tezu.ernet.in/dphy/home/ex-faculty.php. Fields the site does not show are omitted.

### 4a. Former faculty

```json
[
  {
    "name": "Ashok Kumar",
    "designation": "Professor",
    "died": "6 April 2020",
    "research_interests": ["Condensed Matter Physics", "Thin Films", "Material Science"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/ask_profile.php",
    "obituary_url": "https://www.tezu.ernet.in/dphy/home/profiles/OBITUARY_Prof_AKUMAR_11_04_2020.pdf",
    "publications_url": "https://www.tezu.ernet.in/dphy/home/profiles/Ashok_Kumar_LoPub.pdf",
    "photo": null,
    "site_photo": "img/ask.jpg",
    "note": "Site text: \"had breathed his last on 6/04/2020\". Date read as 6 April 2020; confirm the format. Period in the department is not shown. Photo is on the site but not in the repo."
  },
  { "name": "Prof. A. J. Choudhary" },
  { "name": "Padmashree Prof. Rajpal Sirohi" },
  { "name": "Dr. Debashish Borah" },
  { "name": "Dr. Amit Pathak" },
  { "name": "Dr. Arup Jyoti Choudhary" },
  { "name": "Dr. Sorokhaibam Nilakash Singh", "note": "Shown in bold at the foot of the page." }
]
```

The six name-only entries have no designation, period, affiliation or profile link on the site. Publish them only if the department confirms. See section 6.

### 4b. Former non-teaching staff

These two are former staff, per the user's correction. The site lists them under the non-teaching pages, with no period shown.

```json
[
  {
    "name": "Kishore Boruah",
    "designation": "Technical Officer",
    "title_site": "Dr.",
    "email": "kiba@tezu.ernet.in",
    "phone": "03712-275550",
    "intercom": "5550",
    "site_photo": "img/DSC_0173.jpg",
    "photo": null,
    "in_repo": false,
    "note": "Not in src/data or the repo's non-teaching.json. No photo in the repo."
  },
  {
    "name": "Umesh Patir",
    "designation": "Office Staff",
    "email": "patir@tezu.ernet.in",
    "phone": "03712-275550",
    "photo": null,
    "in_repo": false,
    "note": "Not in src/data or the repo's non-teaching.json. No photo in the repo."
  }
]
```

---

## 4c. Final faculty-to-category assignment (from the user)

Relayed by Planning-manager TU, 2026-11-30. Recorded as given. A faculty member can be in more than one category.

| # | Category | Faculty |
|---|---|---|
| 1 | Astronomy and Astrophysics | Rupjyoti Gogoi; Gazi Ameen Ahmed; Pralay Kumar Karmakar |
| 2 | Neutrino and Astroparticle Physics | Moon Moon Devi; Mrinal Kumar Das |
| 3 | Nanoscience, Soft Matter and Interfacial Physics | Dambarudhar Mohanta |
| 4 | Cosmology | Mrinal Kumar Das |
| 5 | Condensed Matter Physics and Material Science | Nidhi Bhattacharya; Pritam Deb; Rajib Biswas; Shyamal Kumar Das; Ritupan Sarmah |
| 6 | Nonlinear Dynamics | Ritupan Sarmah |
| 7 | High Energy Physics | Jayanta Kumar Sarma; Mrinal Kumar Das; Moon Moon Devi; Jugal Lahkar |
| 8 | Plasma Physics | Nilakshi Das; Pralay Kumar Karmakar |
| 9 | Statistical Physics | Diana Thongjaomayum |
| 10 | Laser Physics and Photonics | Gazi Ameen Ahmed; Rajib Biswas; Pabitra Nath |

Notes on the assignment:
- Category 3 is "Nanoscience, Soft Matter and Interfacial Physics" (user's decision, Script-manager commit 062b5d4). Section 1 and this table use that name.
- Ritupan Sarmah is in categories 5 and 6. Mrinal Kumar Das is in 2, 4 and 7. Moon Moon Devi is in 2 and 7. Rajib Biswas is in 5 and 10. Gazi Ameen Ahmed is in 1 and 10. Pralay Kumar Karmakar is in 1 and 8.
- Ex-faculty are not assigned.
- Assignments are not checked against each person's research interests here. The user gave them.

---

## 5. Conflicts and doubts (for Planning-manager TU to take to the user)

1. **Site data is old.** "Last updated : 1st November 2017" with a "© 2020" footer. Current designations and contacts need confirming.
2. **Duplicate email jks@tezu.ernet.in.** Repo `teaching.json` gives it to both Jayanta Kumar Sarma and Dambarudhar Mohanta. The site gives Mohanta `best@tezu.ernet.in`, and `src/data` agrees with the site.
3. **Jugal Lahkar's email.** The site and `src/data` both give `shriyan@tezu.ernet.in`, which does not match his name. His phone and intercom are masked on the site.
4. **Nidhi Bhattacharya's email.** The repo `teaching.json` has a placeholder. The site gives `nidhi@tezu.ernet.in`.
5. **Dambarudhar Mohanta's designation.** The site says "Professor & Head of the Department"; `src/data` says "Professor".
6. **Site typos:** "Consmic" (Moon Moon Devi), "Intersteller" (Rupjyoti Gogoi), "Matter-animatter" and "High Energy Physics(Theory & Phenomenology)," (Mrinal Kumar Das) are corrected per the user's decision (Script-manager commit 062b5d4). "Laser Physics," (trailing comma) and "widen" in the research-areas lead line are still the site's wording. Confirm whether to correct those.
7. **Two faculty photo names differ** between the site and the repo: Pralay Kumar Karmakar (site `PKK_new.jpg`) and Rupjyoti Gogoi (site `Rupjyoti_new.jpg`). The repo filenames are used above.
8. **Non-teaching staff in the repo but not on the site:** Suman Sharma and Sweety Biswas.
9. **Former non-teaching staff:** Kishore Boruah and Umesh Patir are former staff, not current (user's correction via Planning-manager TU). They are recorded in section 4b. Neither is in the repo, and neither has a photo. Planning-manager TU to confirm their designations.
10. **Name spellings:** "Dhruba" (site) vs "Dhurba" (repo); "Narayan Sarma" (site) vs "Narayan Sharma" (repo).
11. **Published mobile numbers:** Mrinmoy Gohain and Biju Boro have mobiles on the site (office hours). Publish or leave out.
12. **Ex-faculty:** Ashok Kumar's date format and period are unclear. Six entries are names only. Decide whether to publish them.
13. **Category gaps:** The site lists "Electronics", which is not one of the 10 categories. "Neutrino and Astroparticle", "Cosmology" and "Statistical Physics" have no site area, so they have no description yet.
14. **src/data vs site:** Rajib Biswas's and Jugal Lahkar's research-area lists in `src/data` differ from the site. The `researchGroups` values in `src/data` are the form export's own groupings and were not used in this copy.
15. **Missing from src/data:** 12 of the 16 faculty (every faculty member except Rajib Biswas, Jugal Lahkar, Dambarudhar Mohanta and Gazi Ameen Ahmed). Of the 5 current non-teaching staff, src/data has only Dhruba Deka, so 4 are missing. All 5 are in the repo's non-teaching.json.

---

## 6. Decisions for the user

1. Assign faculty to the 10 categories. Not done here.
2. What to do with "Electronics" (drop, fold into category 10, or add a category).
3. Jugal Lahkar's correct email and contact number.
4. Confirm `best@tezu.ernet.in` for Mohanta and that `jks@tezu.ernet.in` belongs only to Jayanta Kumar Sarma.
5. Whether to correct the site typos listed in section 5.
6. Whether Suman Sharma and Sweety Biswas stay on the current non-teaching list. Kishore Boruah and Umesh Patir are now recorded as former staff (section 4b).
7. Whether to publish the six name-only ex-faculty entries.

---

## 7. Category paragraphs

For the `description` field of each `src/content/research/*.md`. Two to three sentences each, 40 to 60 words. Each describes the field in general terms. The faculty sentence lists the research interests of the faculty assigned in section 4c, using their site wording with light tidying. No claims about facilities, collaborations, funding, rankings or numbers.

**Astronomy and Astrophysics**
Astronomy and astrophysics study stars, galaxies and the wider universe. Researchers use light and other signals to learn how celestial objects form, evolve and interact. Such work combines observation, theory and computer modelling. Faculty research interests in this area include infrared astronomy, interstellar dust and astrophysics.

**Neutrino and Astroparticle Physics**
Neutrino and astroparticle physics studies some of the lightest known particles and the high-energy particles that arrive at Earth from space. Key questions include how neutrinos acquire mass and mix with one another. Faculty research interests in this area include neutrino physics, ultra-high-energy cosmic rays, extensive air showers, detector instrumentation and the origin of neutrino masses.

**Nanoscience, Soft Matter and Interfacial Physics**
This field studies matter at the nanometre scale and soft materials such as polymers, colloids and liquid crystals, where surfaces and interfaces strongly influence behaviour. Faculty research interests in this area include nanoscale and soft matter physics, nanoscience, surface and interface physics, and radiation-induced effects.

**Cosmology**
Cosmology is the study of the origin, structure and evolution of the universe as a whole. It draws on observations of distant galaxies and the cosmic microwave background, together with theories of the early universe. Faculty research interests in this area include dark matter, the matter-antimatter asymmetry of the universe and physics beyond the Standard Model.

**Condensed Matter Physics and Material Science**
Condensed matter physics explains how atoms and electrons in solids give rise to properties such as conduction, magnetism and superconductivity. Materials science applies this understanding to design and study materials for use in devices. Faculty research interests in this area include surfaces and interfaces, low-dimensional magnetism, topological quantum materials, microwave materials, nanomaterials and theoretical materials physics.

**Non-linear Dynamics**
Nonlinear dynamics studies systems in which small changes in conditions can lead to large and complex effects, such as oscillations, chaos and pattern formation. Mathematical models and time series analysis are used to find order in such behaviour. Faculty research interests in this area include nonlinear dynamics, time series analysis and the theory of plastic deformation in materials.

**High Energy Physics**
High energy physics investigates the most basic particles and forces by studying collisions at very high energies. Much of the field is organised around the Standard Model and the search for physics beyond it. Faculty research interests in this area include theoretical and particle physics, phenomenology, heavy flavour mesons, non-perturbative QCD and extra dimensions.

**Plasma Physics**
Plasma physics studies ionised gases in which electrons and ions behave collectively, as they do in stars, fusion experiments and laboratory discharges. Faculty research interests in this area include strongly coupled complex plasmas, laser-plasma interaction and theoretical plasma physics.

**Statistical Physics**
Statistical physics connects the behaviour of very large numbers of particles to properties such as temperature and pressure. Systems that are not in equilibrium, and systems with disorder, are important topics in the field. Faculty research interests in this area include nonequilibrium statistical mechanics, disordered systems and interacting quantum particles.

**Laser Physics and Photonics**
Laser physics studies how coherent light is generated and how it interacts with matter. Photonics uses light to guide, process and sense information, with applications in communications, sensing and imaging. Faculty research interests in this area include laser physics, photonics, optoelectronics, fibre optic sensors, photonic crystal modelling and biomedical imaging.

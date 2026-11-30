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
| 3 | Soft Matter and Interfacial Physics | One of the department's broad research areas. | "Soft Matter Physics" (the site does not list "Interfacial") |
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
    "research_interests": ["High Energy Physics(Theory & Phenomenology),", "Physics beyond Standard Model", "Origin of Neutrino masses and mixing", "Matter-animatter asymmetry of the universe", "Dark Matter"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/mkd_profile.php",
    "photo": "Mrinal_Kumar_Das.jpg",
    "in_src_data": false,
    "note": "Site spells \"Matter-animatter\" (should be antimatter). Kept verbatim here; flagged in section 5."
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
    "designation": "Assistant Professor",
    "email": "rgogoi@tezu.ernet.in",
    "email_extra": ["rupjyotigogoi@gmail.com"],
    "phone": "03712-275577",
    "intercom": "5577",
    "research_interests": ["Infrared Astronomy", "Intersteller Dust"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/rup_profile.php",
    "photo": "Rupjyoti_Gogoi.jpg",
    "in_src_data": false,
    "note": "Site spells \"Intersteller\" (should be interstellar). Kept verbatim here; flagged in section 5. Site photo file is Rupjyoti_new.jpg."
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
    "designation": "Assistant Professor",
    "email": "devimm@tezu.ernet.in",
    "phone": "03712-275565",
    "intercom": "5565",
    "research_interests": ["Experimental High Energy & Astro-particle Physics", "Neutrino Physics", "UHE Consmic Rays & Extensive Air Showers", "Detector Instrumentation & Data Acquisition"],
    "profile_url": "https://www.tezu.ernet.in/dphy/home/profiles/moonmoon_profile.php",
    "photo": "Moon_Moon_Devi.jpg",
    "in_src_data": false,
    "note": "Site spells \"Consmic\" (should be Cosmic). Kept verbatim here; flagged in section 5."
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

## 3. Non-teaching staff records

Seven people on the site. Photos for five are in `public/People-photos/faculty-photos/`. Kishore Boruah and Umesh Patir have no photo in the repo.

```json
[
  {
    "name": "Kishore Boruah",
    "designation": "Technical Officer",
    "email": "kiba@tezu.ernet.in",
    "phone": "03712-275550",
    "intercom": "5550",
    "in_charge": null,
    "photo": null,
    "site_photo": "img/DSC_0173.jpg",
    "in_repo": false,
    "note": "Not in src/data or the repo's non-teaching.json. Site title is \"Dr.\"."
  },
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
    "name": "Umesh Patir",
    "designation": "Office Staff",
    "email": "patir@tezu.ernet.in",
    "phone": "03712-275550",
    "in_charge": null,
    "photo": null,
    "in_repo": false,
    "note": "Not in src/data or the repo's non-teaching.json. No photo in the repo."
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

The six name-only entries have no designation, period, affiliation or profile link on the site. Publish them only if the department confirms. See section 5.

---

## 5. Conflicts and doubts (for Planning-manager TU to take to the user)

1. **Site data is old.** "Last updated : 1st November 2017" with a "© 2020" footer. Current designations and contacts need confirming.
2. **Duplicate email jks@tezu.ernet.in.** Repo `teaching.json` gives it to both Jayanta Kumar Sarma and Dambarudhar Mohanta. The site gives Mohanta `best@tezu.ernet.in`, and `src/data` agrees with the site.
3. **Jugal Lahkar's email.** The site and `src/data` both give `shriyan@tezu.ernet.in`, which does not match his name. His phone and intercom are masked on the site.
4. **Nidhi Bhattacharya's email.** The repo `teaching.json` has a placeholder. The site gives `nidhi@tezu.ernet.in`.
5. **Dambarudhar Mohanta's designation.** The site says "Professor & Head of the Department"; `src/data` says "Professor".
6. **Site typos kept verbatim:** "Consmic" (Moon Moon Devi), "Intersteller" (Rupjyoti Gogoi), "Matter-animatter" (Mrinal Kumar Das), "Laser Physics," and "High Energy Physics(Theory & Phenomenology)," (missing spaces and trailing commas), and "widen" in the research-areas lead line. Confirm whether to correct them on the page.
7. **Two faculty photo names differ** between the site and the repo: Pralay Kumar Karmakar (site `PKK_new.jpg`) and Rupjyoti Gogoi (site `Rupjyoti_new.jpg`). The repo filenames are used above.
8. **Non-teaching staff in the repo but not on the site:** Suman Sharma and Sweety Biswas.
9. **Non-teaching staff on the site but not in the repo:** Kishore Boruah and Umesh Patir. No photos for either.
10. **Name spellings:** "Dhruba" (site) vs "Dhurba" (repo); "Narayan Sarma" (site) vs "Narayan Sharma" (repo).
11. **Published mobile numbers:** Mrinmoy Gohain and Biju Boro have mobiles on the site (office hours). Publish or leave out.
12. **Ex-faculty:** Ashok Kumar's date format and period are unclear. Six entries are names only. Decide whether to publish them.
13. **Category gaps:** The site lists "Electronics", which is not one of the 10 categories. "Neutrino and Astroparticle", "Cosmology" and "Statistical Physics" have no site area, so they have no description yet.
14. **src/data vs site:** Rajib Biswas's and Jugal Lahkar's research-area lists in `src/data` differ from the site. The `researchGroups` values in `src/data` are the form export's own groupings and were not used in this copy.
15. **Missing from src/data:** 12 of the 16 faculty (every faculty member except Rajib Biswas, Jugal Lahkar, Dambarudhar Mohanta and Gazi Ameen Ahmed). Of the 7 non-teaching staff, src/data has only Dhruba Deka, so 6 are missing. Five of the seven are in the repo's non-teaching.json; Kishore Boruah and Umesh Patir are in neither.

---

## 6. Decisions for the user

1. Assign faculty to the 10 categories. Not done here.
2. What to do with "Electronics" (drop, fold into category 10, or add a category).
3. Jugal Lahkar's correct email and contact number.
4. Confirm `best@tezu.ernet.in` for Mohanta and that `jks@tezu.ernet.in` belongs only to Jayanta Kumar Sarma.
5. Whether to correct the site typos listed in section 5.
6. Whether Suman Sharma and Sweety Biswas stay, and whether Kishore Boruah and Umesh Patir are added.
7. Whether to publish the six name-only ex-faculty entries.

# News & events: ready-to-paste items

Drafted 2026-10-13 by Notes-manager TU for the home-page rolling list and the News & events page. Each block is one file in `src/content/news-events/`.

Rules used in this draft:
- No invented facts. Names, rooms, times, deadlines and grant amounts are `[PLACEHOLDER: ...]`.
- Schema fields are the existing `newsEvents` schema (`type`, `title`, `date`, `summary`, `location`, `draft`). `date` must be a real date for the build to pass, so where the real date is unknown the frontmatter carries a provisional date with a `# PLACEHOLDER` comment. Confirm the date before publishing.
- Any item containing a placeholder is `draft: true`.
- Only one item is `draft: false`, and why it qualifies is noted below its block.

## Retire these four existing files

They are generic and contain claims the department has not confirmed. Recommend deleting them from `src/content/news-events/`:

- `department-receives-simulation-grant.md`: invents a grant.
- `new-faculty-join-department.md`: invents two faculty appointments.
- `graduate-open-day.md`: invents a date (2027-02-10) and a room (Science Building, Room 210).
- `autumn-colloquium-series.md`: invents a talk title and a date (2026-10-14). The replacement is item 2 below.

## Items

### 1. News: admissions information (draft: true)

File: `admissions-information-now-online.md`

```markdown
---
type: "news"
title: "Admission information for the M.Sc., Integrated BSc-MSc and PhD programmes"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
summary: "Eligibility and application steps for the M.Sc. Physics, Integrated BSc-MSc Physics and PhD in Physics are on the admissions pages. [PLACEHOLDER: application window and deadline]"
draft: true
---

Each programme page lists eligibility, how to apply and a contact address. [PLACEHOLDER: confirm the application window before publishing.]
```

### 2. Event: departmental colloquium (draft: true)

File: `autumn-colloquium-2026.md`

```markdown
---
type: "event"
title: "Departmental colloquium: [PLACEHOLDER: speaker and talk title]"
date: 2026-10-30 # PLACEHOLDER: confirm the date and time
summary: "An open talk for the whole department. [PLACEHOLDER: speaker name and affiliation]"
location: "[PLACEHOLDER: room and building]"
draft: true
---

[PLACEHOLDER: abstract of the talk, two or three sentences.]
```

### 3. Event: research scholars' seminar (draft: true)

File: `research-scholars-seminar.md`

```markdown
---
type: "event"
title: "Research scholars' seminar: [PLACEHOLDER: topic]"
date: 2026-11-05 # PLACEHOLDER: confirm the date and time
summary: "Short talks by research scholars on their current work. [PLACEHOLDER: speakers and schedule]"
location: "[PLACEHOLDER: room and building]"
draft: true
---

[PLACEHOLDER: who the seminar is for and whether it is open to visitors.]
```

### 4. News: notice board (draft: true)

File: `new-notice-board.md`

```markdown
---
type: "news"
title: "Department notices now in one place"
date: 2026-10-13 # PLACEHOLDER: confirm the launch date
summary: "Department notices appear on this site and on the department display screen. [PLACEHOLDER: confirm launch]"
draft: true
---

Notices with urgent items are pinned to the top. Older notices drop off once they expire.
```

### 5. News: syllabus PDFs (draft: true)

File: `syllabus-and-prospectus-available.md`

```markdown
---
type: "news"
title: "Syllabus for the Integrated BSc-MSc and PhD prospectus now online"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
summary: "The detailed Integrated BSc-MSc Physics syllabus and the PhD prospectus can be downloaded from the academics pages. [PLACEHOLDER: confirm both PDFs are uploaded]"
draft: true
---

[PLACEHOLDER: link or attachment for each PDF.] Both PDFs are in the repository (`public/Resources-files/Int-MSc-Detail-Syllabus.pdf` and `Syllabus_phd_prospectus.pdf`, added in 720297b), so only the wording and the link remain to confirm.
```

### 6. News: student and faculty portal trial (draft: true)

File: `portal-trial.md`

```markdown
---
type: "news"
title: "Student and faculty portal in trial"
date: 2026-10-13 # PLACEHOLDER: confirm the date the trial opens
summary: "A login portal for students and faculty is being tested. [PLACEHOLDER: who can register and when]"
draft: true
---

[PLACEHOLDER: trial dates and how to sign up.] The portal is still on a trial branch and is not part of the public site.
```

## Draft: false candidate

- **Item 1 is not draft-false.** It has a placeholder deadline.
- No news/event item is fully verifiable from the repo, so none is set to `draft: false`. The notice in `notices.md` titled "Programme objectives and NEP 2020 guidelines available" is the one candidate that is.

## Still waiting on the department

- Application window and deadlines for the three programmes.
- Speaker, title, date and room for the colloquium and the research scholars' seminar.
- Confirmation that the two syllabus PDFs have been supplied and whether they should be linked or attached.
- Portal trial dates and who may sign up.
- Launch date for the notice board.

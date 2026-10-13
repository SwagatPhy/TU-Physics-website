# Notices: ready-to-paste items

Drafted 2026-10-13 by Notes-manager TU for `src/content/notices/` (the `/notices/` page and the department monitor). Field names follow the list sent to Script-manager TU. Script-manager TU has the final schema, so check the names against it before wiring.

Rules used in this draft:
- No invented facts. Names, rooms, deadlines and phone numbers are `[PLACEHOLDER: ...]`.
- `date` and `expires` must be real dates for the build to pass. Where the real date is unknown, the value is provisional and carries a `# PLACEHOLDER` comment.
- Any notice containing a placeholder is `draft: true`.
- Body text is 1 to 3 short sentences, since it is read off a screen from several metres away.
- Only notice 7 is `draft: false`. Notice 7b is held as a draft until Planning-manager TU approves it.

## 1. Pinned, expires: exam timetable

File: `exam-timetable-current-semester.md`

```markdown
---
title: "Examination timetable for the current semester"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
category: "Examinations"
pinned: true
expires: 2026-11-30 # PLACEHOLDER: confirm the expiry date
draft: true
---

[PLACEHOLDER: exam dates for the semester.] Check the timetable against the Examination section before publishing.
```

## 2. Normal, with category: research scholars' seminar

File: `research-scholars-seminar-notice.md`

```markdown
---
title: "Research scholars' seminar schedule: [PLACEHOLDER: month]"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
category: "Seminar"
pinned: false
draft: true
---

[PLACEHOLDER: dates and speakers.] Full details are on the news and events page.
```

## 3. Normal, with category: admissions

File: `admissions-open-notice.md`

```markdown
---
title: "Admissions for [PLACEHOLDER: session]"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
category: "Admissions"
pinned: false
expires: 2026-12-31 # PLACEHOLDER: confirm the application deadline
draft: true
---

[PLACEHOLDER: application window and deadline.] Programme details are on the admissions pages.
```

## 4. Normal, with category: lab safety

File: `lab-safety-reminder.md`

```markdown
---
title: "Lab safety reminder"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
category: "General"
pinned: false
draft: true
---

[PLACEHOLDER: the department's current lab safety rules, as supplied by the department.] Ask the lab supervisor if you are unsure.
```

## 5. Normal, no category, no expiry: portal trial

File: `portal-trial-notice.md`

```markdown
---
title: "Student and faculty portal trial"
date: 2026-10-13 # PLACEHOLDER: confirm the date the trial opens
pinned: false
draft: true
---

[PLACEHOLDER: who can register and when.] The portal is on a trial and is not yet open to everyone.
```

## 6. Normal, with category: publications list

File: `publications-list-notice.md`

```markdown
---
title: "Publications list being compiled"
date: 2026-10-13 # PLACEHOLDER: confirm the posting date
category: "General"
pinned: false
draft: true
---

[PLACEHOLDER: link to faculty profiles or repository, once supplied.] The department's publications will be listed on the publications page.
```

## 7. Normal, with attachment: programme documents (draft: false)

File: `programme-documents-available.md`

```markdown
---
title: "Programme objectives and NEP 2020 guidelines now available"
date: 2026-10-13
category: "General"
pinned: false
attachment: "/Resources-files/program_objectives.pdf"
draft: false
---

The department's programme objectives are available to download as a PDF.
```

Why this one is draft: false: `public/Resources-files/program_objectives.pdf` is in the repo, and the body says only that it is available. The `date` is today's date, so change it if the department posts it on another day. The attachment is a site path starting with `/`, as the notices schema now requires.

## 7b. Normal, with attachment: NEP 2020 guidelines (draft: false)

File: `nep-2020-guidelines-available.md`

```markdown
---
title: "NEP 2020 guidelines now available"
date: 2026-10-13
category: "General"
pinned: false
attachment: "/Resources-files/NEP2020_guidelines.pdf"
draft: true
---

The NEP 2020 guidelines are available to download as a PDF.
```

Held as draft: true. Planning-manager TU approved only notice 7 as live, so this one waits for their confirmation before it is set to `draft: false`. The file exists in the repo, so the only open question is whether it should go live.

## 8. Notice board launch (draft: true)

File: `notice-board-launch.md`

```markdown
---
title: "Department notices now shown on this site and the display screen"
date: 2026-10-13 # PLACEHOLDER: confirm the launch date
category: "General"
pinned: false
draft: true
---

[PLACEHOLDER: confirm the launch date.] Urgent notices are pinned to the top.
```

## Still waiting on the department

- Exam timetable dates and expiry.
- Admission window, session name and deadline.
- Current lab safety rules.
- Portal trial dates and sign-up rules.
- Publications listing link.
- Confirmation of the notice-board launch date.

# News and Notice Placeholders: Final Wording

Prepared 2026-11-30 by Notes-manager TU, from `main`'s `src/content/news-events/` and `src/content/notices/`. For Script-manager TU to apply in `main`. Nothing here is applied yet.

Scope: only items with `draft: false` are published. Items with `draft: true` are hidden on the site, so their placeholders don't show and are not changed here. The `# PLACEHOLDER` comments on `date:` and `expires:` lines are YAML comments and do not render. They can stay or be removed.

## 1. Published items that show a placeholder

### 1a. `src/content/news-events/new-notice-board.md` (ticker item approved by the user)

Old `summary` line:
```
summary: "Department notices appear on this site and on the department display screen. [PLACEHOLDER: confirm launch]"
```
New `summary` line:
```
summary: "Department notices now appear on this website."
```
Why: the placeholder is removed. "On the department display screen" is not confirmed by any source in the repo, so it's removed too. The body already says that urgent notices are pinned to the top. Confirm the display screen with the department if it should go back in.

### 1b. `src/content/news-events/research-scholars-seminar.md` (ticker item approved by the user)

Old `title` line:
```
title: "Research scholars' seminar: [PLACEHOLDER: topic]"
```
New `title` line:
```
title: "Research scholars' seminar"
```

Old `summary` line:
```
summary: "Short talks by research scholars on their current work. [PLACEHOLDER: speakers and schedule]"
```
New `summary` line:
```
summary: "Short talks by research scholars on their current work."
```
Note: this sentence is from the original draft. No source confirms it. Keep it only if the department agrees.

Old body (line 10):
```
[PLACEHOLDER: who the seminar is for and whether it is open to visitors.]
```
New body: delete the line. The body also has a template sentence, "This is a seminar", which reads as placeholder text. Delete it too, unless the department supplies copy.

Two problems for Planning-manager TU:
- The `date:` is 2026-11-05, which is before today (2026-11-30). The item will show as a past event.
- The `location:` "Yukawa Building" is in the file but has no source here. Confirm it with the department.

### 1c. `src/content/notices/exam-timetable-current-semester.md` (pinned, published)

Old body:
```
[PLACEHOLDER: exam dates for the semester.] Check the timetable against the Examination section before publishing.
```
This notice has no exam dates, so the page would show a placeholder with nothing to replace it.

Recommended: set `draft: true` so it is hidden until the department supplies the timetable. Do not publish it with the current body.

If it must stay published, the only text without a placeholder is: "The examination timetable for the current semester will be shared by the department." This is a pointer, not a fact. Confirm it with the department before using it.

## 2. Hidden items (no change needed)

These have `draft: true` and are not shown on the site:
- `news-events/admissions-information-now-online.md`
- `news-events/autumn-colloquium-2026.md`
- `news-events/syllabus-and-prospectus-available.md`
- `notices/admissions-open-notice.md`
- `notices/lab-safety-reminder.md`
- `notices/notice-board-launch.md`
- `notices/publications-list-notice.md`
- `notices/research-scholars-seminar-notice.md`
- `notices/sample-general-notice.md`, `sample-seminar-notice.md`, `sample-urgent-notice.md`

These need department facts before they can be published: the colloquium speaker, date and room; the admissions window and deadline; the lab safety rules; the publications link; the seminar schedule.

## 3. Needs the department

- Exam dates for the current semester (exam timetable, item 1c).
- Research scholars' seminar: speakers, schedule, date (already past) and room.
- Whether "Department notices now appear on this website" should say more, for example the display screen.
- Whether "Short talks by research scholars on their current work" is accurate.

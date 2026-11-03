# Admin area: wording

**ON HOLD (2026-11-03).** No admin login for now; only the main site pages are in scope. This file is kept, not deleted, so the wording can be picked up later. Do not wire any of it until Planning-manager TU reopens the admin area.

Drafted 2026-11-03 by Notes-manager TU for the new `/admin` area. Plain, short and calm, for one department admin who may not be technical. Sections 1 to 3 come first because the build uses them in step 3. Anything not yet known is a `[PLACEHOLDER: ...]`.

Read this first:
- Changes go live only when the admin clicks **Publish**. Until then, edits are saved but not public.
- The `/admin` link is not shown on the public site.

---

## 1. Login page

**Heading:** Admin login

**Labels**
- Email
- Password

**Button:** Log in

**Errors**
- Wrong email or password: "That email and password don't match. Please try again."
- Too many attempts: "Too many failed attempts. Your account is locked for 15 minutes. Please try again after that."
- Session expired: "Your session has expired. Please log in again."
- Service not reachable: "The admin service can't be reached right now. Your changes are safe. Please try again in a few minutes. [PLACEHOLDER: support contact]"

---

## 2. Change-password page

**Heading:** Change your password

**Labels**
- Current password
- New password
- Confirm new password

**Rules text:** "Use at least 12 characters. A longer passphrase, such as a few words in a row, is fine and easy to remember."

**Button:** Change password

**Success:** "Your password has been changed."

---

## 3. Dashboard

**Title:** Admin dashboard

**Sections**
- **Notices:** Short announcements for the website and the department display screen.
- **News & events:** Department news, seminars, colloquia and open days.
- **People:** Teaching staff, non-teaching staff, research scholars and research assistants.
- **Publications:** Papers by faculty and research scholars.
- **Publish:** Put your changes live on the public website.

---

## 4. Form labels and help text

### Notices

- **Title**
- **Date:** "The date the notice was issued."
- **Category:** "Optional. A short label, such as Examinations, Seminar, Admissions or General."
- **Pinned:** "Urgent. Shown first and always on the wall display."
- **Expires:** "The last day this notice is shown. Leave empty to keep it up until you hide it."
- **Attachment (PDF):** "Optional. Upload one PDF file."
- **Body:** "Keep it to a few short sentences. It may be read from across a room."
- **Hidden:** "Hidden notices are saved but not shown anywhere."

### News & events

- **Type:** "News or event."
- **Title**
- **Date**
- **Summary:** "One or two sentences shown in lists."
- **Location:** "For events only. Room or venue."
- **Body:** "The full text."
- **Hidden:** "Hidden items are saved but not shown anywhere."

### People

- **Name**
- **Category:** "Teaching, non-teaching, research scholar or research assistant."
- **Designation**
- **Email**
- **Phone**
- **Photo:** "Optional. A square photo works best."
- **Research areas:** "Choose one or more. Separate with commas."
- **Supervisor:** "For research scholars and research assistants only. Choose the faculty member who supervises them."
- **Short bio:** "Two or three sentences."
- **Display order:** "A number. Lower numbers appear first."
- **Hidden:** "Hidden people are saved but not shown on the site."

### Publications

- **Title**
- **Authors**
- **Year**
- **Journal**
- **DOI or link:** "Optional. Paste the full web address."
- **Source:** "Added by hand, or from OpenAlex."
- **Hidden:** "Hidden publications are saved but not shown on the site."

**Scholar matching** (shown next to a publication when a name may belong to a scholar):
- **Possible match:** "This author name may be one of our research scholars."
- **Confirm:** "Yes, this is our scholar. Link this publication to them."
- **Not this person:** "This is a different person with the same name. Do not link it."

---

## 5. Confirmations and status messages

**Hide or unhide**
- Hide button: "Hide"
- Unhide button: "Show again"
- Message: "Hidden. It will not appear on the site until you show it again."

**Delete** [PLACEHOLDER: confirm whether delete is offered]
- Button: "Delete"
- Confirm question: "Delete this item? This cannot be undone."
- Confirm button: "Yes, delete"
- Cancel button: "Keep it"

**Unsaved changes, when leaving a page**
- "You have changes that have not been saved. Leave this page anyway?"
- Buttons: "Stay on this page" / "Leave without saving"

**Publish**
- Button: "Publish"
- While working: "Publishing…"
- Success: "Your changes are now live."
- Failure: "Publishing failed. Nothing has changed on the public site. Please try again."

**Roll back**
- Button: "Roll back to previous version"
- Confirm question: "Go back to the version published before the last one? Changes made since then will be removed from the public site."
- Confirm button: "Yes, roll back"
- Success: "The public site has been restored to the previous version."

**What has changed since the last publish**
- Heading: "Changes since the last publish"
- If none: "No changes since the last publish."
- Each line: "Added", "Edited" or "Hidden", followed by the item's title.

---

## 6. Empty states

- Notices: "No notices yet. Add one with the New notice button."
- News & events: "No news or events yet. Add one with the New item button."
- People: "No people listed yet."
- Publications: "No publications yet. Add one by hand, or check OpenAlex for matches."
- Changes list: "No changes since the last publish."

---

## Open questions for the department

- [PLACEHOLDER: support contact for the admin area, shown on the login error]
- [PLACEHOLDER: whether delete is offered for each section, or only hide]
- [PLACEHOLDER: whether the admin can edit the department's own name and logo]

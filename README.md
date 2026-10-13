# Department of Physics — Tezpur University website

Built with [Astro](https://astro.build). Plain HTML/CSS, no Tailwind.

> **Owner-controlled repository.** Only the owner merges into `main`. Do not push to `main` directly.
> Fork, work on a branch, and open a pull request. **Read [CONTRIBUTING.md](CONTRIBUTING.md) first.**

## Run it locally

```sh
npm install
npm run dev         # http://localhost:4321/dphy/
npm run build       # production build into dist/
npm run preview     # serve the last build at http://localhost:4321/dphy/
npm run check-links # after a build: every internal link must start with /dphy/ and exist
```

The Student/Faculty Portal (Login, Register and the portal pages) is **off** in these builds.
It is switched on by one build-time setting, `PUBLIC_PORTAL_ENABLED=true`:
`npm run dev:portal` and `npm run build:portal` set it. Only build with it once the portal
API is running on the server ([docs/portal-trial/DEPLOY_API.md](docs/portal-trial/DEPLOY_API.md));
developing the portal: [DEVELOPING.md](DEVELOPING.md).

The site lives in a subfolder, **https://www.tezu.ernet.in/dphy/**, so every page and
file URL starts with `/dphy/` (set by `base` in `astro.config.mjs`). In code, write
internal links as site paths wrapped in `withBase()` from `src/lib/url.ts`, e.g.
`href={withBase('/people')}`, never a bare `href="/people"`.

## Notices on the wall monitor

Notices are Markdown files in `src/content/notices/`, one per notice. To add one,
see "Notices" in [EDITING_GUIDE.md](EDITING_GUIDE.md). They show on
**https://www.tezu.ernet.in/dphy/notices/** and on a full-screen display view
for a department TV: **https://www.tezu.ernet.in/dphy/notices/display/**.
A notice can link one PDF from anywhere in `public/`, written as its site path,
e.g. `attachment: "/Resources-files/program_objectives.pdf"` (new notice PDFs go
in `public/Notices-files/`).

The display view is built for a landscape screen (1920x1080; other sizes scale).
It shows a clock and fades through the current notices (12 s each, pinned ones
18 s), hides the mouse pointer, and needs no keyboard or mouse. Every 10 minutes
it reloads itself (only if the site answers), so newly deployed notices appear
without anyone touching the monitor, and expired notices drop out by date.

To set up the monitor (any small PC, mini PC or Raspberry Pi attached to the TV):

1. Turn off screen sleep / screensaver and set the PC to log in automatically.
2. Start a browser in kiosk (full-screen) mode at the display URL when the PC
   starts, e.g. add this to the startup programs:
   - Chrome / Chromium (Windows, Linux, Raspberry Pi):
     `chromium --kiosk --noerrdialogs --disable-session-crashed-bubble --incognito https://www.tezu.ernet.in/dphy/notices/display/`
     (on Windows: `"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk ...` with the same flags)
   - Firefox: `firefox --kiosk https://www.tezu.ernet.in/dphy/notices/display/`
3. To leave kiosk mode for maintenance, press Alt+F4 (Windows/Linux).

## Where to look

| I want to… | Read |
|---|---|
| Add people, news, research areas, pages | [EDITING_GUIDE.md](EDITING_GUIDE.md) |
| Update the live site (build and upload to `/dphy/`) | [DEPLOY.md](DEPLOY.md) |
| Follow the contribution rules | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Understand the team roles (Claude Code sessions) | [CLAUDE.md](CLAUDE.md) |
| See page copy drafts | `content-notes/` |
| See past work | `Session_log/` |

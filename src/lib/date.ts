// YAML parses unzoned frontmatter dates as UTC. A locally-zoned formatter
// then shifts the displayed date by the build machine's offset (a bare
// `2026-10-14` can render as the 13th anywhere west of Greenwich). Always
// format through this helper, never a bare toLocaleDateString.
export function formatDate(date: Date): string {
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}

// Today's date in India as "YYYY-MM-DD", for comparing with frontmatter
// dates (e.g. a notice's `expires`). Works both at build time and in the
// visitor's browser, whatever the machine's own time zone.
export function todayInIndia(): string {
	return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

// A frontmatter date as "YYYY-MM-DD" (frontmatter dates are UTC midnight).
export function isoDay(date: Date): string {
	return date.toISOString().slice(0, 10);
}

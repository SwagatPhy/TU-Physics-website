// Notices shared by /notices/ and the wall display /notices/display/.
//
// A notice is shown when it is not a draft (drafts do show in `npm run dev`)
// and its `expires` day has not passed. Expiry is checked here at build time
// and again in the browser (see the scripts on both pages), so an old build
// still drops notices once they expire.
import { getCollection } from 'astro:content';
import { isoDay, todayInIndia } from './date';

export async function getCurrentNotices() {
	const today = todayInIndia();
	const notices = await getCollection(
		'notices',
		({ data }) => (import.meta.env.DEV || !data.draft) && (!data.expires || isoDay(data.expires) >= today),
	);

	// Pinned notices first, then newest first.
	return notices.sort(
		(a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.valueOf() - a.data.date.valueOf(),
	);
}

/**
 * Notices whose `expires` day has passed, for the "Past notices" archive:
 * grouped by the year of their date, newest year first, newest notice first.
 * (Old notices from the previous department site are in notices/archive/.)
 */
export async function getPastNoticesByYear() {
	const today = todayInIndia();
	const past = (
		await getCollection('notices', ({ data }) => !data.draft && !!data.expires && isoDay(data.expires) < today)
	).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

	const years = new Map<number, typeof past>();
	for (const notice of past) {
		const year = notice.data.date.getUTCFullYear();
		years.set(year, [...(years.get(year) ?? []), notice]);
	}
	return [...years.entries()].map(([year, notices]) => ({ year, notices }));
}

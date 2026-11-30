// Research categories and the faculty in each.
//
// The categories are the Markdown files in src/content/research/ (the file
// name is the URL slug, e.g. condensed-matter.md -> /research/condensed-matter/).
//
// Who belongs where is set in src/data/research-faculty.json (hand-edited):
//   { "<category slug>": ["<faculty id>", ...], ... }
// A faculty id is the one in the person's page URL, /people/<id>/. One person
// can be listed under several categories; list order is display order.
// The build stops with a clear message if a slug or an id doesn't exist.

import { getCollection, type CollectionEntry } from 'astro:content';
import membership from '../data/research-faculty.json';
import { faculty, type Person } from './people';

type ResearchArea = CollectionEntry<'research'>;

const MEMBERSHIP_FILE = 'src/data/research-faculty.json';

function checkMembership(areas: ResearchArea[]) {
	const slugs = areas.map((area) => area.id);
	const problems: string[] = [];

	for (const [slug, ids] of Object.entries(membership)) {
		if (!slugs.includes(slug)) {
			problems.push(`"${slug}" is not a research category. Use one of: ${slugs.join(', ')}`);
		}
		for (const id of ids) {
			if (!faculty.some((person) => person.id === id)) {
				problems.push(`"${id}" (under "${slug}") is not a faculty id. Faculty ids are the /people/<id>/ part of each profile URL.`);
			}
		}
	}

	if (problems.length > 0) {
		throw new Error(`${MEMBERSHIP_FILE} needs fixing:\n  - ${problems.join('\n  - ')}`);
	}
}

/** All categories in page order, each with its faculty. */
export async function getResearchAreas(): Promise<{ area: ResearchArea; faculty: Person[] }[]> {
	const areas = (await getCollection('research')).sort((a, b) => a.data.order - b.data.order);
	checkMembership(areas);

	return areas.map((area) => {
		const ids: string[] = membership[area.id as keyof typeof membership] ?? [];
		return { area, faculty: ids.map((id) => faculty.find((person) => person.id === id)!) };
	});
}

/** The categories one faculty member belongs to, in page order. */
export async function getAreasForFaculty(facultyId: string): Promise<ResearchArea[]> {
	const areas = await getResearchAreas();
	return areas.filter((item) => item.faculty.some((person) => person.id === facultyId)).map((item) => item.area);
}

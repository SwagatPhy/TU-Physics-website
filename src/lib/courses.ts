// The department's course catalogue, from src/data/courses.json.
//
// Each course there has: title, ltp (lecture-tutorial-practical hours),
// credits, type (Core/Elective), programme (msc / int-msc / phd) and source
// (a key into the file's "sources" list: the document the details come from).
// Courses without a programme are used only by the timetable page.

import courseData from '../data/courses.json';

export interface CatalogueCourse {
	code: string;
	title: string;
	ltp?: string;
	credits?: number;
	type?: string;
}

interface Programme {
	id: string;
	name: string;
	document?: { label: string; href: string }; // the source document, if it's on the site
	// A note shown under the course list: text, then one link, then text.
	note?: { before: string; link: { text: string; href: string }; after: string };
}

export const PROGRAMMES: Programme[] = [
	{
		id: 'msc',
		name: 'M.Sc. in Physics',
		document: { label: 'Detailed syllabus, M.Sc. Physics (revised from Autumn 2020)', href: '/Course-files/msc-physics-detailed-syllabus-2020.pdf' },
	},
	{
		id: 'int-msc',
		name: 'Integrated M.Sc. in Physics',
		document: { label: 'Learning Outcomes Based Curriculum, Int. M.Sc. Physics', href: '/Resources-files/Int-MSc-Detail-Syllabus.pdf' },
		note: {
			before:
				"The course list above follows the Learning Outcomes Based Curriculum syllabus for the Integrated M.Sc. Physics programme. The department's NEP 2020 course structure is published separately, in the ",
			link: { text: 'NEP 2020 documents', href: '/academics/downloads/#nep-2020' },
			after: ' on this site.',
		},
	},
	{
		id: 'phd',
		name: 'Ph.D.',
		document: { label: 'Approved PhD course list (2021)', href: '/Course-files/phd-course-list-2021.pdf' },
	},
];

const byCode = (a: CatalogueCourse, b: CatalogueCourse) =>
	a.code.localeCompare(b.code, 'en', { numeric: true });

/** Courses of one programme, split into core and elective, each sorted by code. */
export function catalogueFor(programmeId: string): { core: CatalogueCourse[]; elective: CatalogueCourse[] } {
	const courses = Object.entries(courseData.courses as Record<string, any>)
		.filter(([, course]) => course.programme === programmeId)
		.map(([code, course]) => ({ code, title: course.title, ltp: course.ltp, credits: course.credits, type: course.type }));

	return {
		core: courses.filter((c) => c.type !== 'Elective').sort(byCode),
		elective: courses.filter((c) => c.type === 'Elective').sort(byCode),
	};
}

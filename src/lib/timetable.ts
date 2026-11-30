// The semester timetable, from src/data/timetable-autumn-2026.json.
//
// That file is a transcription of the department's printed timetable, kept
// in the same shape as the paper sheets: one block per day, one list per
// programme, and per cell: [time range, ...lines of text], e.g.
//   ["9:15-10:15", "PH 519 (MKD/JKS) (RFLH)", "PH 524 (NSB) (E.LAB)"]
//
// From the cell text this file also builds each programme's course list:
// the course codes it contains and who teaches them (initials in brackets,
// matched to faculty via src/data/faculty-initials.json). Course titles and
// credits come from src/data/courses.json (each entry names its source
// document), or the title from the timetable itself when it names the course
// (e.g. "Physics Lab"); otherwise they are left blank.

import timetable from '../data/timetable-autumn-2026.json';
import initialsToId from '../data/faculty-initials.json';
import courseData from '../data/courses.json';
import { faculty } from './people';

interface CourseInfo {
	title: string;
	ltp?: string; // lecture-tutorial-practical hours, e.g. "2-1-0"
	credits?: number;
	source: string; // key into courseData.sources
}
const COURSES: Record<string, CourseInfo> = courseData.courses;

export const term = timetable.term;
export const source = timetable.source;
export const slots: string[] = timetable.slots;
export const legend = timetable.legend;
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;

type Day = (typeof DAYS)[number];
type RawCell = string[]; // [time, ...lines]

export interface Cell {
	colspan: number;
	lines: string[];
}

/** Lunch comes after this slot index (12:30-13:30). */
export const LUNCH_AFTER = slots.indexOf('12:30-13:30');

// --------------------------------------------------
// Weekly grid for one programme
// --------------------------------------------------

/** Column index where a cell's time range starts and ends, e.g. "14:30-17:30" -> [4, 6]. */
function columnsFor(time: string): [number, number] {
	const [from, to] = time.split('-');
	const start = slots.findIndex((slot) => slot.startsWith(`${from}-`));
	const end = slots.findIndex((slot) => slot.endsWith(`-${to}`));
	if (start < 0 || end < start) {
		throw new Error(`timetable-autumn-2026.json: time "${time}" doesn't match the slots ${slots.join(', ')}`);
	}
	return [start, end];
}

/**
 * One row per day; each row is a list of columns: a Cell where something is
 * on, or null for an empty slot. Cells that span several slots take their
 * place once (with colspan) and the covered slots are left out.
 */
export function weekFor(programme: string): { day: Day; cells: (Cell | null)[] }[] {
	return DAYS.map((day) => {
		const rawCells: RawCell[] = (timetable.days as Record<string, Record<string, RawCell[]>>)[day]?.[programme] ?? [];
		const cells: (Cell | null)[] = [];

		let column = 0;
		while (column < slots.length) {
			const raw = rawCells.find((cell) => columnsFor(cell[0])[0] === column);
			if (raw) {
				const [start, end] = columnsFor(raw[0]);
				cells.push({ colspan: end - start + 1, lines: raw.slice(1) });
				column = end + 1;
			} else {
				cells.push(null);
				column += 1;
			}
		}
		return { day, cells };
	});
}

/** Programmes in the order of the printed timetable. */
export const programmes: string[] = timetable.programmes;

// --------------------------------------------------
// Course list for one programme
// --------------------------------------------------

// Department course codes as they appear on the timetable.
const COURSE_CODE = /\b(PHIN|PHED|PHMD|EDMD|EDED|PH|PI|ED) (\d{3})\b/;
// Brackets that hold rooms, not people.
const ROOMS = new Set(['LAB', 'E.LAB']);

export interface Teacher {
	initials: string;
	name?: string; // set when the initials match a faculty member
	id?: string; // faculty page id
}

export interface Course {
	code: string;
	title?: string;
	ltp?: string;
	credits?: number;
	teachers: Teacher[];
}

function teachersIn(line: string): string[] {
	const found: string[] = [];
	for (const [, inside] of line.matchAll(/\(([^)]*)\)/g)) {
		const parts = inside.split('/').map((part) => part.trim()).filter(Boolean);
		const arePeople = parts.length > 0 && parts.every((part) => /^[A-Z]{2,3}$/.test(part) && !ROOMS.has(part));
		if (arePeople) found.push(...parts);
	}
	return found;
}

/** A label written on the timetable after the code, e.g. "Project work" in "PH 500 Project work". */
function labelIn(line: string, codeEnd: number): string | undefined {
	if (line.includes('(P)')) return undefined; // practical group lines ("PHIN 101 (P): Group B") aren't titles
	const label = line.slice(codeEnd).replace(/\([^)]*\)/g, '').trim();
	return /^[a-z]/i.test(label) ? label : undefined;
}

function teacherFor(initials: string): Teacher {
	const id = (initialsToId as Record<string, string>)[initials];
	const person = id ? faculty.find((p) => p.id === id) : undefined;
	return person ? { initials, name: [person.Title, person.name].filter(Boolean).join(' '), id } : { initials };
}

export function coursesFor(programme: string): Course[] {
	const courses = new Map<string, { title?: string; initials: Set<string> }>();

	for (const day of DAYS) {
		const rawCells: RawCell[] = (timetable.days as Record<string, Record<string, RawCell[]>>)[day]?.[programme] ?? [];
		for (const line of rawCells.flatMap((cell) => cell.slice(1))) {
			const match = line.match(COURSE_CODE);
			if (!match) continue;

			const code = `${match[1]} ${match[2]}`;
			const course = courses.get(code) ?? { initials: new Set<string>() };
			course.title ??= labelIn(line, (match.index ?? 0) + match[0].length);
			teachersIn(line).forEach((initials) => course.initials.add(initials));
			courses.set(code, course);
		}
	}

	return [...courses.entries()]
		.sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
		.map(([code, { title, initials }]) => ({
			code,
			title: COURSES[code]?.title ?? title,
			ltp: COURSES[code]?.ltp,
			credits: COURSES[code]?.credits,
			teachers: [...initials].map(teacherFor),
		}));
}

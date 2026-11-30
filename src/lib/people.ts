// Everyone shown on the People pages, in one place.
//
// Two kinds of data file are combined here:
// - GENERATED from the Google Form by scripts/get_json_teaching_nonteaching.py
//   (Faculty-demo.json, "Non Teaching Staff-demo.json"). Never edit these by
//   hand: the next `python3 scripts/update_data.py` overwrites them.
// - HAND-EDITED files for people the form doesn't cover yet
//   (faculty-extra.json, nonteaching-extra.json, ex-faculty.json).
//   ex-faculty.json has two lists: "faculty" and "staff" (former members).
//
// Merge rule: people are matched by `id`. When someone is in both files, the
// form's values win; the hand-edited record only fills fields the form left
// empty. People only in the hand-edited file are added.
//
// Scholars and alumni (form only) are exported here too, with their
// supervisor ids matched to faculty ids (see SUPERVISOR_ALIASES below).

import formFaculty from '../data/Faculty-demo.json';
import formNonTeaching from '../data/Non Teaching Staff-demo.json';
import facultyExtra from '../data/faculty-extra.json';
import nonTeachingExtra from '../data/nonteaching-extra.json';
import formerMembers from '../data/ex-faculty.json';
import formScholars from '../data/PhD Student.json';
import labNames from '../data/lab-names.json';
import formAlumni from '../data/Alumni.json';

// Field names follow the form export (name, designation, email, teleno,
// researchArea, photo_jpg, …); records vary, so other fields are allowed.
export interface Person {
	id: string;
	name: string;
	[field: string]: any;
}

export interface FormerMember {
	name: string;
	designation?: string;
	note?: string; // short line shown under the name, e.g. an "In memoriam" note
}

const isEmpty = (value: unknown) => value === null || value === undefined || value === '';

function mergeById(formPeople: Person[], extraPeople: Person[]): Person[] {
	const merged = formPeople.map((person) => {
		const extra = extraPeople.find((e) => e.id === person.id);
		if (!extra) return person;

		const filled: Person = { ...person };
		for (const [field, value] of Object.entries(extra)) {
			if (isEmpty(filled[field])) filled[field] = value;
		}
		return filled;
	});

	const onlyInExtra = extraPeople.filter((e) => !formPeople.some((p) => p.id === e.id));
	return [...merged, ...onlyInExtra];
}

export const faculty: Person[] = mergeById(formFaculty as Person[], facultyExtra as Person[]);
export const nonTeaching: Person[] = mergeById(formNonTeaching as Person[], nonTeachingExtra as Person[]);
export const formerFaculty: FormerMember[] = formerMembers.faculty;
export const formerStaff: FormerMember[] = formerMembers.staff;

// Scholars and alumni type their supervisor's name into the form, and the
// script turns it into `id_supervisor`. Some spellings don't match the
// faculty id; map them here (form spelling -> faculty id in /people/<id>/).
const SUPERVISOR_ALIASES: Record<string, string> = {
	'nidhis.bhattacharyya': 'nidhibhattacharya', // "Nidhi S. Bhattacharyya"
	nidhisbhattacharyya: 'nidhibhattacharya', // "Nidhi S Bhattacharyya"
	nidhisaxenabhattacharyya: 'nidhibhattacharya', // "Nidhi Saxena Bhattacharyya"
	shyamalkumardas: 'shyamalkdas', // "Shyamal Kumar Das"
	'professorp.k.karmakar': 'pralaykumarkarmakar', // "Professor P. K. Karmakar"
};

function withFacultyIds<T extends { id_supervisor?: string | null }>(people: T[]): T[] {
	return people.map((person) => {
		const alias = person.id_supervisor ? SUPERVISOR_ALIASES[person.id_supervisor] : undefined;
		return alias ? { ...person, id_supervisor: alias } : person;
	});
}

/**
 * Turn a research-interests text into a list of chips.
 * People separate items with commas or semicolons; both work. Extra spaces
 * are tidied and empty items dropped. The wording itself is never changed.
 *   "Condensed Matter;  Soft Matter , DFT" -> ["Condensed Matter", "Soft Matter", "DFT"]
 */
export function splitInterests(text: string | null | undefined): string[] {
	if (!text) return [];
	return text
		.split(/[,;]/)
		.map((item) => item.replace(/\s+/g, ' ').trim())
		.filter(Boolean);
}

// Scholars type their lab's name freely, so one lab can arrive spelt several
// ways ("APN Laboratory", "Applied Photonics and Nanophotonics Laboratory").
// src/data/lab-names.json (hand-edited) lists, for each lab, the name to show
// and the other spellings that mean the same lab:
//   { "<name to show>": ["<other spelling>", ...], ... }
// Spellings are compared ignoring capitals, spaces and punctuation.
const labKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

const LAB_NAME_FOR: Record<string, string> = {};
for (const [shown, spellings] of Object.entries(labNames)) {
	for (const spelling of [shown, ...spellings]) LAB_NAME_FOR[labKey(spelling)] = shown;
}

function withLabNames<T extends { lab_name?: string | null }>(people: T[]): T[] {
	return people.map((person) => {
		const shown = person.lab_name ? LAB_NAME_FOR[labKey(person.lab_name)] : undefined;
		return shown ? { ...person, lab_name: shown } : person;
	});
}

export const scholars = withLabNames(withFacultyIds(formScholars));
export const alumni = withFacultyIds(formAlumni);

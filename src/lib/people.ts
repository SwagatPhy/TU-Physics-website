// Everyone shown on the People pages, in one place.
//
// Two kinds of data file are combined here:
// - GENERATED from the Google Form by scripts/get_json_teaching_nonteaching.py
//   (Faculty-demo.json, "Non Teaching Staff-demo.json"). Never edit these by
//   hand: the next `python3 scripts/update_data.py` overwrites them.
// - HAND-EDITED files for people the form doesn't cover yet
//   (faculty-extra.json, nonteaching-extra.json, ex-faculty.json).
//
// Merge rule: people are matched by `id`. When someone is in both files, the
// form's values win; the hand-edited record only fills fields the form left
// empty. People only in the hand-edited file are added.

import formFaculty from '../data/Faculty-demo.json';
import formNonTeaching from '../data/Non Teaching Staff-demo.json';
import facultyExtra from '../data/faculty-extra.json';
import nonTeachingExtra from '../data/nonteaching-extra.json';
import exFacultyList from '../data/ex-faculty.json';

// Field names follow the form export (name, designation, email, teleno,
// researchArea, photo_jpg, …); records vary, so other fields are allowed.
export interface Person {
	id: string;
	name: string;
	[field: string]: any;
}

export interface FormerFaculty {
	name: string;
	designation?: string;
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
export const formerFaculty: FormerFaculty[] = exFacultyList;

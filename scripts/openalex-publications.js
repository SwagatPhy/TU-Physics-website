#!/usr/bin/env node
/**
 * PROTOTYPE: find faculty publications in OpenAlex and see which research
 * scholars appear as co-authors. Nothing here feeds the site yet.
 *
 * Two stages, run in order:
 *
 *   node scripts/openalex-publications.js ids
 *     For every person in src/content/people/teaching.json, search OpenAlex
 *     authors affiliated with Tezpur University and list the candidate profiles
 *     (name variants, works count, top topics). Each candidate is marked
 *       confident  - name matches and its topics overlap the person's research_areas
 *       ambiguous  - name matches but no topic overlap (needs a human to confirm)
 *     and each person as confident / ambiguous / not found.
 *     Writes scripts/output/openalex-faculty-ids.json.
 *
 *   node scripts/openalex-publications.js works
 *     Reads that file and, for every candidate whose status is "confident" or
 *     "confirmed", fetches its works. To accept an ambiguous profile after a
 *     person has checked it, edit its status to "confirmed" in the JSON (note:
 *     re-running `ids` overwrites the file). Scholars from research-scholars.json
 *     are matched against their supervisor's author lists by name.
 *     Writes scripts/output/openalex-scholar-coauthors.json.
 *
 * OpenAlex is free without a key but has a small daily budget, so every
 * response is cached in scripts/output/.cache/ (git-ignored): re-running a
 * stage costs nothing. Delete the cache to fetch fresh data.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const API = 'https://api.openalex.org';
const MAILTO = 'swagat.yolo.007@gmail.com'; // OpenAlex "polite pool"
const TEZPUR_UNIVERSITY = 'I126601174'; // OpenAlex institution ID
const DELAY_MS = 300; // pause between network calls

const PEOPLE_DIR = 'src/content/people';
const OUTPUT_DIR = 'scripts/output';
const CACHE_DIR = join(OUTPUT_DIR, '.cache');
const IDS_FILE = join(OUTPUT_DIR, 'openalex-faculty-ids.json');
const COAUTHORS_FILE = join(OUTPUT_DIR, 'openalex-scholar-coauthors.json');

// ---------------------------------------------------------------------------
// Fetching (with an on-disk cache)
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(path, params) {
	const url = new URL(API + path);
	for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
	url.searchParams.set('mailto', MAILTO);

	const cacheFile = join(CACHE_DIR, createHash('sha1').update(url.href).digest('hex') + '.json');
	if (existsSync(cacheFile)) return JSON.parse(readFileSync(cacheFile, 'utf8'));

	await sleep(DELAY_MS);
	let response = await fetch(url);
	if (response.status === 429) {
		const waitSeconds = Number(response.headers.get('retry-after')) || 5;
		console.warn(`  rate limited, waiting ${waitSeconds}s...`);
		await sleep(waitSeconds * 1000);
		response = await fetch(url);
	}
	if (!response.ok) {
		throw new Error(`OpenAlex ${response.status} for ${url.href}\n${await response.text()}`);
	}
	const remaining = response.headers.get('x-ratelimit-remaining');
	if (remaining !== null && Number(remaining) < 100) {
		console.warn(`  warning: only ${remaining} OpenAlex credits left today`);
	}

	const data = await response.json();
	mkdirSync(CACHE_DIR, { recursive: true });
	writeFileSync(cacheFile, JSON.stringify(data));
	return data;
}

// ---------------------------------------------------------------------------
// Name matching
// ---------------------------------------------------------------------------

/**
 * Split a name into lowercase tokens in "given... surname" order.
 *   "Maurya, Anuj Kumar" -> [anuj, kumar, maurya]
 *   "A.K. Maurya"        -> [a, k, maurya]
 *   "AK Maurya"          -> [a, k, maurya]   (run-together capital initials)
 *   "MoonMoon Devi"      -> [moon, moon, devi]
 */
function nameTokens(name) {
	let text = name.trim();
	const comma = text.indexOf(',');
	if (comma !== -1) text = text.slice(comma + 1) + ' ' + text.slice(0, comma);

	const tokens = text
		.replace(/([a-z])([A-Z])/g, '$1 $2') // MoonMoon -> Moon Moon
		.replace(/[.\-‐]/g, ' ')
		.split(/\s+/)
		.filter(Boolean)
		.flatMap((token) => (/^[A-Z]{2,3}$/.test(token) ? token.split('') : [token]));

	return tokens.map((token) =>
		token.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, ''),
	).filter(Boolean);
}

// "a" matches "anuj"; full words must be equal.
function givenNameMatches(a, b) {
	if (a.length === 1 || b.length === 1) return a[0] === b[0];
	return a === b;
}

// Same surname; the author's first given name matches ours, and any further
// given names they use appear (in order) among ours. "Kumar Maurya" alone does
// not match "Anuj Kumar Maurya": the first given name must line up.
function tokensMatch(person, author) {
	if (person.length < 2 || author.length < 2) return false;
	if (person.at(-1) !== author.at(-1)) return false;

	const personGiven = person.slice(0, -1);
	const authorGiven = author.slice(0, -1);
	if (personGiven.join('') === authorGiven.join('')) return true; // "moonmoon" vs "moon moon"
	if (!givenNameMatches(personGiven[0], authorGiven[0])) return false;

	let next = 1;
	for (const token of authorGiven.slice(1)) {
		while (next < personGiven.length && !givenNameMatches(personGiven[next], token)) next++;
		if (next === personGiven.length) return false;
		next++;
	}
	return true;
}

// Also try the author name with the surname written first and no comma
// ("Maurya Anuj Kumar").
function namesMatch(personName, authorName) {
	const person = nameTokens(personName);
	const author = nameTokens(authorName);
	if (tokensMatch(person, author)) return true;
	return tokensMatch(person, [...author.slice(1), author[0]]);
}

// ---------------------------------------------------------------------------
// Topic overlap (research_areas vs OpenAlex topics)
// ---------------------------------------------------------------------------

const TOPIC_STOPWORDS = new Set([
	'and', 'of', 'the', 'in', 'on', 'for', 'with', 'its', 'their', 'to',
	'physics', 'physical', 'theory', 'theoretical', 'research', 'studies', 'study',
	'system', 'systems', 'science', 'sciences', 'applications', 'analysis',
	'advanced', 'techniques', 'methods', 'properties', 'effects', 'experimental',
]);

// Compare words by their first 5 letters so "photonic"/"photonics" and
// "nanoscale"/"nanoscience" count as the same subject.
function topicStems(text) {
	return new Set(
		text
			.toLowerCase()
			.split(/[^a-z]+/)
			.filter((word) => word.length > 2 && !TOPIC_STOPWORDS.has(word))
			.map((word) => word.slice(0, 5)),
	);
}

// Stems too broad to tell two researchers apart ("Matter" vs "Materials",
// "Microzonation" vs "Microplastics"). They are still listed, but on their own
// they do not make a profile confident.
const WEAK_STEMS = new Set(['mater', 'micro', 'engin', 'appli', 'devic', 'synth']);

function topicOverlap(researchAreas, topicNames) {
	const ours = topicStems(researchAreas.join(' '));
	const theirs = topicStems(topicNames.join(' '));
	return [...ours].filter((stem) => theirs.has(stem));
}

// Edit distance, used to spot surnames spelled slightly differently
// ("Bhattacharya" vs "Bhattacharyya").
function editDistance(a, b) {
	let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
	for (let i = 1; i <= a.length; i++) {
		const current = [i];
		for (let j = 1; j <= b.length; j++) {
			current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
		}
		previous = current;
	}
	return previous[b.length];
}

// Same first name, surname within two letters: possibly the same person.
function nearNameMatch(personName, authorName) {
	const person = nameTokens(personName);
	const author = nameTokens(authorName);
	if (person.length < 2 || author.length < 2) return false;
	return person[0] === author[0] && editDistance(person.at(-1), author.at(-1)) <= 2;
}

// ---------------------------------------------------------------------------
// Stage 1: find OpenAlex author IDs for each faculty member
// ---------------------------------------------------------------------------

// Full name, plus the name without middle names ("Pralay Karmakar"), since
// OpenAlex search can miss profiles that never use the middle name.
function searchQueries(name) {
	const tokens = name.split(/\s+/);
	const queries = [name];
	if (tokens.length > 2) queries.push(`${tokens[0]} ${tokens.at(-1)}`);
	return queries;
}

async function findFacultyIds() {
	const teaching = JSON.parse(readFileSync(join(PEOPLE_DIR, 'teaching.json'), 'utf8'));
	const results = [];

	for (const person of teaching) {
		console.log(`Searching: ${person.name}`);
		const found = new Map(); // OpenAlex ID -> author record
		for (const query of searchQueries(person.name)) {
			const data = await getJson('/authors', {
				search: query,
				filter: `affiliations.institution.id:${TEZPUR_UNIVERSITY}`,
				'per-page': '25',
			});
			for (const author of data.results) found.set(author.id, author);
		}

		const candidates = [];
		const rejected = [];
		for (const author of found.values()) {
			const variants = [author.display_name, ...(author.display_name_alternatives ?? [])];
			const matchingVariants = variants.filter((variant) => namesMatch(person.name, variant));
			const topics = (author.topics ?? []).slice(0, 10);
			const summary = {
				openalexId: author.id.replace('https://openalex.org/', ''),
				displayName: author.display_name,
				worksCount: author.works_count,
				orcid: author.orcid ?? null,
				nameVariants: [...new Set(variants)],
				topTopics: topics.slice(0, 5).map((topic) => topic.display_name),
			};

			const topicNames = topics.flatMap((topic) => [topic.display_name, topic.subfield?.display_name ?? '']);
			const sharedWords = topicOverlap(person.research_areas ?? [], topicNames);

			// Why a candidate is not confident, for the person reviewing the file.
			const doubts = [];
			if (matchingVariants.length === 0) {
				if (!variants.some((variant) => nearNameMatch(person.name, variant))) {
					rejected.push({ ...summary, reason: 'name does not match' });
					continue;
				}
				doubts.push('surname spelled differently');
			} else if (!matchingVariants.some((variant) => nameTokens(variant)[0].length > 1)) {
				doubts.push('profile only gives initials');
			}
			if (!sharedWords.some((stem) => !WEAK_STEMS.has(stem))) {
				doubts.push('topics do not clearly match research_areas');
			}

			candidates.push({
				...summary,
				status: doubts.length === 0 ? 'confident' : 'ambiguous',
				doubts,
				sharedTopicWords: sharedWords,
			});
		}
		candidates.sort((a, b) => b.worksCount - a.worksCount);

		let status = 'not found';
		if (candidates.some((c) => c.status === 'confident')) status = 'confident';
		else if (candidates.length > 0) status = 'ambiguous';

		results.push({
			name: person.name,
			researchAreas: person.research_areas ?? [],
			status,
			candidates,
			rejected,
		});
	}

	mkdirSync(OUTPUT_DIR, { recursive: true });
	writeFileSync(
		IDS_FILE,
		JSON.stringify({ generated: new Date().toISOString(), institution: TEZPUR_UNIVERSITY, faculty: results }, null, '\t') + '\n',
	);

	console.log('');
	console.table(
		results.map((person) => ({
			name: person.name,
			status: person.status,
			confident: person.candidates.filter((c) => c.status === 'confident').map((c) => `${c.openalexId} (${c.worksCount})`).join(', '),
			ambiguous: person.candidates.filter((c) => c.status === 'ambiguous').map((c) => `${c.openalexId} (${c.worksCount})`).join(', '),
		})),
	);
	console.log(`\nWrote ${IDS_FILE}`);
}

// ---------------------------------------------------------------------------
// Stage 2: fetch works and match scholars as co-authors
// ---------------------------------------------------------------------------

async function fetchWorks(openalexIds) {
	const works = [];
	let cursor = '*';
	while (cursor) {
		const data = await getJson('/works', {
			filter: `author.id:${openalexIds.join('|')}`,
			select: 'id,doi,title,publication_year,primary_location,authorships',
			'per-page': '200',
			cursor,
		});
		works.push(...data.results);
		cursor = data.meta.next_cursor;
	}
	return works;
}

// OpenAlex often lists the same paper twice (preprint + journal version).
function dedupeByTitle(works) {
	const seen = new Map();
	for (const work of works) {
		const key = (work.title ?? work.id).toLowerCase().replace(/[^a-z0-9]/g, '');
		if (!seen.has(key)) seen.set(key, work);
	}
	return [...seen.values()];
}

// Every way an author is written on a paper: the profile name and the name as
// printed on that paper.
function authorNames(authorship) {
	return [authorship.author?.display_name, authorship.raw_author_name].filter(Boolean);
}

async function matchScholars() {
	if (!existsSync(IDS_FILE)) throw new Error(`Run the "ids" stage first (${IDS_FILE} not found).`);
	const { faculty } = JSON.parse(readFileSync(IDS_FILE, 'utf8'));
	const scholars = JSON.parse(readFileSync(join(PEOPLE_DIR, 'research-scholars.json'), 'utf8'));

	const results = [];
	for (const person of faculty) {
		const ids = person.candidates
			.filter((c) => c.status === 'confident' || c.status === 'confirmed')
			.map((c) => c.openalexId);
		const ownScholars = scholars.filter((s) => s.supervisor === person.name);
		if (ids.length === 0) {
			results.push({ name: person.name, openalexIds: [], skipped: `no confident ID (status: ${person.status})`, scholars: ownScholars.map((s) => s.name) });
			continue;
		}

		console.log(`Fetching works: ${person.name} (${ids.join(', ')})`);
		const works = dedupeByTitle(await fetchWorks(ids));

		const papersWithScholar = [];
		const papersPerScholar = new Map(ownScholars.map((s) => [s.name, 0]));
		const spellings = new Map(ownScholars.map((s) => [s.name, new Set()]));
		for (const work of works) {
			const found = [];
			for (const scholar of ownScholars) {
				const spelling = work.authorships
					.flatMap(authorNames)
					.find((authorName) => namesMatch(scholar.name, authorName));
				if (spelling) {
					found.push(scholar.name);
					papersPerScholar.set(scholar.name, papersPerScholar.get(scholar.name) + 1);
					spellings.get(scholar.name).add(spelling);
				}
			}
			if (found.length > 0) {
				papersWithScholar.push({
					title: work.title,
					year: work.publication_year,
					venue: work.primary_location?.source?.display_name ?? null,
					doi: work.doi,
					openalexId: work.id.replace('https://openalex.org/', ''),
					scholars: found,
				});
			}
		}
		papersWithScholar.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

		results.push({
			name: person.name,
			openalexIds: ids,
			totalPapers: works.length,
			papersWithScholarCount: papersWithScholar.length,
			scholars: ownScholars.map((s) => ({
				name: s.name,
				papers: papersPerScholar.get(s.name),
				writtenAs: [...spellings.get(s.name)],
			})),
			unmatchedScholars: ownScholars.filter((s) => papersPerScholar.get(s.name) === 0).map((s) => s.name),
			papersWithScholar,
		});
	}

	mkdirSync(OUTPUT_DIR, { recursive: true });
	writeFileSync(COAUTHORS_FILE, JSON.stringify({ generated: new Date().toISOString(), faculty: results }, null, '\t') + '\n');

	console.log('');
	console.table(
		results.map((r) => ({
			name: r.name,
			papers: r.totalPapers ?? '-',
			'with scholar': r.papersWithScholarCount ?? '-',
			scholars: r.scholars.length,
			unmatched: r.skipped ? `(${r.skipped})` : r.unmatchedScholars.join(', '),
		})),
	);
	console.log(`\nWrote ${COAUTHORS_FILE}`);
}

// ---------------------------------------------------------------------------

const stage = process.argv[2];
if (stage === 'ids') await findFacultyIds();
else if (stage === 'works') await matchScholars();
else {
	console.error('Usage: node scripts/openalex-publications.js <ids|works>');
	process.exit(1);
}

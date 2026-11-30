import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const courses = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
	schema: z.object({
		title: z.string(),
		code: z.string(),
		credits: z.number(),
		level: z.enum(['undergraduate', 'postgraduate']),
    description: z.string(),
    faculty: z.string(),
	}),
});

const admissions = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/admissions' }),
	schema: z.object({
		title: z.string(),
		program: z.enum(['integrated-bsc-msc', 'msc', 'phd']),
		tagline: z.string(),
		duration: z.string(),
		eligibility: z.array(z.string()),
		howToApply: z.array(z.string()),
		applicationDeadline: z.string(),
		order: z.number(),
	}),
});

const newsEvents = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news-events' }),
	schema: z.object({
		type: z.enum(['news', 'event']),
		title: z.string(),
		date: z.date(),
		summary: z.string(),
		location: z.string().optional(),
		// Optional PDFs (or other files) kept in public/News-files/. List as many as you like:
		//   attachments:
		//     - file: "/News-files/seminar-poster.pdf"
		//       label: "Seminar poster"   # optional; the file name is shown if left out
		attachments: z
			.array(
				z.object({
					file: z.string().startsWith('/', 'file must start with "/", e.g. "/News-files/poster.pdf"'),
					label: z.string().optional(),
				}),
			)
			.default([]),
		draft: z.boolean().default(false),
	}),
});

// Notices: one Markdown file per notice in src/content/notices/. The text of
// the notice is the body of the file (below the frontmatter). Shown on
// /notices/ and on the wall-monitor view /notices/display/.
const notices = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/notices' }),
	schema: z.object({
		title: z.string(),
		date: z.date(),
		category: z.string().optional(), // e.g. "Examinations", "Seminar"
		pinned: z.boolean().default(false), // urgent: listed first, always visible on the wall display
		expires: z.date().optional(), // last day the notice is shown; it disappears the day after
		// A file in public/, written as its site path, e.g. "/Notices-files/timetable.pdf"
		// or "/Resources-files/program_objectives.pdf".
		attachment: z
			.string()
			.startsWith('/', 'attachment must start with "/", e.g. "/Notices-files/timetable.pdf"')
			.optional(),
		draft: z.boolean().default(false),
	}),
});

const research = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/research'}),
    schema: z.object({
        specialization: z.string(),
        order: z.number(), // position on the Research page (1 = first)
        // Which faculty belong to each category lives in src/data/research-faculty.json.
        description: z.string().optional(), // leave out until there is approved copy

        image: z.string().optional(), // filename in public/Research-areas/ (needs a web/ copy too)
    })
});



// People: one JSON file per section in src/content/people/ (can be generated from the Google Sheet).
// Each entry needs a unique lowercase `id`. `photo` is relative to /People-photos/

const teaching = defineCollection({
    loader: file('src/content/people/teaching.json'),
    schema: z.object({
        name: z.string(),
        designation: z.string(),
        email: z.string().optional(),
        phone: z.string().optional(),
        research_areas: z.array(z.string()).default([]),
        photo: z.string().optional(),
    }),
});

const nonTeaching = defineCollection({
    loader: file('src/content/people/non-teaching.json'),
    schema: z.object({
        name: z.string(),
        designation: z.string(),
        office: z.string().optional(),
        email: z.string().optional(),
        contact: z.string().optional(),
        photo: z.string().optional(),
    }),
});

const researchScholars = defineCollection({
    loader: file('src/content/people/research-scholars.json'),
    schema: z.object({
        name: z.string(),
        supervisor: z.string(),
        research_area: z.string().optional(),
        email: z.string().optional(),
        photo: z.string().optional(),
    }),
});

const researchAssistants = defineCollection({
    loader: file('src/content/people/research-assistants.json'),
    schema: z.object({
        name: z.string(),
        supervisor: z.string(),
        research_area: z.string().optional(),
        email: z.string().optional(),
        photo: z.string().optional(),
    }),
});

export const collections = {
    courses, admissions, newsEvents, notices, research,
    teaching, nonTeaching, researchScholars, researchAssistants,
};

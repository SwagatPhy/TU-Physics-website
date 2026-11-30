"""
Add faculty publications from the faculty Google Form to src/data/papers.json.

Reads data/Department_of_Physics_Website_faculty_Responses.xlsx (the
"Please list up to 5 recent publications ..." answers, one paper per line).
Each paper needs its title marked, e.g.
    A. Author, B. Author %Title of the paper% Journal 12, 345 (2024) DOI
    A. Author, B. Author, “Title of the paper”, Journal 12, 345 (2024) DOI
(%...% wins; otherwise curly “...” or straight "..." quotes). Lines with no
marked title are skipped and listed in the summary; a title is never guessed.

papers.json is MERGED, never rebuilt:
  - papers are matched by "paperid" (a hash of faculty id + title + year);
  - a new paper is added with "show": true;
  - an existing paper gets its title/authors/journal/year/doi refreshed, but
    its "show" value is never changed (set "show": false by hand to hide it);
  - papers are never deleted, even if they're no longer in the form.
"""

from pathlib import Path
import json
import pandas as pd
import re
import os
import string
from datetime import datetime
import hashlib


# Title markers, in order of preference (see FIND TITLE below).
TITLE_PATTERNS = [
    r'%(.*?)%',   # %Title%  (the site's own convention; always wins)
    r'“(.*?)”',   # “Title”  (what the form asks for)
    r'"(.*?)"',   # "Title"
]

# A line that starts a new numbered item: "1.", "2)", "3.\t", ...
NUMBERED_LINE = re.compile(r'^\s*\d+[.)]')


def split_into_papers(text):
    """
    One paper per line, except in a numbered list: there, a line that does
    NOT start with a number is joined to the numbered item above it (a paper
    that wrapped onto a second line). Lists without numbers are left as-is.
    """
    lines = [line.strip() for line in str(text).splitlines() if line.strip()]
    if not lines or not NUMBERED_LINE.match(lines[0]):
        return lines

    papers = []
    for line in lines:
        if NUMBERED_LINE.match(line) or not papers:
            papers.append(line)
        else:
            papers[-1] = f"{papers[-1]} {line}"
    return papers


# Function to detect Title, authors, Journals, Year, DOI
def get_paper_info(paper):

    # -----------------------------
    # Remove leading list marker
    # -----------------------------
    paper = re.sub(
        r'^\s*(?:'
        r'[•●▪◦]\s*|'                       # bullet
        r'\d+[.)]\s*|'                      # 1. / 1)
        r'[A-Za-z][.)]\s*|'                 # a. / a)
        r'\(?[ivxlcdmIVXLCDM]+[.)]?\s*'    # i. / (i) / IV.
        r')',
        '',
        paper
    ).strip()

    # -----------------------------
    # FIND DOI
    # -----------------------------
    doi_pattern = re.compile(
        r'(?i)'
        r'(?:https?://)?'
        r'(?:doi\.org/)?'
        r'(?:doi:\s*)?'
        r'10\.\d{4,9}/[-._;()/:A-Z0-9]+'
    )

    doi_match = doi_pattern.search(paper)

    if doi_match:

        doi = doi_match.group(0).strip()

        # Remove https://doi.org/ if present
        doi = re.sub(
            r'(?i)^https?://doi\.org/',
            '',
            doi
        )

        # Remove doi: if present
        doi = re.sub(
            r'(?i)^doi:\s*',
            '',
            doi
        )

        # Remove punctuation accidentally attached to DOI
        doi = doi.rstrip(".,;:)]}")

        # Always store DOI in standard format
        doi_url = f"https://doi.org/{doi}"

        # Remove DOI from paper text
        paper = paper[:doi_match.start()].rstrip()

        # Remove punctuation left before DOI
        paper = paper.rstrip(" .,;:")

    else:
        doi_url = None

    # -----------------------------
    # FIND YEAR
    # -----------------------------
    current_year = datetime.now().year

    year_matches = re.findall(
        r'(?<![A-Za-z0-9./_-])(20\d{2})(?![A-Za-z0-9./_-])',
        paper
    )

    valid_years = [
        int(y)
        for y in year_matches
        if 2000 <= int(y) <= current_year
    ]

    if valid_years:
        year = max(valid_years)
    else:
        year = None

    # -----------------------------
    # FIND TITLE
    # -----------------------------
    # The title is the text between the first matching pair of markers,
    # tried in this order: %Title%, then “Title” (curly quotes), then
    # "Title" (straight quotes). No pair -> no title (the line is skipped).
    title_match = None
    for pattern in TITLE_PATTERNS:
        title_match = re.search(pattern, paper, re.DOTALL)
        if title_match:
            break

    if title_match:
        title = title_match.group(1).strip()
        title = title.strip(".,;:!?\"'()[]{}")
    else:
        title = None

    # -----------------------------
    # FIND AUTHORS
    # -----------------------------
    if title_match:
        authors = paper[:title_match.start()].strip()
    else:
        authors = None

    # -----------------------------
    # FIND JOURNAL INFO
    # -----------------------------
    if title_match:
        journal = paper[title_match.end():].strip()
    else:
        journal = None

    # -----------------------------
    # CLEAN EXTRACTED INFORMATION
    # -----------------------------
    def clean_field(value):

        if value is None:
            return None

        value = str(value).strip()

        # Remove commas ONLY from beginning/end
        value = value.strip(" ,")

        # Remove extra whitespace
        value = re.sub(r"\s+", " ", value)

        return value.strip()

    title = clean_field(title)
    authors = clean_field(authors)
    journal = clean_field(journal)

    return {
        "title": title,
        "authors": authors,
        "journal": journal,
        "year": year,
        "doi": doi_url
    }


def make_paper_id(faculty_id, title, year):

    # Normalize title
    normalized_title = title.lower().strip()
    normalized_title = re.sub(r'\s+', ' ', normalized_title)

    # Create unique key
    key = f"{faculty_id}|{normalized_title}|{year}"

    # Generate stable ID
    paper_id = hashlib.sha256(
        key.encode("utf-8")
    ).hexdigest()[:16]

    return paper_id


# The form has used both wordings for the category question.
CATEGORY_COLUMNS = ["Please choose your category", "Please select your category"]

# The publications question; matched by its start because the export
# sometimes has a line break after "format:" and sometimes a space.
PAPERS_COLUMN_START = "Please list up to 5 recent publications"


def find_category_column(df):
    for column in CATEGORY_COLUMNS:
        if column in df.columns:
            return column
    raise SystemExit(f"No category column found in {EXCEL_FILE.name}; expected one of {CATEGORY_COLUMNS}")


def find_papers_column(df):
    for column in df.columns:
        if str(column).startswith(PAPERS_COLUMN_START):
            return column
    raise SystemExit(f'No publications column found in {EXCEL_FILE.name}; expected a column starting with "{PAPERS_COLUMN_START}"')


# PATH DIRECTIONS
SCRIPT_DIR = Path(__file__).resolve().parent
EXCEL_FILE = SCRIPT_DIR.parent / "data" / "Department_of_Physics_Website_faculty_Responses.xlsx"
JSON_OUTPUT = SCRIPT_DIR.parent / "src" / "data"


# LOADING PREVIOUSLY UPDATED .json file:

PAPERS_JSON = SCRIPT_DIR.parent / "src" / "data" / "papers.json"

if os.path.exists(PAPERS_JSON):
    with open(PAPERS_JSON, "r", encoding="utf-8") as f:
        papers_data = json.load(f)
else:
    papers_data = []


# Loading data from excel sheets
df = pd.read_excel(EXCEL_FILE)

category_column = find_category_column(df)
papers_column = find_papers_column(df)
if "Name" not in df.columns:
    raise SystemExit(f"{EXCEL_FILE.name}: missing required column 'Name'")

faculty = df[
    df[category_column] == 'Faculty'
].copy()

faculty = faculty.rename(columns={
    "Name": "name",
    category_column: "category",
    papers_column: "papers",
})


faculty["id"] = (
    faculty["name"]
    .str.strip()
    .str.replace(r"\s+", "", regex=True)
    .str.lower()
)


# Per-faculty counts for the summary at the end.
summary = []

for _, row in faculty.iterrows():

    faculty_id = row["id"]
    all_papers = row["papers"]

    counts = {"id": faculty_id, "added": 0, "updated": 0, "skipped": []}
    summary.append(counts)

    # Find this faculty in existing papers.json
    faculty_record = next(
        (
            item for item in papers_data
            if item["id"] == faculty_id
        ),
        None
    )

    # If faculty does not exist in papers.json, create it
    if faculty_record is None:

        faculty_record = {
            "id": faculty_id,
            "papers": []
        }

        papers_data.append(faculty_record)

    # No papers submitted
    if pd.isna(all_papers):
        continue

    # One paper per line (wrapped numbered items joined back together)
    papers = split_into_papers(all_papers)

    for paper in papers:

        if not paper.strip():
            continue

        # Parse citation
        paper_info = get_paper_info(paper)

        # Cannot create a reliable ID without a title
        if paper_info["title"] is None:
            counts["skipped"].append(paper.strip())
            continue

        paper_id = make_paper_id(
            faculty_id,
            paper_info["title"],
            paper_info["year"]
        )

        # Add paper ID
        paper_info["paperid"] = paper_id

        # Check whether this paper already exists
        existing_paper = next(
            (
                p for p in faculty_record["papers"]
                if p["paperid"] == paper_id
            ),
            None
        )

        if existing_paper is None:

            # New paper: shown on the profile until someone sets "show": false
            paper_info["show"] = True
            faculty_record["papers"].append(paper_info)
            counts["added"] += 1

        else:

            # Existing paper: refresh its details. paper_info has no "show"
            # key, so a "show": false set by hand is kept.
            existing_paper.update(paper_info)
            counts["updated"] += 1


with open(PAPERS_JSON, "w", encoding="utf-8") as f:

    json.dump(
        papers_data,
        f,
        indent=2,
        ensure_ascii=False
    )


# --------------------------------------------------
# Summary
# --------------------------------------------------

print(f"papers.json updated: {PAPERS_JSON}")
for counts in summary:
    print(f"  {counts['id']}: {counts['added']} added, {counts['updated']} updated, {len(counts['skipped'])} skipped")
    for line in counts["skipped"]:
        print(f"      skipped (no marked title; use %Title% or “Title”): {line[:90]}")

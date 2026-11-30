from pathlib import Path
import json
import pandas as pd
import re
import os
import string
from datetime import datetime
import hashlib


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
    title_match = re.search(
        r'%(.*?)%',
        paper,
        re.DOTALL
    )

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


# PATH DIRECTIONS
SCRIPT_DIR = Path(__file__).resolve().parent
EXCEL_FILE = SCRIPT_DIR.parent / "data" / "Faculty_responses_Demo3.xlsx"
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

faculty = df[
    df["Please choose your category"] == 'Faculty'
].copy()

faculty = faculty.rename(columns={
    "Name": "name",
    "Please choose your category": "category",
    "Please list up to 5 recent publications in the following format: Authors, “Title,” Journal, Volume, Page/Article Number (Year). DOI/Link": "papers",
})


faculty["id"] = (
    faculty["name"]
    .str.strip()
    .str.replace(r"\s+", "", regex=True)
    .str.lower()
)


# papers = faculty["papers"][10]
# papers = papers.splitlines()

for _, row in faculty.iterrows():

    faculty_id = row["id"]
    all_papers = row["papers"]

    print("Faculty:", row["name"])
    print("ID:", faculty_id)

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

    # One paper per line
    papers = str(all_papers).splitlines()

    for paper in papers:

        if not paper.strip():
            continue

        # Parse citation
        paper_info = get_paper_info(paper)

        # Cannot create a reliable ID without title/year
        if paper_info["title"] is None:
            print("Skipping paper: title not found")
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

            # New paper
            faculty_record["papers"].append(paper_info)

            print("Added:", paper_info["title"])

        else:

            # Existing paper → update its information
            existing_paper.update(paper_info)

            print("Updated:", paper_info["title"])


with open(PAPERS_JSON, "w", encoding="utf-8") as f:

    json.dump(
        papers_data,
        f,
        indent=2,
        ensure_ascii=False
    )


# print(get_paper_info(papers[4]))
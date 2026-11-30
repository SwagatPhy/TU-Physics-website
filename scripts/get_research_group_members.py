"""
Group faculty by research category, from the faculty Google Form.

What it reads:
  data/Department_of_Physics_Website_faculty_Responses.xlsx
  (the "Broad Research Group(s) you belong to:" answers), and the 10
  research categories in src/content/research/*.md.

What it writes (FOR COMPARISON ONLY - nothing on the website reads it):
  src/data/research-groups-from-form.json
  { "<category slug>": ["<faculty id>", ...], ... }

What it never writes:
  - src/data/research-faculty.json: the hand-edited list that the website
    uses for "which faculty belong to which category". Edit that by hand.
  - src/data/researchGroups.json: no longer written. It is left as it is
    and no page uses it any more.

Group names in the form are matched to the website categories ignoring
capital letters, spaces and hyphens ("Nonlinear" = "Non-linear"). Names that
match no category are printed, not added as new groups.
"""

from pathlib import Path
import json
import re
import sys

import pandas as pd


SCRIPT_DIR = Path(__file__).resolve().parent
REPO = SCRIPT_DIR.parent

EXCEL_FILE = REPO / "data" / "Department_of_Physics_Website_faculty_Responses.xlsx"
RESEARCH_DIR = REPO / "src" / "content" / "research"
OUTPUT_FILE = REPO / "src" / "data" / "research-groups-from-form.json"


# The form has used both wordings for the category question.
CATEGORY_COLUMNS = ["Please choose your category", "Please select your category"]

NAME_COLUMN = "Name"
GROUPS_COLUMN = "Broad Research Group(s) you belong to:"

# Form group names that differ from the website's category name, beyond
# case/spacing/hyphens. Form name -> category slug (file name in src/content/research/).
GROUP_ALIASES = {
    "Soft Matter and Interfacial Physics": "soft-matter",  # site: "Nanoscience, Soft Matter and Interfacial Physics"
}


def simplify(text):
    """Lower-case and keep only letters and digits: 'Non-linear  Dynamics' -> 'nonlineardynamics'."""
    return re.sub(r"[^a-z0-9]", "", str(text).lower())


def read_categories():
    """Map simplified display name -> slug, from each research .md file's `specialization:` line."""
    categories = {}
    for md_file in sorted(RESEARCH_DIR.glob("*.md")):
        match = re.search(r'^specialization:\s*"(.+)"\s*$', md_file.read_text(encoding="utf-8"), re.MULTILINE)
        if match:
            categories[simplify(match.group(1))] = md_file.stem
    return categories


def find_category_column(df):
    for column in CATEGORY_COLUMNS:
        if column in df.columns:
            return column
    raise SystemExit(f"No category column found in {EXCEL_FILE.name}; expected one of {CATEGORY_COLUMNS}")


def check_required_columns(df):
    missing = [column for column in [NAME_COLUMN, GROUPS_COLUMN] if column not in df.columns]
    if missing:
        raise SystemExit(f"{EXCEL_FILE.name}: missing required columns: {missing}")


def faculty_id(name):
    """Same id as get_json_teaching_nonteaching.py: 'JUGAL LAHKAR' -> 'jugallahkar'."""
    return re.sub(r"\s+", "", str(name).strip().title()).lower()


# --------------------------------------------------
# Read the form
# --------------------------------------------------

df = pd.read_excel(EXCEL_FILE)
category_column = find_category_column(df)
check_required_columns(df)

faculty = df[df[category_column] == "Faculty"]

categories = read_categories()
alias_slugs = {simplify(name): slug for name, slug in GROUP_ALIASES.items()}

# Start every category with an empty list (sorted by slug).
groups = {slug: [] for slug in sorted(set(categories.values()))}
unmatched = {}

for _, row in faculty.iterrows():
    if pd.isna(row[NAME_COLUMN]) or pd.isna(row[GROUPS_COLUMN]):
        continue

    person = faculty_id(row[NAME_COLUMN])

    for group_name in str(row[GROUPS_COLUMN]).split(","):
        group_name = group_name.strip()
        if not group_name:
            continue

        key = simplify(group_name)
        slug = categories.get(key) or alias_slugs.get(key)

        if slug is None:
            unmatched.setdefault(group_name, []).append(person)
        elif person not in groups[slug]:
            groups[slug].append(person)


# --------------------------------------------------
# Write the comparison file and report
# --------------------------------------------------

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(groups, f, indent=2, ensure_ascii=False)
    f.write("\n")

print(f"JSON created: {OUTPUT_FILE} (for comparison only; the website uses src/data/research-faculty.json)")
print(f"Faculty in the form: {len(faculty)}")

if unmatched:
    print("Group names in the form that match no website category (not included):")
    for group_name, people in unmatched.items():
        print(f"  - {group_name!r}: {', '.join(people)}")

sys.exit(0)

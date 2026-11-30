from pathlib import Path
import json
import pandas as pd
from collections import defaultdict


# --------------------------------------------------
# Paths
# --------------------------------------------------

SCRIPT_DIR = Path(__file__).resolve().parent
#print(SCRIPT_DIR.parent)

EXCEL_FILE = SCRIPT_DIR.parent / "data" / "Faculty_responses_Demo3.xlsx"

JSON_OUTPUT = SCRIPT_DIR.parent / "src" / "data"

# --------------------------------------------------
# Read Excel
# --------------------------------------------------

df = pd.read_excel(EXCEL_FILE)

people = df[df["Please choose your category"] == 'Faculty'].copy()

# --------------------------------------------------
# Remove unnecessary columns
# --------------------------------------------------

people = people.drop(
    columns=["Timestamp"],
    errors="ignore"
)

# --------------------------------------------------
# Remove columns that are completely empty
# for Fauclty
# --------------------------------------------------
people = people.dropna(
    axis=1,
    how="all"
)

# --------------------------------------------------
# Rename columns
# --------------------------------------------------

people =  people.rename(columns={
    "Name": "name",
    "Please choose your category": "category",
    "Email ID 2": "email",
    "Research Area (Please use keywords only)": "researchArea",
    "Broad Research Group(s) you belong to:":"researchGroup",
    "Google Scholar": "googleScholarID",
    "LinkedIn": "linkedin",
    "Personal Website (if any)": "personalWebsite",
    "Photo (Please upload a recent front facing photo with a solid background)": "photoLink",
    "Courses you are currently teaching (Course Code: Course Name)":"courses",
    "Designation 2":"designation",
    "Cabin Number 2":"cabin_no",
    "Please add a short bio":"bio",
    "Official Telephone Number 2":"teleno",
})

#print(people["researchGroup"])
people["name"] = people["name"].str.title()
people["id"] = (
        people["name"]
        .str.strip()
        .str.replace(r"\s+", "", regex=True)
        .str.lower()
    )

people["researchGroup"] = people["researchGroup"].fillna("")
people = people.astype(object).where(
        pd.notna(people),
        None
    )

research_groups = defaultdict(list)

for _, row in people.iterrows():

    groups = [
        group.strip()
        for group in str(row["researchGroup"]).split(",")
        if group.strip()
    ]

    person = row.to_dict()

    for group in groups:
        research_groups[group].append(person)

research_groups = dict(research_groups)
#print(research_groups)


OUTPUT_FILE = JSON_OUTPUT / "researchGroups.json"

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(
        research_groups,
        f,
        indent=2,
        ensure_ascii=False
    )
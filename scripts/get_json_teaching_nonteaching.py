from pathlib import Path
import json
import pandas as pd
import re

# --------------------------------------------------
# Defining a function to make a nested dictionary for "courses"
# --------------------------------------------------


def parse_courses(value):
    if pd.isna(value) or str(value).strip() == "":
        return []

    courses = []

    for item in str(value).split(","):
        item = item.strip()

        if ":" in item:
            code, title = item.split(":", 1)

            courses.append({
                "code": code.strip(),
                "title": title.strip()
            })

    return courses

# --------------------------------------------------
# Defining a function to make a nested dictionary
# for "recognition"
# --------------------------------------------------


def parse_recognition(value):
    if pd.isna(value) or str(value).strip() == "":
        return []

    recognitions = []

    for item in str(value).splitlines():
        item = item.strip()

        if not item:
            continue

        # Remove numbering such as:
        # 1.   2.   3)   a.   b)

        item = re.sub(
            r"^\s*(?:\d+[.)]|[A-Za-z][.)])\s*",
            "",
            item
        ).strip()

        recognitions.append({
            "recognitionid": f"recognition-{len(recognitions) + 1}",
            "text": item
        })

    return recognitions

def parse_orcid(value):
    if pd.isna(value) or str(value).strip() == "":
        return None

    value = str(value).strip()

    # Remove the ORCID URL prefix if already present
    value = re.sub(
        r"^https?://orcid\.org/",
        "",
        value,
        flags=re.IGNORECASE
    ).strip()

    # Store the complete ORCID link
    return f"https://orcid.org/{value}"


# The form has used both wordings for the category question.
CATEGORY_COLUMNS = ["Please choose your category", "Please select your category"]


def find_category_column(df):
    for column in CATEGORY_COLUMNS:
        if column in df.columns:
            return column
    raise SystemExit(f"No category column found in {EXCEL_FILE.name}; expected one of {CATEGORY_COLUMNS}")
# --------------------------------------------------
# Paths
# --------------------------------------------------

SCRIPT_DIR = Path(__file__).resolve().parent
#print(SCRIPT_DIR.parent)

EXCEL_FILE = SCRIPT_DIR.parent / "data" / "Department_of_Physics_Website_faculty_Responses.xlsx"

JSON_OUTPUT = SCRIPT_DIR.parent / "src" / "data"


# --------------------------------------------------
# Read Excel
# --------------------------------------------------

df = pd.read_excel(EXCEL_FILE)

category_column = find_category_column(df)
catagories = df[category_column].unique()
#print(df["Courses you are currently teaching (Course Code: Course Name)"])

# --------------------------------------------------
# Select Teaching
# --------------------------------------------------
for catagory in catagories:
    people = df[df[category_column] == catagory].copy()
    people = people.rename(columns={category_column: "category"})


# --------------------------------------------------
# Remove unnecessary columns
# --------------------------------------------------
    people = people.drop(
        columns=["Timestamp"],
        errors="ignore"
    )


# --------------------------------------------------
# Remove columns that are completely empty
# for all Ppeople
# --------------------------------------------------
    people =people.dropna(
        axis=1,
        how="all"
    )


# --------------------------------------------------
# Rename columns
# --------------------------------------------------
    if catagory == 'Faculty':
        people =  people.rename(columns={
            "Name": "name",
            "Email ID": "email",
            "Research Area (Please use keywords only)": "researchArea",
            "Broad Research Group(s) you belong to:":"researchGroups",
            "Google Scholar": "googleScholarID",
            "LinkedIn": "linkedin",
            "Personal Website (if any)": "personalWebsite",
            "Photo (Please upload a recent front facing photo with a solid background)": "photoLink",
            "Courses you are currently teaching (Course Code: Course Name)":"courses",
            "Designation":"designation",
            "Please add a short bio":"bio",
            "Official Telephone Number":"teleno",
            "Cabin Number":"cabin_no",
            "Awards and Recognition":"recognition",
            "Please upload your latest CV":"cv",
            "Orcid ID" : "orcid",
        })
        people["courses"] = people["courses"].apply(parse_courses)
        people["recognition"] = people["recognition"].apply(parse_recognition)
    elif catagory == 'Non Teaching Staff':
        people =  people.rename(columns={
            "Name 2": "name",
            "Designation 2":"designation",
            "Photo (Please upload a recent front facing photo with a solid background) 2":"photolink",
            "Email ID": "email",
            "Official Telephone Number 2":"teleno",
            "Cabin Number 2":"cabin_no",
            "Please mention the current courses/labs you are teaching (Course Code: Course Name)":"lab_name",
        })

# --------------------------------------------------
# Create photo filenames
# --------------------------------------------------
    people["name"] = people["name"].str.title()
    if catagory == 'Faculty':
        people["orcid"] = people["orcid"].apply(parse_orcid)
    people["cabin_no"] = (people["cabin_no"].apply(lambda x: str(int(x)).zfill(3) if pd.notna(x) else x))
    people["photo_jpg"] = (
        people["name"]
        .fillna("")
        .astype(str)
        .str.strip()
        .str.replace(r"\s+", "_", regex=True)
        .replace("", pd.NA)
        .add(".jpg")
    )
    people["photo_jpeg"] = (
        people["name"]
        .fillna("")
        .astype(str)
        .str.strip()
        .str.replace(r"\s+", "_", regex=True)
        .replace("", pd.NA)
        .add(".jpeg")
    )
    people["id"] = (
        people["name"]
        .str.strip()
        .str.replace(r"\s+", "", regex=True)
        .str.lower()
    )
    


# --------------------------------------------------
# Convert missing values to None
# This produces JSON null instead of NaN
# --------------------------------------------------

    people = people.astype(object).where(
        pd.notna(people),
        None
    )



# --------------------------------------------------
# Convert DataFrame to list of dictionaries
# --------------------------------------------------

    people_data = people.to_dict(
        orient="records"
    )


# --------------------------------------------------
# Create output directory if necessary
# --------------------------------------------------

    JSON_OUTPUT.mkdir(
        parents=True,
        exist_ok=True
    )


# --------------------------------------------------
# Write JSON
# --------------------------------------------------

    OUTPUT_FILE = JSON_OUTPUT / (catagory+"-demo.json")

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as f:

        json.dump(
            people_data,
            f,
            indent=2,
            ensure_ascii=False
        )


    print(f"JSON created: {OUTPUT_FILE}")
    print(f"Number of {catagory}: {len(people_data)}")
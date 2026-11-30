from pathlib import Path
import json
import sys
import pandas as pd


# Remove academic/professional prefixes from names
def clean_name(name):
    if pd.isna(name):
        return name

    prefixes = ["prof.","Prof.","Prof","Dr.","Dr","Mr.","Mr","Mrs.","Mrs","Ms.","Ms"]

    name = str(name).strip()

    for prefix in prefixes:
        if name.lower().startswith(prefix.lower() + " "):
            name = name[len(prefix):].strip()
            break

    return name


# Clean laboratory names
def clean_lab_name(lab_name):
    if pd.isna(lab_name):
        return lab_name

    lab_name = str(lab_name).strip()

    # If Laboratory is already at the beginning,
    # leave the name unchanged
    if lab_name.lower().startswith("laboratory"):
        return lab_name

    # If Lab is at the end, remove it
    lab_name = pd.Series([lab_name]).str.replace(
        r"\s+lab\s*$",
        "",
        regex=True,
        case=False
    ).iloc[0].strip()

    # If Laboratory is at the end, remove it
    lab_name = pd.Series([lab_name]).str.replace(
        r"\s+laboratory\s*$",
        "",
        regex=True,
        case=False
    ).iloc[0].strip()

    # Add Laboratory at the end
    lab_name = lab_name + " Laboratory"

    return lab_name


# The form has used both wordings for the category question.
CATEGORY_COLUMNS = ["Please choose your category", "Please select your category"]


def find_category_column(df):
    for column in CATEGORY_COLUMNS:
        if column in df.columns:
            return column
    raise SystemExit(f"No category column found in {EXCEL_FILE.name}; expected one of {CATEGORY_COLUMNS}")


# Categories this script turns into JSON ("<category>.json").
# Faculty and staff rows are handled by get_json_teaching_nonteaching.py.
SCHOLAR_CATEGORIES = ["PhD Student", "Alumni"]


# --------------------------------------------------
# Paths
# --------------------------------------------------

SCRIPT_DIR = Path(__file__).resolve().parent
#print(SCRIPT_DIR.parent)

EXCEL_FILE = SCRIPT_DIR.parent / "data" / "Department_of_Physics_Website_students_Responses.xlsx"

JSON_OUTPUT = SCRIPT_DIR.parent / "src" / "data"


# --------------------------------------------------
# Read Excel
# --------------------------------------------------

df = pd.read_excel(EXCEL_FILE)
#print(df)

category_column = find_category_column(df)
found = df[category_column].dropna().unique()
catagories = [c for c in SCHOLAR_CATEGORIES if c in found]

skipped = [c for c in found if c not in SCHOLAR_CATEGORIES]
if skipped:
    print(f"Skipping rows not handled by this script: {', '.join(map(str, skipped))}")

# Don't overwrite the existing JSON with empty output.
if not catagories:
    print(f"No PhD Student or Alumni rows found in {EXCEL_FILE.name}; existing JSON left unchanged")
    sys.exit(0)

# --------------------------------------------------
# Select PhD people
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
# for that particular catagory
# --------------------------------------------------

    people = people.dropna(
        axis=1,
        how="all"
    )


# --------------------------------------------------
# Rename columns
# --------------------------------------------------
    if catagory == 'PhD Student':
        people = people.rename(columns={
            "Name 2": "name",
            "Email ID2": "email",
            "Name of the Supervisor2": "supervisor",
            "Research Area (Please use keywords only)": "researchArea",
            "Name of your lab": "lab_name",
            "Additionally, mention the name of your group if your lab has multiple research groups": "division",
            "Google Scholar 2": "googleScholarID",
            "LinkedIn 2": "linkedin",
            "Lab Website (if any)": "labWebsite",
            "Photo (Please upload a recent front facing photo with a solid background) 2": "photoLink"
        })

        # Clean laboratory names
        people["lab_name"] = people["lab_name"].apply(clean_lab_name)

    elif catagory == 'Alumni':
        people = people.rename(columns={
            "Name": "name",
            "Email ID": "email",
            "Current Affiliation": "curr_affiliation",
            "Current Designation": "curr_designation",
            "Year of PhD completion": "year_completion",
            "Name of the supervisor": "supervisor",
            "Photo (Please upload a recent front facing photo with a solid background)":"photolink",
            "Google Scholar": "googleScholarID",
            "LinkedIn": "linkedin",
            "Awards and Recognitions (if any)": "awards_recognition",
            "Anything else you'd like to add":"feedback",
        })


# --------------------------------------------------
# Create photo filenames
# --------------------------------------------------
    people["name"] = people["name"].str.title()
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
# Clean the prefixes:
# --------------------------------------------------

    people["supervisor"] = people["supervisor"].apply(clean_name)


    people["id_supervisor"] = (
        people["supervisor"]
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

    scholar_data = people.to_dict(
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

    OUTPUT_FILE = JSON_OUTPUT / (catagory+".json")

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as f:

        json.dump(
            scholar_data,
            f,
            indent=2,
            ensure_ascii=False
        )


    print(f"JSON created: {OUTPUT_FILE}")
    print(f"Number of {catagory}: {len(scholar_data)}")

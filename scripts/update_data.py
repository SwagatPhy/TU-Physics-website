import subprocess
import sys

scripts = [
    "scripts/get_json_scholar_alumni.py",
    "scripts/get_json_teaching_nonteaching.py",
    "scripts/get_research_group_members.py",
    "scripts/get_papers.py",
]

for script in scripts:
    print(f"\nRunning {script}...")
    
    result = subprocess.run(
        [sys.executable, script],
        check=True
    )

print("\nAll JSON files updated successfully.")
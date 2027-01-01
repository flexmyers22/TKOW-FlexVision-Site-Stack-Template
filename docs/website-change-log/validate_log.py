"""Validate the website change register's structure; does not execute or deploy anything."""
import csv
import datetime
import re
import sys
from pathlib import Path

FIELDS = "log_version log_entry_id change_id recorded_date_et commit_timestamp_utc site_url route revision category change_title change_summary implementation_status validation_status deployment_status priority repository branch commit_sha source_url files_or_scope next_action owner notes".split()

def validate(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != FIELDS:
            raise ValueError("CSV header differs from 23-column schema")
        seen = set()
        count = 0
        for row in reader:
            count += 1
            if None in row or any(value is None for value in row.values()):
                raise ValueError(f"Malformed row {count}")
            version, entry = row["log_version"], row["log_entry_id"]
            if not re.fullmatch(r"[1-9]\d*\.\d{2}", version):
                raise ValueError(f"Invalid version on row {count}")
            if not re.fullmatch(re.escape(version) + r"\.\d{3}", entry) or entry in seen or entry.endswith(".000"):
                raise ValueError(f"Invalid or duplicate entry on row {count}")
            seen.add(entry)
            if not re.fullmatch(r"FV-WEB-[0-9]{3,}", row["change_id"]):
                raise ValueError(f"Invalid change ID: {entry}")
            datetime.date.fromisoformat(row["recorded_date_et"])
            if row["commit_timestamp_utc"]:
                if not row["commit_timestamp_utc"].endswith("Z"):
                    raise ValueError(f"Commit time must be UTC: {entry}")
                datetime.datetime.fromisoformat(row["commit_timestamp_utc"].replace("Z", "+00:00"))
            if row["commit_sha"] and not re.fullmatch(r"[a-f0-9]{40}", row["commit_sha"]):
                raise ValueError(f"Invalid SHA: {entry}")
            if row["priority"] not in {"High", "Medium", "Low"}:
                raise ValueError(f"Invalid priority: {entry}")
            if any(value.lstrip().startswith(("=", "+", "-", "@")) or value.startswith(("\t", "\r", "\n")) for value in row.values()):
                raise ValueError(f"Potential spreadsheet formula: {entry}")
            if not row["change_title"] or not row["deployment_status"] or not row["validation_status"]:
                raise ValueError(f"Missing status or title: {entry}")
        if not count:
            raise ValueError("No log records")
        return count

if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("FlexVision_Website_Change_Log_RevA.csv")
    print(f"PASS: {validate(path)} records, {len(FIELDS)} columns")

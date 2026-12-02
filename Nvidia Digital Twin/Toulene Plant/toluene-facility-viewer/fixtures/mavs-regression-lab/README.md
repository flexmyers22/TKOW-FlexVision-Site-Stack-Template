# Flex-Vision MAVS Regression Lab

A private static web workspace for recording MAVS API compatibility, vehicle and terrain regressions, camera tracing, navigation, evidence, and proposed local integration work.

## Open locally

Open `dist/index.html` in a modern browser. Records are stored in that browser's local storage. Use the in-app JSON export to back up or transfer records.

## Scope and evidence

The initial five-case regression matrix is proposed. The MAVS repository URL and `UpdateMavsVehicle` API name are user references; API existence, signature, commit, vehicle/sensor settings, and snow/ice parameters remain unverified until sourced from a pinned checkout. The app does not assume a MAVS runtime, Python environment, Cursor project, or database is installed.

## Files

- `dist/index.html` — application UI and browser-local record/export logic.
- `.openai/hosting.json` — Sites static hosting manifest.
- `.git` is intentionally excluded from this ZIP.

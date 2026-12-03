# Post Build Reports

Session and milestone records written **after** a viewer, site, or package change is implemented. Each report states what shipped, evidence status, open Unknowns, and the next gate.

## Naming

`FlexVision_<Subject>_Post_Build_Report_<YYYY-MM-DD>_RevA.md`

Bump revision letter only when the same date/subject is corrected.

## Folder map

| Path | Role |
|------|------|
| `.data/engineering-docs/Post Build Reports/` | Engineering Docs board (canonical uploads) |
| `toluene-facility-viewer/docs/post-build-reports/` | Viewer-side copies tied to live code |
| `TKOW_Engineering_AI_Chat_RevA/02_Architecture/` | Architecture-linked PRDs and related notes |
| `.data/engineering-docs/Architecture/` | Filed architecture PRD packages |

## Rules

- Do not invent surveyed dimensions, live weather, or financials.
- Use Proposed / Pending / Unknown / Verified for evidence.
- Link the governing PRD revision (environment work: Environment Area PRD Rev B).
- List exact files changed when known.
- Keep one report per build session or milestone gate (B1–B6, M1–M5).

## Reports

Add dated reports in this folder as builds complete.

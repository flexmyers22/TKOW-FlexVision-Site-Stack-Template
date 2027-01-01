# Flex-Vision website change register — Product Requirements Document
**Log baseline:** 1.01 | **Date:** 2027-01-01 (ET) | **Status:** PRD proposed; CSV baseline established | **Website:** https://www.flexvision.pro/

## 1. Objective
Maintain an auditable, versioned record of Flex-Vision website development from design and IDE work through GitHub review, validation and deployment. The master CSV supports Microsoft Excel and future admin reporting. Do not conflate a committed source change with a deployed or verified live release.

## 2. Scope and users
- Jaylin Myers / authorized project owner: establishes log batches, reviews scope, and approves release.
- Developer: records affected routes, source changes, GitHub references, status and tests.
- Reviewer: verifies evidence and marks approval or requests correction.
- Future admin portal: authorized read/filter/export and review workflows. No portal, database, automation or hosting integration is implemented by this documentation commit.

Coverage: homepage, AI Chat, Admin Portal, Engineering Library, Plant Viewer, digital twins, payment architecture and OS modules. Only AI Chat Rev F is represented by verified repository evidence in baseline 1.01. Other modules are future log subjects.

## 3. Version and identity conventions
Log versions are **strings**, not floating-point numbers or calendar dates. Batch 1.01 is the initial development log; 1.02 is the next planned batch. Increment the two-digit minor counter (1.09 → 1.10). A major architecture release may use 2.00 with owner approval. After 1.99, start a new major version by approval rather than silently rolling over. Entry identifiers use `<log_version>.<three-digit sequence>`, for example 1.01.001. Stable change IDs use FV-WEB-001, FV-WEB-002, etc. and never change or get reused. A follow-up about an existing change gets a new entry identifier in the next batch and reuses the stable change ID. Do not rewrite closed history; add a follow-up with explanation and evidence. The underlying component revision (such as Rev F) is independent of the log version. Keep old releases traceable even after rollback.

## 4. Data contract
Canonical file: `FlexVision_Website_Change_Log_RevA.csv` adjacent to this PRD. UTF-8 with BOM, comma-separated, quoted where required, one logical row per recorded event, header present. Preserve identifiers as text when importing into Excel (Data → From Text/CSV; set log_version and log_entry_id to Text before load). Do not format 1.10 as 1.1. Dates recorded in ET, commit times ISO-8601 UTC. Empty or TBD indicates an unknown value; never invent sources, owners or timestamps.

| Field | Meaning |
|---|---|
| log_version | Batch identifier |
| log_entry_id | Globally unique event identifier |
| change_id | Stable change/work-item identifier |
| recorded_date_et | Date event recorded, America/New_York |
| commit_timestamp_utc | Timestamp of referenced source commit, not a deployment time |
| site_url / route | Website and relative route |
| revision / category | Component revision and work classification |
| change_title / change_summary | Concise change and purpose |
| implementation_status | Proposed, Pending, In progress, Committed, Reverted or Blocked |
| validation_status | Evidence-supported result or explicit pending state |
| deployment_status | Distinct release status; never infer from commit |
| priority | High, Medium, Low |
| repository / branch / commit_sha / source_url | Verified GitHub source reference when available; blank for unknown |
| files_or_scope | Affected paths or planned work scope |
| next_action / owner / notes | Follow-up, assigned owner or TBD, and qualifications |

Existing 1.01 pending release rows reference the Rev F candidate commit for context only; they do not claim those release steps were committed or executed. New automation should keep event timestamps and source commit timestamps distinct. Future schema changes require a documented migration; retain compatibility with baseline CSV consumers.

## 5. Functional requirements for future admin UI
- FR-01: List changes with log version, entry ID, title, route, revision, status and date. Search and filter by route, category, version, status and priority.
- FR-02: Create a draft event; assign the next unique entry ID transactionally on a trusted server; avoid collisions with concurrent writers.
- FR-03: Derive repository URLs and validate commits against an authorized repository. Display exact commit SHA and verification status. Do not treat model predictions as source evidence.
- FR-04: Record unit-test counts, build outcomes, browser checks, reviewer decision and separate deployment evidence (environment, deployment ID, timestamp and URL) as future structured fields or linked evidence. Unknown stays TBD.
- FR-05: Export the current view and full history as UTF-8 CSV preserving text identifiers. Sanitize spreadsheet-formula-like cells on export; never store credentials, private user content or secrets in the public repository.
- FR-06: Role-based access: authenticated readers see permitted records; authorized developers append; release approval restricted to designated reviewers/owner. Enforce server-side checks, not UI controls alone.
- FR-07: Maintain immutable event history and author/time provenance; record rollbacks and corrections as explicit events. Prevent edits to closed records without an auditable correction event.
- FR-08: Provide a report view summarizing change count, committed, pending validation, blocked and deployment status by version and route. No claims of live functionality without evidence.

## 6. Release workflow
1. Create or append a log entry, PRD acceptance criteria and affected scope.
2. Implement work in a review branch from the verified base; run tests and record outputs.
3. Link the exact source commit. Review branch changes and open PR if approved.
4. Run full build, authenticated browser regression, security review and rollback planning. Record actual results and blockers.
5. Approve merge and hosting deployment through existing controls. Record environment, hosting deployment ID/timestamp and live verification.
6. Close the event only when evidence supports the claimed state; append subsequent updates rather than deleting historical records.

## 7. Acceptance criteria
| ID | Criterion | Current state |
|---|---|---|
| AC-01 | Baseline contains all eight original entries, unique event IDs 1.01.001–1.01.008 and 23 columns | Verified by CSV validator |
| AC-02 | Log version and entry IDs preserved as strings; GitHub references unchanged | Verified by CSV validator and source review |
| AC-03 | Pending build and deployment remain separate from committed implementation | Verified in baseline CSV |
| AC-04 | Repository stores PRD, CSV, and structure validator; review branch remains separate from main | Verify after commit |
| AC-05 | Admin report UI filters and exports, with role enforcement and append history | Proposed; not implemented |
| AC-06 | Full Next.js build, browser regression and live release verification complete | Pending |
| AC-07 | Future automation can create append events safely, with deduplication and evidence links | Proposed; requires server design and tests |

## 8. Initial backlog
P0: Confirm PRD, run validator, review branch, build and browser test. P1: Decide server persistence and auth policy, design API and migration, implement admin report filters/download. P2: Add GitHub/hosting read-only event ingestion using authenticated server-side credentials, dedupe by source event ID, and queue review. Automatic production merge/deploy remains excluded unless separately authorized.

## 9. IDE instructions
From an authorized checkout of the review branch:
```text
python docs/website-change-log/validate_log.py
pnpm install
pnpm build
```
Open the adjacent CSV in Excel using text-column import. Use the current site repository and its existing auth and hosting workflow; do not add secrets to CSV or Git. The validator checks the local file structure and identifiers, not actual GitHub permissions, hosting deployment or physical hardware.

## 10. Source evidence
- Rev F candidate commit: https://github.com/flexmyers22/TKOW-FlexVision-Site-Stack-Template/commit/e4b29346b84a837aa48f7cd692b00cc32cf42f09
- Source branch: https://github.com/flexmyers22/TKOW-FlexVision-Site-Stack-Template/tree/flexvision/ai-chat-command-icons-rev-f
- Baseline CSV and previously reported 6/6 local unit test results. No full site build or deployment verified.

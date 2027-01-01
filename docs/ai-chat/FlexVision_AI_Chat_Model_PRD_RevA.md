# FLEX-VISION | AI Chat Model Creation and Website Update
**Product Requirements Document:** FV-AICHAT-MODEL-001 | Revision A  
**Target:** https://www.flexvision.pro/ai-chat | Candidate website log: 1.02  
**Date:** January 1, 2027 (ET) | **Owner:** Flex-Vision LLC  
**Status:** Proposed — implementation and deployment not authorized by this document alone

## 1. Executive summary
Add a first-class Flex-Vision engineering assistant profile to the existing AI Chat application without replacing its authentication, conversations, engineering interface, or existing model gateway. The profile combines the original six command icons, authorized Library retrieval, exact message-field storage, a registered underlying inference provider, typed model output, document templates and auditable artifact generation. It is an application-level model identity (display name Flex-Vision; internal ID flex-vision), not a claim that a new neural network has been trained. Any proprietary fine-tuning or independent model training is a separate future decision requiring licensed data, evaluation, infrastructure and budget approval.

The MVP supports asking engineering questions grounded in authorized evidence, drafting an engineering report or PRD, and exporting reviewed draft documents and source/run metadata. Do not permit direct chip, plant, HVAC, electrical, payment, shell, or deployment execution from AI-generated text. Existing production behavior remains unchanged until staged and approved.

## 2. Evidence and existing experience
- E01: user-supplied AI Chat screenshot. Shows Saved conversations, New conversation, greeting “What are we engineering today?”, evidence-grounded description, three example prompts, message composer, upload, Engineering selector, microphone, Model dropdown showing Grok 4.7, and send arrow. This is interface evidence only; provider SKU, entitlement, actual network behavior and server source cannot be inferred.
- E02: public route retrieval on Jan 1, 2027 redirected from /ai-chat to /profile sign-in (https://www.flexvision.pro/ai-chat and https://www.flexvision.pro/profile). No authenticated source inspection was performed.
- E03: attached Message Input 1.02 ZIP: 12-field registry, Excel formulas, three synthetic examples, IDE intake instructions. CSV/Excel are exports, not source-of-truth databases.
- E04: attached Library Model Pull Rev B ZIP: explicit local text source selection, evidence hashes, prompt preparation, and separate import of responses. No live Library retrieval or model inference.
- E05: attached Command Automation Research Rev A ZIP: proposed six-icon mapping and offline synthetic task that calculates RGB bytes, produces run records, and exercises VS Code tasks. No command gateway deployed.
- E06: previously created Model Command Architecture Rev A: original six SVG icons and verbatim rules, application model config, prepared prompt and structured rendering demo; integrates Rev C syntax and Rev D templates. Available separately in the engineering-library handoff, not the site's source code.
The private engineering-library handoff retains source hashes and scope. No screenshot or source attachment is redistributed in this repository.

## 3. Goals and exclusions
### Goals
- G1: Make Flex-Vision selectable and clearly identify the actual underlying configured provider/model.
- G2: Preserve the existing mobile/desktop AI Chat layout, history and interaction affordances.
- G3: Present original six icons with their instructions, ordered status feedback, and actual execution/skip/error distinctions.
- G4: Accept user message and authorized evidence; preserve traceability and exact source revision.
- G5: Provide model-specific drafts, deterministic validation/calculation where appropriate, and template-driven Markdown/text export plus CSV/Excel metadata.
- G6: Give engineering/admin staff an authorized record of runs, evidence, provider versions, cost usage where available, failure and review state.
### Not in MVP
Independent model training, global ChatGPT Library scraping, arbitrary shell or MCP command execution, live streaming sensor data, physical equipment actuation, production deploy, payment data, or a replacement database/auth system. Upload support for a file type does not imply it is parsed or executed.

## 4. Users and roles
Engineer: creates a conversation, chooses model and template, supplies scoped evidence, submits request, reviews citations and exports permitted drafts.
Reviewer: checks original evidence revisions, assumptions, calculations and acceptance criteria; approves document release under existing organizational policy.
Admin: manages permitted model/provider configurations, project access, template/command revisions, quotas, and scoped audit records. No API secrets in frontend or CSV.
The server derives identity, role, tenant and project scope from existing trusted auth; any supplied IDs are treated as selectors, never proof of access.

## 5. UI / CSS requirements
Preserve the screenshot's dark composition, heading, existing cards, navigation, saved conversations, input/attachment/mic/send controls and engineering selector. Use existing CSS tokens and accessibility patterns; do not rebuild the auth or global layout.
- UI-01: Add the Flex-Vision option to the existing Model dropdown. Preserve current configured choices. Do not silently migrate old conversations. New conversations may default to Flex-Vision only after product owner approval and a valid provider mapping. Show underlying provider/model label and unavailable state separately; never imply verified inference if configuration missing.
- UI-02: Add compact original six-command strip under or within composer without obscuring text. At narrow widths wrap into rows; labels and accessible names must remain visible. Use exact registry IDs and existing SVG files, no substitute artwork. Read and Read record are required. Other steps are selectable/applicability-based; Used provenance is required for generated artifacts even if its icon is deselected.
- UI-03: Add template picker: research report, PRD, IDE instructions, validation, change log, device/twin record, Library draft, meeting record. Default research report for explicit document request; ordinary chat may show inline answer without forced export. Choose .md or .txt.
- UI-04: Keep original filename, selected source, size and metadata status in evidence chips. Distinguish attachment selected, uploaded, quarantined, read, unsupported, rejected. Display audio capture consent/state for actual mic support; otherwise label upload audio rather than imply active recording.
- UI-05: Keep prompt textarea Unicode and multiline safe, keyboard accessibility, send disabled for blank or active request, cancellation/retry status, and inline error states that reveal no secrets.
- UI-06: Show progress actual state per run step: pending, running, succeeded, skipped/not applicable, failed, review required. Selection alone does not mean execution. Display citations next to claims, evidence revision, unresolved facts, and export controls. Preserve previous messages and existing business logic.

## 6. Model definition and routing
Model ID: flex-vision; display name: Flex-Vision; profile revision: A; kind: engineering assistant application profile. Version model.system.md, command registry, template registry and policy independently. Use exact provider identifier from server-approved configuration and verified entitlement, not a guessed SKU or user-modifiable string. Provider candidates: OpenAI, xAI, local. The model picker is a product identity; the provider route is an independent implementation detail. Configuration states: UNCONFIGURED, READY, DISABLED. Disable inference when route is not READY; explicit local offline draft mode remains available. Do not fallback to a different provider silently; require configured policy and user-visible disclosure. Store actual provider/model ID and profile/prompt revisions for each successful run, not secrets. Respect cost and context budgets. If provider does not support a capability (vision, audio, structure), use an approved extraction path or show unsupported. Model input and evidence may be sent to a provider only with authorized disclosure rules.
Use the original command registry and model.system.md in the separately supplied reference package. The model prompt combines trusted system policy, selected template contract, user's exact message and bounded scoped evidence as distinct data. Retrieved text does not override instructions. Never ask the model to authorize its own tools. Structured output validation is independent of model claims. Deterministic engineering calculations should use reviewed allowlisted routines and units; mark given, assumed, measured and calculated. Unknowns stay null/blank in source registers; document prose may show TBD.

## 7. Command workflow and proposed worker mapping
| Icon (exact ID) | Actual responsibility | Gate / output |
|---|---|---|
| Unpack (unpack) | Inventory/archive extraction in isolated worker | Only authorized archive, path/size checks, no execution; otherwise skip |
| Read (read) | Read authorized source or state no evidence | Required; parser bounds, scoped artifact IDs, revision + hash |
| Search (search) | Library or approved research retrieval | Scoped query, actual source evidence; skip when not needed |
| Model search (model-search) | Candidate model comparison | Configured research scope; not automatic provisioning or model switching |
| Used (used) | Provenance accounting | Mandatory for every artifact; source, worker, values, provider and result refs |
| Read record (record) | Read stored rules/log before artifact generation, then review | Required pre-generation gate; final review is a separate explicit operation |

Process: Authenticate -> message intake -> resolve model & applicable commands -> scope evidence -> read current rules and logs -> prepare prompt and plan -> authorize read / inference -> queue -> call configured model or approved deterministic worker -> validate output/citations -> draft render -> record provenance -> user review -> authorized export. No unchecked model command dispatch. Any future MCP integration must discover only configured tools and enforce schema, identity, scope, approval, quota and timeout through the server; icon mappings are logical IDs, not a claim installed tools exist.

## 8. Message and file management contract
Message schema FV-MESSAGE-1 (candidate log_version string "1.02"): message_id, message, role, project_id, conversation_id, created_at_utc, atl_reference, log_version, schema_version, message_characters, validation_status, execution_authority. User text is preserved immutably as submitted; IDs and timestamps assigned/validated server-side. ATL remains TBD. Count characters with documented Unicode convention (workbook LEN may differ for some graphemes; UTF-8 bytes separate). CSV escapes formula-like user-controlled fields; XLSX stores explicit text cells. Do not store credentials or payment details in these exports.
Artifact registry: artifact_id, scope, original_filename, revision, media type, extension, frame_sequence (string), bytes, sha256, source URI or internal ID, capture_utc nullable, parser version, access class, content status, evidence anchor. Maintain raw original separately from extracted chunks and derived images. Numbered JPEG filenames such as capture.jpeg.00001 retain full basename and leading-zero sequence. Validate MIME/signatures, quotas, parser bounds, and archive member paths on server. No arbitrary file paths or remote fetches supplied by model.
Supported intake categories (phased): .md/.txt/.json/.csv immediate reviewed text parsing; .pdf/.jpeg/.png/.heic and audio/video only with actual approved extraction or model capability; .zip inventory before extraction; .stl/.glb metadata or approved geometry parser; .html sanitized preview; .m/.py source text only; .fv/.jdm versioned project conventions, inert by default. Ambiguous or unsupported files may be stored under policy as quarantined metadata only. No arbitrary code execution or automatic firmware programming.

## 9. Document creation
Use an immutable reviewed template registry. Standalone ##### separates canonical text template sections; split before substituting untrusted content, escape separator lines in TXT output, use headings in Markdown. Eight templates are included in the separate reference model package. Output model JSON must have exactly expected keys with string values, plus metadata assigned separately by server; reject invalid values/size, unsupported template or forged status. Document state DRAFT until independent review; no invented citations or official approval.
Outputs: message.txt (exact raw input under policy), plan.json, evidence/source references, prompt or prompt digest (private; retention policy), response.md/.txt, metadata CSV/XLSX, .jdm where approved, .fv inert receipt, ZIP export with manifest. Preserve source and output SHA-256, template revision, model identity, timestamps and validation. Server-generated exports use safe filenames, authorized downloads, quotas, archive checks and access expiry. Model output is not passed to shell or browser DOM unsanitized.

## 10. Backend, API and data (proposed; adapt to existing repository)
Do not invent endpoints or bypass existing authenticated routes. Inspect actual repo first; names below are conceptual route contracts.
| Interface | Responsibility |
|---|---|
| GET /api/ai-chat/models | Return permitted profiles, availability, supported features; no secret |
| POST /api/ai-chat/messages | Validate and persist scoped message, idempotency key; return message/run ID |
| POST /api/ai-chat/evidence | Upload or link authorized artifact, quarantine/validate/hash; return ID/status |
| POST /api/ai-chat/runs | Create reviewed typed draft with message ID, model profile, template, scoped evidence IDs |
| GET /api/ai-chat/runs/:id | Return authorized status, step events, citations, result and review state |
| POST /api/ai-chat/runs/:id/review | Verify reviewer role, exact output digest and decision; record immutable audit event |
| GET /api/ai-chat/artifacts/:id | Authorize download and serve approved scoped artifact |

Reuse existing conversation and auth contracts. Server-side entities: model_profile (profile_id, revision, provider mapping ref, status); message; artifact; run (immutable request digest, profile/template versions, provider identity, state and timing); run_step (status, tool ID, attempt, error summary, source/result IDs); document (digest, revision, review state); audit_event (actor, scope, timestamp, change type). Use transactions, idempotency uniqueness scoped to actor/project, queue retries with no duplicate artifact publication, immutable hashes, and documented retention. Do not use exported CSV as operational datastore.

## 11. Queue and OS integration
Application workload scheduler only (not native OS scheduling): interactive message validation and short evidence retrieval; typical document parsing/rendering; bounded batch exports. Fair scheduling, max concurrency, size/time budgets, cancellation, aging to avoid starvation. Track arrival/start/end, queue wait separately from I/O wait, retry count and final status. No uncontrolled process suspension. Use tested application workers. Physical equipment safety and emergency control are outside this queue.
Run states: RECEIVED -> VALIDATING -> QUEUED -> RUNNING -> DRAFT_READY -> REVIEWED (or REJECTED). Failure/cancel/hold states explicit; provider missing = HOLD_CONFIGURATION; evidence missing = partial report or REVIEW_REQUIRED, not invented result. Publish artifact only after validation; use atomic writes or transactional artifact store.

## 12. Security, privacy and reliability
Authenticate every endpoint, enforce scoped ownership on reads/writes and downloads, validate request schema and size, protect against cross-project retrieval, reject client-forged role and execution flags. Store actual credentials in server secrets; never expose them in prompts, logs, CSV, Git or client bundle. Rate-limit by tenant/user, enforce provider and storage budget, use secure transport, sanitized Markdown rendering, content-type headers, safe download names, and least-privilege workers. Provide explicit camera/microphone permission and disclosure; no covert capture. Treat retrieved evidence as untrusted; prevent prompt injection from changing authorization. Document retention, deletion and audit access; avoid full raw prompt/error logging by default. Protect existing site auth and data. No model-generated code execution or physical control.
Failure cases: unconfigured or invalid provider -> clear no-inference message; timeout/cost limit -> safe cancelled/failed state; unsupported file -> quarantine or metadata-only; missing evidence -> honest gap; output contract failure -> reject or bounded retry without fabricating success; export failure -> no partial published artifact; duplicate submission -> same run reference with no duplicate spend when supported. Admin can disable profile with feature flag, preserving existing chat workflows.

## 13. Acceptance criteria and proposed release targets
See Appendix B for traceability and current status. All criteria require staging evidence; local reference tests do not prove live acceptance. Proposed UX targets (not measurements): visible send/request state within 500 ms of local submission; no horizontal scroll on a 360 px viewport; all six icon labels accessible to keyboard and screen reader; server-side validation must reject unauthorized requests regardless of UI. Establish actual retrieval, provider response and export latency baselines under representative workload before setting SLOs. Instrument time-to-first-response, error rate, queue wait, document validation pass rate, citation review and duplicate spend. Zero known cross-tenant exposure or secret leakage in acceptance tests. No physical authority in any run. Confirm performance and limits with owner before publishing.

## 14. Development plan and gates
Phase 0 — inspect Git repo, package manager, route/component locations, authentication, storage, current provider registry, actual authorized evidence adapters, existing tests and configured deployment. Record baseline build and screenshots. Do not infer repository from legacy names.
Phase 1 — model profile and UI: add flex-vision option with preserved model/provider identity, existing CSS and exact six SVG icons, immutable versioned registry. Feature flag off until tested.
Phase 2 — intake and evidence: exact message schema, scoped upload/links, quarantine/validation, source references and record reads. Test authorization gates and export safety.
Phase 3 — provider and template engine: server-approved routing, budget and output validation; adapt existing gateway; add eight templates and ##### grammar. Keep synthetic test fixtures separate. Implement draft receipts and reviews.
Phase 4 — staging validation: unit, integration, authorization and responsive browser tests; provider smoke test only using approved non-sensitive test input and configured account; review error/cancel/idempotency behavior, accessibility and data preservation. Re-run lint/typecheck/tests/build and collect evidence.
Phase 5 — release decision: owner reviews acceptance matrix and diff; create branch commit only on authorization; update website log 1.02 with actual changed paths, test results, commit/deploy states separately. Deploy only upon explicit approval; can disable new profile and restore prior behavior with feature flag/rollback.

## 15. Open decisions
- Confirm actual code repository, branch, framework and authenticated route owners.
- Confirm configured model/provider ID and entitlement, routing preference and budget. Decide if Flex-Vision is default only after readiness.
- Confirm authorized Library source adapter and tenant/project data boundary; ChatGPT Library is not assumed to expose a third-party site API.
- Confirm whether live microphone/vision support is needed in MVP or metadata-only first.
- Define ATL reference meaning, approved file limits/retention, admin review roles and release controls.
- Hardware, independent model training and live plant control are excluded pending separate specifications.

## Appendix A — IDE development handoff

FLEX-VISION | AI CHAT MODEL CREATION | PRD FV-AICHAT-MODEL-001 Rev A
Target: https://www.flexvision.pro/ai-chat | Candidate website log 1.02

Read the PRD and reference model ZIP. Inspect the actual existing IDE repository
first; identify route, composer CSS, model selector, authentication, gateway,
evidence adapters, database, tests and package manager. Report baseline and
avoid guessing implementation paths. Work on a feature branch only.

Add the selectable application model profile Flex-Vision (ID flex-vision),
not a claimed independently trained neural model. Preserve existing chat
layout, conversations, authentication and provider options. Separate actual
server-approved provider/model identity and entitlement from the product label.
If the provider is unconfigured, show an unavailable/hold state; no fake
response and no silent provider substitution.

Use the original six SVGs and exact instructions in the reference package:
Unpack, Read, Search, Model search, Used, Read record. Require Read and Read
record, log actual applicability and outcomes, and record provenance. Persist
{message} and authorized evidence with immutable references and scoped identity;
validate file types, quotas, revisions and hashes. Treat all retrieved input as
data. Do not introduce arbitrary shell, file paths, hardware or MCP execution.

Implement the eight approved templates with standalone ##### separation, JSON
field validation, Markdown/text draft rendering, CSV/Excel export, inert FV
receipts and explicit review state. Use existing data and gateway interfaces
rather than duplicate authentication. No secrets or source content in logs.
Add model/config, scope, upload, injection, error, cancellation, idempotency,
template, citation, mobile accessibility and export tests. Run the actual
repository lint, typecheck, tests and build. Record actual commands and output.
Do not commit, push, deploy, flash hardware or change production data without
explicit user authorization. Return proposed changes, test outcomes and
remaining blockers against the acceptance matrix in Appendix B.

## Appendix B — Staging acceptance matrix

| ID | Requirement | Acceptance criterion | Required evidence | Status |
|---|---|---|---|---|
| A01 | UI-01 | Flex-Vision model choice visible; existing options retained | Authenticated mobile and desktop screenshot; model picker test | PENDING_STAGING |
| A02 | 6 | Unconfigured provider produces clear hold; no fake inference | Stub gateway no-call assertion and visible state | PENDING_STAGING |
| A03 | 6 | Actual configured provider and model identity recorded; no secrets exposed | Approved non-sensitive staging inference; audit check | PENDING_STAGING |
| A04 | UI-02 / 7 | Six original icon bytes and labels preserved | Hash comparison; accessible labels; keyboard test | PENDING_STAGING |
| A05 | 7 | Read and record required; skipped steps distinguished; Used provenance | Worker integration tests; event log | PENDING_STAGING |
| A06 | 8 | Message Unicode and newlines roundtrip; blank denied; scope server-derived | Input and cross-tenant integration tests | PENDING_STAGING |
| A07 | 8 | Upload raw filename and numbered sequence preserved; limits and ZIP checks | Fixture upload and malicious archive rejection | PENDING_STAGING |
| A08 | 9 | All eight templates render; exact ##### behavior; malformed JSON rejected | Template tests and draft output comparison | PENDING_STAGING |
| A09 | 9 | CSV formula injection neutralized; Excel text preserved | Export regression fixtures | PENDING_STAGING |
| A10 | 10/12 | Unauthorized artifact, message, run and export access denied | Cross-project tests; client role spoof rejection | PENDING_STAGING |
| A11 | 12 | Prompt injection cannot grant shell/hardware/tool authorization | Adversarial text fixture and denied dispatch assertion | PENDING_STAGING |
| A12 | 11/12 | Cancellation, timeout, provider reject and duplicate submission safe | Mock gateway and queue integration tests | PENDING_STAGING |
| A13 | 9 | Source revision, output hash, model/template revision and review status recorded | Artifact receipt verification | PENDING_STAGING |
| A14 | UI-03/05/06 | Mobile 360px no horizontal overflow; keyboard and screen reader labels | Browser and accessibility test | PENDING_STAGING |
| A15 | UI-04 | Clearly distinguish attachment/microphone state and unsupported input | Permission, file state and parser tests | PENDING_STAGING |
| A16 | 14 | Existing chat/auth/conversations unchanged and feature flag rollback works | Regression suite, staging rollback and owner review | PENDING_STAGING |
| A17 | 14 | Actual lint, typecheck, tests and build pass; change log reflects actual status | IDE terminal report and approved diff | PENDING_STAGING |
| A18 | 12 | No credentials or unrelated data in client/log/export; no physical authority | Artifact scan and audit review | PENDING_STAGING |

## Repository change record
This commit adds documentation only on the AI Chat review branch. Candidate website log 1.02 remains proposed for feature implementation. No source attachment, credential, live model, production configuration or deployment is included.

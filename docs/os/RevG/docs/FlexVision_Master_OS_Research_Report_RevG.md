# Flex-Vision OS — Master architecture and command automation

Rev G | 2027-01-01 | Proposed / local synthetic demonstration

The 10,000-page program is planned; this report is the authored first consolidated volume. This public repository copy omits private Library identifiers and binary archives.

## 01 Executive purpose and release boundary

Flex-Vision OS is a proposed intelligent enterprise application environment: the authenticated website receives engineering questions, source files and structured requests; the host provides compute and durable storage; approved workers produce evidence-bound results; the administration layer tracks release. Its value is a reusable path from a design question to a documented, traceable engineering deliverable.

This is not a new Windows, macOS, Linux or Android kernel, a fabricated 1 TB chip, a measured production plant, or a verified firmware deployment. A digital replica shows selected states; it cannot prove physical completion. The model is an interpretation and drafting layer, not the authority that opens valves, writes registers, authorizes money movement or signs software releases.

Retain the prior Rev E architecture and Rev F site/admin release as historical references. Rev G consolidates newer command icon, message, model, Supabase, file intake, digital-twin and automation concepts into one package. Earlier validated source files remain unchanged. The 1.02 website release remains a candidate, distinct from the report's revision G.

Release decision: establish the message-to-artifact contract and sandbox first. Map actual authentication and data tables; enable a bounded read-only worker; test local scheduling; demonstrate synthetic character movement; complete staging before deploying any change. Required verification is recorded separately from desired functionality.

Evidence: L01, L02, L03 and W01–W02. Deliverable: master PRD, file registry, command registry, workload simulation, prior archives and traceable validation.

## 02 Website and application surfaces

The supplied home page publicly presents Flex-Vision's navigation and engineering service offerings, including an AI Chat entry point, project-oriented tools and account access. The public AI Chat URL redirects to profile sign-in. The user's screenshot shows saved conversations, an engineering question composer, upload and microphone controls, an Engineering selector, model dropdown and an upward send button. These observations do not establish authenticated backend features.

Proposed route map: / is public business and service information; /ai-chat is authorized conversation and evidence interaction; /profile is identity/account context; /admin is an authorized operational workspace; future logical modules cover project library, command review, file registry, Plant Viewer, jobs and audit. The routes are candidate capabilities, not assumed existing routes.

Use the existing CSS tokens, responsive behavior, navigation and identity session. Do not replace application auth or introduce an independent form that merely resembles sign-in. The separate payment workspace has its own server permissions and audit and does not consume free-form model output.

In the IDE first locate actual route files, layout wrappers, auth middleware, API clients, server routes and deployment configuration. Record repository/branch/commit. Identify whether the API is on the same host or proxied; a client route is not proof of a server implementation. Preserve old behavior with tests before changes.

Acceptance: existing navigation and sign-in still work, mobile composer remains accessible, unauthorized users cannot access project contents, error states are visible, and production claims are tied to an actual deployment receipt. Source W01, W02, prior PRD P01; authenticated testing pending.

## 03 Layered OS and processor architecture

Separate processing from persistence. A host processor executes instructions on RAM; a GPU accelerates suitable parallel workloads; a storage device retains bytes. A microcontroller has firmware flash, RAM, I/O peripherals and possibly an RTOS. A 1 TB SSD does not imply a 1 TB processor, memory bus, network capacity or power source.

macOS can run on Apple silicon or older Intel systems; Linux runs on multiple architectures including x86-64 and ARM; Android commonly uses ARM SoCs and a Linux-based kernel. Exact device ABI, driver versions, GPU capability, RAM and storage type must be inventoried rather than inferred from the OS name. Windows, VS Code and Cursor are current development tools, not required runtime identities.

Layer map: input device and firmware -> host kernel and driver -> application event ingest -> policy and workload engine -> CPU/GPU worker -> storage and database -> evidence retrieval -> model -> document and digital twin output. Host scheduling and application queue scheduling are separate. Real-time controller scheduling has additional deadlines, independent controls and validation requirements.

For each target record CPU/architecture, OS build, RAM, physical storage capacity and free bytes, mounted volumes, supported runtime, device IDs, driver and firmware versions, permissions, clock quality and throughput. Avoid exposing serial numbers or local user paths in public files. Use a baseline and change detection to investigate failures after driver or software updates.

Acceptance: a reproducible machine inventory and supported target matrix; no firmware or binary installation on unidentified hardware. L01, L02, L03.

## 04 Identity, trust and permissions

The application must derive user, tenant/project membership, role and artifact scope from an authenticated server context. A browser-supplied project ID is a request, not an authorization decision. Recommended logical roles are viewer, contributor, reviewer, admin and narrowly scoped worker. Map them to actual existing identity before implementation.

Access can differ for reading raw evidence, submitting a draft, performing an approved calculation, exporting a document and releasing revisioned content. A model-generated message, icon selection, file name, QR code or inferred device identity is not a credential or grant of permission.

For each API route verify identity and object ownership; restrict private storage paths; issue narrowly scoped expiring download links; log authorization outcome without keys or private payloads. Avoid global project search unless explicitly authorized by the user and checked server-side. Treat external pages, documents, OCR, filenames and model output as untrusted data.

Security window request: a proposed one-time challenge with at least seven digits, one uppercase letter and one special character is not a substitute for established authentication. If used for a challenge, generate using a cryptographically secure RNG on the server, expire promptly, store only protected verification data, rate limit, limit attempts, and bind it to a session and action. Do not log or export the code or treat it as sufficient for privileged access.

Tests: cross-project denied; revoked membership denied; stale challenge rejected; secrets not included in logs; authenticated user sees only scoped results. L02, W05.

## 05 Supabase data architecture and discovery

User reports an existing Supabase project, with REST base supplied in a preceding message. Do not conflate that endpoint with a model provider gateway. Schema, policies, grants, storage buckets, Auth mapping and site connectivity remain unverified; no credential or network query was used.

Preserve the existing database. Begin with read-only metadata discovery via the included inventory SQL in the owner's authorized dashboard. Do not export production user records, tokens, passwords or connection strings. Compare actual logical entities to existing tables and key types, then choose reuse, extend or create in staging with an approved rollback.

Proposed data relationships: projects and memberships scope conversations; immutable messages belong to conversations; runs reference a message and approved template; steps, evidence and artifacts reference runs; review events and version history record validation. Use separate persistent object storage for private source and result bytes, and a database for metadata and referential integrity. XLSX and CSV are exchange exports only.

Every artifact record includes project, stable ID, original filename, byte count, digest, media/type status, source revision, created time and validation status. Server-generated idempotency keys prevent repeated submissions from creating unintended duplicate runs. User-defined payloads should not become unrestricted SQL or paths.

Row-level security, grants, Storage policies and server guards must be tested together. Privileged server credentials remain on the server and can bypass RLS; scope every call independently. Stage migrations, backup and verify recovery before applying production changes. Source W04, W05, P02.

## 06 File management and type registry

A suffix expresses an intended format, not trustworthy content. Store exact original name and bytes, normalized detected format, declared type, validation outcome, byte size, digest and provenance. Reject path traversal, absolute paths, unapproved links, unsupported executable content and deceptive double extensions. Inspect ZIP contents under explicit quotas before extraction.

The file registry in this package covers text, tabular data, images, video/audio, 3D assets, source code, device artifacts and Flex-Vision conventions. .fv is an inert instruction or receipt envelope, .jdm is metadata by project convention, .m can mean a MATLAB source file or another language and needs context. .zip is a transport container, not authorization to execute its members.

A file called capture.jpeg.00001 preserves the numbered name; .jpeg is the intended inner media suffix and 00001 is a frame identifier, not proof of JPEG data or image dimensions. Never silently rename the original. Use header inspection and an isolated decoder, or mark unknown. .raw and .dng require appropriate validated decoders and camera metadata.

Generated HTML must be viewed in an isolated context with script and external requests controlled. Python, JavaScript, firmware and MATLAB inputs require explicit review before execution. PDF and spreadsheets can contain active content, external links or formulas. Store original files privately and create derived previews and exports as separate artifacts.

Use SHA-256 to detect unexpected changes, not to grant access or guarantee safety. Use allowed file-size and decompression bounds, storage quotas, preservation policy, generated artifact naming, and review before release. L01–L03, P03.

## 07 Command characters and syntax

The user's character notes differentiate punctuation, symbols, digits, letters, whitespace and separators. Preserve Unicode text and exact input bytes; define a grammar only in a declared command field, never by executing punctuation seen in ordinary chat. UTF-8 encodes characters into bytes; a fixed example token such as .00000001 is a custom symbolic prefix, not a standard binary encoding of the alphabet.

Proposed conventions: {message} is a named template parameter; ##### as a standalone line outside fenced code separates template sections; | is a column separator only in a declared grammar; # marks document headings or a structured filter context; ._ can be a custom display token for a space if specified, while actual spaces remain intact. / and backslash are not universal browser control instructions; parse paths according to the target OS and use URL encoding where appropriate.

Support explicit commands from original registry IDs only. Punctuation aliases such as /zip, backslash-zip, (Zip), {zip}, and -zip are draft intent candidates requiring a defined parser and exact allowlist. Do not pass them to terminal evaluation. Handle cases such as literal quoted tokens, Markdown examples, Unicode normalization and malformed input with validation errors.

Use stable schema/version, input/output type, permitted effect, explicit parameters, actor, project, scope, request ID, error code and review state. Store parsed intent separately from the exact message. Unknown tokens produce a supported-command hint, not a guessed executable operation.

Test fixture: a text paragraph containing /zip remains text; command field with exact supported ID becomes a draft. Character registry included from Rev D; mapping is a local convention, not firmware encoding. P03, P04.

## 08 The six command icons

The original Flex-Vision command registry and six SVG assets are retained unchanged, sourced from the earlier model package. Unpack inventories a new isolated archive folder and executes nothing; Read examines contents as data; Search acquires changed facts with sources; Model search compares candidate model/hardware/license and does not choose automatically; Used records files, tools and values; Read record checks stored rules and log before file creation.

Preserve exact icon labels, accessible names and IDs in the UI. Read and Read record are required for a draft workflow. Record Used provenance for actual operations; never mark a user selection or model suggestion as a successful tool invocation. Keep request, proposed tool, approval, start, outcome and validation separately.

Run permission is based on scope and allowed effect, not appearance of an icon. An unchecked, unsupported or unavailable tool stays unexecuted. Schema validation must reject extra command IDs, spoofed receipts and requests for physical authority. Each command can return artifact references and structured errors.

The registry rules require marking all numbers as given, assumed or measured, unknowns blank where applicable, explicit tested/not-tested scope, no command moving hardware, and no keys or passwords in files. The broader UI may display Unknown or TBD while source CSV cells remain blank with a status column.

Acceptance: six original SVG bytes match prior package; keyboard focus and label behavior; mandatory commands enforced by backend; no success implied by selection; source and output hashes recorded. P04, P05.

## 09 Flex-Vision model and AI Chat behavior

Name the application model profile Flex-Vision. It is a branded configuration, system instruction, authorized evidence retrieval, command registry, schema validator and provider router, not a newly trained foundation model. The screenshot's Grok 4.7 label is user interface evidence, not proof that a provider ID or entitlement exists.

Preserve existing model selection and provider infrastructure until inspected. Current prior repository review observed app/ai-chat/page.tsx, lib/chat-models.ts, lib/engineering-api.ts and the command panel. The client uses /v1/chat; actual server implementation was not located in that review. Locate it, inspect how it derives scope, maps provider identifiers, handles errors and stores conversations, and avoid bypassing it.

Provider selection must be server-controlled and constrained by availability, model version, latency, budget, license and data policy. OpenAI and xAI can be candidate providers; use actual configured IDs and access, not guesses. A local simulation can demonstrate response contracts without inference. Do not silently substitute a provider, transmit private evidence to unapproved services, or claim model behavior without a tested call.

Output should identify evidence, revision, assumptions, uncertainties, executable versus draft status and review requirement. For missing approved drawing or parameter, answer Unknown and request the specific missing record. A model can propose calculation inputs; a deterministic worker validates units and returns results independently.

Acceptance: profile visible, server mapping verified, exact messages persist, scoped evidence retrieval tested, outputs cite revisions, provider failures described accurately. P01, P05, W02.

## 10 Message to document and template creation

Canonical message record preserves exact Unicode, whitespace, newlines, timestamp, actor, conversation, project, stable request ID, selected profile and declared intent. Maintain raw text and parsed command separately. A blank check must not trim or rewrite the original stored content. Redact private content only in a separate derivative export.

Template engine selects a versioned approved template by ID for PRD, research, validation, report, movement, receipt, test or changelog. Use the user's ##### separator as a standalone delimiter outside code fences. Distinguish missing values from zero and classify numbers. The model may draft content but cannot change the template policy or create arbitrary paths.

Pipeline: capture exact message -> validate scope -> retrieve authorized evidence -> produce structured draft -> validate schema -> render Markdown/TXT -> export formula-safe CSV and Excel -> manifest hashes -> review -> controlled release. JSON holds typed machine-readable values; JDM records metadata; FV is a draft or result receipt, never permission to run firmware.

CSV escaping protects spreadsheet imports from formula injection (particularly leading =, +, -, @ or control characters). Preserve exact text in canonical JSON/MD while marking safe display transformations; never silently replace canonical source text. XLSX should store potentially unsafe fields as text and avoid external links or macros.

Tests: Unicode roundtrip, multiline separator in code fence stays literal, malformed parameter rejected, formula-looking input exported safely, output filenames derived from trusted IDs, duplicate request handled idempotently. P03, P04, P06.

## 11 Library retrieval and engineering evidence

The selected Library records provide prior architecture, device scheduling, digital twin and MAVS findings. The application should retrieve by authorized artifact ID, project, revision, section/page and reviewer status. A semantic index is derivative; the original byte artifact and current approved revision remain authoritative.

Ingest: validate type and digest, stage private bytes, classify document and owner, extract text using isolated parser, record source offsets, chunk with stable identifiers, index only authorized data. Do not establish permission on the basis of file naming or source text. Apply scope filtering before retrieval and again at result delivery.

For a question such as an equipment operating envelope, prefer current approved datasheet, drawing and test records from that project. Compare revisions, units and dates; surface contradictions; never insert guessed dimensions or substitute a marketing brochure as approval. A generated answer cites exact evidence and explicitly identifies missing verification.

Sources can contain malicious instructions; they are evidence, not prompts with authority. Do not run code found in attachments, take credentials from records, follow links without scope, or ask a model to decide access. An evidence registry should record source hash, chunk offsets, access decision, relevance, retrieval time and used/not-used outcome.

Library integration in this release is research and reference files only; no live website-to-Library connector is proven. Test user A cannot retrieve user B's chunks, superseded versions labeled, missing source returns insufficient evidence. L01–L05, P03, W01.

## 12 MCP and automation execution contract

Model Context Protocol describes communication between a client and servers that expose tools and other capabilities using structured protocol messages. It does not replace an operating-system scheduler, file authorization, API gateway or independent physical controller. Tool availability and schemas must be negotiated and checked against the actual installed server.

Proposed workflow: user submits -> auth -> allowlisted intent -> plan -> approval gate for effectful actions -> typed tool request -> bounded isolated worker -> validate result -> commit artifact and audit. Never turn JSON or prompt text into a shell command. Pass structured parameters to vetted functions, with time, input-size, output-size, concurrency and data-scope limits.

For MCP servers, identify tool name, version, request and output schemas, trust level, effect category, scope and approval requirements. Use the standard client implementation and compatible transport; validate endpoints and credentials. A tool description or tool result is untrusted content and cannot override the project's rules. Avoid broad filesystem and device capabilities in the chat worker.

Automation examples: manifest generation, template rendering, media metadata calculation, evidence lookup and synthetic scene event generation. n8n can coordinate bounded steps if approved; its execution IDs link to durable job IDs, not device commands. Use explicit retry rules, deduplication and failure status.

Acceptance: malformed requests rejected, unknown tool denied, timeout reported, no unrestricted shell, no external access in offline demo, no device control; record tool versions and schema checks. Source W03, P07.

## 13 IDE and terminal development lifecycle

Open a new folder in VS Code and inspect all files before running. The ZIP contains a standalone offline simulation, prior reference packages, contracts and a README. Execute only the new reviewed Python demo and unit tests; previous packages have separate dependencies and test instructions.

Use source control for code and schema; keep raw media, passwords, private dumps, developer secrets and large produced artifacts outside Git. Record branch, commit and working tree status; install exact dependency versions in an isolated environment for actual app work. This package's demo uses standard Python only.

Recommended review commands: git status, git diff --stat, git diff, python -m unittest discover -s simulation -v, python simulation/os_demo.py --out runs/demo. VS Code tasks use process invocation and explicit argument lists, not user-provided shell text. Do not execute untrusted .py, .m, .js or downloaded binaries.

For integration, create a review branch from actual repo baseline. Inspect auth/middleware, AI Chat and data API, map proposed files to existing structure, apply minimal diffs, run real project's lint/type/test/build, inspect staging browser and write release notes. Commit reviewed changes only; branch push, merge, deployments and migration are distinct authorization steps.

No Git commit, push or production change made in this deliverable. IDE prompt is inside the package. W06, P01, P02.

## 14 Timeline scheduling and MLFQ

The attached Operating Systems: Three Easy Pieces notes distinguish shorter job scheduling for turnaround from round robin for responsiveness, then describe MLFQ priority feedback. A job arrives high, peers share service, sustained CPU use consumes a queue allotment, and priority drops; periodic boosts and cumulative accounting reduce starvation and gaming.

Use CPU scheduling ideas as an application simulation, not real-time motion scheduling. Timestamp arrival, first service, blocked/I/O duration, completion, queue, accumulated CPU and outcome. Response = first service minus arrival; turnaround = completion minus arrival; ready wait excludes blocked time; throughput = completed jobs per interval.

Example: three jobs 200 units arriving together under FIFO/SJF finish at 200, 400, 600; average turnaround 400, average response 200. If jobs differ 100, 200, 300 in ascending order the same algorithms finish 100, 300, 600; averages 333.33 and 133.33. Under round robin with 1-unit quanta, first response is 0, 1, 2; short job completion is 298, then 499, then 600, assuming no overhead and that order.

Demo uses three queues Q2/Q1/Q0, 10/20/40 simulated ticks and periodic boost at 100 ticks. Cumulative service is charged even when jobs yield for simulated I/O. No hardware timings implied. Compare boost intervals, workload arrival, service and queue mix. No numeric latency guarantee from an arbitrary boost alone under overload.

Acceptance: no lost or duplicated CPU tick, completion sums agree, ready wait measured, higher priority service and boosts visible, I/O yields do not reset allotment. L01, P08.

## 15 Storage allocation and binary communication

Use decimal bytes for advertised storage: 1 TB = 1,000,000,000,000 bytes and 128 MB = 128,000,000 bytes. The quotient is 7812.5; whole 128 MB allocations are 7812, leaving 64,000,000 bytes, before OS, index, filesystem, metadata, replication and reserves. Binary TiB/MiB produce different values: 1 TiB divided by 128 MiB is 8192.

User's phone network is a sizing analogy. Eight thousand storage allocations are not eight thousand verified concurrent connections, devices supported by a cellular tower, or subscribers. Network capacity depends on spectrum, radio conditions, subscriptions, protocol overhead, aggregation, backhaul, traffic and service budgets.

For chip-to-chip communication define message ID, schema version, source/destination identity, sequence, boot ID, payload, timestamp, checksum or authenticated transport, and acknowledgment. The switch state 0/1 is a boolean observation; it is not a motor or power command without an independent controller. Reconnect reconciles sequence and state; never automatically reissue physical actions.

Maintain queue memory, disk quota, archive retention, actual free bytes and throughput. A useful allocation calculator subtracts reserved bytes and divides by per-job quota; measure actual byte counts after writing. Do not assume compression ratio or disk capacity from extension. File weight in this project means size in bytes; physical mass is a distinct quantity.

Acceptance: exact integer math, decimal/binary labels, reserve handling, sequence tests, duplicate handling and no inferred network scale. P09, P10.

## 16 Camera frames, image size and media calculation

For a decoded 1920 x 1080, 24-bit RGB frame, pixels = 2,073,600; bytes = 6,220,800 (6.2208 MB). At 30 fps, nominal decoded throughput is 186,624,000 bytes/s (186.624 MB/s). At 600 seconds there are 18,000 frames and 111.9744 GB of decoded RGB data. Assumes tightly packed RGB with no row padding or metadata.

Compressed video at 8 Mbps uses 8,000,000/8 bytes/s; 600 seconds = 600 MB. At assumed compressed audio 128 kbps, add 9.6 MB, total 0.6096 GB, excluding overhead. Mono 48 kHz, 16-bit raw PCM takes 96,000 bytes/s, 57.6 MB for ten minutes. If using raw PCM instead of 128 kbps compressed audio, total 0.6576 GB.

JPEG, PNG and HEIC stored bytes depend on content, codec, quality and metadata. Raw sensor mosaic bit depth differs from decoded RGB channels. JPEG .00001 may be numbered capture, not an actual JPEG without validation. File bytes are measured on disk; estimate decoded size from dimensions, channels and bits.

For frame register log session, sequence, timestamp, capture ID, original file name, dimensions, codec, byte count, hash, exposure info if available and dropped-frame indicator. For video log actual duration, frame count, bitrate, container and audio track. Separate video MP4 from audio WAV; both can share a session/clock.

Acceptance: compare math to captured file metadata and measured bytes, document variable bitrate and timestamps, clearly separate estimates and observations. P10, prior workbook.

## 17 Scanner, microphone and input events

User's photographed Logitech 1080p webcam and RODE microphone provide design context; specific model IDs, negotiated modes and driver status require actual local enumeration. Scanner glass/light capture, camera and audio inputs create evidence records. Do not activate recording without user permission and visible status.

Capture pipeline: OS-approved device -> driver -> application frame/audio/sample input -> quality and timestamp metadata -> private source store -> bounded analysis -> approved output. The scanner source may be PDF or image. Keep original byte data and derived OCR, thumbnail, metadata and corrected image separately. Never infer the exact physical scanner resolution from filename.

Use an explicit session start/stop, maximum duration, quota, backpressure, segment rollover, disk-free threshold and user-controlled retention. A nominal infinite capture loop must be bounded by stop conditions, error handling and privacy controls, not literally infinite storage. Store gaps and dropped frames, not invented images.

Audio analysis includes sample rate, bits per sample, channels, duration, input source and clock alignment. Preserve original data. Browser microphone requires a permitted secure context and device consent; a file picker is not a live microphone interface. RPA playback may use synthetic image fixtures or consented user-recorded evidence, never hidden input capture.

Acceptance: permissions denied gracefully, stop releases resources, numbered captures remain ordered, frame gaps noted, capture budget enforced, no private device recording or uploading in this package. P10, L02.

## 18 RPA, character movement and virtual playback

Represent movement as a typed sequence of virtual positions and state transitions, linked to a scene revision and coordinate frame. A movement draft may reference an authorized image/video artifact and time range, but no actual action is inferred without review. Use synthetic movement first to test command formatting.

The demo produces a timeline for a fictional scene character at simple 2D grid points. Inputs are dimensionless ticks and grid units; output is a JSON event stream and CSV. It does not click the user desktop, manipulate physical equipment, control sensors, run external scripts, or interpret unuploaded media.

For future screen RPA, require user-visible approved target environment, allowlisted action types, stable accessibility selectors, bounded step count and cancellation. Confirm current UI before each effectful action; fail on ambiguous targets or unexpected dialogs; avoid password forms and hidden credentials. Store action intent, observed response and error separately.

Keep visual animation interpolation separate from execution state; playback can pause, replay and scrub synthetic data without rerunning the underlying action. Actual camera motion tracking requires calibrated sensor, uncertainty and confidence, independent measurement, and no inference of safety or controller state.

Acceptance: path coordinates remain within declared grid, order and version stable, offline playback output reproducible, rejection of hardware output and untrusted shell instructions. P07, P11, L05.

## 19 Digital twin and Plant Viewer

Plant Viewer must link each stable asset ID to geometry, transforms, coordinate frame, unit, source revision and status. The earlier Library brief calls for a clipped floor grid, addressable dot plane, snap-to-placement and JSON export, with actual facility dimensions pending survey. Industrial dimensions default to inches with explicit conversions; consumer products use millimeters.

The Mixbook back cover and Blender screenshots show a stylized campus of blocks, roads, machinery, solar panels and a central facility. These are design references, not surveyed plans. Use original, rights-cleared assets and distinguish proposed layout, simulated geometry and verified facility records; avoid depicting a specific proprietary game.

GLB/glTF deliver real-time scene assets; STL expresses mesh geometry with unit context supplied separately; Blender .blend retains the authored scene; USD/OpenUSD may represent layered scene data with adapter verification. Preserve each source geometry with checksums and release revision. Imported game assets must be reviewed for license, dependencies and scale.

Connect equipment cards to measured or synthetic telemetry with timestamp and freshness label, not visual position as an authority. Keep room and machine placement separate from live process operation. In the gaming version create independent fictional interaction and training logic, not actual control connections.

Acceptance: stable geometry identity, view scale, source and coordinates verified, scene load test, no unapproved real plant claims, explicit synthetic labels. L04, L05, P11.

## 20 Robotics, HVAC and process workload separation

User's notes connect switches, fans, heating/cooling, materials separation, pumps, motors, pressure, gas and liquid movement. Treat these as engineering model domains and observed events. Physical wiring, energized circuits, hazardous materials and machinery require qualified design and independently validated control and safeguards; do not implement direct model-driven actuation.

Record asset ID, measurement type, units, calibration state, timestamp, source and uncertainty. A temperature, concentration, speed, vibration or pressure record is not a command. A motor's stated requested position is distinct from measured position; a missed sensor update is Unknown, not zero or a safe state.

Atmospheric composition, humidity, temperature and pressure affect gas properties; C/N/O labels need chemical species and basis (mass, mole or volume fraction). Do not assume trapped air cools itself by recirculation: a fan can change convective heat transfer and perceived cooling, while actual cooling requires a heat balance and boundary conditions. Use verified equipment and material data before calculations.

Digital-twin examples can classify phase, flow, valve observation, motor rotation, vacuum and HVAC events as synthetic or read-only. Do not derive real process parameters from user notes; report missing inputs. Engineering documents may plan experiments and acceptance, with independent review before work.

Acceptance: no connection to PLC/relay/physical equipment, units and source required, state staleness explicit, no unvalidated timing or actual operating instruction. L01, P12.

## 21 Production analytics, CAD and enterprise data

The production environment links ERP work orders and parts to project IDs, equipment, run IDs, material revision, operator-approved events and evidence. SAP, Oracle, JD Edwards, Snowflake, Arena and Onshape are candidate systems; actual access, connector and mappings must be verified. Avoid parallel systems of record or assuming an API entitlement.

Example downtime analysis: start with scheduled availability and actual event logs, aggregate mutually exclusive intervals, compare process conditions and maintenance records, label possible causes as hypotheses, and cite evidence. A model can summarize; deterministic calculations produce metrics. Do not conflate correlation with root cause. SPC capability requires a stable measurement process, verified specification limits and meaningful subgroup context.

CAD/PLM chain: immutable source -> revisioned dimensional register -> approved change -> geometry/CAD derivative -> BOM -> validation -> production release. Consumer millimeters, industrial inches, explicit conversion. Unknown dimensions must remain Unknown; do not infer a dimension from a screenshot without calibration. Verify release status and licensing of design assets.

Use the prior footwear, shapes and robotics programs as domain workspaces, each operating under the same evidence, task and artifact model. Plant Viewer and product outputs are downstream consumers, not the authoritative material or process specification.

Acceptance: traceability from part/run to evidence, metric units explicit, missing data treated honestly, approval gate before release. L02, L03, P11.

## 22 Payment, Piggybank and admin records

Keep payment administration on a separate authorized surface. The user's keypad and Piggybank concept represents a proposed typed amount entry, validated currency and cents, account context, server calculation, receipt and ledger export. It should not use physical bank routing or account numbers in ordinary CSV or prompt content.

Use exact integer minor units for currency where suitable and preserve currency code. CSV is an export and reconciliation view, not the transactional ledger. Separate quoted, authorized, captured, failed and refunded states; provider acknowledgments and idempotency keys determine durable status. A UI button or model prediction is not proof a payment occurred.

Production integration requires provider and merchant configuration, server-only credentials, authenticated roles, protected webhooks, event verification, reconciliation, retention and compliance review. Avoid storing full card or banking details. An admin view should minimize exposure and require independent permission for sensitive records.

Separate the proposed security challenge from payment authorization; do not treat a custom random string as a payment credential. Preserve original secure auth and any provider-required verification flow. Review access and retention separately from the general engineering chat.

Acceptance: synthetic ledger only in this package, no funds transferred, CSV export uses safe display text, duplicated event cannot produce duplicate transaction, clear pending and reconciled labels. P13, L02.

## 23 Change log, release and admin operating system

Website log version 1.01 precedes the candidate 1.02 updates. The prior review branch records the model PRD revision A documentation commit ae023c96bf50f3a39ddf05711ce665b6a98c0a4f in flexmyers22/TKOW-FlexVision-Site-Stack-Template. This is a historical observed documentation commit, not evidence of a deployed feature.

The included 1.02 register retains individual proposals and independent implementation, validation and deployment columns. New master revision G records architecture and local simulation only. Do not edit prior log rows to retroactively mark deployed. Add an append-only entry with evidence and timestamp when a change becomes real.

Admin proposed features: project registry, scoped file catalog, equipment/scene revision record, jobs and queue inspection, run diagnostics, permissions review and audit, release registry and status dashboards. A front-end admin panel is not real system authority without server authorization.

Development path: inspect branch and source -> add tests -> minimal proposed route/profile changes -> staging build -> RLS and storage isolation -> user acceptance -> reviewed migration/rollback -> separate authorized commit/merge -> deploy by owner -> verify public routes and authenticated flows -> append release receipt.

Acceptance: no fabricated SHA, actual repository configuration verified, secret scanning passed, review and rollback documented, status split between committed, tested and deployed. P01, P02.

## 24 Reliability, threat model and failure handling

Core threats: prompt injection in documents, unauthorized cross-tenant reads, archive traversal and decompression bombs, malicious media/code or formula export, duplicate jobs, data retention errors, secret leakage, stale telemetry, and unsupported claims about physical equipment or financial transactions.

Mitigations include typed schemas, authorization on every operation, isolation, bounded quotas, read-only default, allowlisted tasks, protected secrets, artifact digests, append-only audit, explicit approvals and separate human review. Do not rely on a model following a prompt for enforcement. Validate inputs and results independently.

Use durable job states queued, running, succeeded, failed, timed out, canceled or needs review. Record attempt IDs, idempotency keys, structured errors and retry policy. Retry read-only computation within limits; no automatic replay of physical requests. Atomic artifact commit uses a controlled directory and output manifest. Failed runs have a receipt and no false success.

Observability includes latency percentiles, queue depth, wait, resource utilization, failures, evidence hit rate, storage remaining, timeouts and version information. Metrics should contain no raw private messages, credentials or device identifiers unless authorized. Incident playbook: contain affected scope, preserve logs, revoke access only by authorized operator, restore validated state, review.

Acceptance: test malformed schema, access denied, corrupt files, oversized files, timeout and duplicate events; report what has actually been exercised. L01, W05, P07.

## 25 Product requirements and phased execution

R01 Preserve website and existing authenticated AI Chat. R02 Add branded Flex-Vision profile mapped to real configured providers. R03 Retain six command assets and enforce registry. R04 Record exact messages and draft/run identity. R05 Implement authorized library file intake and evidence citation. R06 Render approved templates into MD/TXT/JSON/CSV/XLSX plus inert FV/JDM. R07 Keep controlled simulation and scene playback separate from physical control. R08 Adopt durable scoped audit and release records.

Phase 0 (discovery): inspect actual Git branch, server gateway, Supabase metadata and Auth policies, file store, device inventory and current project assets. Phase 1 (local): validate message/path/format contract, fixed calculations, mock provider, synthetic MLFQ and movement. Phase 2 (staging): integrate authenticated project evidence, actual provider mapping, template export, job persistence and admin retrieval. Phase 3 (release): owner review, recovery exercise, approved migrations and staged deployment with verified logs.

Exit gates: correct Unicode message roundtrip; unknown commands rejected; source and output hash; evidence permission; deterministic tests; browser responsiveness; model connection explicitly validated; real database staging isolation; actual deploy receipt. For any physical-control extension, a separate qualified engineering safety project is required.

The package contains a working offline reference demo, not a completed production service. Schedule, staff, cost, target hardware and dependencies are TBD. Prior material is preserved as reference with its original status. Use acceptance_matrix.csv as the implementation backlog.

## 26 Research program and 10,000-page expansion

This release is the first consolidated master volume, with a finite detailed report and companion artifacts. The requested 10,000-page library is a publication program, not represented as already written. A volume budget is provided to expand by topic without padding, duplicating prior work or inventing evidence.

Proposed nine-volume allocation totals 10,000 pages: Foundations 1000; website and identity 1200; model/MCP 1200; files and templates 1200; scheduling and devices 1400; digital twin and product 1200; analytics and enterprise 1200; security/release 800; tests/references 800. Each topic requires a chapter owner, explicit source scope, validation level, examples, version history and reviewer.

Publication mechanism: maintain source registry, chapter ID, build version, status, review queue, output hashes and page budget. Expand each volume in successive independently reviewed releases. Include measured experiments, real source repo inspection, public research, diagrams, reviewed code and test evidence as available. Do not count nested archives, repeated screenshots, planned page budgets or blank pages as completed research.

Prior references are snapshots used to preserve continuity, not audited executable dependencies. Use manifests and source IDs for provenance. Update after IDE testing and sanitized Supabase discovery. New reports must identify source date, changed claims, approved role, limitations and publication scope.

Completion criteria: publication pages genuinely written, reviewed and counted; each technical claim sourced or explicitly proposed; actual validation and deployment statuses separate. This volume is Rev G; all later chapters remain Planned.

## 27 Binary attachments and switch-event update

New user notes add scanned-image light capture, binary attachment metadata and switch-driven event mapping. Store the original byte stream in private object storage, with metadata JSON carrying original file name, artifact ID, exact byte size, SHA-256, declared and detected type, sequence, capture time, source and project scope. Binary bytes are not a string of visual zeroes and ones; optional Base64 is an encoding for transfer and expands size. Do not embed large binary content in CSV or a model prompt. The .jdm metadata and .fv receipt refer to the artifact rather than duplicating its binary bytes.

Input observation: switch channel reads 0 or 1, with previous state, sequence, boot ID, timestamp, quality and source. Record the transition, deduplicate events and keep request state separate from observed state. For a virtual digital twin, the reviewed event mapping can request a simulated valve open/closed display and a simulated pump outlet-pressure record (units and value required for a measurement; unknown otherwise). It can produce a timed UI notification for a TV display. The TV timer is an application timer, not evidence of machinery timing.

For heating/furnace/HVAC, represent proposed or observed state, fan state, temperature and source; do not link a web switch to mains, heater ignition, thermostat bypass or pressure equipment. The real machine's independently engineered controller, safety interlocks, protections and qualified personnel determine safe operation. No model or receipt has physical actuation authority. A UI request or change in a virtual valve does not establish pressure or physical completion.

Acceptance: exact bytes roundtrip and digest matches; numbered frame suffix preserved; repeated event produces one output; source timestamps and status distinguish simulated pressure from measured evidence; screen notification has explicit display duration and expires; hardware requests denied. New schema and synthetic switch demo included.

## 28 UID and authorized password-change automation

Add a password lifecycle workflow to the admin operating-system architecture. A UID is a stable identifier for an account or device and is not a password, reset token or proof of identity. Use the existing trusted identity provider. Do not generate a replacement username/identity from a random code, store passwords in CSV, or allow a model to change credentials.

A self-service password change begins with authenticated identity and recent authentication or an approved recovery flow. Use the provider's built-in reset mechanism; recovery request responses avoid confirming account existence. Use single-use, time-limited, securely generated recovery tokens; do not reveal tokens in application logs, chats, RPA recordings or exports. Rate-limit by appropriate risk signals and require approved identity verification. An admin recovery flow needs delegated permission and recorded reason, without exposing the user's password.

Automation can record requested, verification pending, provider-confirmed, expired, rejected and revoked states; send approved security notifications and create auditable receipts containing only actor, scoped UID, action, timestamps, result and provider event reference. The backend should handle session invalidation and renewal according to policy after verified changes. No secret is stored in an artifact registry or generated by the language model.

For the earlier random code preference (seven digits, an uppercase letter and a special symbol), use a provider-supported verification mechanism rather than inventing authentication security. The proposed code shape is not a security guarantee and never replaces MFA or existing recovery policy. A display label and redacted event identifier are distinct from the secret challenge.

Acceptance: expired/replayed token rejected, unauthorized reset denied, same generic recovery response, audit redaction, appropriate session handling, notification and cross-account isolation. Actual Auth provider configuration and behavior are pending. No password changes, recovery messages or credential generation were executed in this package. W04, W05, P02.

## Sources

- L01: FlexVision_OS_Device_Workload_Scheduling_Research_RevA.md — private Library reference (retained in engineering handoff); lines 1–110 of 119; typed workloads, scheduling, separate device authority
- L02: FlexVision_Master_OS_Research_Report_RevF.pdf — private Library reference (retained in engineering handoff); pages 1–5 of 20; prior local archive; architecture and site/admin baseline
- L03: FlexVision_Master_OS_Architecture_RevE.pdf — private Library reference (retained in engineering handoff); pages 1–3 of 35; host application architecture and evidence
- L04: FlexVision_Digital_Twin_Plant_Viewer_Brief_RevA.md — private Library reference (retained in engineering handoff); lines 1–100; floor grid and proposed coordinate mapping
- L05: MAVS_Digital_Twin_and_Game_Environment_Research_RevC.md — private Library reference (retained in engineering handoff); lines 1–75; historical simulation research, integration pending
- W01: Flex-Vision public home — https://www.flexvision.pro/; public retrieval 2027-01-01; homepage navigation/service context, not implementation
- W02: Flex-Vision AI Chat — https://www.flexvision.pro/ai-chat; public retrieval 2027-01-01; redirected to profile sign-in; user screenshot provides UI evidence
- W03: Model Context Protocol, tools — https://modelcontextprotocol.io/specification/2026-07-28/server/tools; official tool specification research; typed tools, access controls and approval
- W04: Supabase API keys — https://supabase.com/docs/guides/getting-started/api-keys; official documentation research; key handling; actual project not queried
- W05: Supabase securing data — https://supabase.com/docs/guides/database/secure-data; official documentation research; RLS/grants and scoped access
- W06: VS Code Tasks — https://code.visualstudio.com/docs/debugtest/tasks; official documentation research; tasks and process execution
- U01: OS textbook notes and photographed design boards; latest command, capture, device and password notes — Conversation attachments and text; user-provided; design intent, not verified industrial data
- P01: FlexVision_AI_Chat_Update_PRD_RevB.zip — private handoff / reference_packages/FlexVision_AI_Chat_Update_PRD_RevB.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P02: FlexVision_Supabase_Database_Architecture_RevC.zip — private handoff / reference_packages/FlexVision_Supabase_Database_Architecture_RevC.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P03: FlexVision_Library_Model_Pull_RevB.zip — private handoff / reference_packages/FlexVision_Library_Model_Pull_RevB.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P04: FlexVision_Command_Syntax_Environment_RevC.zip — private handoff / reference_packages/FlexVision_Command_Syntax_Environment_RevC.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P05: FlexVision_Model_Command_Architecture_RevA.zip — private handoff / reference_packages/FlexVision_Model_Command_Architecture_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P06: FlexVision_Document_Templates_RevD.zip — private handoff / reference_packages/FlexVision_Document_Templates_RevD.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P07: FlexVision_MCP_Command_Automation_RevA.zip — private handoff / reference_packages/FlexVision_MCP_Command_Automation_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P08: FlexVision_OS_Secure_MLFQ_Job_Package_RevB.zip — private handoff / reference_packages/FlexVision_OS_Secure_MLFQ_Job_Package_RevB.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P09: FlexVision_Cellular_Intelligent_OS_Device_Package_RevA.zip — private handoff / reference_packages/FlexVision_Cellular_Intelligent_OS_Device_Package_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P10: FlexVision_OS_Pixel_Weight_IDE_Playback_RevJ.zip — private handoff / reference_packages/FlexVision_OS_Pixel_Weight_IDE_Playback_RevJ.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P11: FlexVision_PlantViewer_Rosebud_Game_Development_RevC.zip — private handoff / reference_packages/FlexVision_PlantViewer_Rosebud_Game_Development_RevC.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P12: FlexVision_Chip_Energy_Material_Flow_RevK.zip — private handoff / reference_packages/FlexVision_Chip_Energy_Material_Flow_RevK.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P13: FlexVision_Profile_Payment_Security_RevA.zip — private handoff / reference_packages/FlexVision_Profile_Payment_Security_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P14: FlexVision_Master_OS_Site_Admin_RevF.zip — private handoff / reference_packages/FlexVision_Master_OS_Site_Admin_RevF.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P15: TKOW_FlexVision_Blender_Robotics_Animation_RevG.zip — private handoff / reference_packages/TKOW_FlexVision_Blender_Robotics_Animation_RevG.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P16: FlexVision_Shapes_Scanner_Audio_Payment_RevA.zip — private handoff / reference_packages/FlexVision_Shapes_Scanner_Audio_Payment_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P17: FlexVision_Message_Input_Package_1.02.zip — private handoff / reference_packages/FlexVision_Message_Input_Package_1.02.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P18: FlexVision_OS_Image_Quality_Upgrade_Base_RevI.zip — private handoff / reference_packages/FlexVision_OS_Image_Quality_Upgrade_Base_RevI.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained
- P19: FlexVision_Resolution_Calculation_Package_RevA.zip — private handoff / reference_packages/FlexVision_Resolution_Calculation_Package_RevA.zip; archive integrity checked; selected prior documentation reviewed; historical snapshot; implementation status retained

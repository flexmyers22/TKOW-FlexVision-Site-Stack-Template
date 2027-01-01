# PRD — FV-OS file identity and store Rev A
Status: local prototype. Production integration Proposed.

## Requirements
- FR-01 Explicit user-controlled intake, no arbitrary drive enumeration; retain original byte copy and SHA-256.
- FR-02 Recognize known extension and selected header/data structure; mark unsafe/unknown/mismatch for review. No code execution, archive extraction, active media display or arbitrary terminal commands.
- FR-03 UUID per logical upload, persistent registry, append-only upload event, private relative storage path; user-entered C: source path optional, unverified.
- FR-04 Generate local UID page and proposed configurable HTTPS domain allocation. No direct file:// route or C: exposure; server must resolve authorized UID to metadata.
- FR-05 Local metadata chatbot exact commands; show/find/routing/status by query, does not infer image content. Production LLM adapter requires authenticated scoped metadata retrieval, prompt-injection protection, opt-in provider and redaction.
- FR-06 Separate measured catalog storage count and review holds from synthetic ticket selections. Preserve previous ticket research.
- FR-07 Export JSON for integrations; private IDs and paths restricted.

## Proposed production flow
Device file picker → bounded intake validator → private objects + metadata DB → stable page UID → authenticated domain route → optional redacted public component record. Scan QR/NFC/barcode identifies UID only; routing does not authorize device movement, money transfer or code execution. Payment and firmware controllers remain independent.

## UI build type
Native HTML/CSS/JS; dark engineering shell, responsive layout, file intake, registry, UID page, chatbot, ticket simulation. Backend Python standard library and SQLite; no framework lock-in. Production Next.js integration may implement an authenticated route and API backed by private object storage, not direct browser access to Windows filesystem.

## Acceptance
Test byte retention, SHA-256, restart persistence, JSON parse, JPEG mismatch, unknown suffix, distinct IDs, path traversal filename normalization, safe attachment responses, unauthorized POST refusal, metadata query and deterministic ticket totals. Pending: production authentication/RBAC, malware scanning/full decoding, audit chain and crash recovery, disk quotas, scalable queue, browser visual testing on Windows, domain deployment.

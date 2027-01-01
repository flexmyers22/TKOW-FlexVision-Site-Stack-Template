# Flex-Vision OS reference board register — Rev A

Registered: 2027-01-01. These are visual design references, not released engineering specifications.

| Reference | Scope |
| --- | --- |
| [.FV-OS-REFERENCE-BOARD-001](./.FV-OS-REFERENCE-BOARD-001.md) | Shapes and OS architecture |
| [.FV-OS-REFERENCE-BOARD-002](./.FV-OS-REFERENCE-BOARD-002.md) | Product and geometric design |
| [.FV-OS-REFERENCE-BOARD-003](./.FV-OS-REFERENCE-BOARD-003.md) | Business and innovation vision |

Machine-readable registry: [reference_boards.json](./reference_boards.json).

## Proposed integration

Reference board → asset intake → validated metadata → component ID → assembled HTML page → generated QR URL / barcode / NFC identity → selected-component view → optional purchase page or authorized device workflow.

Only a valid, generated and tested QR symbol is a scan payload; decorative finder markers are not sufficient. A scan identifies a component and must not directly activate a device or initiate payment. Device commands require explicit authorization, schema validation, safety interlocks, acknowledgments and event logging. Payment requires separately approved pricing and checkout.

## Publication and verification

Original photographs and private storage identifiers are not included in this public repository. The `image` property is null until an approved asset is published. Capture dates are unknown. Registration is complete; engineering integration remains Proposed. No production code, firmware, hardware configuration or payment integration is modified by this documentation.

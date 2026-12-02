# Smart Facility Electrical Architecture — Rev A

**Date:** 2026-12-01  
**Status:** Proposed  
**Source plan:** FlexVision n8n BMS Digital Plan Rev B  
**Viewer:** toluene-facility-viewer (relative markers; not surveyed)

## 1. Purpose

Start the smart-facility **power architecture** and **electrical connection register** so components can be placed on the plane by zone and linked as Proposed one-line edges—without treating n8n as a live controller.

## 2. Power chain (physical)

```text
GRID-POC-001  →  XFMR-001  →  SWGR-001  →  BUS-001
                                              ├── DISC-001 (process disconnect at LINE)
                                              │      └── FEED-PROCESS-001 (behind plant line)
                                              ├── MTR-001 (meter tap)
                                              ├── BBMS-001 (Building BMS yard)
                                              └── BESS-001 (optional scenario; bidirectional)
                                                    └── BMS-001  (Battery Management System)
```

Utility service voltage, available fault current, and XFMR nameplate for the **target** site remain **Unknown**. Viewer sheet constants in `electrical-rating.ts` are workbook values only; they are not verified site design.

## 3. Control / data chain (Building BMS)

```text
BUS-001 / FEED-CAB-001 → BBMS-001 (Building Management System)
                           ├── sensors / I/O (pending schedule)
                           ├── CTRL-001 site supervisor (Proposed link)
                           └── read-only telemetry → digital plan / viewer (Pending)
```

n8n workflows (WF-DP-001…005) orchestrate **document intake, review, and versioned JSON**—not breaker or BMS actuation.

## 4. Zone binding (facility viewer)

Exterior yards sit **outside the facility, behind the transformer** (further from the slab than XFMR `[30, 8]`).

| Asset | Zone | Marker note |
|-------|------|-------------|
| GRID-POC-001 | `XFMR` yard | `[42, 8]` further out |
| XFMR-001 | `XFMR` | `[30, 8]` |
| SWGR-001 / BUS-001 / MTR-001 | `XFMR` yard | beside XFMR |
| BBMS-001 / CTRL-001 | `BBMS` | `[38, 4]` Building BMS yard behind XFMR |
| BESS-001 / BMS-001 | `BESS` | `[38, 14]` Battery BMS / BESS yard behind XFMR |
| DISC-001 | `DISC` | `[32, 10]` between BESS and east-side LINE |
| FEED-PROCESS-001 | `FEED` | `[28, 6]` at east-side toluene LINE |

Front: vehicle north · door north. Corridor: BESS → DISC → FEED / LINE (east side).

## 5. Connection rules

1. Every edge has `from`, `to`, `type`, `status`, and optional evidence ref.
2. Incomplete terminals stay `PENDING_REVIEW` — do not invent wire gauges or trip settings.
3. `BBMS-001` and `BMS-001` never share one entity type.
4. Optional generation / SST / PV remain scenario classes until selected.

## 6. Next engineering steps (from PRD P0–P2)

1. Attach original `100001-MRBHIVE-BMS` scan as REFERENCE_ONLY evidence.
2. Supply target utility one-line and service basis.
3. Approve entity IDs in `electrical-connections-register.json`.
4. Expand conductors in the viewer from the register only after ID review.

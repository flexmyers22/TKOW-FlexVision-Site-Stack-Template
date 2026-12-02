# n8n BMS Digital Plan (Smart Facility)

Starter architecture for Flex-Vision smart-facility **electrical components and connections**, driven by `FlexVision_N8N_BMS_Digital_Plan_RevB`.

## Status

**Proposed.** Not construction-ready. Target facility voltage / phase / frequency / grounding remain **Unknown** until utility and as-built evidence are attached. School-refurb drawing `100001-MRBHIVE-BMS` is **REFERENCE_ONLY**.

## BMS naming (do not merge)

| ID | Meaning | Zone (exterior, behind XFMR) |
|----|---------|------------------------------|
| `BBMS-001` | **Building** Management System | `BBMS` yard |
| `BMS-001` | **Battery** Management System | `BESS` yard with `BESS-001` |

## Live viewer

- Motion: Navigate (orbit) vs Place (click-to-place) stay separate.
- Electrical graph: Proposed nodes/edges from `lib/electrical-connections.ts` (relative markers).
- Existing XFMR PowerFeed (3φ) remains the exterior feed stand-in.

## Package

See `package/` for the Rev B PRD, sketch-derived component register, and source sketches.

## Build artifacts

| File | Role |
|------|------|
| `FlexVision_Smart_Facility_Electrical_Architecture_RevA.md` | One-line + control-boundary architecture |
| `data/electrical-connections-register.json` | Nodes, edges, zone map (Proposed) |
| `package/` | Filed Rev B package |

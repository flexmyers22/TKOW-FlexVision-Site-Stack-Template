# Flex-Vision Property Buildout Plan — Rev A

**Drawing:** `FV-PROP-BUILDOUT-001`  
**Sheet:** `FlexVision_Property_Buildout_Plan_RevA.svg`  
**Date:** 26 November 2026  
**Status:** Proposed / not for construction  
**Scale:** NTS (not to scale) until a calibrated length is recorded  
**Units on sheet:** Relative plan markers from the plant viewer (not surveyed meters)

## Purpose

Start the engineering drawing set for property build-out of the toluene facility site. This sheet places facility zones, exterior pads, and open items on one schematic plan so later sheets can add surveyed geometry, utilities, and cell details.

## Source basis

| Source | Use |
|---|---|
| `lib/room-zones.ts` | Relative zone markers and Proposed / Pending / Unknown status |
| Property Management workbook | Land / Geography / Plant Layout labels (parcel semantics Unknown) |
| `Plant/zep_plantlayout_8282026.pdf` | Future underlay after scale calibration |
| `schematics/InitialPlantRoom_buildout_11252026.png` | Related room buildout schematic |

## Zone register (sheet 1)

| Zone ID | Name | Status | Marker [E, N] | Notes |
|---|---|---|---|---|
| Z-ROOM-001 | Room shell and access | Pending | [-16, -12] | Origin TBD |
| Z-ECAD-010 | ECAD and PCB assembly | Proposed | [-8, -12] | Storage automation Proposed |
| Z-LOG-020 | Logistics staging | Proposed | [0, -12] | |
| Z-PROD-030 | Product production cells | TBD | [8, -12] | |
| Z-CAB-040 | Electrical cabinets | Proposed | [16, -12] | |
| BOARD | Engineering tracker board | Proposed | [0, -17] | Wall |
| LINE | Toluene Production Line | Proposed | [0, 28] | Exterior pad (relocated from center) |
| EXTRUDE | Plate creation extruder | Proposed | [0, 2] | Interior replacement for chemical-solution pad |
| Z-MAT-050 | Material receiving | TBD | [-16, 12] | |
| Z-INSPECT-060 | Inspection and quality | Proposed | [-8, 12] | |
| Z-EGRESS-070 | Egress and emergency | Pending | [0, 12] | No compliance claim |
| Z-UTIL-080 | Utility corridors | Unknown | [8, 12] | |
| ROVER | Rover parking | Proposed | [16, 8] | Simulated provenance |
| VEHICLE | Vehicle parking | Proposed | [18, 26] | Exterior |
| XFMR | Power transformer | Proposed | [30, 8] | Exterior · 3φ feed Proposed |
| TERRAIN-DRY | Dry terrain baseline | Proposed | [-28, 20] | Friction Unknown |
| TERRAIN-SNOW | Snow terrain scenario | Proposed | [-34, 8] | Friction Unknown |
| TERRAIN-ICE | Ice terrain scenario | Proposed | [-28, -8] | Friction Unknown |

All asset footprints remain **Unknown**.

## Open items before construction use

1. Confirm plan origin and north reference with evidence.
2. Calibrate one known length against the architectural underlay.
3. Reconcile Land / Geography sheet fields (parcel vs area meaning).
4. Record surveyed coordinates only after a survey source is attached.
5. Add approval block signatures when ready for review release.

## Proposed next sheets

| Sheet | Content | Status |
|---|---|---|
| 2 | Exterior utilities and XFMR detail | Proposed |
| 3 | ECAD chip-building cell (Z-ECAD-010) | Proposed |
| 4 | Production line equipment tags | Proposed |

## Revision history

- **Rev A — 26 November 2026:** Initial property build-out plan SVG and zone register from plant viewer markers. No surveyed coordinates claimed.

# Property layout change — LINE exterior / EXTRUDE interior

**Revision:** A  
**Date:** 26 November 2026  
**Status:** Proposed  
**Drawing link:** Update `FV-PROP-BUILDOUT-001` to Rev B when this change is drawn on the plan sheet

## Intent

1. Move the **toluene production line** (`LINE`) from the center floor pad to an **exterior area pad**.
2. Replace the former interior chemical-solution pad with a **plate creation extruder** (`EXTRUDE`).
3. Keep recipe / flow / mass-balance evidence on the **toluene plant computer station** under property management.

## Relative markers (not surveyed)

| Zone | Role | Marker [E, N] | Status |
|---|---|---|---|
| LINE | Exterior toluene production line | `[0, 28]` | Proposed |
| EXTRUDE | Interior plate creation extruder | `[0, 2]` | Proposed |

## Computer station records

Path: `.data/property-management/toluene-plant-computer-station/`

- `FlexVision_Toluene_Plant_Recipe_Flow_Mass_Balance_RevA.xlsx`
- Station README lists Property Management and Electrical rating workbooks

## Unknown until recorded

- Extruder manufacturer / model / envelope
- Plate process recipe and utilities
- Surveyed coordinates for the exterior LINE pad
- Mass-balance values reconciled to the relocated line (workbook Rev A remains the filed source; relocation verification Pending)

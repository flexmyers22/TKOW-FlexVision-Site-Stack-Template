# Rosebud AI — Teachable Lesson Build

**Role:** Development tool for teachable lessons mapped to toluene plant facility zones  
**Status:** Proposed  
**Scope:** Plant viewer digital twin only; not a claim that Rosebud AI is connected or deployed

## Purpose

Hold lesson packages, prompts, and evidence for zone-based teaching builds created with Rosebud AI. Each facility area can receive its own lesson folder as content is added.

## Folder layout

```text
rosebud-ai-teachable-lessons/
  README.md
  zones/
    Z-ROOM-001/
    Z-ECAD-010/
    Z-LOG-020/
    Z-PROD-030/
    Z-CAB-040/
    LINE/
    Z-MAT-050/
    Z-INSPECT-060/
    Z-EGRESS-070/
    Z-UTIL-080/
    ROVER/
    VEHICLE/
    XFMR/
    BOARD/
    TERRAIN-DRY/
    TERRAIN-SNOW/
    TERRAIN-ICE/
```

## Rules

- Lesson content is Proposed until reviewed against the zone record.
- Do not invent surveyed coordinates, verified MAVS results, or connected integrations.
- Keep Unknown / Pending labels when Rosebud export evidence is not attached.
- Learning references already on zones remain separate until a Rosebud lesson file is filed here.

## Next

Add one lesson markdown or export package under the matching `zones/<ZONE_ID>/` folder when the Rosebud build is ready.

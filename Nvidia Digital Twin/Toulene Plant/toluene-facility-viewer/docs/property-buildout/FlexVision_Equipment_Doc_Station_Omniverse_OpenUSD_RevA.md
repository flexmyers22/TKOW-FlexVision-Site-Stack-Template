# Equipment doc station — Omniverse OpenUSD machine pieces (Rev A)

**Date:** 2026-12-01  
**Status:** Pending / Proposed  
**Station asset:** `STATION-EQDOC-001` (zone `Z-CAB-040`, with property-management station `STATION-PM-001`)

## Intent

Update the equipment documentation station for a **production-grade Omniverse build-out** of machine pieces as **OpenUSD** assets (toluene line and related process equipment). This note reserves the workflow; it does **not** invent USD stage paths, surveyed poses, or approved CAD.

## Scope (Pending inputs)

1. Authoritative equipment list / tags for the exterior toluene LINE and process feed path.
2. Source CAD or mesh packages per machine piece (format, units, origin).
3. OpenUSD composition plan (payloads, references, materials, LODs).
4. Binding of USD prims to viewer / digital-twin asset IDs (`LINE-EXT-001`, `FEED-PROCESS-001`, process units).
5. Validation: units, up-axis, meters-per-unit, and Proposed vs verified placement.

## Related placements (viewer, relative)

- Building front: vehicle `[0, 30]`, door on north face
- Toluene LINE on east side `[28, 0]`
- Process FEED at line `[28, 6]`
- Process DISC on BESS↔LINE corridor `[32, 10]`
- BESS power station yard `[40, 14]`

## Non-goals (this revision)

- No fabricated OpenUSD files or prim paths.
- No construction-ready electrical ratings.
- No claim that Omniverse runtime is connected in this viewer build.

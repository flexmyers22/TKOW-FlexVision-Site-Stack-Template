# Environment movement — mode separation (Rev A)

**Date:** 2026-11-26  
**Status:** Research / Proposed  
**Scope:** Plant facility viewer (local)

## Problem

Drag-and-drop placement shared the same canvas pointer path as free orbit navigation. Pausing OrbitControls only while dragging, plus `stopPropagation` on object pointer-down, conflicted with free motion through the environment.

## Decision

1. **Revert live viewer to Navigate-only** (select + orbit/pan). No Place UI in the dashboard.
2. **Park Place prototype** under `docs/environment-movement/` for continued research.
3. Future re-entry requires a **hard mode switch**: Navigate XOR Place.

## Mode contracts (Proposed)

### Navigate (live)

- OrbitControls always enabled (subject to normal camera limits).
- Click selects unit/pad; does not start a ground drag.
- No placement map merge.

### Place (research)

- Entering Place disables OrbitControls for the whole mode.
- Select then drag on y=0 plane; snap 1 m; session PlacementMap.
- Exiting Place clears or freezes placements and restores OrbitControls.
- Labels remain Proposed / Unknown until surveyed.

## Artifacts

| Path | Role |
|------|------|
| `README.md` | Folder index |
| `reference/placement.ts` | Snap + merge helper snapshot |
| `reference/ground-drag.tsx` | Ground-plane drag snapshot |

## Open questions

- Persist placements to fixture vs session-only?
- Should pads and equipment share one Place tool or separate tools?
- Keyboard nudge vs pointer-only?

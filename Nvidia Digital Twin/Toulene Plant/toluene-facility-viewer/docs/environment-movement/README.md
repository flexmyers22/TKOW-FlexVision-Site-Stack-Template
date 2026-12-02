# Environment movement

## Interaction model (live)

| Concern | Owner | Behavior |
|---------|--------|----------|
| **Environment** | Mouse + OrbitControls | Free orbit / pan through the facility (Navigate). Always available. |
| **Items on the plane** | Click select + click place | Fixed to an **area/zone or equipment tag**; movable by **click item → click ground**. Identity does not change—only session x/z. |

Drag-to-move was parked: it conflicted with free environment motion. **Click-to-place** keeps pointer-drag for the camera.

## Modes

| Mode | UI | Pointer |
|------|-----|---------|
| **Navigate** (default) | View / Areas as usual | Drag = camera. Click = select / inspect. |
| **Place** | Toggle in left panel | Drag = camera still. Click object = select. Click ground = snap place (1 m). |

Placements are **session-only**, **Proposed**, not surveyed.

## Research artifacts

- `FlexVision_Environment_Movement_Mode_Separation_RevA.md` — why drag was reverted
- `FlexVision_Environment_Movement_Click_Place_RevB.md` — click-to-place contract
- `reference/ground-drag.tsx` — parked drag prototype (do not wire)
- `reference/placement.ts` — early snap helper snapshot

# Environment movement — click-to-place (Rev B)

**Date:** 2026-11-26  
**Status:** Proposed (live viewer)

## Intent

- Mouse continues to control **environment** motion (orbit / pan).
- Items on the plane stay **fixed to an area or zone** (or equipment tag).
- Those items are **movable by clicking and placement**: select, then click the ground.

## Why not drag

Rev A drag paused OrbitControls mid-gesture and stole pointer ownership from Navigate. Rev B uses **click only** on a place plane so drag remains with the camera.

## Contract

1. Item **identity** (zone id / equipment tag) is unchanged by place.
2. Only **x/z** session offsets update; snap 1 m; not surveyed.
3. Place mode is explicit in the UI; Navigate remains the default.
4. Reset placements returns markers to authored defaults.

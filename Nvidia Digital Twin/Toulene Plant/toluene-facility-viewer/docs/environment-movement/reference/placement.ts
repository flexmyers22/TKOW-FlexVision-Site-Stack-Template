/** Session-only placement offsets. Relative markers; not surveyed coordinates. */
/** Research snapshot — not wired into the live plant viewer. */

export type PlacementMap = Record<string, { x: number; z: number }>

export function snapMeter(value: number, step = 1) {
  return Math.round(value / step) * step
}

export function applyEquipmentPlacements<T extends { tag: string; position: [number, number, number] }>(
  units: T[],
  placements: PlacementMap,
): T[] {
  return units.map((unit) => {
    const placed = placements[unit.tag]
    if (!placed) return unit
    return {
      ...unit,
      position: [placed.x, unit.position[1], placed.z] as [number, number, number],
    }
  })
}

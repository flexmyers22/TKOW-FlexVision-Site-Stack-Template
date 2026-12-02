/** Starter matrix from FlexVision_MAVS_Regression_Lab_Source_RevA. All cases remain Proposed until a pinned MAVS checkout supplies evidence. */

export const MAVS_REGRESSION_LAB = {
  title: "MAVS Regression Lab",
  revision: "Rev A",
  packageName: "FlexVision_MAVS_Regression_Lab_Source_RevA",
  repoUrl: "https://github.com/Mississippi-State-University-OTM/MAVS",
  apiFocus: "UpdateMavsVehicle",
  note: "Checkout, Python environment, and runtime are not assumed present. Friction coefficients and API signatures stay Unknown until sourced from a pinned commit.",
  docsFolder: "MAVS Regression Lab RevA",
} as const

export interface MavsRegressionCase {
  id: string
  title: string
  area: string
  focus: string
  expected: string
  status: "Proposed" | "Pending" | "Verified" | "Failed" | "Blocked"
  terrain: string
  next: string
}

export const MAVS_REGRESSION_CASES: MavsRegressionCase[] = [
  {
    id: "MAVS-REG-001",
    title: "Python vehicle update API smoke test",
    area: "API / vehicle",
    focus: "UpdateMavsVehicle presence, binding, exact call signature",
    expected: "Proposed: documented call executes and produces the specified state update without error.",
    status: "Proposed",
    terrain: "Unknown",
    next: "Search pinned source and Python binding",
  },
  {
    id: "MAVS-REG-002",
    title: "Camera trace repeatability",
    area: "Camera tracing",
    focus: "Camera pose, frame output, timestamps, repeat run",
    expected: "Proposed: fixed scene and config yield expected frames and stable trace metrics within a declared tolerance.",
    status: "Proposed",
    terrain: "Unknown",
    next: "Record source/config; run two repeats",
  },
  {
    id: "MAVS-REG-003",
    title: "Navigation route baseline",
    area: "Navigation",
    focus: "Fixed start/goal, route completion, collision and timeout",
    expected: "Proposed: route completes within documented limits with no unexpected collision; define metrics first.",
    status: "Proposed",
    terrain: "Unknown",
    next: "Capture documented navigation scenario",
  },
  {
    id: "MAVS-REG-004",
    title: "Snow friction vehicle response",
    area: "Terrain / vehicle",
    focus: "Snow terrain parameters, friction response, steering and stopping",
    expected: "Proposed: response follows the pinned model/config; no numeric threshold assumed.",
    status: "Proposed",
    terrain: "Snow · model and coefficient unknown",
    next: "Trace snow setup and run fixed vehicle",
  },
  {
    id: "MAVS-REG-005",
    title: "Ice friction vehicle response",
    area: "Terrain / vehicle",
    focus: "Ice terrain parameters, friction response, steering and stopping",
    expected: "Proposed: response follows the pinned model/config; no numeric threshold assumed.",
    status: "Proposed",
    terrain: "Ice · model and coefficient unknown",
    next: "Trace ice setup and run fixed vehicle",
  },
]

export interface MavsTerrainScenario {
  id: string
  name: string
  surfaceState: string
  frictionInput: string
  status: "Proposed"
  /** Relative exterior marker. Not surveyed. */
  marker: [number, number]
  tint: string
}

export const MAVS_TERRAIN_SCENARIOS: MavsTerrainScenario[] = [
  {
    id: "TERRAIN-DRY",
    name: "Dry baseline",
    surfaceState: "Unknown",
    frictionInput: "Unknown · no coefficient assumed",
    status: "Proposed",
    marker: [-42, 22],
    tint: "#4a453c",
  },
  {
    id: "TERRAIN-SNOW",
    name: "Snow",
    surfaceState: "Model / parameters TBD",
    frictionInput: "Unknown · source required",
    status: "Proposed",
    marker: [-42, 0],
    tint: "#8a9199",
  },
  {
    id: "TERRAIN-ICE",
    name: "Ice",
    surfaceState: "Model / parameters TBD",
    frictionInput: "Unknown · source required",
    status: "Proposed",
    marker: [-42, -20],
    tint: "#6b7a88",
  },
]

export const MAVS_VERIFICATION_STEPS = [
  "Pin MAVS checkout path, remote, HEAD, and working-tree state.",
  "Locate UpdateMavsVehicle declaration, binding, and usage; record signature or no-match.",
  "Follow this checkout's own Python setup; record interpreter and import smoke test.",
  "Run the smallest documented vehicle update; capture expected and observed evidence.",
  "Run camera, navigation, dry, snow, and ice cases against the same revision.",
] as const

export function terrainScenarioById(id: string | null): MavsTerrainScenario | null {
  return MAVS_TERRAIN_SCENARIOS.find((item) => item.id === id) ?? null
}

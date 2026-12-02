/** Proposed smart-facility electrical nodes and connections for the plant viewer.
 * Relative markers only. Not surveyed. Not construction-ready.
 * Placement register: docs/property-buildout/FlexVision_Site_Placement_Register_RevA.md
 */

export type ElectricalNode = {
  id: string
  label: string
  kind: string
  zoneId: string | null
  marker: [number, number]
  status: string
  parent?: string
  scenario?: string
}

export type ElectricalEdge = {
  id: string
  from: string
  to: string
  type: string
  stream: string
  status: string
  bidirectional?: boolean
}

/**
 * Front = north (vehicle + door). East side = toluene LINE.
 * East power: XFMR + BESS → DISC → FEED at LINE.
 */
export const ELECTRICAL_NODES: ElectricalNode[] = [
  { id: "GRID-POC-001", label: "Grid POC", kind: "utility_poc", zoneId: "XFMR", marker: [44, 8], status: "PENDING_SOURCE" },
  { id: "XFMR-001", label: "Site XFMR", kind: "transformer", zoneId: "XFMR", marker: [32, 8], status: "PROPOSED" },
  { id: "SWGR-001", label: "Main switchgear", kind: "switchgear", zoneId: "XFMR", marker: [36, 5], status: "PROPOSED" },
  { id: "BUS-001", label: "Site AC bus", kind: "bus", zoneId: "XFMR", marker: [36, 11], status: "PROPOSED" },
  { id: "MTR-001", label: "Site meter", kind: "meter", zoneId: "XFMR", marker: [34, 13], status: "PROPOSED" },
  { id: "BBMS-001", label: "Building BMS", kind: "building_management_system", zoneId: "BBMS", marker: [40, 2], status: "PROPOSED" },
  { id: "CTRL-001", label: "Site controller", kind: "site_controller", zoneId: "BBMS", marker: [42, 1], status: "PROPOSED" },
  /** Between BESS power station and east-side toluene LINE. */
  { id: "DISC-001", label: "Process disconnect", kind: "disconnect", zoneId: "DISC", marker: [32, 10], status: "PROPOSED" },
  /** At the east-side toluene production line. */
  { id: "FEED-PROCESS-001", label: "Process feed", kind: "feeder", zoneId: "FEED", marker: [28, 6], status: "PROPOSED" },
  { id: "BESS-001", label: "BESS skid", kind: "battery_energy_storage", zoneId: "BESS", marker: [40, 14], status: "PROPOSED", scenario: "optional_storage" },
  { id: "PCS-001", label: "PCS", kind: "power_conversion_system", zoneId: "PCS", marker: [36.5, 12.5], status: "PROPOSED", parent: "BESS-001" },
  { id: "BAT-RACK-001", label: "Battery rack", kind: "battery_rack", zoneId: "BAT-RACK", marker: [43.5, 12.5], status: "PROPOSED", parent: "BESS-001" },
  { id: "BMS-001", label: "Battery BMS", kind: "battery_management_system", zoneId: "BESS", marker: [43.5, 15.5], status: "PROPOSED", parent: "BESS-001" },
]

export const ELECTRICAL_EDGES: ElectricalEdge[] = [
  { id: "E-GRID-XFMR", from: "GRID-POC-001", to: "XFMR-001", type: "ac_feed", stream: "GRID_HV", status: "PENDING_SOURCE" },
  { id: "E-XFMR-SWGR", from: "XFMR-001", to: "SWGR-001", type: "ac_feed", stream: "XFMR_LV", status: "PROPOSED" },
  { id: "E-SWGR-BUS", from: "SWGR-001", to: "BUS-001", type: "ac_feed", stream: "SWGR_TO_BUS", status: "PROPOSED" },
  { id: "E-BUS-MTR", from: "BUS-001", to: "MTR-001", type: "meter_tap", stream: "BUS_METER", status: "PROPOSED" },
  { id: "E-BUS-DISC", from: "BUS-001", to: "DISC-001", type: "feeder", stream: "PROCESS_FEEDER", status: "PROPOSED" },
  /** Corridor from BESS power station through disconnect to line feed. */
  { id: "E-BESS-DISC", from: "BESS-001", to: "DISC-001", type: "breaker_path", stream: "BESS_TO_PROCESS", status: "PROPOSED", bidirectional: true },
  { id: "E-DISC-FEED", from: "DISC-001", to: "FEED-PROCESS-001", type: "load_feed", stream: "PROCESS_LOAD", status: "PROPOSED" },
  { id: "E-BUS-BBMS", from: "BUS-001", to: "BBMS-001", type: "control_power", stream: "BBMS_SUPPLY", status: "PROPOSED" },
  { id: "E-BBMS-CTRL", from: "BBMS-001", to: "CTRL-001", type: "supervisory", stream: "BBMS_CTRL", status: "PROPOSED" },
  { id: "E-BUS-BESS", from: "BUS-001", to: "BESS-001", type: "breaker_path", stream: "BESS_AC", status: "PROPOSED", bidirectional: true },
  { id: "E-BESS-PCS", from: "BESS-001", to: "PCS-001", type: "ac_dc", stream: "PCS_LINK", status: "PROPOSED", bidirectional: true },
  { id: "E-PCS-RACK", from: "PCS-001", to: "BAT-RACK-001", type: "dc_link", stream: "DC_RACK", status: "PROPOSED", bidirectional: true },
  { id: "E-RACK-BMS", from: "BAT-RACK-001", to: "BMS-001", type: "sense", stream: "BMS_SENSE", status: "PROPOSED" },
]

/** Rendered by BessYard — skip generic electrical boxes for these. */
export const BESS_YARD_NODE_IDS = new Set(["BESS-001", "PCS-001", "BAT-RACK-001", "BMS-001"])

export function electricalNodeById(id: string) {
  return ELECTRICAL_NODES.find((node) => node.id === id) ?? null
}

export function nodeWorldPosition(node: ElectricalNode, y = 0.35): [number, number, number] {
  return [node.marker[0], y, node.marker[1]]
}

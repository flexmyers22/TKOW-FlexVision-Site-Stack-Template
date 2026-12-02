import { PLANT_EQUIPMENT } from "@/lib/plant-data"
import { ROOM_ZONES } from "@/lib/room-zones"
import { TRANSFORMER_RATING_LINES } from "@/lib/electrical-rating"
import { MAVS_REGRESSION_CASES, MAVS_REGRESSION_LAB, MAVS_TERRAIN_SCENARIOS, MAVS_VERIFICATION_STEPS } from "@/lib/mavs-regression-lab"
import { ENGINEERING_BOARD } from "@/lib/engineering-board"

/** Local plant-viewer knowledge pack. This chat is separate from the main Flex-Vision /ai-chat site. */
export function plantChatContext() {
  return {
    app: "Toluene plant viewer AI chat",
    scope: "Local digital twin on this plant viewer only. Not the public Flex-Vision website AI Chat.",
    rules: [
      "Do not invent surveyed coordinates, MAVS Pass results, friction coefficients, or connected integrations.",
      "Mark Proposed, Pending, Unknown, or Simulated when the record says so.",
      "OpenUSD alignment and live MAVS execution remain Pending unless evidence is attached.",
    ],
    equipment: PLANT_EQUIPMENT.map((unit) => ({
      tag: unit.tag,
      name: unit.name,
      type: unit.type,
      status: unit.status,
      description: unit.description,
    })),
    areas: ROOM_ZONES.map((zone) => ({
      id: zone.id,
      name: zone.name,
      status: zone.status,
      provenance: zone.provenance,
      exterior: Boolean(zone.exterior),
      marker: zone.marker,
      description: zone.description,
    })),
    transformer: TRANSFORMER_RATING_LINES,
    engineeringBoard: {
      title: ENGINEERING_BOARD.title,
      docsLabel: ENGINEERING_BOARD.docsLabel,
      docsNote: ENGINEERING_BOARD.docsNote,
      trackerFolder: ENGINEERING_BOARD.trackerFolder,
      fieldToFlowFolder: ENGINEERING_BOARD.fieldToFlowFolder,
    },
    mavs: {
      lab: MAVS_REGRESSION_LAB,
      cases: MAVS_REGRESSION_CASES,
      terrain: MAVS_TERRAIN_SCENARIOS.map(({ id, name, surfaceState, frictionInput, status }) => ({
        id,
        name,
        surfaceState,
        frictionInput,
        status,
      })),
      verificationSteps: [...MAVS_VERIFICATION_STEPS],
      syntheticRun: "RUN-SYNTH-PERIMETER-001",
    },
  }
}

export function answerFromPlantContext(question: string) {
  const q = question.toLowerCase()
  const context = plantChatContext()

  if (/mavs|rover|terrain|snow|ice|regression/.test(q)) {
    return [
      "Plant viewer MAVS context (Proposed / synthetic unless noted):",
      `- Lab: ${context.mavs.lab.title} ${context.mavs.lab.revision}`,
      `- Synthetic run: ${context.mavs.syntheticRun}`,
      `- Cases: ${context.mavs.cases.map((item) => `${item.id} (${item.status})`).join(", ")}`,
      `- Terrain pads: ${context.mavs.terrain.map((item) => `${item.name} · ${item.status}`).join("; ")}`,
      "- Friction coefficients and UpdateMavsVehicle signature remain Unknown until a pinned checkout supplies evidence.",
      "",
      "Verification sequence:",
      ...context.mavs.verificationSteps.map((step, index) => `${index + 1}. ${step}`),
    ].join("\n")
  }

  if (/transformer|xfmr|electrical|3[- ]?phase|voltage|amp/.test(q)) {
    return [
      "Power transformer (Proposed rating from the Electrical rating sheet):",
      ...context.transformer.map(([label, value]) => `- ${label}: ${value}`),
      "Surveyed coordinates remain Unknown.",
    ].join("\n")
  }

  if (/board|tracker|engineering docs|field to flow|library/.test(q)) {
    return [
      "Engineering board (plant viewer):",
      `- ${context.engineeringBoard.title}`,
      `- ${context.engineeringBoard.docsNote}`,
      `- Tracker folder: ${context.engineeringBoard.trackerFolder}`,
      `- Field to Flow folder: ${context.engineeringBoard.fieldToFlowFolder}`,
      "Select the wall board in the facility Areas list to load live linked docs.",
    ].join("\n")
  }

  if (/area|zone|parking|room|layout/.test(q)) {
    return [
      "Facility areas (relative markers, not surveyed):",
      ...context.areas.map((zone) => `- ${zone.id} · ${zone.name} · ${zone.status} · marker [${zone.marker.join(", ")}]`),
    ].join("\n")
  }

  if (/equipment|unit|reactor|pump|tank|column|heater|r101|tag/.test(q)) {
    return [
      "Plant units on the production floor:",
      ...context.equipment.map((unit) => `- ${unit.tag} · ${unit.name} · ${unit.type} · ${unit.status}`),
      "Use Equipment Inspector on the facility view for detail.",
    ].join("\n")
  }

  return [
    "This is the plant viewer AI chat — separate from the main Flex-Vision site AI Chat.",
    "Ask about plant units, areas, the transformer, the engineering board, or the MAVS regression lab.",
    "Local rules:",
    ...context.rules.map((rule) => `- ${rule}`),
  ].join("\n")
}

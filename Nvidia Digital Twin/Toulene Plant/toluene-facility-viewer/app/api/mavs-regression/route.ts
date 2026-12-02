import { access } from "node:fs/promises"
import path from "node:path"
import {
  MAVS_REGRESSION_CASES,
  MAVS_REGRESSION_LAB,
  MAVS_TERRAIN_SCENARIOS,
  MAVS_VERIFICATION_STEPS,
} from "@/lib/mavs-regression-lab"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const FIXTURE_CANDIDATES = [
  path.resolve(process.cwd(), "fixtures", "mavs-regression-lab"),
  path.resolve(process.cwd(), "..", "..", "..", ".data", "mavs-regression-lab"),
]

async function resolveFixtureRoot() {
  for (const candidate of FIXTURE_CANDIDATES) {
    try {
      await access(path.join(candidate, "README.md"))
      return candidate
    } catch {
      // Try the next known local path.
    }
  }
  return null
}

export async function GET() {
  const fixturePath = await resolveFixtureRoot()
  return Response.json({
    linked: Boolean(fixturePath),
    lab: MAVS_REGRESSION_LAB,
    cases: MAVS_REGRESSION_CASES,
    terrain: MAVS_TERRAIN_SCENARIOS.map(({ id, name, surfaceState, frictionInput, status, marker }) => ({
      id,
      name,
      surfaceState,
      frictionInput,
      status,
      marker,
    })),
    verificationSteps: [...MAVS_VERIFICATION_STEPS],
    fixturePath,
    packageNote: fixturePath
      ? "Local package copy is available for a later pull. Runtime MAVS execution is not assumed."
      : "Package files were not found beside the plant viewer. Sites zip remains the source for a later pull.",
  })
}

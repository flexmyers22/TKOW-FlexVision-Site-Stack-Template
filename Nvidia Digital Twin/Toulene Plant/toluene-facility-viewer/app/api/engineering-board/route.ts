import { readdir, readFile, realpath, stat } from "node:fs/promises"
import path from "node:path"
import { ENGINEERING_BOARD } from "@/lib/engineering-board"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const TRACKER_REL = path.join(ENGINEERING_BOARD.trackerFolder, ENGINEERING_BOARD.trackerFile)
const FIELD_TO_FLOW_REL = ENGINEERING_BOARD.fieldToFlowFolder
const DOCS_CANDIDATES = [
  path.resolve(process.cwd(), "..", "..", "..", ".data", "engineering-docs"),
  path.resolve(process.cwd(), ".data", "engineering-docs"),
  path.resolve(process.cwd(), "..", "..", "..", "..", ".data", "engineering-docs"),
]

async function listTopDocs(root: string) {
  const entries = await readdir(root, { withFileTypes: true })
  return entries
    .filter((entry) => !entry.name.startsWith("."))
    .slice(0, 40)
    .map((entry) => ({
      name: entry.name,
      kind: entry.isDirectory() ? "folder" : "file",
    }))
}

async function resolveDocsLink() {
  for (const candidate of DOCS_CANDIDATES) {
    try {
      return await realpath(candidate)
    } catch {
      // Try the next known local path.
    }
  }
  throw new Error("The Engineering Docs link is not available from this plant viewer.")
}

async function readProjectCreationPrd(docsPath: string) {
  const folderPath = path.join(docsPath, ENGINEERING_BOARD.projectCreationFolder)
  const filePath = path.join(folderPath, ENGINEERING_BOARD.projectCreationFile)
  const [text, info, files] = await Promise.all([
    readFile(filePath, "utf8"),
    stat(filePath),
    readdir(folderPath),
  ])
  const titleMatch = text.match(/^#\s+(.+)$/m)
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
  const summary = lines.find((line) => !line.startsWith("#") && !line.startsWith("**") && line.length > 40) ?? ""
  return {
    title: titleMatch?.[1] ?? "Project Creation PRD",
    revision: "Rev C",
    path: filePath,
    bytes: info.size,
    files,
    summary: summary.slice(0, 280),
  }
}

async function readFieldToFlow(docsPath: string) {
  const folderPath = path.join(docsPath, FIELD_TO_FLOW_REL)
  const copyPath = path.join(folderPath, ENGINEERING_BOARD.fieldToFlowCopy)
  const readmePath = path.join(folderPath, ENGINEERING_BOARD.fieldToFlowReadme)
  const deckPath = path.join(folderPath, ENGINEERING_BOARD.fieldToFlowDeck)
  const [copyText, readmeText, deckInfo, files] = await Promise.all([
    readFile(copyPath, "utf8"),
    readFile(readmePath, "utf8"),
    stat(deckPath),
    readdir(folderPath),
  ])
  const lines = copyText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
  return {
    title: "From Field to Flow",
    revision: "Rev A",
    path: folderPath,
    deck: ENGINEERING_BOARD.fieldToFlowDeck,
    deckBytes: deckInfo.size,
    files,
    readme: readmeText.trim(),
    poemLines: lines.slice(0, 8),
  }
}

export async function GET() {
  try {
    const docsPath = await resolveDocsLink()
    const trackerPath = path.join(docsPath, TRACKER_REL)
    const trackerText = await readFile(trackerPath, "utf8")
    const trackerInfo = await stat(trackerPath)
    const packages = [...trackerText.matchAll(/^\| (WP-\d+) \| ([^|]+) \| ([^|]+) \|/gm)].map((match) => ({
      id: match[1].trim(),
      intent: match[2].trim(),
      state: match[3].trim(),
    }))
    const gates = [...trackerText.matchAll(/^\| (G\d) \| ([^|]+) \|/gm)].map((match) => ({
      id: match[1].trim(),
      milestone: match[2].trim(),
    }))
    const [fieldToFlow, projectCreationPrd] = await Promise.all([
      readFieldToFlow(docsPath),
      readProjectCreationPrd(docsPath).catch(() => null),
    ])
    return Response.json({
      linked: true,
      docsPath,
      docsLabel: ENGINEERING_BOARD.docsLabel,
      docsNote: ENGINEERING_BOARD.docsNote,
      entries: await listTopDocs(docsPath),
      tracker: {
        title: "Flex-Vision Toluene Plant Engineering & Integration Tracker",
        revision: "Rev A",
        path: trackerPath,
        bytes: trackerInfo.size,
        workPackages: packages.slice(0, 8),
        gates: gates.slice(0, 6),
        liveUrl: ENGINEERING_BOARD.liveTracker,
      },
      fieldToFlow,
      projectCreationPrd,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "The engineering board could not be read."
    return Response.json({ linked: false, error: message }, { status: 400 })
  }
}

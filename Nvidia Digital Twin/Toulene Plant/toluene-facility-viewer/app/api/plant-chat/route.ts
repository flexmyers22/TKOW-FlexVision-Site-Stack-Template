import { answerFromPlantContext, plantChatContext } from "@/lib/plant-chat-context"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  return Response.json({
    app: "plant-viewer-ai-chat",
    separateFromSiteAiChat: true,
    context: plantChatContext(),
  })
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: string }
    const message = body.message?.trim()
    if (!message) {
      return Response.json({ error: "Enter a plant viewer question." }, { status: 400 })
    }
    return Response.json({
      app: "plant-viewer-ai-chat",
      separateFromSiteAiChat: true,
      reply: answerFromPlantContext(message),
      grounded: true,
      model: "local-plant-context",
      note: "Answers are grounded in this plant viewer’s local records only. A hosted LLM is not connected in this build.",
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "The plant chat could not answer."
    return Response.json({ error: message }, { status: 400 })
  }
}

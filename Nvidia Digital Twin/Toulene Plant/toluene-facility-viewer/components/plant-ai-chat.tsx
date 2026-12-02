"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, CircuitBoard, LoaderCircle, Send } from "lucide-react"

type ChatTurn = {
  role: "user" | "assistant"
  text: string
}

const STARTERS = [
  "What MAVS regression cases are Proposed?",
  "Summarize the power transformer rating.",
  "List plant areas and their status.",
  "What does the engineering board link to?",
]

export function PlantAiChat() {
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      role: "assistant",
      text: "Plant viewer AI chat. This build is separate from the main Flex-Vision site AI Chat. Ask about units, areas, the transformer, the engineering board, or the MAVS regression lab. Unverified values stay Unknown or Proposed.",
    },
  ])

  async function send(message: string) {
    const trimmed = message.trim()
    if (!trimmed || busy) return
    setBusy(true)
    setError(null)
    setTurns((current) => [...current, { role: "user", text: trimmed }])
    setInput("")
    try {
      const response = await fetch("/api/plant-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      })
      const body = (await response.json()) as { reply?: string; error?: string; note?: string }
      if (!response.ok || !body.reply) throw new Error(body.error ?? "The plant chat could not answer.")
      setTurns((current) => [
        ...current,
        { role: "assistant", text: body.note ? `${body.reply}\n\n${body.note}` : body.reply },
      ])
    } catch (err) {
      setError(err instanceof Error ? err.message : "The plant chat could not answer.")
    } finally {
      setBusy(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void send(input)
  }

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <header className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <CircuitBoard className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-sm font-semibold leading-tight">Plant viewer AI chat</h1>
            <p className="text-[11px] text-muted-foreground">Separate build for toluene facility updates · local grounding</p>
          </div>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to facility
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 overflow-hidden p-4">
        <div className="flex flex-wrap gap-2">
          {STARTERS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={busy}
              onClick={() => void send(prompt)}
              className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground hover:text-foreground"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto rounded-lg border border-border bg-card/70 p-3">
          {turns.map((turn, index) => (
            <div
              key={`${turn.role}-${index}`}
              className={`max-w-[92%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm ${
                turn.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground"
              }`}
            >
              {turn.text}
            </div>
          ))}
        </div>

        {error && <p className="text-xs text-[var(--status-fault)]">{error}</p>}

        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about this plant viewer…"
            className="min-w-0 flex-1 rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground"
            aria-label="Plant viewer chat message"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send
          </button>
        </form>
      </main>
    </div>
  )
}

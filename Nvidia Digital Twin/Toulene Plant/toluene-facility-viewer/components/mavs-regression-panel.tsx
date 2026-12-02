"use client"

import { useEffect, useState } from "react"
import type { MavsRegressionCase } from "@/lib/mavs-regression-lab"
import { MAVS_REGRESSION_LAB } from "@/lib/mavs-regression-lab"

interface MavsRegressionView {
  linked: boolean
  lab: typeof MAVS_REGRESSION_LAB
  cases: MavsRegressionCase[]
  terrain: { id: string; name: string; surfaceState: string; frictionInput: string; status: string }[]
  verificationSteps: string[]
  fixturePath: string | null
  packageNote: string
}

export function MavsRegressionPanel({
  terrainId,
  onSelectTerrain,
}: {
  terrainId: string | null
  onSelectTerrain: (id: string | null) => void
}) {
  const [lab, setLab] = useState<MavsRegressionView | null>(null)

  useEffect(() => {
    fetch("/api/mavs-regression")
      .then(async (response) => {
        const body = (await response.json()) as MavsRegressionView
        setLab(body)
      })
      .catch(() => setLab(null))
  }, [])

  if (!lab) {
    return (
      <section className="rounded-lg border border-border bg-card/85 p-3 backdrop-blur-md">
        <p className="text-[11px] text-muted-foreground">Loading MAVS regression lab…</p>
      </section>
    )
  }

  return (
    <section className="rounded-lg border border-border bg-card/85 p-3 backdrop-blur-md">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Regression lab</p>
      <h2 className="text-sm font-semibold text-foreground">{lab.lab.title}</h2>
      <p className="mt-1 text-[11px] text-muted-foreground">{lab.lab.revision} · {lab.lab.packageName}</p>
      <p className="mt-1 text-[11px] text-muted-foreground">{lab.lab.note}</p>
      <p className="mt-2 font-mono text-[10px] text-foreground">API focus · {lab.lab.apiFocus} · Unverified</p>

      <div className="mt-3">
        <p className="mb-1 text-[11px] font-semibold text-foreground">Starter matrix</p>
        <ul className="max-h-40 space-y-1 overflow-y-auto">
          {lab.cases.map((item) => (
            <li key={item.id} className="rounded border border-border px-2 py-1 text-[11px]">
              <span className="font-mono text-foreground">{item.id}</span>
              <span className="ml-2 text-muted-foreground">{item.status}</span>
              <p className="mt-0.5 text-foreground">{item.title}</p>
              <p className="text-[10px] text-muted-foreground">{item.area} · {item.terrain}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <p className="mb-1 text-[11px] font-semibold text-foreground">Terrain scenarios</p>
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            className="rounded-full border border-border px-2 py-0.5 text-[10px] text-foreground"
            aria-pressed={!terrainId}
            onClick={() => onSelectTerrain(null)}
          >
            None
          </button>
          {lab.terrain.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rounded-full border border-border px-2 py-0.5 text-[10px] text-foreground"
              aria-pressed={terrainId === item.id}
              onClick={() => onSelectTerrain(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        {lab.terrain.map((item) =>
          terrainId === item.id ? (
            <p key={item.id} className="mt-2 text-[10px] text-muted-foreground">
              {item.name}: {item.surfaceState}. Friction {item.frictionInput}. Status {item.status}.
            </p>
          ) : null,
        )}
      </div>

      <div className="mt-3">
        <p className="mb-1 text-[11px] font-semibold text-foreground">Verification sequence</p>
        <ol className="list-decimal space-y-1 pl-4 text-[10px] text-muted-foreground">
          {lab.verificationSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <p className="mt-3 break-all font-mono text-[10px] text-muted-foreground" title={lab.fixturePath ?? undefined}>
        {lab.packageNote}
      </p>
    </section>
  )
}

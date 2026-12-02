"use client"

import { ACCENT_HEX } from "@/lib/scene-colors"
import { SceneLabel } from "./scene-label"

export type BessComponentId = "BESS-001" | "PCS-001" | "BAT-RACK-001" | "BMS-001"

type BessYardProps = {
  selectedId: string | null
  selectedComponent?: string | null
  onSelect: (zoneId: string, componentId: BessComponentId) => void
}

/** Exterior BESS yard behind XFMR — each component is separately clickable. Proposed. */
export function BessYard({ selectedId, selectedComponent = null, onSelect }: BessYardProps) {
  const yardActive = selectedId === "BESS" || selectedId === "PCS" || selectedId === "BAT-RACK"
  const units: {
    id: BessComponentId
    zoneId: string
    label: string
    position: [number, number, number]
    size: [number, number, number]
  }[] = [
    { id: "BESS-001", zoneId: "BESS", label: "BESS skid", position: [40, 0.7, 14], size: [3.2, 1.4, 2.2] },
    { id: "PCS-001", zoneId: "PCS", label: "PCS", position: [36.5, 0.65, 12.5], size: [2.0, 1.3, 1.6] },
    { id: "BAT-RACK-001", zoneId: "BAT-RACK", label: "Battery rack", position: [43.5, 0.85, 12.5], size: [1.8, 1.7, 1.4] },
    { id: "BMS-001", zoneId: "BESS", label: "Battery BMS", position: [43.5, 0.55, 15.5], size: [1.4, 1.0, 1.0] },
  ]

  return (
    <group>
      {/* Yard pad */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[40, 0.03, 14]}
        onClick={(event) => {
          event.stopPropagation()
          onSelect("BESS", "BESS-001")
        }}
      >
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial
          color={yardActive ? ACCENT_HEX : "#2a2e36"}
          metalness={0.15}
          roughness={0.85}
          transparent
          opacity={0.55}
        />
      </mesh>
      <SceneLabel
        position={[40, 0.35, 10.2]}
        title="BESS YARD"
        subtitle="Behind XFMR · Proposed"
        selected={yardActive}
        fontSize={0.26}
      />

      {units.map((unit) => {
        const selected = selectedComponent === unit.id || selectedId === unit.zoneId
        const color = selected ? ACCENT_HEX : unit.id === "BMS-001" ? "#7a8494" : "#aeb4bf"
        return (
          <group key={unit.id} position={unit.position}>
            <mesh
              castShadow
              onClick={(event) => {
                event.stopPropagation()
                onSelect(unit.zoneId, unit.id)
              }}
              onPointerOver={(event) => {
                event.stopPropagation()
                document.body.style.cursor = "pointer"
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto"
              }}
            >
              <boxGeometry args={unit.size} />
              <meshStandardMaterial color={color} metalness={0.5} roughness={0.4} />
            </mesh>
            <SceneLabel
              position={[0, unit.size[1] / 2 + 0.55, 0]}
              title={unit.id}
              subtitle={`${unit.label} · Proposed`}
              selected={selected}
              color={color}
              fontSize={0.2}
            />
          </group>
        )
      })}
    </group>
  )
}

"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Grid } from "@react-three/drei"
import { Quaternion, Vector3 } from "three"
import { EquipmentMesh } from "./equipment-mesh"
import { PipeRun } from "./pipe-run"
import { SceneLabel } from "./scene-label"
import { PlacePlane } from "./place-plane"
import { FacilityShell } from "./facility-shell"
import { WallPallet } from "./wall-pallet"
import { BessYard } from "./bess-yard"
import { PLANT_PIPES, type Equipment } from "@/lib/plant-data"
import { ROOM_ZONES, roomZoneById } from "@/lib/room-zones"
import { MAVS_TERRAIN_SCENARIOS, terrainScenarioById } from "@/lib/mavs-regression-lab"
import {
  BESS_YARD_NODE_IDS,
  ELECTRICAL_EDGES,
  ELECTRICAL_NODES,
  electricalNodeById,
  nodeWorldPosition,
} from "@/lib/electrical-connections"
import { SITE_DIMENSIONS } from "@/lib/site-dimensions"
import { ACCENT_HEX, FLOOR_COLOR, TERRAIN_COLOR } from "@/lib/scene-colors"

interface PlantSceneProps {
  equipment: Equipment[]
  selectedTag: string | null
  onSelect: (tag: string | null) => void
  areaId?: string | null
  onSelectArea?: (id: string) => void
  rover?: { x_m: number; y_m: number } | null
  roverPath?: { x_m: number; y_m: number }[]
  terrainId?: string | null
  placeMode?: boolean
  areaPlacements?: Record<string, { x: number; z: number }>
  onPlace?: (id: string, x: number, z: number) => void
  selectedElectricalId?: string | null
  onSelectElectrical?: (zoneId: string, componentId: string) => void
}

export function PlantScene({
  equipment,
  selectedTag,
  onSelect,
  areaId = null,
  onSelectArea,
  rover,
  roverPath = [],
  terrainId = null,
  placeMode = false,
  areaPlacements = {},
  onPlace,
  selectedElectricalId = null,
  onSelectElectrical,
}: PlantSceneProps) {
  const byTag = (tag: string) => equipment.find((e) => e.tag === tag) as Equipment
  const terrain = terrainScenarioById(terrainId)
  const placeTarget = selectedTag ?? areaId

  return (
    <Canvas
      shadows
      camera={{ position: [0, 46, 32], fov: 42 }}
      dpr={[1, 2]}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={[FLOOR_COLOR]} />
      <fog attach="fog" args={[FLOOR_COLOR, 90, 180]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[8, 14, 6]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-28}
        shadow-camera-right={28}
        shadow-camera-top={28}
        shadow-camera-bottom={-28}
      />
      <Environment preset="warehouse" />

      <Terrain surfaceTint={terrain?.tint ?? null} />
      {/* Plant floor. The slab is the facility interior. Terrain continues outside it. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[SITE_DIMENSIONS.facilitySlab.widthX, SITE_DIMENSIONS.facilitySlab.depthZ]} />
        <meshStandardMaterial color={FLOOR_COLOR} metalness={0.1} roughness={0.9} />
      </mesh>
      <FacilityShell
        selected={areaId === "SHELL" || areaId === "Z-ROOM-001"}
        onSelect={() => onSelectArea?.("SHELL")}
      />
      <Grid
        position={[0, 0, 0]}
        args={[80, 80]}
        cellSize={1}
        cellThickness={0.6}
        cellColor="#2c3038"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#6d7380"
        fadeDistance={100}
        fadeStrength={1.5}
        infiniteGrid
      />

      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={70} blur={2.2} far={12} />

      {/* Click-to-place ground (under units). Drag stays with OrbitControls. */}
      <PlacePlane
        enabled={placeMode}
        activeId={placeTarget}
        onPlace={(id, x, z) => onPlace?.(id, x, z)}
      />

      {/* Pipe network */}
      {PLANT_PIPES.map((pipe) => {
        const a = byTag(pipe.from)
        const b = byTag(pipe.to)
        const active = a.status === "running" && b.status !== "idle"
        return (
          <PipeRun key={`${pipe.from}-${pipe.to}`} from={a.position} to={b.position} active={active} />
        )
      })}

      {/* Equipment units */}
      {equipment.map((eq) => (
        <EquipmentMesh
          key={eq.tag}
          equipment={eq}
          selected={selectedTag === eq.tag}
          onSelect={onSelect}
          placeMode={placeMode}
        />
      ))}

      {roverPath.length > 1 && <RoverRoute poses={roverPath} />}
      {rover && <PlantRover position={[rover.x_m, 0, rover.y_m]} />}

      <ProductionLine
        selected={areaId === "LINE"}
        onSelect={() => onSelectArea?.("LINE")}
        placeMode={placeMode}
        placement={areaPlacements.LINE}
      />
      <ExtruderCell
        selected={areaId === "EXTRUDE"}
        onSelect={() => onSelectArea?.("EXTRUDE")}
        placeMode={placeMode}
        placement={areaPlacements.EXTRUDE}
      />
      <PowerFeed selected={areaId === "XFMR"} onSelect={() => onSelectArea?.("XFMR")} />
      <ElectricalArchitecture
        selectedId={areaId}
        onSelectZone={(zoneId) => onSelectArea?.(zoneId)}
      />
      <BessYard
        selectedId={areaId}
        selectedComponent={selectedElectricalId}
        onSelect={(zoneId, componentId) => {
          onSelectElectrical?.(zoneId, componentId)
          onSelectArea?.(zoneId)
        }}
      />
      <WallPallet
        selected={areaId === "WALL-PALLET"}
        onSelect={() => onSelectArea?.("WALL-PALLET")}
        placement={areaPlacements["WALL-PALLET"]}
      />
      <WallBoard selected={areaId === "BOARD"} onSelect={() => onSelectArea?.("BOARD")} />
      {ROOM_ZONES.filter((zone) => zone.id !== "LINE" && zone.id !== "EXTRUDE" && zone.id !== "BOARD" && zone.id !== "SHELL" && zone.id !== "WALL-PALLET" && zone.id !== "FEED" && zone.id !== "DISC" && zone.id !== "BESS" && zone.id !== "PCS" && zone.id !== "BAT-RACK" && !zone.id.startsWith("TERRAIN-")).map((zone) => {
        const placed = areaPlacements[zone.id]
        return (
          <AreaPad
            key={zone.id}
            id={
              zone.id === "ROVER" ? "Rover"
              : zone.id === "VEHICLE" ? "Vehicle"
              : zone.id === "BBMS" ? "BBMS"
              : zone.id === "BESS" ? "BESS"
              : zone.id
            }
            name={
              zone.id === "ROVER" || zone.id === "VEHICLE" ? "Parking"
              : zone.id === "BBMS" ? "Building BMS yard"
              : zone.id === "BESS" ? "Battery BMS yard"
              : zone.name
            }
            position={[placed?.x ?? zone.marker[0], 0.04, placed?.z ?? zone.marker[1]]}
            selected={areaId === zone.id}
            onSelect={() => onSelectArea?.(zone.id)}
            placeMode={placeMode}
          />
        )
      })}
      {MAVS_TERRAIN_SCENARIOS.map((scenario) => {
        const placed = areaPlacements[scenario.id]
        return (
          <AreaPad
            key={scenario.id}
            id={scenario.id.replace("TERRAIN-", "")}
            name={scenario.name}
            position={[placed?.x ?? scenario.marker[0], 0.05, placed?.z ?? scenario.marker[1]]}
            selected={areaId === scenario.id || terrainId === scenario.id}
            onSelect={() => onSelectArea?.(scenario.id)}
            placeMode={placeMode}
          />
        )
      })}
      <AreaFocus zoneId={areaId} areaPlacements={areaPlacements} />

      <OrbitControls
        makeDefault
        enablePan
        minDistance={6}
        maxDistance={120}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 0, 0]}
      />
    </Canvas>
  )
}

function Terrain({ surfaceTint }: { surfaceTint: string | null }) {
  const mounds: [number, number, number][] = [[-30, 22, 7], [34, -6, 5], [-26, -24, 6], [6, 36, 4.5], [-40, -30, 6], [45, 18, 5]]
  const ground = surfaceTint ?? TERRAIN_COLOR
  const { widthX, depthZ } = SITE_DIMENSIONS.terrain
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[widthX, depthZ]} />
        <meshStandardMaterial color={ground} roughness={1} metalness={0} />
      </mesh>
      {mounds.map(([x, z, size]) => (
        <mesh key={`${x}-${z}`} position={[x, -0.15, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[size, 24]} />
          <meshStandardMaterial color={surfaceTint ? ground : "#3a342c"} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

function PlantRover({ position }: { position: [number, number, number] }) {
  const wheels: [number, number, number][] = [[-0.48, 0.16, -0.62], [0.48, 0.16, -0.62], [-0.48, 0.16, 0.62], [0.48, 0.16, 0.62]]
  return (
    <group position={position}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.2, 0.42, 1.9]} />
        <meshStandardMaterial color="#d7d9dd" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.68, -0.55]} castShadow>
        <boxGeometry args={[0.7, 0.28, 0.55]} />
        <meshStandardMaterial color="#aeb4bf" metalness={0.4} roughness={0.45} />
      </mesh>
      {wheels.map(([x, y, z]) => (
        <mesh key={`${x}-${z}`} position={[x, y, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.18, 12]} />
          <meshStandardMaterial color="#111318" roughness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

function RoverRoute({ poses }: { poses: { x_m: number; y_m: number }[] }) {
  return (
    <group>
      {poses.slice(0, -1).map((from, index) => {
        const to = poses[index + 1]
        return (
          <Conductor
            key={`${from.x_m}-${from.y_m}`}
            from={[from.x_m, 0.08, from.y_m]}
            to={[to.x_m, 0.08, to.y_m]}
            selected={false}
          />
        )
      })}
    </group>
  )
}

function Conductor({ from, to, selected }: { from: [number, number, number]; to: [number, number, number]; selected: boolean }) {
  const { position, quaternion, length } = useMemo(() => {
    const start = new Vector3(...from)
    const end = new Vector3(...to)
    const direction = new Vector3().subVectors(end, start)
    const mid = new Vector3().addVectors(start, end).multiplyScalar(0.5)
    const quaternion = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.clone().normalize())
    return { position: mid, quaternion, length: direction.length() }
  }, [from, to])

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.045, 0.045, length, 8]} />
      <meshStandardMaterial color={selected ? ACCENT_HEX : "#aeb4bf"} metalness={0.75} roughness={0.3} />
    </mesh>
  )
}

function PowerFeed({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  // XFMR stub to site bus; process load is BUS → DISC → FEED behind LINE.
  const xfmr = roomZoneById("XFMR")?.marker ?? [32, 8]
  const [sx, sz] = xfmr
  const phases: [number, number, number][] = [
    [sx, 1.85, sz - 0.65],
    [sx, 1.85, sz],
    [sx, 1.85, sz + 0.65],
  ]
  const bus = electricalNodeById("BUS-001")
  const busX = bus?.marker[0] ?? 36
  const busZ = bus?.marker[1] ?? 11
  const ends: [number, number, number][] = [
    [busX - 0.4, 0.9, busZ],
    [busX, 0.9, busZ],
    [busX + 0.4, 0.9, busZ],
  ]
  return (
    <group onClick={(event) => { event.stopPropagation(); onSelect() }}>
      <mesh position={[sx, 0.85, sz]} castShadow>
        <boxGeometry args={[2.2, 1.5, 1.5]} />
        <meshStandardMaterial color="#aeb4bf" metalness={0.55} roughness={0.4} />
      </mesh>
      {phases.map((from) => (
        <mesh key={from[2]} position={[from[0], 1.75, from[2]]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.32, 10]} />
          <meshStandardMaterial color="#d7d9dd" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {phases.map((from, index) => (
        <Conductor key={from[2]} from={from} to={ends[index]} selected={selected} />
      ))}
    </group>
  )
}

/** Proposed smart-facility one-line pads + connections (Rev B digital plan). */
function ElectricalArchitecture({
  selectedId,
  onSelectZone,
}: {
  selectedId: string | null
  onSelectZone: (zoneId: string) => void
}) {
  const highlight =
    selectedId === "XFMR" ||
    selectedId === "BBMS" ||
    selectedId === "BESS" ||
    selectedId === "PCS" ||
    selectedId === "BAT-RACK" ||
    selectedId === "DISC" ||
    selectedId === "FEED" ||
    selectedId === "LINE"

  return (
    <group>
      {ELECTRICAL_EDGES.map((edge) => {
        const from = electricalNodeById(edge.from)
        const to = electricalNodeById(edge.to)
        if (!from || !to) return null
        return (
          <Conductor
            key={edge.id}
            from={nodeWorldPosition(from, edge.type === "supervisory" || edge.type === "sense" ? 0.55 : 0.4)}
            to={nodeWorldPosition(to, edge.type === "supervisory" || edge.type === "sense" ? 0.55 : 0.4)}
            selected={highlight}
          />
        )
      })}
      {ELECTRICAL_NODES.filter((node) => node.id !== "XFMR-001" && !BESS_YARD_NODE_IDS.has(node.id)).map((node) => {
        const selected = selectedId === node.zoneId
        const isControl = node.kind.includes("management") || node.kind === "site_controller"
        const isFeed = node.kind === "feeder" || node.kind === "disconnect"
        const color = selected ? ACCENT_HEX : isControl ? "#7a8494" : isFeed ? "#c4a574" : "#aeb4bf"
        const size: [number, number, number] = isFeed
          ? [2.2, 1.1, 1.4]
          : isControl
            ? [1.4, 0.7, 0.9]
            : [1.6, 0.85, 1.1]
        return (
          <group key={node.id} position={nodeWorldPosition(node, isFeed ? 0.55 : 0.35)}>
            {/* Larger hit mesh so FEED/DISC stay clickable outdoors */}
            <mesh
              castShadow
              onClick={(event) => {
                event.stopPropagation()
                if (node.zoneId) onSelectZone(node.zoneId)
              }}
              onPointerOver={(event) => {
                event.stopPropagation()
                document.body.style.cursor = "pointer"
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto"
              }}
            >
              <boxGeometry args={size} />
              <meshStandardMaterial color={color} metalness={0.45} roughness={0.45} />
            </mesh>
            <SceneLabel
              position={[0, size[1] / 2 + 0.55, 0]}
              title={node.id}
              subtitle={`${node.label} · Proposed`}
              selected={selected}
              color={color}
              fontSize={0.22}
            />
          </group>
        )
      })}
    </group>
  )
}

function WallBoard({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  const color = selected ? ACCENT_HEX : "#aeb4bf"
  const marker = roomZoneById("BOARD")?.marker ?? [0, -16.5]
  // Face into the room from the south (back) wall.
  return (
    <group
      position={[marker[0], 0, marker[1]]}
      onClick={(event) => { event.stopPropagation(); onSelect() }}
    >
      <mesh position={[0, 1.8, -0.12]} castShadow>
        <boxGeometry args={[8.4, 3.4, 0.18]} />
        <meshStandardMaterial color="#2a2e36" metalness={0.15} roughness={0.75} />
      </mesh>
      <mesh position={[0, 1.8, -0.02]}>
        <planeGeometry args={[7.6, 2.8]} />
        <meshStandardMaterial color={selected ? "#1a1e24" : "#111318"} metalness={0.05} roughness={0.9} />
      </mesh>
      {[ -2.4, -0.8, 0.8, 2.4 ].map((x) => (
        <mesh key={x} position={[x, 1.9, 0.01]}>
          <planeGeometry args={[1.2, 1.6]} />
          <meshStandardMaterial color={color} metalness={0.2} roughness={0.7} />
        </mesh>
      ))}
      <SceneLabel position={[0, 3.7, 0.1]} title="Engineering Tracker Board" selected={selected} color={color} fontSize={0.32} />
    </group>
  )
}

function ProductionLine({
  selected,
  onSelect,
  placeMode = false,
  placement,
}: {
  selected: boolean
  onSelect: () => void
  placeMode?: boolean
  placement?: { x: number; z: number }
}) {
  const zone = roomZoneById("LINE")
  const marker = zone?.marker ?? [0, 28]
  const color = selected ? ACCENT_HEX : "#6d7380"
  return (
    <group
      position={[placement?.x ?? marker[0], 0, placement?.z ?? marker[1]]}
      onClick={(event) => { event.stopPropagation(); onSelect() }}
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[3.2, 0.9, 1.4]} />
        <meshStandardMaterial color="#aeb4bf" metalness={0.45} roughness={0.4} />
      </mesh>
      <SceneLabel
        position={[0, 1.5, 0]}
        title="Toluene Line"
        subtitle={placeMode && selected ? "Click ground to place" : "Exterior pad · Proposed"}
        selected={selected}
        color={color}
        fontSize={0.28}
      />
    </group>
  )
}

function ExtruderCell({
  selected,
  onSelect,
  placeMode = false,
  placement,
}: {
  selected: boolean
  onSelect: () => void
  placeMode?: boolean
  placement?: { x: number; z: number }
}) {
  const zone = roomZoneById("EXTRUDE")
  const marker = zone?.marker ?? [0, 2]
  const color = selected ? ACCENT_HEX : "#6d7380"
  return (
    <group
      position={[placement?.x ?? marker[0], 0, placement?.z ?? marker[1]]}
      onClick={(event) => { event.stopPropagation(); onSelect() }}
    >
      {[[0, -4, 22, 0.12], [0, 6, 22, 0.12], [-11, 1, 0.12, 10], [11, 1, 0.12, 10]].map(([x, z, w, d]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.05, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[w, d]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[2.4, 1.2, 1.1]} />
        <meshStandardMaterial color="#d7d9dd" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[1.5, 0.55, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 1.8, 16]} />
        <meshStandardMaterial color="#aeb4bf" metalness={0.55} roughness={0.3} />
      </mesh>
      <SceneLabel
        position={[0, 1.8, 1]}
        title="Plate Extruder"
        subtitle={placeMode && selected ? "Click ground to place" : "Interior · Proposed"}
        selected={selected}
        color={color}
        fontSize={0.3}
      />
    </group>
  )
}

function AreaPad({
  id,
  name,
  position,
  selected,
  onSelect,
  placeMode = false,
}: {
  id: string
  name: string
  position: [number, number, number]
  selected: boolean
  onSelect: () => void
  placeMode?: boolean
}) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} onClick={(event) => { event.stopPropagation(); onSelect() }}>
        <planeGeometry args={[4.6, 3.2]} />
        <meshStandardMaterial color={selected ? ACCENT_HEX : "#2a2e36"} metalness={0.2} roughness={0.8} />
      </mesh>
      <SceneLabel
        position={[0, 0.4, 0]}
        title={id}
        subtitle={placeMode && selected ? "Click ground to place" : name}
        selected={selected}
        fontSize={0.26}
      />
    </group>
  )
}

function AreaFocus({
  zoneId,
  areaPlacements = {},
}: {
  zoneId: string | null
  areaPlacements?: Record<string, { x: number; z: number }>
}) {
  const { camera, controls } = useThree()
  const focusKey = useRef<string | null>(null)
  const settled = useRef(true)
  const target = useRef(new Vector3())
  const desired = useRef(new Vector3())

  useFrame(() => {
    const orbit = controls as { target: Vector3 } | null
    if (!orbit) return
    if (focusKey.current !== zoneId) {
      focusKey.current = zoneId
      settled.current = false
    }
    if (settled.current) return
    const zone = roomZoneById(zoneId)
    if (!zone) {
      target.current.set(0, 0, 0)
      desired.current.set(0, 46, 32)
    } else {
      const placed = areaPlacements[zone.id]
      const mx = placed?.x ?? zone.marker[0]
      const mz = placed?.z ?? zone.marker[1]
      if (zone.id === "LINE") {
        target.current.set(mx, 0.6, mz)
        desired.current.set(mx + 6, 12, mz + 10)
      } else if (zone.id === "EXTRUDE") {
        target.current.set(mx, 1.2, mz)
        desired.current.set(mx + 8, 12, mz + 14)
      } else if (zone.id === "BOARD") {
        target.current.set(mx, 1.8, mz)
        desired.current.set(mx, 4.5, mz + 9)
      } else if (zone.id === "SHELL") {
        target.current.set(0, 1.5, 0)
        desired.current.set(18, 28, 28)
      } else if (zone.id === "WALL-PALLET") {
        target.current.set(mx, 1.2, mz)
        desired.current.set(mx + 6, 10, mz + 10)
      } else if (zone.id === "FEED" || zone.id === "DISC" || zone.id === "LINE") {
        target.current.set(mx, 0.8, mz)
        desired.current.set(mx + 6, 12, mz + 14)
      } else if (zone.id === "BBMS" || zone.id === "BESS" || zone.id === "PCS" || zone.id === "BAT-RACK" || zone.id === "XFMR") {
        target.current.set(mx, 0.5, mz)
        desired.current.set(mx + 8, 14, mz + 12)
      } else if (zone.id.startsWith("TERRAIN-")) {
        target.current.set(mx, 0.2, mz)
        desired.current.set(mx + 6, 14, mz + 10)
      } else {
        target.current.set(mx, 0.4, mz)
        desired.current.set(mx + 4, 8, mz + 8)
      }
    }
    orbit.target.lerp(target.current, 0.08)
    camera.position.lerp(desired.current, 0.08)
    if (camera.position.distanceTo(desired.current) < 0.25) settled.current = true
  })

  return null
}

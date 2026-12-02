"use client"

/**
 * Research snapshot — not wired into the live plant viewer.
 * Cursor select + drag on the ground plane. Orbit pauses while dragging.
 * Known conflict: must not share pointer path with free Navigate mode.
 */

import { useRef, useState, type ReactNode } from "react"
import { useThree, type ThreeEvent } from "@react-three/fiber"
import { Plane, Vector2, Vector3 } from "three"
import { snapMeter } from "./placement"

const GROUND = new Plane(new Vector3(0, 1, 0), 0)
const HIT = new Vector3()
const NDC = new Vector2()

type GroundDragProps = {
  id: string
  position: [number, number, number]
  enabled: boolean
  selected: boolean
  onSelect: () => void
  onPlace: (id: string, x: number, z: number) => void
  children: ReactNode
}

export function GroundDrag({ id, position, enabled, selected, onSelect, onPlace, children }: GroundDragProps) {
  const { raycaster, camera, gl, controls } = useThree()
  const dragging = useRef(false)
  const [hover, setHover] = useState(false)
  const pos = useRef(new Vector3(...position))
  pos.current.set(position[0], position[1], position[2])

  function setOrbit(active: boolean) {
    const orbit = controls as { enabled?: boolean } | null
    if (orbit && typeof orbit.enabled === "boolean") orbit.enabled = active
  }

  function pointOnGround(clientX: number, clientY: number) {
    const rect = gl.domElement.getBoundingClientRect()
    NDC.set(((clientX - rect.left) / rect.width) * 2 - 1, -(((clientY - rect.top) / rect.height) * 2 - 1))
    raycaster.setFromCamera(NDC, camera)
    if (!raycaster.ray.intersectPlane(GROUND, HIT)) return null
    return { x: snapMeter(HIT.x), z: snapMeter(HIT.z) }
  }

  function onPointerDown(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation()
    onSelect()
    if (!enabled) return
    dragging.current = true
    setOrbit(false)
    try {
      gl.domElement.setPointerCapture(event.pointerId)
    } catch {
      /* capture optional */
    }
    document.body.style.cursor = "grabbing"
  }

  function onPointerMove(event: ThreeEvent<PointerEvent>) {
    if (!dragging.current) return
    event.stopPropagation()
    const hit = pointOnGround(event.clientX, event.clientY)
    if (!hit) return
    onPlace(id, hit.x, hit.z)
  }

  function onPointerUp(event: ThreeEvent<PointerEvent>) {
    if (!dragging.current) return
    event.stopPropagation()
    dragging.current = false
    setOrbit(true)
    try {
      if (gl.domElement.hasPointerCapture(event.pointerId)) {
        gl.domElement.releasePointerCapture(event.pointerId)
      }
    } catch {
      /* capture optional */
    }
    document.body.style.cursor = hover ? "grab" : "auto"
  }

  return (
    <group
      position={[position[0], position[1], position[2]]}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHover(true)
        if (!dragging.current) document.body.style.cursor = enabled && selected ? "grab" : "pointer"
      }}
      onPointerOut={() => {
        setHover(false)
        if (!dragging.current) document.body.style.cursor = "auto"
      }}
    >
      {children}
    </group>
  )
}

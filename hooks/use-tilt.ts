"use client"

import { useMotionValue, useSpring, useTransform } from "framer-motion"

/**
 * useTilt
 * Lightweight 3D tilt for cards using pointer position.
 * Returns MotionValues for rotateX/rotateY and helpers to update/reset.
 */
export function useTilt(opts: { max?: number } = {}) {
  const max = opts.max ?? 10 // max rotation in degrees

  // Track pointer delta from center
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Map pointer to rotation degrees
  const rx = useTransform(y, [-120, 0, 120], [max, 0, -max]) // rotateX inversely to vertical movement
  const ry = useTransform(x, [-120, 0, 120], [-max, 0, max]) // rotateY follows horizontal movement

  // Smooth spring
  const srx = useSpring(rx, { stiffness: 220, damping: 18, mass: 0.3 })
  const sry = useSpring(ry, { stiffness: 220, damping: 18, mass: 0.3 })

  function reset() {
    x.set(0)
    y.set(0)
  }

  return { x, y, srx, sry, reset }
}

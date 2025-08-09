"use client"

import { motion, useReducedMotion } from "framer-motion"

// Soft mesh gradient ambient background for the whole site.
// Fixed behind all pages and very subtle to avoid distraction.
export function AmbientMesh() {
  const reduce = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
      style={{
        background:
          "radial-gradient(60% 60% at 50% -10%, rgba(10,10,10,0.85), rgba(10,10,10,0.35) 50%, transparent 70%)",
      }}
    >
      {!reduce ? (
        <>
          <motion.div
            className="absolute left-[-20%] top-[5%] h-[44vmax] w-[44vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(168,85,247,0.22), rgba(168,85,247,0))",
            }}
            animate={{ x: [0, 28, -12, 0], y: [0, -18, 10, 0], opacity: [0.25, 0.45, 0.3] }}
            transition={{ duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[-15%] top-[30%] h-[48vmax] w-[48vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(217,70,239,0.2), rgba(217,70,239,0))",
            }}
            animate={{ x: [0, -24, 10, 0], y: [0, 16, -12, 0], opacity: [0.22, 0.42, 0.28] }}
            transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.2 }}
          />
          <motion.div
            className="absolute bottom-[-12%] left-1/2 h-[46vmax] w-[46vmax] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(16,185,129,0.18), rgba(16,185,129,0))",
            }}
            animate={{ x: [0, 16, -14, 0], y: [0, -12, 16, 0], opacity: [0.2, 0.38, 0.26] }}
            transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.6 }}
          />
        </>
      ) : null}
    </div>
  )
}

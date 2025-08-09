"use client"

import { motion, useReducedMotion } from "framer-motion"

export function AmbientAurora() {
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
            className="absolute left-[-15%] top-[10%] h-[40vmax] w-[40vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(168,85,247,0.25), rgba(168,85,247,0.0))",
            }}
            animate={{ x: [0, 30, -10, 0], y: [0, -20, 10, 0], rotate: [0, 10, -8, 0], opacity: [0.35, 0.55, 0.4] }}
            transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[-10%] top-[25%] h-[45vmax] w-[45vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(217,70,239,0.22), rgba(217,70,239,0.0))",
            }}
            animate={{ x: [0, -25, 10, 0], y: [0, 18, -12, 0], rotate: [0, -12, 8, 0], opacity: [0.3, 0.5, 0.35] }}
            transition={{ duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="absolute bottom-[-10%] left-1/2 h-[42vmax] w-[42vmax] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(16,185,129,0.2), rgba(16,185,129,0.0))",
            }}
            animate={{ x: [0, 12, -16, 0], y: [0, -10, 14, 0], rotate: [0, 8, -6, 0], opacity: [0.25, 0.45, 0.3] }}
            transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
          />
        </>
      ) : null}
    </div>
  )
}

"use client"

import { motion, useReducedMotion } from "framer-motion"

export function AmbientStripes() {
  const reduce = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
      // subtle base vignette
      style={{
        background:
          "radial-gradient(60% 60% at 50% -10%, rgba(10,10,10,0.85), rgba(10,10,10,0.35) 50%, transparent 70%)",
      }}
    >
      {!reduce ? (
        <>
          {/* Moving diagonal stripes */}
          <motion.div
            className="absolute inset-0 opacity-70"
            style={{
              background: "repeating-linear-gradient(135deg, rgba(168,85,247,0.08) 0 28px, rgba(0,0,0,0) 28px 56px)",
            }}
            animate={{ backgroundPositionX: ["0px", "200px", "0px"] }}
            transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
          {/* Soft color washes */}
          <motion.div
            className="absolute left-[-15%] top-[8%] h-[40vmax] w-[40vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(168,85,247,0.22), rgba(168,85,247,0.0))",
            }}
            animate={{ x: [0, 32, -12, 0], y: [0, -18, 12, 0], opacity: [0.28, 0.5, 0.34] }}
            transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[-10%] bottom-[10%] h-[44vmax] w-[44vmax] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(35% 35% at 50% 50%, rgba(16,185,129,0.18), rgba(16,185,129,0.0))",
            }}
            animate={{ x: [0, -24, 8, 0], y: [0, 14, -10, 0], opacity: [0.24, 0.42, 0.3] }}
            transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.2 }}
          />
        </>
      ) : null}
    </div>
  )
}

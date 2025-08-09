"use client"

import { motion, useReducedMotion } from "framer-motion"

export function PageHero({
  title = "Page title",
  subtitle = "",
}: {
  title?: string
  subtitle?: string
}) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-neutral-950">
      {/* gradient background and animated blobs */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(168,85,247,0.25),transparent_60%)]" />
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-28 top-10 h-64 w-64 rounded-full bg-fuchsia-500/25 blur-3xl"
            animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-60px] top-14 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl"
            animate={{ y: [0, 24, 0], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.6 }}
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.h1
          className="bg-gradient-to-r from-purple-300 via-white to-purple-200 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle ? (
          <motion.p
            className="mt-3 max-w-2xl text-white/85"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </section>
  )
}

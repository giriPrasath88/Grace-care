"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ResponsiveImage } from "@/components/responsive-image"

export function AckHero() {
  const reduce = useReducedMotion()

  return (
    <section aria-label="Country image" className="relative overflow-hidden bg-neutral-50">
      {/* Soft radial backdrop */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(168,85,247,0.12), transparent 60%), radial-gradient(45% 45% at 80% 20%, rgba(16,185,129,0.10), transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative animated blobs respecting reduced motion */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl"
            animate={{ y: [0, -18, 0], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute right-[-40px] bottom-8 h-60 w-60 rounded-full bg-emerald-400/20 blur-3xl"
            animate={{ y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Animated gradient ring behind the image */}
          {!reduce && (
            <motion.div
              className="absolute left-1/2 top-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              aria-hidden="true"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(168,85,247,0.25), rgba(217,70,239,0.3), rgba(16,185,129,0.25), rgba(168,85,247,0.25))",
              }}
            />
          )}

          <figure className="relative overflow-hidden rounded-2xl border bg-white/80 shadow-sm backdrop-blur">
            <ResponsiveImage
              src="/images/ack-country.png"
              alt="Landscape at sunrise on Country, symbolising respect for Traditional Owners and Custodians"
              ratio={21 / 9}
              sizes="(min-width: 1024px) 70vw, 100vw"
            />
            <figcaption className="px-4 py-3 text-xs text-neutral-600 sm:px-6">
              We honour the continuing connection to land, waters, skies and community.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

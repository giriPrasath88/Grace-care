"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ResponsiveImage } from "@/components/responsive-image"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

const container = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { when: "beforeChildren", staggerChildren: 0.1, duration: 0.45, ease: "easeOut" },
  },
}
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function HomeAck() {
  const reduce = useReducedMotion()

  return (
    <section id="acknowledgement" className="relative overflow-hidden bg-white">
      {/* Soft background wash */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 60% at 50% -10%, rgba(168,85,247,0.08), transparent 60%), radial-gradient(45% 45% at 85% 35%, rgba(16,185,129,0.08), transparent 60%)",
        }}
      />
      {/* Floating blobs */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-10 h-60 w-60 rounded-full bg-fuchsia-400/15 blur-3xl"
            animate={{ y: [0, -18, 0], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-40px] bottom-8 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl"
            animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
          />
        </>
      )}

      <motion.div
        className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Image with gentle frame and conic glow */}
        <motion.div variants={item} className="relative">
          {!reduce && (
            <motion.div
              className="absolute -inset-2 -z-10 rounded-2xl opacity-70"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              aria-hidden="true"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(168,85,247,0.25), rgba(217,70,239,0.3), rgba(16,185,129,0.25), rgba(168,85,247,0.25))",
                filter: "blur(14px)",
              }}
            />
          )}
          <div className="overflow-hidden rounded-2xl border bg-white/70 shadow-sm backdrop-blur">
            <ResponsiveImage
              src="/images/ack-country.png"
              alt="Landscape at sunrise on Country, symbolising respect for Traditional Owners and Custodians"
              ratio={21 / 9}
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </motion.div>

        {/* Copy and flags */}
        <motion.div variants={item}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
              Respect
            </Badge>
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
              Inclusion
            </Badge>
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
              Community
            </Badge>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Acknowledgement of Country</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Grace Care acknowledges the Traditional Owners of Country throughout Australia and recognises their
            continuing connection to land, waters and community. We pay our respects to Elders past and present and
            extend that respect to all Aboriginal and Torres Strait Islander peoples.
          </p>

          <div className="mt-5 flex items-center gap-4">
            <div className="relative h-10 w-16 overflow-hidden rounded" aria-hidden="true">
              <Image
                src="/images/aboriginal-flag.png"
                alt="Australian Aboriginal Flag"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="relative h-10 w-16 overflow-hidden rounded" aria-hidden="true">
              <Image
                src="/images/tsi-flag.png"
                alt="Torres Strait Islander Flag"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ClipboardCheck, MapPin, Users } from "lucide-react"
import { prefillAndGoToContact, goTo } from "@/lib/nav-actions"

const container = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({
    opacity: 1,
    transition: { delay, when: "beforeChildren", staggerChildren: 0.12 },
  }),
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroFancy() {
  const shouldReduce = useReducedMotion()
  // simple parallax on background
  const { scrollYProgress } = useScroll()
  const bgY = useTransform(scrollYProgress, [0, 1], [0, shouldReduce ? 0 : -90])

  return (
    <section aria-label="Grace Care hero" className="relative w-full overflow-hidden bg-neutral-950">
      {/* Background with parallax and gradient overlay */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/images/hero-community.png"
          alt="People with disabilities and support workers in an everyday community setting"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a]/80 via-[#120a19]/70 to-[#0a0f1a]/80" />
      </motion.div>

      {/* Decorative soft particles */}
      {!shouldReduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-24 h-56 w-56 rounded-full bg-fuchsia-500/25 blur-3xl"
            animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-60px] top-10 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl"
            animate={{ y: [0, 24, 0], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.6 }}
          />
          <motion.div
            className="pointer-events-none absolute bottom-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl"
            animate={{ y: [0, -16, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.3 }}
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-12 pt-6 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
          {/* Left: text */}
          <motion.div className="max-w-xl text-white" variants={container} initial="hidden" animate="show" custom={0.1}>
            <motion.div variants={item}>
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="bg-white/10 text-white border border-white/25 backdrop-blur">
                  Trusted NDIS Support Provider
                </Badge>
                <Badge className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">Inclusive</Badge>
              </div>
            </motion.div>

            <motion.h1
              className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
              variants={item}
            >
              <span className="bg-gradient-to-r from-purple-300 via-white to-purple-200 bg-clip-text text-transparent">
                Empowering lives
              </span>{" "}
              through{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-purple-300 to-emerald-300 bg-clip-text text-transparent">
                NDIS support
              </span>
            </motion.h1>

            <motion.p className="mt-4 text-white/85 sm:text-lg" variants={item}>
              We provide non‑medical, person‑centred disability supports focused on independence, dignity, and everyday
              inclusion.
            </motion.p>

            <motion.div className="mt-6 flex flex-col gap-3 sm:flex-row" variants={item}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  prefillAndGoToContact({
                    service: "NDIS Support enquiry",
                    message:
                      "Hi, I’m interested in NDIS supports that can help with everyday living and community participation.",
                  })
                }}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500 px-6 text-black shadow-lg transition-all hover:shadow-purple-500/30"
                >
                  <span className="relative z-10">Contact us for NDIS Support</span>
                  {!shouldReduce && (
                    <motion.span
                      className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.4),transparent_60%)] opacity-0"
                      animate={{ opacity: [0, 0.5, 0] }}
                      transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY }}
                    />
                  )}
                </Button>
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  goTo("#services")
                }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/5 text-white hover:bg-white hover:text-black"
                >
                  Explore Services
                </Button>
              </a>
            </motion.div>

            <motion.div className="mt-6 flex flex-wrap items-center gap-4 text-white/80" variants={item}>
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm">Quality, Safety, Respect</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm">Community‑focused</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm">Across Australia</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: animated framed image */}
          <div className="relative">
            <motion.div
              className="absolute -inset-1 rounded-[30px] opacity-80"
              initial={{ rotate: 0 }}
              animate={!shouldReduce ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              aria-hidden="true"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(168,85,247,0.5), rgba(217,70,239,0.6), rgba(16,185,129,0.5), rgba(168,85,247,0.5))",
                filter: "blur(18px)",
              }}
            />
            <motion.div
              className="relative rounded-[28px] border border-white/10 bg-white/5 p-2 backdrop-blur-xl"
              animate={!shouldReduce ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src="/images/hero-community.png"
                  alt="Support worker and participants in a community setting"
                  width={920}
                  height={640}
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      {!shouldReduce && (
        <div className="pointer-events-none relative z-10 -mt-6 flex justify-center pb-6">
          <motion.div
            className="h-6 w-6 rounded-full border border-white/40"
            aria-hidden="true"
            animate={{ y: [0, 6, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
        </div>
      )}
    </section>
  )
}

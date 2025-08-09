"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ClipboardCheck, MapPin, Users } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { goTo, prefillAndGoToContact } from "@/lib/nav-actions"

const container = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({
    opacity: 1,
    transition: { delay, when: "beforeChildren", staggerChildren: 0.12 },
  }),
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function HeroAnimated() {
  const ref = useRef<HTMLDivElement | null>(null)
  const shouldReduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, shouldReduce ? 0 : -80])

  return (
    <section
      ref={ref}
      aria-label="Grace Care hero"
      className="relative h-[78vh] min-h-[540px] w-full overflow-hidden bg-neutral-900"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="/images/hero-ndis.png"
          alt="People with disabilities and support workers engaging in everyday activities in the community"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
      </motion.div>

      {/* Header */}
      <header className="relative z-10">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-emerald-500/90 ring-2 ring-white/20" aria-hidden="true" />
            <span className="text-white text-lg font-semibold tracking-tight">Grace Care</span>
          </Link>
          <div className="md:hidden">
            <MobileNav />
          </div>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <a
              href="#services"
              className="text-white/90 hover:text-white text-sm"
              onClick={(e) => {
                e.preventDefault()
                goTo("#services")
              }}
              data-nav="services"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-white/90 hover:text-white text-sm"
              onClick={(e) => {
                e.preventDefault()
                goTo("#about")
              }}
              data-nav="about"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-white/90 hover:text-white text-sm"
              onClick={(e) => {
                e.preventDefault()
                goTo("#contact")
              }}
              data-nav="contact"
            >
              Contact
            </a>
            <a
              href="#acknowledgement"
              className="text-white/90 hover:text-white text-sm"
              onClick={(e) => {
                e.preventDefault()
                goTo("#acknowledgement")
              }}
              data-nav="acknowledgement"
            >
              Acknowledgement
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                prefillAndGoToContact({
                  service: "NDIS Support enquiry",
                  message:
                    "Hello, I would like to discuss NDIS support options (e.g., Personal Care, Domestic Assistance, Community Participation). Please contact me.",
                })
              }}
            >
              <Button className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold" data-nav="contact-ndis">
                Contact NDIS Support
              </Button>
            </a>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-[calc(78vh-72px)] max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <motion.div className="max-w-2xl text-white" variants={container} initial="hidden" animate="show" custom={0.1}>
          <motion.div variants={item}>
            <Badge className="bg-white/10 text-white border border-white/20 backdrop-blur">
              Trusted NDIS Support Provider
            </Badge>
          </motion.div>

          <motion.h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl" variants={item}>
            Compassionate disability support that champions independence and community
          </motion.h1>

          <motion.p className="mt-4 text-base/7 text-white/90 sm:text-lg/8" variants={item}>
            We are not a medical or aged care provider. We deliver person‑centred NDIS support services focused on
            everyday living, dignity, and inclusion.
          </motion.p>

          <motion.div className="mt-6 flex flex-col gap-3 sm:flex-row" variants={item}>
            <a href="#services">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold">
                Explore Services
              </Button>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                prefillAndGoToContact({
                  service: "NDIS Support enquiry",
                  message:
                    "Hi, I’m interested in NDIS supports. Please help me understand the best options for my goals and daily activities.",
                })
              }}
            >
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-black"
              >
                Contact us for NDIS Support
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
              <span className="text-sm">Inclusive & community‑focused</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span className="text-sm">Supporting participants across Australia</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

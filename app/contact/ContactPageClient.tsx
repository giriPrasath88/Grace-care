"use client"

import { useEffect } from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import { SiteHeader } from "@/components/site-header"
import { PageHero } from "@/components/page-hero"
import { LeadForm } from "@/components/lead-form"
import { Separator } from "@/components/ui/separator"
import { Phone, Mail } from "lucide-react"

const container = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { when: "beforeChildren", staggerChildren: 0.12, duration: 0.4, ease: "easeOut" },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function ContactPageClient() {
  const params = useSearchParams()
  const reduce = useReducedMotion()

  // Prefill form from query params on direct load
  useEffect(() => {
    const service = params.get("service") || undefined
    const message = params.get("message") || undefined
    if (service || message) {
      window.dispatchEvent(new CustomEvent("prefill-lead-form", { detail: { service, message } }))
    }
  }, [params])

  return (
    <main>
      <SiteHeader />
      <PageHero title="Contact Grace Care" subtitle="Tell us about your goals and we’ll tailor supports to match." />

      <section className="relative overflow-hidden bg-neutral-50">
        {/* Soft background image */}
        <div className="absolute inset-0 -z-20">
          <Image src="/images/section-community.png" alt="" fill sizes="100vw" className="object-cover opacity-5" />
        </div>

        {/* Floating gradient blobs */}
        {!reduce && (
          <>
            <motion.div
              className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl"
              animate={{ y: [0, -22, 0], opacity: [0.35, 0.6, 0.35] }}
              transition={{ duration: 7.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              className="pointer-events-none absolute right-[-60px] top-24 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl"
              animate={{ y: [0, 26, 0], opacity: [0.3, 0.55, 0.3] }}
              transition={{ duration: 8.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
            />
            <motion.div
              className="pointer-events-none absolute bottom-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl"
              animate={{ y: [0, -18, 0], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 6.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.2 }}
            />
          </>
        )}

        <motion.div
          className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Left column: animated content */}
          <motion.div variants={item}>
            <motion.h2 className="text-xl font-semibold" variants={item}>
              Get in touch
            </motion.h2>
            <motion.p className="mt-2 text-sm text-muted-foreground" variants={item}>
              We welcome participants, carers, plan managers, and support coordinators.
            </motion.p>

            <motion.div className="mt-6 space-y-3 text-sm text-muted-foreground" variants={item}>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <a className="hover:underline" href="tel:1300000000" aria-label="Call us">
                  {"1300 000 000"}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a className="hover:underline" href="mailto:hello@grace-care.com.au" aria-label="Email us">
                  hello@grace-care.com.au
                </a>
              </p>
            </motion.div>

            <motion.div variants={item}>
              <Separator className="my-6" />
              <p className="text-xs text-muted-foreground">Your details are kept private and used only to respond.</p>
            </motion.div>
          </motion.div>

          {/* Right column: animated, glowing form card */}
          <motion.div
            variants={item}
            className="relative"
            whileHover={!reduce ? { scale: 1.01 } : {}}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            id="form"
          >
            {/* Animated gradient ring behind the form */}
            {!reduce && (
              <motion.div
                className="absolute -inset-1 rounded-2xl opacity-80"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                aria-hidden="true"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(168,85,247,0.45), rgba(217,70,239,0.55), rgba(16,185,129,0.45), rgba(168,85,247,0.45))",
                  filter: "blur(16px)",
                }}
              />
            )}

            <motion.div
              className="relative rounded-xl border border-white/40 bg-white/90 p-2 shadow-xl backdrop-blur"
              animate={!reduce ? { y: [0, -6, 0] } : { y: 0 }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <LeadForm />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </main>
  )
}

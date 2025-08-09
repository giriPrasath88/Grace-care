"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { prefillAndGoToContact } from "@/lib/nav-actions"
import { cn } from "@/lib/utils"

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function Footer({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const year = new Date().getFullYear()

  return (
    <footer className={cn("relative mt-10 bg-neutral-950 text-white", className)}>
      {/* Animated top gradient bar */}
      <motion.div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      />

      {/* Soft animated blobs */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl"
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-40px] top-24 h-60 w-60 rounded-full bg-purple-500/20 blur-3xl"
            animate={{ y: [0, 20, 0], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 7.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
          />
        </>
      )}

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-md bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-emerald-400 ring-2 ring-white/10" />
              <span className="text-lg font-semibold tracking-tight">Grace Care</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/75">
              Inclusive, non‑medical NDIS support services focused on independence, dignity, and everyday inclusion.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-white/80">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Across Australia</span>
            </div>
          </motion.div>

          {/* Services */}
          <motion.nav
            aria-label="Footer services"
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="text-sm font-semibold">Services</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link className="hover:text-white" href="/services/personal-care">
                  Personal Care
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/services/domestic-assistance">
                  Domestic Assistance
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/services/home-in-care">
                  Home in Care
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/services/cleaning-maintenance">
                  Cleaning & Maintenance
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/services/transport-travel">
                  Transport & Travel
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/services/community-participation">
                  Community Participation
                </Link>
              </li>
            </ul>
          </motion.nav>

          {/* Company */}
          <motion.nav
            aria-label="Footer navigation"
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link className="hover:text-white" href="/services">
                  All Services
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/acknowledgement">
                  Acknowledgement of Country
                </Link>
              </li>
            </ul>
          </motion.nav>

          {/* Contact + CTA */}
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <h3 className="text-sm font-semibold">Contact</h3>
            <div className="mt-3 space-y-3 text-sm text-white/85">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <a className="hover:underline" href="tel:1300000000" aria-label="Call us">
                  1300 000 000
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a className="hover:underline" href="mailto:hello@grace-care.com.au" aria-label="Email us">
                  hello@grace-care.com.au
                </a>
              </p>
            </div>

            <div className="mt-5">
              <Button
                onClick={() =>
                  prefillAndGoToContact({
                    service: "NDIS Support enquiry",
                    message:
                      "Hi, I’d like help with NDIS supports (e.g., Personal Care, Domestic Assistance, Community Participation).",
                  })
                }
                className="group w-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500 text-black font-semibold"
              >
                Contact NDIS Support
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60"
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p>© {year} Grace Care. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}

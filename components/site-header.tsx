"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AnimatedNav } from "@/components/animated-nav"
import { ServicesDropdown } from "@/components/services-dropdown"

export function SiteHeader() {
  const router = useRouter()
  function goContact(prefill?: { service?: string; message?: string }) {
    const params = new URLSearchParams()
    if (prefill?.service) params.set("service", prefill.service)
    if (prefill?.message) params.set("message", prefill.message)
    router.push(`/contact${params.toString() ? `?${params.toString()}` : ""}#form`)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-emerald-400" />
          <span className="text-base font-semibold tracking-tight">Grace Care</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <ServicesDropdown />
          <AnimatedNav
            items={[
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Acknowledgement", href: "/acknowledgement" },
            ]}
          />
        </div>

        <Button
          onClick={() =>
            goContact({
              service: "NDIS Support enquiry",
              message:
                "Hello, I’d like to discuss NDIS support options (Personal Care, Domestic Assistance, Community Participation).",
            })
          }
          className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500 text-black font-semibold"
        >
          Contact NDIS Support
        </Button>
      </div>
    </header>
  )
}

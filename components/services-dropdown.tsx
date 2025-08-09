"use client"

import Link from "next/link"
import { useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/services"
import { cn } from "@/lib/utils"

export function ServicesDropdown({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={cn("relative", className)} onMouseLeave={() => setOpen(false)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger onMouseEnter={() => setOpen(true)} asChild aria-haspopup="menu" aria-expanded={open}>
          <button className="text-sm text-neutral-700 hover:text-black md:text-white/90 md:hover:text-white focus:outline-none">
            Services
          </button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          sideOffset={12}
          className="w-[min(92vw,520px)] rounded-xl border bg-white/95 p-2 shadow-xl backdrop-blur"
        >
          <nav aria-label="Services" className="grid grid-cols-1">
            {services.map((s) => (
              <Link
                key={s.key}
                href={`/services/${s.key}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-neutral-50 focus:bg-neutral-50 focus:outline-none"
              >
                {s.title}
              </Link>
            ))}
          </nav>

          <div className="mt-2 flex items-center justify-between gap-2 border-t pt-2">
            <Link href="/services" className="text-sm text-neutral-700 hover:text-black" onClick={() => setOpen(false)}>
              View all services
            </Link>
            <Link href="/contact?service=NDIS%20Support%20enquiry#form" onClick={() => setOpen(false)}>
              <Button size="sm" className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500 text-black">
                Contact NDIS Support
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

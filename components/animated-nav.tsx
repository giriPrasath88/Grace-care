"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Item = { label: string; href: string }

export function AnimatedNav({
  items = [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Acknowledgement", href: "/acknowledgement" },
  ],
  className,
}: {
  items?: Item[]
  className?: string
}) {
  const pathname = usePathname()
  return (
    <nav aria-label="Primary" className={cn("relative flex items-center gap-6", className)}>
      {items.map((item) => {
        const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href)) // highlight parent path
        return (
          <div key={item.href} className="relative">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "text-sm transition-colors",
                active
                  ? "text-black md:text-white"
                  : "text-neutral-700 hover:text-black md:text-white/90 md:hover:text-white",
              )}
            >
              {item.label}
            </Link>
            {active ? (
              <motion.div
                layoutId="nav-underline"
                className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500"
                transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.4 }}
                aria-hidden="true"
              />
            ) : null}
          </div>
        )
      })}
    </nav>
  )
}

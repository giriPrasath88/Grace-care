"use client"

import Link from "next/link"
import { services, type Service } from "@/lib/services"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

function getRelated(current: Service, limit = 3) {
  const score = (a: Service) => a.tags.filter((t) => current.tags.includes(t)).length
  return services
    .filter((s) => s.key !== current.key)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

export function RelatedServices({ current }: { current: Service }) {
  const related = getRelated(current)
  return (
    <section aria-label="Related services" className="mt-10">
      <h3 className="text-lg font-semibold">Related services</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {related.map((s, i) => (
          <motion.div
            key={s.key}
            className="rounded-lg border bg-white p-4 shadow-sm"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * i, duration: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <s.icon className="h-5 w-5 text-emerald-600" />
              <Link href={`/services/${s.key}`} className="font-medium hover:underline">
                {s.title}
              </Link>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{s.excerpt}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {s.tags.slice(0, 2).map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
            <div className="mt-3">
              <Link
                href={`/contact?service=${encodeURIComponent(s.title)}&message=${encodeURIComponent(
                  s.quickMessage ?? `${s.title} — ${s.excerpt}`,
                )}#form`}
              >
                <Button size="sm" variant="outline">
                  Quick enquire
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

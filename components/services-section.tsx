"use client"

import { useMemo, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Copy, Send, Share2, Check, X, Info } from "lucide-react"
import { services, type Service } from "@/lib/services"
import { ResponsiveImage } from "@/components/responsive-image"
import { useTilt } from "@/hooks/use-tilt"

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

function serviceToMessage(svc: Service) {
  const header = `${svc.title} — What’s included:`
  const bullets = svc.bullets.map((b) => `• ${b}`).join("\n")
  return `${header}\n${bullets}`
}

function compileSelectionMessage(selected: Service[]) {
  if (!selected.length) return ""
  const parts: string[] = []
  parts.push("I’m interested in the following NDIS support services:")
  parts.push("")
  selected.forEach((svc) => {
    parts.push(`${svc.title} — ${svc.excerpt}`)
    parts.push(...svc.bullets.slice(0, 5).map((b) => `• ${b}`))
    parts.push("")
  })
  parts.push("Please contact me about these services.")
  return parts.join("\n")
}

export function ServicesSection() {
  const [open, setOpen] = useState(false)
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const reduce = useReducedMotion()

  const selected = useMemo(() => services.find((s) => s.key === selectedKey), [selectedKey])
  const selectedList = useMemo(() => services.filter((s) => selectedKeys.has(s.key)), [selectedKeys])

  const { x, y, srx, sry, reset } = useTilt()

  function toggleSelect(key: string) {
    setSelectedKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }
  function selectAll() {
    setSelectedKeys(new Set(services.map((s) => s.key)))
  }
  function clearSelection() {
    setSelectedKeys(new Set())
  }
  function openDetails(key: string) {
    setSelectedKey(key)
    setOpen(true)
  }

  async function copySelection() {
    const text = compileSelectionMessage(selectedList)
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
    } catch {}
  }
  async function shareSelection() {
    const text = compileSelectionMessage(selectedList)
    if (!text) return
    if (navigator.share) {
      try {
        await navigator.share({ title: "Grace Care — NDIS Support", text })
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(text)
      } catch {}
    }
  }
  function sendToContact(payload?: { service?: string; message?: string }) {
    const list = selectedList.length ? selectedList : selected ? [selected] : []
    if (!list.length && !payload) return
    const text = payload?.message ?? compileSelectionMessage(list)
    const label =
      payload?.service ??
      (list.length === 1 ? list[0].title : list.length ? `${list.length} services selected` : "NDIS Support enquiry")
    window.dispatchEvent(new CustomEvent("prefill-lead-form", { detail: { service: label, message: text } }))
    const el = document.getElementById("contact")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="services" className="relative bg-neutral-50">
      <div className="h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-semibold tracking-tight">Our NDIS Support Services</h2>
          <p className="mt-2 text-muted-foreground">Select a service to see details, copy, share, or enquire.</p>
        </motion.div>

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={selectAll}>
            <Check className="mr-2 h-4 w-4" aria-hidden="true" />
            Select all
          </Button>
          <Button variant="outline" onClick={clearSelection}>
            <X className="mr-2 h-4 w-4" aria-hidden="true" />
            Clear
          </Button>
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <Info className="h-4 w-4" aria-hidden="true" />
            Select services, then copy, share, or send to contact.
          </div>
        </div>

        {/* Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => {
            const anchor = `svc-${s.key}`
            const isSelected = selectedKeys.has(s.key)

            return (
              <motion.article
                key={s.key}
                id={anchor}
                className="group relative flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm scroll-mt-24"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { delay: 0.05 * idx, duration: 0.5 } },
                }}
                style={!reduce ? { rotateX: srx as any, rotateY: sry as any, transformStyle: "preserve-3d" } : {}}
                onPointerMove={(e) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
                  x.set(e.clientX - rect.left - rect.width / 2)
                  y.set(e.clientY - rect.top - rect.height / 2)
                }}
                onPointerLeave={() => reset()}
                whileHover={!reduce ? { y: -3, scale: 1.01, boxShadow: "0 12px 32px rgba(0,0,0,0.10)" } : {}}
                transition={{ type: "spring", stiffness: 240, damping: 18, mass: 0.35 }}
              >
                {!reduce && (
                  <motion.div
                    className="pointer-events-none absolute -inset-[1px] rounded-[14px] opacity-70"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    aria-hidden="true"
                    style={{
                      background:
                        "conic-gradient(from 0deg, rgba(168,85,247,0.28), rgba(217,70,239,0.32), rgba(16,185,129,0.26), rgba(168,85,247,0.28))",
                      filter: "blur(14px)",
                    }}
                  />
                )}

                <div className="relative rounded-xl border bg-white">
                  <ResponsiveImage
                    src={s.image || "/placeholder.svg?height=300&width=600&query=inclusive-community-support"}
                    alt={`${s.title} — illustrative photo`}
                    ratio={16 / 9}
                    className="w-full"
                  />

                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <s.icon className="h-6 w-6 text-emerald-600" aria-hidden="true" />
                        <CardTitle className="text-xl">{s.title}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`chk-${s.key}`}
                          checked={isSelected}
                          onCheckedChange={() => toggleSelect(s.key)}
                          aria-label={`Select ${s.title}`}
                        />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground">{s.excerpt}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.tags.slice(0, 3).map((t) => (
                        <Badge key={t} variant="secondary" className="bg-emerald-50 text-emerald-700">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        onClick={() => openDetails(s.key)}
                        aria-label={`View ${s.title} details`}
                      >
                        View details
                      </Button>
                      <Button
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                        onClick={() =>
                          sendToContact({
                            service: s.title,
                            message: s.quickMessage ?? `${s.title} — ${s.excerpt}\n\nPlease contact me.`,
                          })
                        }
                        aria-label={`Quick enquire about ${s.title}`}
                      >
                        Quick enquire
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Sticky Selection Bar */}
        <motion.div
          className="sticky bottom-4 z-20 mt-8"
          aria-live="polite"
          aria-atomic="true"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="rounded-lg border bg-white/95 shadow-md backdrop-blur">
              <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{selectedList.length} selected</Badge>
                  <div className="hidden sm:block text-sm text-muted-foreground">
                    {selectedList.length ? selectedList.map((s) => s.title).join(", ") : "Select services to continue"}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={copySelection} disabled={!selectedList.length}>
                    <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                    Copy
                  </Button>
                  <Button variant="outline" onClick={shareSelection} disabled={!selectedList.length}>
                    <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
                    Share
                  </Button>
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    onClick={() => sendToContact()}
                    disabled={!selectedList.length}
                  >
                    <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                    Send to Contact
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Details dialog */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent aria-describedby="service-details-desc">
            <DialogHeader>
              <DialogTitle>{selected?.title ?? "Service details"}</DialogTitle>
              <DialogDescription id="service-details-desc">Full inclusions and quick actions.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <ResponsiveImage
                src={selected?.image || "/placeholder.svg?height=240&width=800&query=community-support-banner"}
                alt={`${selected?.title ?? "Service"} banner`}
                ratio={16 / 9}
                className="w-full overflow-hidden rounded-md"
              />
              <div>
                <h4 className="text-sm font-medium">Brief overview</h4>
                <p className="mt-1 text-sm text-muted-foreground">{selected?.excerpt}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium">What’s included</h4>
                <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                  {(selected?.bullets ?? []).map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    if (!selected) return
                    navigator.clipboard.writeText(serviceToMessage(selected)).catch(() => {})
                  }}
                >
                  <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                  Copy details
                </Button>
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => {
                    if (!selected) return
                    setOpen(false)
                    setTimeout(() => {
                      sendToContact({
                        service: selected.title,
                        message:
                          selected.quickMessage ??
                          `${selected.title} — ${selected.excerpt}\n\nPlease contact me about this service.`,
                      })
                    }, 120)
                  }}
                >
                  <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                  Add to enquiry & go to contact
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                We’ll pre-fill your enquiry with this service and details. You can edit before sending.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

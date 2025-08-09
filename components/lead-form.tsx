"use client"

import type React from "react"
import { useEffect, useRef, useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { submitLead } from "@/app/server-actions"

export function LeadForm() {
  const { toast } = useToast()
  const [isPending, startTransition] = useTransition()
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    referral: "",
  })
  const firstFieldRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    function handler(e: any) {
      const { service, message } = e.detail || {}
      if (!service && !message) return
      setForm((f) => ({
        ...f,
        service: service ?? f.service,
        message: message ?? f.message,
      }))
      // Focus for accessibility and confirmation
      firstFieldRef.current?.focus()
    }
    window.addEventListener("prefill-lead-form", handler as EventListener)
    return () => window.removeEventListener("prefill-lead-form", handler as EventListener)
  }, [])

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const res = await submitLead(form)
      if (res?.success) {
        toast({ title: "Thanks! We’ll be in touch shortly." })
        setForm({ name: "", email: "", phone: "", service: "", message: "", referral: "" })
      } else {
        toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" })
      }
    })
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            ref={firstFieldRef}
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="04xx xxx xxx" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="service">Primary service interest</Label>
          <Input
            id="service"
            name="service"
            value={form.service}
            onChange={onChange}
            placeholder="e.g., Community Participation"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="message">How can we help?</Label>
          <Textarea
            id="message"
            name="message"
            value={form.message}
            onChange={onChange}
            placeholder="Tell us about your goals or needs"
            rows={4}
          />
        </div>

        {/* Honeypot field */}
        <div aria-hidden="true" className="hidden">
          <Label htmlFor="referral">Referral</Label>
          <Input id="referral" name="referral" value={form.referral} onChange={onChange} />
        </div>

        <Button type="submit" disabled={isPending} className="bg-emerald-600 hover:bg-emerald-700 text-white">
          {isPending ? "Sending..." : "Send enquiry"}
        </Button>
        <p className="text-xs text-muted-foreground">
          By submitting this form you consent to us contacting you about services that match your enquiry.
        </p>
      </div>
    </form>
  )
}

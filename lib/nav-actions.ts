"use client"

export function goTo(hash: string) {
  const el = document.querySelector(hash) as HTMLElement | null
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function prefillAndGoToContact(opts?: { service?: string; message?: string }) {
  window.dispatchEvent(
    new CustomEvent("prefill-lead-form", {
      detail: {
        service: opts?.service ?? "NDIS Support enquiry",
        message:
          opts?.message ??
          "Hello, I would like to talk about NDIS support services that can help with everyday living, inclusion, and independence.",
      },
    }),
  )
  goTo("#contact")
}

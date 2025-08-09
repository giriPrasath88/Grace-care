import Image from "next/image"

export function DesignReference() {
  return (
    <section aria-label="Design reference screenshot" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <details className="rounded-lg border bg-white/50 p-4 shadow-sm">
        <summary className="cursor-pointer font-medium">
          Design reference (current grace-care.com.au screenshot)
        </summary>
        <p className="mt-2 text-sm text-muted-foreground">
          For comparison only. Our redesign avoids medical/aged‑care visuals and focuses on NDIS, community, and
          independence as requested.
        </p>
        <div className="relative mt-4 overflow-hidden rounded-md border">
          <Image
            src="/reference/grace-care-homepage.jpeg"
            alt="Screenshot of the current Grace Care website homepage"
            width={1365}
            height={768}
            sizes="100vw"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </details>
    </section>
  )
}

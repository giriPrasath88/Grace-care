import Image from "next/image"

export function Acknowledgement() {
  return (
    <section id="acknowledgement" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1fr,auto] md:items-center">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Acknowledgement of Country</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Grace Care acknowledges the Traditional Owners of Country throughout Australia and recognises their
              continuing connection to land, waters and community. We pay our respects to Elders past and present and
              extend that respect to all Aboriginal and Torres Strait Islander peoples.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative h-10 w-16 overflow-hidden rounded" aria-hidden="true">
              <Image
                src="/images/aboriginal-flag.png"
                alt="Australian Aboriginal Flag"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="relative h-10 w-16 overflow-hidden rounded" aria-hidden="true">
              <Image
                src="/images/tsi-flag.png"
                alt="Torres Strait Islander Flag"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

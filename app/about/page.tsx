import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Reveal } from "@/components/reveal"

export const metadata = {
  title: "About — Grace Care | NDIS Support Provider",
  description:
    "Learn about Grace Care’s mission, values, and person-centred approach to NDIS disability support across Australia.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        title="About Grace Care"
        subtitle="We deliver inclusive, non‑medical disability supports centred on your goals, routines, and culture."
      />

      <section className="relative bg-white">
        <div className="absolute inset-0 -z-10">
          <Image src="/images/hero-community.png" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/85 to-white" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:gap-10 lg:px-8">
          <Reveal className="lg:col-span-2">
            <Card className="bg-white/90 backdrop-blur">
              <CardHeader>
                <CardTitle>Our approach</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>
                  We’re an NDIS disability support provider focused on everyday independence, dignity, and community
                  participation. No medical or aged‑care framing — just practical, strengths‑based supports.
                </p>
                <ul className="grid gap-2">
                  <li>• Person‑centred and culturally respectful</li>
                  <li>• Flexible supports to fit your routines</li>
                  <li>• Safety, privacy, and clear boundaries</li>
                  <li>• Community connection and skill building</li>
                </ul>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="bg-white/90 backdrop-blur">
              <CardHeader>
                <CardTitle>What we value</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Respect, inclusion, and quality practice guide every interaction.</p>
                <p>We partner with participants, carers, support coordinators, and plan managers.</p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

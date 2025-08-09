import { SiteHeader } from "@/components/site-header"
import { PageHero } from "@/components/page-hero"
import { Acknowledgement } from "@/components/acknowledgement"
import { Reveal } from "@/components/reveal"
import { Footer } from "@/components/footer"
import { AckHero } from "@/components/ack-hero"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

export const metadata = {
  title: "Acknowledgement of Country — Grace Care",
  description:
    "Grace Care acknowledges the Traditional Owners of Country throughout Australia and pays respect to Elders past and present.",
  alternates: { canonical: "/acknowledgement" },
}

export default function AcknowledgementPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        title="Acknowledgement of Country"
        subtitle="We recognise Aboriginal and Torres Strait Islander peoples as the Traditional Owners and Custodians of the lands on which we live and work."
      />

      {/* Hero with related image */}
      <AckHero />

      {/* Main acknowledgement text with flags */}
      <Reveal>
        <Acknowledgement />
      </Reveal>

      {/* Commitments section */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h3 className="text-xl font-semibold tracking-tight">Our commitments</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We aim to ensure culturally safe, respectful services in every interaction.
            </p>
            <ul className="mt-5 grid gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
                Culturally safe and person‑centred practice
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
                Respectful communication and privacy
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
                Partnership with participants, carers, and communities
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
                Feedback‑led improvement and accountability
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
                Respect
              </Badge>
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
                Inclusion
              </Badge>
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
                Community
              </Badge>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

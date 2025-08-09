import HeroFancy from "@/components/hero-fancy"
import { ServicesSection } from "@/components/services-section"
import Image from "next/image"
import { AiAssistant } from "@/components/ai-assistant"
import { Separator } from "@/components/ui/separator"
import { Phone, Mail } from "lucide-react"
import { LeadForm } from "@/components/lead-form"
import { SiteHeader } from "@/components/site-header"
import { Reveal } from "@/components/reveal"
import { HomeAck } from "@/components/home-ack"

export const metadata = {
  title: "Grace Care — Trusted NDIS Support Services in Australia",
  description:
    "Person‑centred NDIS supports focused on independence, dignity, and community. Personal Care, Domestic Assistance, Home in Care, Cleaning & Maintenance, Transport & Travel, Community Participation.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroFancy />

      <Reveal>
        <section id="about" className="relative bg-white">
          <div className="absolute inset-0 -z-10">
            <Image src="/images/section-community.png" alt="" fill sizes="100vw" className="object-cover opacity-10" />
          </div>
          <div id="content" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  NDIS disability support, not aged care or medical services
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Flexible supports that fit your goals, routines, and culture — delivered with respect and inclusion.
                </p>
                <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  <li>• Personal Care tailored to your preferences</li>
                  <li>• Domestic Assistance to keep your home comfortable</li>
                  <li>• Home in Care for companionship and respite</li>
                  <li>• Cleaning & Maintenance with safety in mind</li>
                  <li>• Transport & Travel for appointments, learning, and fun</li>
                  <li>• Community Participation that builds skills and independence</li>
                </ul>
              </div>
              <div className="relative h-64 w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/hero-community.png"
                  alt="Inclusive, everyday support setting"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <ServicesSection />
      </Reveal>

      <Reveal>
        <section className="relative bg-white">
          <div className="absolute inset-0 -z-10">
            <Image src="/images/section-soft.png" alt="" fill sizes="100vw" className="object-cover opacity-10" />
          </div>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Have questions about NDIS supports?</h3>
                <p className="mt-2 text-muted-foreground">
                  Ask our AI helper about services or how supports might fit your goals. It’s a quick way to get
                  guidance before you speak to our team.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Note: This tool provides general information, not advice. For personal guidance, please contact us.
                </p>
              </div>
              <AiAssistant />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="contact" className="bg-neutral-50">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Contact Grace Care</h3>
                <p className="mt-2 text-muted-foreground">
                  Tell us about your goals and we’ll tailor supports to match. We respond promptly and respectfully.
                </p>
                <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <a className="hover:underline" href="tel:1300000000" aria-label="Call us">
                      {"1300 000 000"}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <a className="hover:underline" href="mailto:hello@grace-care.com.au" aria-label="Email us">
                      hello@grace-care.com.au
                    </a>
                  </p>
                </div>
                <Separator className="my-6" />
                <p className="text-sm text-muted-foreground">
                  We welcome participants, carers, plan managers, and support coordinators.
                </p>
              </div>
              <div>
                <LeadForm />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <HomeAck />
      </Reveal>
    </main>
  )
}

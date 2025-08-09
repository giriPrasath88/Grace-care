import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { PageHero } from "@/components/page-hero"
import { ServicesSection } from "@/components/services-section"
import { Reveal } from "@/components/reveal"

export const metadata = {
  title: "Services — Grace Care | NDIS Support",
  description:
    "Explore NDIS supports: Personal Care, Domestic Assistance, Home in Care, Cleaning & Maintenance, Transport & Travel, Community Participation.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        title="NDIS Support Services"
        subtitle="Select services to copy, share, or pre‑fill an enquiry — then we’ll tailor supports to your goals."
      />
      <section className="relative">
        <div className="absolute inset-0 -z-10">
          <Image src="/images/section-soft.png" alt="" fill sizes="100vw" className="object-cover opacity-10" />
        </div>
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" delay={0.05}>
          <ServicesSection />
        </Reveal>
      </section>
    </main>
  )
}

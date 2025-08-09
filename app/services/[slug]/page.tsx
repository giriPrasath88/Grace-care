import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { services } from "@/lib/services"
import { Reveal } from "@/components/reveal"
import { RelatedServices } from "@/components/related-services"

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.key }))
}

export async function generateMetadata({ params }: Props) {
  const svc = services.find((s) => s.key === params.slug)
  if (!svc) return {}
  return {
    title: `${svc.title} — Grace Care | NDIS Support`,
    description: `What’s included in ${svc.title}: ${svc.bullets.slice(0, 3).join(", ")} and more.`,
    alternates: { canonical: `/services/${svc.key}` },
  }
}

export default function ServiceDetailPage({ params }: Props) {
  const svcIndex = services.findIndex((s) => s.key === params.slug)
  const svc = services[svcIndex]
  if (!svc) return notFound()

  const next = services[(svcIndex + 1) % services.length]

  const query = new URLSearchParams({
    service: svc.title,
    message:
      svc.quickMessage ??
      `${svc.title} — ${svc.excerpt}\n\nWhat’s included:\n` + svc.bullets.map((b) => `• ${b}`).join("\n"),
  }).toString()

  return (
    <main>
      <SiteHeader />
      <PageHero title={svc.title} subtitle={svc.excerpt} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal className="relative h-72 w-full overflow-hidden rounded-xl">
            <Image
              src={svc.image || "/placeholder.svg?height=400&width=800&query=ndis-support"}
              alt={`${svc.title} illustration`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold">What’s included</h2>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  {svc.bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/contact?${query}#form`}>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Enquire now</Button>
                  </Link>
                  <Link href="/services">
                    <Button variant="outline">Back to services</Button>
                  </Link>
                  <Link href={`/services/${next.key}`}>
                    <Button variant="secondary">Next: {next.title}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <RelatedServices current={svc} />
        </Reveal>
      </section>
    </main>
  )
}

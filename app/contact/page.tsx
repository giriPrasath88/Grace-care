import ContactPageClient from "./ContactPageClient"

export const metadata = {
  title: "Contact — Grace Care | NDIS Support",
  description: "Contact Grace Care for NDIS support services. We respond promptly and respectfully.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return <ContactPageClient />
}

import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grace Care — NDIS Support Services",
    short_name: "Grace Care",
    description:
      "Compassionate, inclusive NDIS disability support services in Australia. Personal care, domestic assistance, home in care, cleaning & maintenance, transport & travel, and community participation.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  }
}

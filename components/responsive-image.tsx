import Image from "next/image"

type Props = {
  src: string
  alt: string
  ratio?: number // width/height ratio like 16/9; default auto via height set
  className?: string
  priority?: boolean
  sizes?: string
}

export function ResponsiveImage({
  src,
  alt,
  ratio,
  className,
  priority,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: Props) {
  if (ratio) {
    return (
      <div className={className} style={{ position: "relative", width: "100%", aspectRatio: `${ratio}` }}>
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
        />
      </div>
    )
  }
  // fallback 16:9 container if ratio not specified
  return (
    <div className={className} style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}>
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        priority={priority}
      />
    </div>
  )
}

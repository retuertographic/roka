import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

/** Tarjeta de colección o de modelo en las rejillas de soportes. */
export function SupportCard({
  href,
  image,
  alt,
  category,
  name,
  detail,
  description,
  price,
  action,
  sizes,
  priority = false,
}: {
  href: string
  image: string
  alt: string
  category?: string
  name: string
  detail: string
  description?: string
  price?: { strong: string; small: string }
  action: string
  sizes: string
  priority?: boolean
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors outline-none hover:border-white/30 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="aspect-square overflow-hidden bg-white/[0.03]">
        <Image
          src={image}
          alt={alt}
          width={1200}
          height={1200}
          sizes={sizes}
          priority={priority}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <p className="text-xs tracking-widest text-muted-foreground uppercase">{category}</p>
        )}
        <h3 className="mt-1 font-heading text-xl font-bold tracking-tight">{name}</h3>
        <p className="mt-1 text-sm text-foreground/80">{detail}</p>
        {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
        {price && (
          <p className="mt-4">
            <strong className="block font-heading text-lg">{price.strong}</strong>
            <small className="text-xs text-muted-foreground">{price.small}</small>
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium">
          {action}
          <ArrowUpRightIcon
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  )
}

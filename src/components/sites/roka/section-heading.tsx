import { cn } from "@/lib/utils"

/** Antetítulo + título usado al inicio de cada sección. */
export function SectionHeading({
  eyebrow,
  title,
  className,
  titleClassName = "max-w-2xl",
  as: Heading = "h2",
}: {
  eyebrow: string
  title: string
  className?: string
  titleClassName?: string
  as?: "h1" | "h2"
}) {
  return (
    <div className={className}>
      <p className="font-heading text-sm tracking-widest text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "mt-3 font-heading text-4xl font-bold tracking-tight md:text-5xl",
          titleClassName
        )}
      >
        {title}
      </Heading>
    </div>
  )
}

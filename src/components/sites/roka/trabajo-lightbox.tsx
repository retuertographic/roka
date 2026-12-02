"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { imageSize } from "./data/image-sizes"
import { CATEGORIA_LABEL, type Trabajo } from "./data/trabajos"

/**
 * Modal con la imagen ampliada de un trabajo. Con `onPrev`/`onNext` muestra
 * flechas de navegación (galería de /trabajos); sin ellas, un enlace a la categoría.
 */
export function TrabajoLightbox({
  trabajo,
  onClose,
  onPrev,
  onNext,
  wide = false,
}: {
  trabajo: Trabajo | null
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
  wide?: boolean
}) {
  // Conserva el último trabajo para que la animación de cierre no se quede en blanco.
  const [last, setLast] = useState(trabajo)
  if (trabajo && trabajo !== last) setLast(trabajo)
  const t = trabajo ?? last
  const nav = !!(onPrev && onNext)

  return (
    <Dialog open={trabajo !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        onKeyDown={(e) => {
          if (!nav) return
          if (e.key === "ArrowLeft") {
            e.preventDefault()
            onPrev?.()
          } else if (e.key === "ArrowRight") {
            e.preventDefault()
            onNext?.()
          }
        }}
        className={cn(
          "max-h-[95dvh] gap-3 overflow-y-auto p-3",
          wide ? "sm:max-w-4xl" : "sm:max-w-3xl"
        )}
      >
        {t && (
          <>
            <Image
              key={t.image}
              src={t.image}
              alt={t.alt}
              {...imageSize(t.image)}
              sizes={wide ? "(max-width: 1024px) 95vw, 896px" : "(max-width: 1024px) 95vw, 768px"}
              className={cn(
                "mx-auto h-auto w-auto rounded-lg object-contain",
                wide ? "max-h-[75dvh]" : "max-h-[65dvh]"
              )}
            />
            <DialogHeader className={nav ? "px-2 pb-1" : "px-2"}>
              <DialogTitle className="text-lg">{t.title}</DialogTitle>
              <div className="flex flex-wrap items-center gap-2">
                {t.cliente && (
                  <Badge variant="secondary" className="text-xs">
                    {t.cliente}
                  </Badge>
                )}
                <Badge variant="outline" className="text-xs">
                  {CATEGORIA_LABEL[t.categoria]}
                </Badge>
              </div>
              <DialogDescription className="text-base">{t.descripcion ?? t.alt}</DialogDescription>
            </DialogHeader>
            {nav ? (
              <>
                <div className="absolute inset-y-0 left-1 flex items-center">
                  <Button variant="ghost" size="icon" aria-label="Anterior" onClick={onPrev}>
                    <ChevronLeftIcon className="size-5" />
                  </Button>
                </div>
                <div className="absolute inset-y-0 right-1 flex items-center">
                  <Button variant="ghost" size="icon" aria-label="Siguiente" onClick={onNext}>
                    <ChevronRightIcon className="size-5" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="px-2 pb-2">
                <Button nativeButton={false} render={<Link href={`/trabajos#${t.categoria}`} />}>
                  Ver más {CATEGORIA_LABEL[t.categoria].toLowerCase()}
                  <ArrowRightIcon className="ml-1 size-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

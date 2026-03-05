"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { ScrollFade } from "@/components/scroll-fade"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Luxury spa interior with warm golden lighting" },
  { src: "/images/gallery-2.jpg", alt: "Spa treatment products and essential oils" },
  { src: "/images/gallery-3.jpg", alt: "Relaxation lounge area" },
  { src: "/images/gallery-4.jpg", alt: "Professional therapeutic massage" },
  { src: "/images/hot-stone.jpg", alt: "Hot stone massage therapy" },
  { src: "/images/swedish.jpg", alt: "Swedish massage technique" },
  { src: "/images/deep-tissue.jpg", alt: "Deep tissue massage therapy" },
  { src: "/images/aromatherapy.jpg", alt: "Aromatherapy massage with essential oils" },
  { src: "/images/sports.jpg", alt: "Sports massage for athletes" },
  { src: "/images/prenatal.jpg", alt: "Gentle prenatal massage" },
  { src: "/images/therapist.jpg", alt: "Carmla Gonzalze, Licensed Massage Therapist" },
]

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <ScrollFade>
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
            Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Take a peek inside our spa and see the relaxing treatments we offer.
          </p>
        </div>
      </ScrollFade>

      <div className="mt-12 columns-2 gap-4 lg:columns-3">
        {galleryImages.map((img, i) => (
          <ScrollFade key={img.src} delay={i * 0.05}>
            <button
              onClick={() => setLightbox(i)}
              className="group mb-4 block w-full overflow-hidden rounded-xl"
              aria-label={`View ${img.alt}`}
            >
              <div className="relative aspect-auto overflow-hidden rounded-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={400}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/10" />
              </div>
            </button>
          </ScrollFade>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1708]/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 rounded-full bg-background/20 p-2 text-primary-foreground transition-colors hover:bg-background/40"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-h-[85vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].alt}
              width={1200}
              height={800}
              className="max-h-[85vh] rounded-xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-primary-foreground/80">
              {galleryImages[lightbox].alt}
            </p>
          </div>
          {/* Nav arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightbox(lightbox > 0 ? lightbox - 1 : galleryImages.length - 1)
            }}
            className="absolute left-4 rounded-full bg-background/20 p-3 text-primary-foreground transition-colors hover:bg-background/40"
            aria-label="Previous image"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightbox(lightbox < galleryImages.length - 1 ? lightbox + 1 : 0)
            }}
            className="absolute right-4 rounded-full bg-background/20 p-3 text-primary-foreground transition-colors hover:bg-background/40"
            aria-label="Next image"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </div>
  )
}

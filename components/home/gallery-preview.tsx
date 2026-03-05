"use client"

import Image from "next/image"
import Link from "next/link"
import { ScrollFade } from "@/components/scroll-fade"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Luxury spa interior" },
  { src: "/images/gallery-2.jpg", alt: "Spa treatment setup" },
  { src: "/images/gallery-3.jpg", alt: "Relaxation lounge" },
  { src: "/images/gallery-4.jpg", alt: "Therapeutic massage" },
]

export function GalleryPreview() {
  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollFade>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
              Our Space
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              Step into a sanctuary of calm. Our spa is designed to provide the ultimate relaxation experience.
            </p>
          </div>
        </ScrollFade>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <ScrollFade key={img.src} delay={i * 0.1}>
              <div className="group relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/10" />
              </div>
            </ScrollFade>
          ))}
        </div>

        <ScrollFade>
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-block rounded-full border-2 border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              View Full Gallery
            </Link>
          </div>
        </ScrollFade>
      </div>
    </section>
  )
}

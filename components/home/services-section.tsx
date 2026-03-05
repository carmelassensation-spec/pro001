"use client"

import Image from "next/image"
import Link from "next/link"
import { ScrollFade } from "@/components/scroll-fade"
import { services } from "@/lib/services-data"

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollFade>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
              Massage Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              Choose from our range of expert massage therapies, each tailored to your specific needs for ultimate relaxation and healing.
            </p>
          </div>
        </ScrollFade>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ScrollFade key={service.id} delay={i * 0.1}>
              <div className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-bold text-card-foreground">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-lg font-bold text-primary">
                    ${service.pricePerHour}/hr
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href={`/booking?service=${service.id}`}
                    className="btn-gold mt-4 inline-block rounded-full px-6 py-2 text-sm font-bold text-primary-foreground"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  )
}

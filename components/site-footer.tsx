"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-primary">
              {"Carmla's Sensation"}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Experience healing touch and deep relaxation with personalized massage therapy sessions designed to restore your mind, body, and spirit.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary">Quick Links</h4>
            <nav className="mt-2 flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">Home</Link>
              <Link href="/booking" className="text-sm text-muted-foreground transition-colors hover:text-primary">Book Now</Link>
              <Link href="/gallery" className="text-sm text-muted-foreground transition-colors hover:text-primary">Gallery</Link>
              <Link href="/#about" className="text-sm text-muted-foreground transition-colors hover:text-primary">About</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-primary">Contact</h4>
            <div className="mt-2 flex flex-col gap-2">
              <a href="mailto:carmelassensation@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                <Mail className="h-4 w-4" />
                carmelassensation@gmail.com
              </a>
              <a href="tel:+17033810759" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                <Phone className="h-4 w-4" />
                +1 (703) 381-0759
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                123 Massage Lane, Relax City, NY 10001
              </span>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-6 text-center text-sm text-muted-foreground">
          {"© 2025 Carmla's Sensation. All rights reserved."}
        </div>
      </div>
    </footer>
  )
}

"use client"

import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { AboutSection } from "@/components/home/about-section"
import { GalleryPreview } from "@/components/home/gallery-preview"
import { ReviewsSection } from "@/components/home/reviews-section"
import { ContactSection } from "@/components/home/contact-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <GalleryPreview />
      <ReviewsSection />
      <ContactSection />
    </>
  )
}

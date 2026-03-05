"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="/images/gallery-1.jpg"
      >
        <source
          src="https://videos.pexels.com/video-files/3188381/3188381-uhd_2560_1440_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1708]/70 via-[#1a1708]/50 to-background" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-4xl font-bold leading-tight tracking-wide text-primary-foreground md:text-6xl lg:text-7xl"
        >
          <span className="text-gold-gradient">Professional</span>
          <br />
          Massage Therapy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 leading-relaxed md:text-xl"
        >
          Experience healing touch and deep relaxation with personalized massage
          therapy sessions designed to restore your mind, body, and spirit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/booking"
            className="btn-gold rounded-full px-10 py-4 text-lg font-bold tracking-wide text-primary-foreground shadow-lg"
          >
            Book Now
          </Link>
          <Link
            href="#services"
            className="rounded-full border-2 border-primary-foreground/30 px-10 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:border-primary hover:bg-primary/10"
          >
            Learn More
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-8 w-8 text-primary-foreground/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}

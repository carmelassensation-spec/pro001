"use client"

import Image from "next/image"
import { Clock, Award, Star, Heart, Users } from "lucide-react"
import { ScrollFade } from "@/components/scroll-fade"

const credentials = [
  {
    icon: Clock,
    color: "text-primary",
    title: "10+ years experience",
    description:
      "Carmla is dedicated to helping clients achieve relaxation, pain relief, and holistic wellness. Her personalized approach ensures every session is tailored to your unique needs.",
  },
  {
    icon: Award,
    color: "text-blue-600",
    title: "Licensed Massage Therapist (LMT)",
    description: "Fully licensed and certified professional.",
  },
  {
    icon: Star,
    color: "text-green-600",
    title: "Certified Specialties",
    description: "Swedish, Deep Tissue, Hot Stone Massage.",
  },
  {
    icon: Heart,
    color: "text-rose-500",
    title: "Specialized Training",
    description: "Prenatal & Sports Massage specialist.",
  },
  {
    icon: Users,
    color: "text-blue-500",
    title: "2,000+ satisfied clients",
    description: "Trusted by thousands for exceptional care.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollFade>
          <h2 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
            About Your Therapist
          </h2>
        </ScrollFade>

        <div className="mt-12 flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
          <ScrollFade direction="left" className="shrink-0">
            <div className="relative">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 blur-md" />
              <Image
                src="/images/therapist.jpg"
                alt="Carmla Gonzalze, Licensed Massage Therapist"
                width={320}
                height={400}
                className="relative rounded-2xl object-cover shadow-lg"
              />
            </div>
          </ScrollFade>

          <ScrollFade direction="right">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground">
                Carmla Gonzalze
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Restoring balance to mind, body, and spirit through the healing power of touch.
              </p>
              <div className="mt-6 flex flex-col gap-4">
                {credentials.map((cred, i) => (
                  <div key={i} className="flex gap-3 rounded-lg border border-border/50 bg-background p-4 transition-colors hover:border-primary/30">
                    <cred.icon className={`mt-0.5 h-5 w-5 shrink-0 ${cred.color}`} />
                    <div>
                      <p className="font-semibold text-foreground">{cred.title}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{cred.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollFade>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { Mail, Phone, MapPin } from "lucide-react"
import { toast } from "sonner"
import { ScrollFade } from "@/components/scroll-fade"

export function ContactSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.")
      return
    }
    setSubmitting(true)
    try {
      await addDoc(collection(getFirebaseDb(), "contacts"), {
        contactName: name.trim(),
        contactEmail: email.trim(),
        contactMessage: message.trim(),
        seen: false,
        createdAt: serverTimestamp(),
      })
      toast.success("Thank you for contacting us! We will get back to you soon.")
      setName("")
      setEmail("")
      setMessage("")
    } catch {
      toast.error("Failed to send message. Please try again later.")
    }
    setSubmitting(false)
  }

  return (
    <section id="contact" className="bg-card py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <ScrollFade>
          <h2 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
            Contact Us
          </h2>
        </ScrollFade>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <ScrollFade direction="left">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="contactName" className="mb-1 block text-sm font-semibold text-foreground">
                  Your Name
                </label>
                <input
                  id="contactName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="contactEmail" className="mb-1 block text-sm font-semibold text-foreground">
                  Your Email
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="contactMessage" className="mb-1 block text-sm font-semibold text-foreground">
                  Message
                </label>
                <textarea
                  id="contactMessage"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-gold rounded-full py-3 font-bold text-primary-foreground disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </ScrollFade>

          <ScrollFade direction="right">
            <div className="flex flex-col gap-6">
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-serif text-lg font-bold text-foreground">Get in Touch</h3>
                <div className="mt-4 flex flex-col gap-4">
                  <a
                    href="mailto:carmelassensation@gmail.com"
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                    carmelassensation@gmail.com
                  </a>
                  <a
                    href="tel:+17033810759"
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    +1 (703) 381-0759
                  </a>
                  <span className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-5 w-5 shrink-0 text-primary" />
                    123 Massage Lane, Relax City, NY 10001
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-serif text-lg font-bold text-foreground">Business Hours</h3>
                <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-foreground">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-semibold text-foreground">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-semibold text-foreground">By appointment</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollFade>
        </div>
      </div>
    </section>
  )
}

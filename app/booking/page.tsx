"use client"

import { useState, useMemo, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { services } from "@/lib/services-data"
import { toast } from "sonner"
import { Loader2, Check } from "lucide-react"
import { ScrollFade } from "@/components/scroll-fade"

const steps = ["Personal Info", "Booking Details", "Review & Submit"]

export default function BookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, profile } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    date: "",
    time: "",
    service: "",
    numPeople: 1,
    minutes: 60,
    specialRequest: "",
  })

  // Pre-fill from auth
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: profile?.displayName || prev.fullName,
        email: user.email || prev.email,
      }))
    }
  }, [user, profile])

  // Pre-select service from URL params
  useEffect(() => {
    const serviceParam = searchParams.get("service")
    if (serviceParam) {
      const found = services.find((s) => s.id === serviceParam)
      if (found) {
        setForm((prev) => ({ ...prev, service: found.name }))
      }
    }
  }, [searchParams])

  const update = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const selectedService = useMemo(
    () => services.find((s) => s.name === form.service),
    [form.service]
  )

  const totalPrice = useMemo(() => {
    if (!selectedService) return 0
    const hours = form.minutes / 60
    return selectedService.pricePerHour * hours * form.numPeople
  }, [selectedService, form.minutes, form.numPeople])

  const validateStep = () => {
    if (currentStep === 0) {
      if (!form.fullName || !form.email || !form.phone) {
        toast.error("Please fill in your name, email, and phone.")
        return false
      }
    }
    if (currentStep === 1) {
      if (!form.date || !form.time || !form.service) {
        toast.error("Please select a date, time, and service.")
        return false
      }
    }
    return true
  }

  const handleNext = () => {
    if (validateStep()) setCurrentStep((s) => Math.min(s + 1, 2))
  }

  const handleBack = () => setCurrentStep((s) => Math.max(s - 1, 0))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      toast.error("Please sign in to complete your booking.")
      router.push("/auth")
      return
    }
    setSubmitting(true)
    try {
      const bookingRef = await addDoc(collection(getFirebaseDb(), "bookings"), {
        userId: user.uid,
        ...form,
        totalPrice,
        status: "pending",
        paymentStatus: "unpaid",
        createdAt: serverTimestamp(),
      })
      toast.success("Booking submitted! Redirecting to payment...")
      router.push(`/payment?bookingId=${bookingRef.id}`)
    } catch {
      toast.error("Failed to submit booking. Please try again.")
    }
    setSubmitting(false)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ScrollFade>
        <h1 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl text-balance">
          Book Your Massage
        </h1>
      </ScrollFade>

      {/* Progress bar */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                i < currentStep
                  ? "bg-primary text-primary-foreground"
                  : i === currentStep
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {i < currentStep ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={`hidden text-sm font-medium sm:inline ${
                i === currentStep ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 w-8 transition-colors sm:w-12 ${
                  i < currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          {/* Step 1: Personal Info */}
          {currentStep === 0 && (
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-4 font-serif text-xl font-bold text-foreground">
                Personal Information
              </legend>
              <div>
                <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-foreground">Full Name</label>
                <input id="fullName" type="text" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-semibold text-foreground">Email Address</label>
                <input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-foreground">Phone Number</label>
                <input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="street" className="mb-1 block text-sm font-semibold text-foreground">Street Address</label>
                  <input id="street" type="text" value={form.street} onChange={(e) => update("street", e.target.value)} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="city" className="mb-1 block text-sm font-semibold text-foreground">City</label>
                  <input id="city" type="text" value={form.city} onChange={(e) => update("city", e.target.value)} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="state" className="mb-1 block text-sm font-semibold text-foreground">State</label>
                  <input id="state" type="text" value={form.state} onChange={(e) => update("state", e.target.value)} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="zip" className="mb-1 block text-sm font-semibold text-foreground">Zip Code</label>
                  <input id="zip" type="text" value={form.zip} onChange={(e) => update("zip", e.target.value)} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
            </fieldset>
          )}

          {/* Step 2: Booking Details */}
          {currentStep === 1 && (
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-4 font-serif text-xl font-bold text-foreground">
                Booking Details
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="mb-1 block text-sm font-semibold text-foreground">Select Date</label>
                  <input id="date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required min={new Date().toISOString().split("T")[0]} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="time" className="mb-1 block text-sm font-semibold text-foreground">Select Time</label>
                  <input id="time" type="time" value={form.time} onChange={(e) => update("time", e.target.value)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="mb-1 block text-sm font-semibold text-foreground">Service</label>
                <select id="service" value={form.service} onChange={(e) => update("service", e.target.value)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary">
                  <option value="">Choose a service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} (${s.pricePerHour}/hr)
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="numPeople" className="mb-1 block text-sm font-semibold text-foreground">Number of People</label>
                  <input id="numPeople" type="number" min={1} max={10} value={form.numPeople} onChange={(e) => update("numPeople", parseInt(e.target.value) || 1)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label htmlFor="minutes" className="mb-1 block text-sm font-semibold text-foreground">Session Length (minutes)</label>
                  <input id="minutes" type="number" min={15} max={240} step={15} value={form.minutes} onChange={(e) => update("minutes", parseInt(e.target.value) || 60)} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
                  <p className="mt-1 text-xs text-muted-foreground">Price is calculated per hour. E.g., 90 min = 1.5 hr.</p>
                </div>
              </div>
              {selectedService && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
                  <p className="text-sm text-muted-foreground">Estimated Total</p>
                  <p className="font-serif text-2xl font-bold text-primary">
                    ${totalPrice.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedService.name} x {form.numPeople} person(s) x {form.minutes} min
                  </p>
                </div>
              )}
              <div>
                <label htmlFor="specialRequest" className="mb-1 block text-sm font-semibold text-foreground">Special Request</label>
                <textarea id="specialRequest" value={form.specialRequest} onChange={(e) => update("specialRequest", e.target.value)} rows={3} placeholder="Let us know any special requests..." className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
            </fieldset>
          )}

          {/* Step 3: Review */}
          {currentStep === 2 && (
            <div>
              <h3 className="mb-4 font-serif text-xl font-bold text-foreground">
                Review Your Booking
              </h3>
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-5">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Name</span>
                  <span className="text-sm font-semibold text-foreground">{form.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Email</span>
                  <span className="text-sm font-semibold text-foreground">{form.email}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Phone</span>
                  <span className="text-sm font-semibold text-foreground">{form.phone}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Service</span>
                  <span className="text-sm font-semibold text-foreground">{form.service}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Date & Time</span>
                  <span className="text-sm font-semibold text-foreground">{form.date} at {form.time}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">People</span>
                  <span className="text-sm font-semibold text-foreground">{form.numPeople}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-sm text-muted-foreground">Duration</span>
                  <span className="text-sm font-semibold text-foreground">{form.minutes} minutes</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="font-serif text-lg font-bold text-primary">Total</span>
                  <span className="font-serif text-lg font-bold text-primary">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              {form.specialRequest && (
                <div className="mt-4 rounded-lg border border-border bg-background p-4">
                  <p className="text-sm font-semibold text-foreground">Special Request:</p>
                  <p className="mt-1 text-sm text-muted-foreground">{form.specialRequest}</p>
                </div>
              )}
              {!user && (
                <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-center text-sm text-destructive">
                  You must be signed in to submit a booking.{" "}
                  <a href="/auth" className="font-bold underline">Sign in here</a>
                </div>
              )}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-6 flex gap-3">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="rounded-full border-2 border-border px-6 py-2.5 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Back
              </button>
            )}
            <div className="flex-1" />
            {currentStep < 2 ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-gold rounded-full px-8 py-2.5 font-bold text-primary-foreground"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting || !user}
                className="btn-gold flex items-center gap-2 rounded-full px-8 py-2.5 font-bold text-primary-foreground disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Submit Booking
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

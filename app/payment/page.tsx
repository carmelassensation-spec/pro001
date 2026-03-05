"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { doc, getDoc, addDoc, collection, serverTimestamp, updateDoc } from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { getFirebaseDb, getFirebaseStorage } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"
import { Loader2, Upload, Bitcoin, Gift, Smartphone, CheckCircle2 } from "lucide-react"
import { ScrollFade } from "@/components/scroll-fade"

interface BookingData {
  service: string
  totalPrice: number
  fullName: string
  date: string
  time: string
  minutes: number
  numPeople: number
}

const paymentMethods = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    icon: Bitcoin,
    instructions: [
      "Send the exact amount to the wallet address below",
      "Wallet: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      "Take a screenshot of the transaction confirmation",
      "Upload the proof below",
    ],
  },
  {
    id: "giftcard",
    name: "Gift Card",
    icon: Gift,
    instructions: [
      "Purchase a gift card for the booking amount",
      "Accepted: Visa, Amazon, Apple, Google Play",
      "Take a clear photo of the front and back of the card",
      "Upload the image below",
    ],
  },
  {
    id: "cashapp",
    name: "Cash App",
    icon: Smartphone,
    instructions: [
      "Send the exact amount via Cash App",
      "Cash App Tag: $CarmlasSensation",
      "Include your booking name in the note",
      "Screenshot the payment confirmation and upload below",
    ],
  },
]

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const bookingId = searchParams.get("bookingId")
  const { user } = useAuth()
  const [booking, setBooking] = useState<BookingData | null>(null)
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [proofFile, setProofFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loadingBooking, setLoadingBooking] = useState(true)

  useEffect(() => {
    if (!bookingId || !user) {
      setLoadingBooking(false)
      return
    }
    const fetchBooking = async () => {
      try {
        const bookingDoc = await getDoc(doc(getFirebaseDb(), "bookings", bookingId))
        if (bookingDoc.exists()) {
          setBooking(bookingDoc.data() as BookingData)
        } else {
          toast.error("Booking not found.")
        }
      } catch {
        toast.error("Failed to load booking details.")
      }
      setLoadingBooking(false)
    }
    fetchBooking()
  }, [bookingId, user])

  const handleSubmitPayment = async () => {
    if (!selectedMethod) {
      toast.error("Please select a payment method.")
      return
    }
    if (!proofFile) {
      toast.error("Please upload proof of payment.")
      return
    }
    if (!user || !bookingId) return

    setSubmitting(true)
    try {
      const storageRef = ref(getFirebaseStorage(), `payment-proofs/${user.uid}/${bookingId}/${proofFile.name}`)
      await uploadBytes(storageRef, proofFile)
      const proofUrl = await getDownloadURL(storageRef)

      await addDoc(collection(getFirebaseDb(), "payments"), {
        bookingId,
        userId: user.uid,
        method: selectedMethod,
        amount: booking?.totalPrice || 0,
        proofUrl,
        status: "pending",
        createdAt: serverTimestamp(),
      })

      await updateDoc(doc(getFirebaseDb(), "bookings", bookingId), {
        paymentStatus: "submitted",
      })

      setSubmitted(true)
      toast.success("Payment proof submitted!")
    } catch {
      toast.error("Failed to submit payment. Please try again.")
    }
    setSubmitting(false)
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-serif text-2xl font-bold text-foreground">Please Sign In</h1>
          <p className="mt-2 text-muted-foreground">You need to be signed in to complete payment.</p>
          <a href="/auth" className="btn-gold mt-4 inline-block rounded-full px-8 py-3 font-bold text-primary-foreground">
            Sign In
          </a>
        </div>
      </div>
    )
  }

  if (loadingBooking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <ScrollFade>
          <div className="mx-auto max-w-md text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
            <h1 className="mt-4 font-serif text-3xl font-bold text-foreground">Thank You!</h1>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Your payment proof has been submitted. Our team will verify it and confirm your booking shortly.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => router.push("/my-bookings")}
                className="btn-gold rounded-full px-8 py-3 font-bold text-primary-foreground"
              >
                View My Bookings
              </button>
              <button
                onClick={() => router.push("/")}
                className="rounded-full border-2 border-border px-8 py-3 font-semibold text-foreground transition-colors hover:border-primary"
              >
                Back to Home
              </button>
            </div>
          </div>
        </ScrollFade>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ScrollFade>
        <h1 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl text-balance">
          Complete Payment
        </h1>
      </ScrollFade>

      {booking && (
        <ScrollFade>
          <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Booking for</p>
                <p className="font-semibold text-foreground">{booking.service}</p>
                <p className="text-sm text-muted-foreground">
                  {booking.date} at {booking.time} - {booking.minutes} min, {booking.numPeople} person(s)
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Due</p>
                <p className="font-serif text-2xl font-bold text-primary">
                  ${booking.totalPrice.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </ScrollFade>
      )}

      {/* Payment Methods */}
      <div className="mt-8">
        <h2 className="font-serif text-xl font-bold text-foreground">Select Payment Method</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 p-5 transition-all ${
                selectedMethod === method.id
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <method.icon className={`h-8 w-8 ${selectedMethod === method.id ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-bold ${selectedMethod === method.id ? "text-primary" : "text-foreground"}`}>
                {method.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      {selectedMethod && (
        <ScrollFade>
          <div className="mt-6 rounded-xl border border-border bg-card p-5">
            <h3 className="font-serif text-lg font-bold text-foreground">
              {paymentMethods.find((m) => m.id === selectedMethod)?.name} Instructions
            </h3>
            <ul className="mt-3 flex flex-col gap-2">
              {paymentMethods
                .find((m) => m.id === selectedMethod)
                ?.instructions.map((inst, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    {inst}
                  </li>
                ))}
            </ul>
          </div>
        </ScrollFade>
      )}

      {/* Upload proof */}
      {selectedMethod && (
        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold text-foreground">
            Upload Payment Proof
          </label>
          <label
            htmlFor="proofUpload"
            className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border bg-background p-8 transition-colors hover:border-primary"
          >
            <Upload className="h-8 w-8 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {proofFile ? proofFile.name : "Click to upload or drag and drop"}
            </span>
            <span className="text-xs text-muted-foreground">PNG, JPG, PDF up to 10MB</span>
            <input
              id="proofUpload"
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) setProofFile(file)
              }}
            />
          </label>
        </div>
      )}

      {/* Submit */}
      {selectedMethod && (
        <button
          onClick={handleSubmitPayment}
          disabled={submitting || !proofFile}
          className="btn-gold mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 font-bold text-primary-foreground disabled:opacity-50"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Submit Payment Proof
        </button>
      )}
    </div>
  )
}

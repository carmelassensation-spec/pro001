"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { collection, query, where, onSnapshot, orderBy, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { Loader2, CalendarDays, Clock, CreditCard, AlertCircle } from "lucide-react"
import { ScrollFade } from "@/components/scroll-fade"

interface Booking {
  id: string
  service: string
  date: string
  time: string
  minutes: number
  numPeople: number
  totalPrice: number
  status: string
  paymentStatus: string
  createdAt: Timestamp | null
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  approved: "bg-green-100 text-green-800 border-green-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
  completed: "bg-blue-100 text-blue-800 border-blue-200",
}

const paymentStatusColors: Record<string, string> = {
  unpaid: "bg-red-100 text-red-800 border-red-200",
  submitted: "bg-yellow-100 text-yellow-800 border-yellow-200",
  verified: "bg-green-100 text-green-800 border-green-200",
}

export default function MyBookingsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loadingBookings, setLoadingBookings] = useState(true)

  useEffect(() => {
    if (loading) return
    if (!user) {
      router.push("/auth")
      return
    }
    const q = query(
      collection(getFirebaseDb(), "bookings"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    )
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Booking[]
      setBookings(data)
      setLoadingBookings(false)
    }, () => {
      setLoadingBookings(false)
    })
    return () => unsubscribe()
  }, [user, loading, router])

  if (loading || loadingBookings) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <ScrollFade>
        <h1 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl text-balance">
          My Bookings
        </h1>
      </ScrollFade>

      {bookings.length === 0 ? (
        <div className="mt-12 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg text-muted-foreground">No bookings yet.</p>
          <a href="/booking" className="btn-gold mt-4 inline-block rounded-full px-8 py-3 font-bold text-primary-foreground">
            Book a Session
          </a>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          {bookings.map((booking, i) => (
            <ScrollFade key={booking.id} delay={i * 0.05}>
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-foreground">{booking.service}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-4 w-4" />
                        {booking.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {booking.time} ({booking.minutes} min)
                      </span>
                      <span className="flex items-center gap-1">
                        <CreditCard className="h-4 w-4" />
                        ${booking.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${statusColors[booking.status] || statusColors.pending}`}>
                      {booking.status}
                    </span>
                    <span className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${paymentStatusColors[booking.paymentStatus] || paymentStatusColors.unpaid}`}>
                      {booking.paymentStatus === "unpaid" ? "Payment Due" : booking.paymentStatus}
                    </span>
                  </div>
                </div>
                {booking.paymentStatus === "unpaid" && (
                  <div className="mt-3 border-t border-border pt-3">
                    <a
                      href={`/payment?bookingId=${booking.id}`}
                      className="btn-gold inline-block rounded-full px-6 py-2 text-sm font-bold text-primary-foreground"
                    >
                      Complete Payment
                    </a>
                  </div>
                )}
              </div>
            </ScrollFade>
          ))}
        </div>
      )}
    </div>
  )
}

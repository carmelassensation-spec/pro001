"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query, orderBy, doc, updateDoc, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { toast } from "sonner"
import { CheckCircle2, XCircle, Clock, CalendarDays, User, CreditCard } from "lucide-react"

interface Booking {
  id: string
  fullName: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  minutes: number
  numPeople: number
  totalPrice: number
  status: string
  paymentStatus: string
  specialRequest: string
  createdAt: Timestamp | null
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
}

export function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    const q = query(collection(getFirebaseDb(), "bookings"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBookings(
        snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Booking))
      )
    }, () => setBookings([]))
    return () => unsubscribe()
  }, [])

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "bookings", id), { status })
      toast.success(`Booking ${status}.`)
    } catch {
      toast.error("Failed to update booking.")
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {bookings.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No bookings yet.</p>
      ) : (
        bookings.map((booking) => (
          <div key={booking.id} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-lg font-bold text-foreground">{booking.service}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${statusColors[booking.status] || statusColors.pending}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="mt-2 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {booking.fullName}</span>
                  <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {booking.date} at {booking.time}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {booking.minutes} min, {booking.numPeople} person(s)</span>
                  <span className="flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5" /> ${booking.totalPrice?.toFixed(2)} ({booking.paymentStatus})</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{booking.email} | {booking.phone}</p>
                {booking.specialRequest && (
                  <p className="mt-2 rounded bg-muted p-2 text-xs text-muted-foreground">
                    <strong>Note:</strong> {booking.specialRequest}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus(booking.id, "approved")}
                  disabled={booking.status === "approved"}
                  className="flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800 transition-colors hover:bg-green-200 disabled:opacity-40"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </button>
                <button
                  onClick={() => updateStatus(booking.id, "rejected")}
                  disabled={booking.status === "rejected"}
                  className="flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-800 transition-colors hover:bg-red-200 disabled:opacity-40"
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
                <button
                  onClick={() => updateStatus(booking.id, "completed")}
                  disabled={booking.status === "completed"}
                  className="flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-200 disabled:opacity-40"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

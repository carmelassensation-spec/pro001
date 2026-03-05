"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query, orderBy, doc, updateDoc, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { toast } from "sonner"
import { CheckCircle2, XCircle, ExternalLink, Printer } from "lucide-react"

interface Payment {
  id: string
  bookingId: string
  userId: string
  method: string
  amount: number
  proofUrl: string
  status: string
  createdAt: Timestamp | null
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  verified: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
}

export function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => {
    const q = query(collection(getFirebaseDb(), "payments"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPayments(
        snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Payment))
      )
    }, () => setPayments([]))
    return () => unsubscribe()
  }, [])

  const updateStatus = async (payment: Payment, status: string) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "payments", payment.id), { status })
      if (status === "verified") {
        await updateDoc(doc(getFirebaseDb(), "bookings", payment.bookingId), { paymentStatus: "verified" })
      }
      toast.success(`Payment ${status}.`)
    } catch {
      toast.error("Failed to update payment.")
    }
  }

  const printReceipt = (payment: Payment) => {
    const w = window.open("", "_blank")
    if (!w) return
    w.document.write(`
      <html>
      <head><title>Receipt - Carmla's Sensation</title></head>
      <body style="font-family:sans-serif;max-width:500px;margin:40px auto;padding:20px;">
        <h1 style="color:#bfa14a;text-align:center;font-family:serif;">Carmla's Sensation</h1>
        <h2 style="text-align:center;">Payment Receipt</h2>
        <hr>
        <p><strong>Payment ID:</strong> ${payment.id}</p>
        <p><strong>Booking ID:</strong> ${payment.bookingId}</p>
        <p><strong>Method:</strong> ${payment.method}</p>
        <p><strong>Amount:</strong> $${payment.amount.toFixed(2)}</p>
        <p><strong>Status:</strong> ${payment.status}</p>
        <p><strong>Date:</strong> ${payment.createdAt ? new Date(payment.createdAt.seconds * 1000).toLocaleDateString() : "N/A"}</p>
        <hr>
        <p style="text-align:center;color:#888;font-size:0.9em;">Thank you for choosing Carmla's Sensation!</p>
      </body>
      </html>
    `)
    w.document.close()
    w.print()
  }

  return (
    <div className="flex flex-col gap-4">
      {payments.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No payments yet.</p>
      ) : (
        payments.map((payment) => (
          <div key={payment.id} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold capitalize text-foreground">{payment.method}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${statusColors[payment.status] || statusColors.pending}`}>
                    {payment.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Amount: <strong className="text-primary">${payment.amount.toFixed(2)}</strong> | Booking: {payment.bookingId.slice(0, 8)}...
                </p>
                <p className="text-xs text-muted-foreground">
                  {payment.createdAt ? new Date(payment.createdAt.seconds * 1000).toLocaleString() : "N/A"}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={payment.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 rounded-lg bg-muted px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-primary/10"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> View Proof
                </a>
                <button
                  onClick={() => updateStatus(payment, "verified")}
                  disabled={payment.status === "verified"}
                  className="flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800 transition-colors hover:bg-green-200 disabled:opacity-40"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verify
                </button>
                <button
                  onClick={() => updateStatus(payment, "rejected")}
                  disabled={payment.status === "rejected"}
                  className="flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1.5 text-xs font-bold text-red-800 transition-colors hover:bg-red-200 disabled:opacity-40"
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
                {payment.status === "verified" && (
                  <button
                    onClick={() => printReceipt(payment)}
                    className="flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-200"
                  >
                    <Printer className="h-3.5 w-3.5" /> Receipt
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

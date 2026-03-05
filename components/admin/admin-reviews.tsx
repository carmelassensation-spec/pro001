"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query, orderBy, doc, deleteDoc, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { toast } from "sonner"
import { Trash2, Star } from "lucide-react"

interface Review {
  id: string
  name: string
  text: string
  rating: number
  createdAt: Timestamp | null
}

export function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    const q = query(collection(getFirebaseDb(), "reviews"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(
        snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Review))
      )
    }, () => setReviews([]))
    return () => unsubscribe()
  }, [])

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this review?")) return
    try {
      await deleteDoc(doc(getFirebaseDb(), "reviews", id))
      toast.success("Review deleted.")
    } catch {
      toast.error("Failed to delete review.")
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">{reviews.length} review{reviews.length !== 1 ? "s" : ""} total</p>
      {reviews.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div key={review.id} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{review.name}</span>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < review.rating ? "fill-primary text-primary" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {review.createdAt ? new Date(review.createdAt.seconds * 1000).toLocaleString() : "N/A"}
                </p>
              </div>
              <button
                onClick={() => handleDelete(review.id)}
                className="shrink-0 rounded-lg bg-red-100 p-2 text-red-800 transition-colors hover:bg-red-200"
                aria-label="Delete review"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

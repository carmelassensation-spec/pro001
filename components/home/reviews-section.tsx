"use client"

import { useEffect, useState } from "react"
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { Star } from "lucide-react"
import { toast } from "sonner"
import { ScrollFade } from "@/components/scroll-fade"

interface Review {
  id: string
  name: string
  text: string
  rating: number
  createdAt: Timestamp | null
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [name, setName] = useState("")
  const [text, setText] = useState("")
  const [rating, setRating] = useState(5)
  const [submitting, setSubmitting] = useState(false)
  const { user, profile } = useAuth()

  useEffect(() => {
    const q = query(collection(getFirebaseDb(), "reviews"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Review[]
      setReviews(data)
    }, () => {
      // Firestore error - show empty state
      setReviews([])
    })
    return () => unsubscribe()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const reviewName = user ? (profile?.displayName || user.email || name) : name
    if (!reviewName.trim() || !text.trim()) {
      toast.error("Please fill in all fields.")
      return
    }
    setSubmitting(true)
    try {
      await addDoc(collection(getFirebaseDb(), "reviews"), {
        name: reviewName,
        text: text.trim(),
        rating,
        userId: user?.uid || null,
        createdAt: serverTimestamp(),
      })
      setText("")
      setName("")
      setRating(5)
      toast.success("Review submitted! Thank you.")
    } catch {
      toast.error("Failed to submit review. Please try again.")
    }
    setSubmitting(false)
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <ScrollFade>
          <h2 className="text-center font-serif text-3xl font-bold text-primary md:text-4xl lg:text-5xl text-balance">
            Client Reviews
          </h2>
        </ScrollFade>

        <div className="mt-10 flex flex-col gap-4">
          {reviews.length === 0 ? (
            <p className="text-center text-muted-foreground">No reviews yet. Be the first!</p>
          ) : (
            reviews.slice(0, 6).map((review, i) => (
              <ScrollFade key={review.id} delay={i * 0.05}>
                <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < review.rating
                              ? "fill-primary text-primary"
                              : "text-border"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-foreground leading-relaxed">{review.text}</p>
                  <p className="mt-2 text-sm font-semibold text-primary">
                    {review.name}
                  </p>
                </div>
              </ScrollFade>
            ))
          )}
        </div>

        {/* Review Form */}
        <ScrollFade>
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <h3 className="font-serif text-xl font-bold text-foreground">Leave a Review</h3>
            {!user && (
              <div className="mt-4">
                <label htmlFor="reviewName" className="mb-1 block text-sm font-semibold text-foreground">
                  Your Name
                </label>
                <input
                  id="reviewName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!user}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            )}
            <div className="mt-4">
              <label className="mb-1 block text-sm font-semibold text-foreground">Rating</label>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setRating(idx + 1)}
                    className="transition-transform hover:scale-110"
                    aria-label={`Rate ${idx + 1} stars`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        idx < rating
                          ? "fill-primary text-primary"
                          : "text-border"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="reviewText" className="mb-1 block text-sm font-semibold text-foreground">
                Your Review
              </label>
              <textarea
                id="reviewText"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold mt-4 w-full rounded-full py-3 font-bold text-primary-foreground disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </ScrollFade>
      </div>
    </section>
  )
}

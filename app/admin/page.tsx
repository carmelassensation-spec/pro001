"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Loader2 } from "lucide-react"
import { AdminBookings } from "@/components/admin/admin-bookings"
import { AdminPayments } from "@/components/admin/admin-payments"
import { AdminMessages } from "@/components/admin/admin-messages"
import { AdminReviews } from "@/components/admin/admin-reviews"

const tabs = [
  { id: "bookings", label: "Bookings" },
  { id: "payments", label: "Payments" },
  { id: "messages", label: "Messages" },
  { id: "reviews", label: "Reviews" },
]

export default function AdminPage() {
  const { user, isAdmin, loading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("bookings")

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push("/")
    }
  }, [user, isAdmin, loading, router])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-muted-foreground">Access denied. Admin only.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-primary md:text-4xl">
        Admin Dashboard
      </h1>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {activeTab === "bookings" && <AdminBookings />}
        {activeTab === "payments" && <AdminPayments />}
        {activeTab === "messages" && <AdminMessages />}
        {activeTab === "reviews" && <AdminReviews />}
      </div>
    </div>
  )
}

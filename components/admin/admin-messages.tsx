"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query, orderBy, doc, updateDoc, type Timestamp } from "firebase/firestore"
import { getFirebaseDb } from "@/lib/firebase"
import { toast } from "sonner"
import { Eye, EyeOff, Mail } from "lucide-react"

interface Contact {
  id: string
  contactName: string
  contactEmail: string
  contactMessage: string
  seen: boolean
  createdAt: Timestamp | null
}

export function AdminMessages() {
  const [messages, setMessages] = useState<Contact[]>([])

  useEffect(() => {
    const q = query(collection(getFirebaseDb(), "contacts"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Contact))
      )
    }, () => setMessages([]))
    return () => unsubscribe()
  }, [])

  const toggleSeen = async (msg: Contact) => {
    try {
      await updateDoc(doc(getFirebaseDb(), "contacts", msg.id), { seen: !msg.seen })
      toast.success(msg.seen ? "Marked as unread." : "Marked as read.")
    } catch {
      toast.error("Failed to update.")
    }
  }

  const unseenCount = messages.filter((m) => !m.seen).length

  return (
    <div>
      {unseenCount > 0 && (
        <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
          {unseenCount} unread message{unseenCount > 1 ? "s" : ""}
        </div>
      )}
      <div className="flex flex-col gap-4">
        {messages.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">No messages yet.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl border p-5 shadow-sm transition-colors ${
                msg.seen
                  ? "border-border bg-card"
                  : "border-primary/30 bg-primary/5"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{msg.contactName}</h3>
                    {!msg.seen && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                        New
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${msg.contactEmail}`}
                    className="mt-0.5 flex items-center gap-1 text-sm text-primary transition-colors hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5" /> {msg.contactEmail}
                  </a>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{msg.contactMessage}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {msg.createdAt ? new Date(msg.createdAt.seconds * 1000).toLocaleString() : "N/A"}
                  </p>
                </div>
                <button
                  onClick={() => toggleSeen(msg)}
                  className="shrink-0 rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  aria-label={msg.seen ? "Mark as unread" : "Mark as read"}
                >
                  {msg.seen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

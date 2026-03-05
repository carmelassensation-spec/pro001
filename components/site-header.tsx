"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, User, LogOut, LayoutDashboard, CalendarDays } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/booking", label: "Book Now" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact Us" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { user, profile, signOut, isAdmin } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="font-serif text-2xl font-bold tracking-wide text-primary lg:text-3xl">
          {"Carmla's Sensation"}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-primary/5 hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/my-bookings"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                pathname === "/my-bookings"
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-primary/5 hover:text-primary"
              )}
            >
              My Bookings
            </Link>
          )}
          {isAdmin && (
            <Link
              href="/admin"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                pathname === "/admin"
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-primary/5 hover:text-primary"
              )}
            >
              Admin
            </Link>
          )}
          <div className="ml-2 flex items-center gap-2">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {profile?.displayName || user.email}
                </span>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/70 transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="sr-only">Sign out</span>
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="btn-gold rounded-full px-5 py-2 text-sm font-bold text-primary-foreground"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-foreground/70 transition-colors hover:bg-primary/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-border/40 bg-background px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-primary/5 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/my-bookings"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/70 hover:bg-primary/5 hover:text-primary"
              >
                <CalendarDays className="h-4 w-4" />
                My Bookings
              </Link>
            )}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/70 hover:bg-primary/5 hover:text-primary"
              >
                <LayoutDashboard className="h-4 w-4" />
                Admin
              </Link>
            )}
            <div className="mt-2 border-t border-border/40 pt-2">
              {user ? (
                <div className="flex items-center justify-between px-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    {profile?.displayName || user.email}
                  </span>
                  <button
                    onClick={() => {
                      signOut()
                      setMobileOpen(false)
                    }}
                    className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-destructive"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold block rounded-full px-5 py-2 text-center text-sm font-bold text-primary-foreground"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

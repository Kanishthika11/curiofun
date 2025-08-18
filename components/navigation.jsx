"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home", emoji: "🏠" },
    { href: "/info", label: "Info", emoji: "📚" },
    { href: "/demo", label: "Curiosity", emoji: "🔍" },
  ]

  return (
    <nav className="bg-gradient-to-r from-gray-100 to-slate-200 border-b border-slate-300 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🧠</span>
            <h1 className="text-xl font-bold text-slate-700">Curiosity Habits</h1>
          </Link>

          <div className="flex gap-2">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant={pathname === item.href ? "default" : "ghost"}
                size="sm"
                className={
                  pathname === item.href ? "bg-slate-600 hover:bg-slate-700" : "hover:bg-slate-200 text-slate-700"
                }
              >
                <Link href={item.href} className="flex items-center gap-2">
                  <span>{item.emoji}</span>
                  {item.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

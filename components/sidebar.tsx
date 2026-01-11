"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutGrid,
  Users,
  Mail,
  Send,
  BarChart2,
} from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutGrid },
  { name: "Email Lists", href: "/email-lists", icon: Users },
  { name: "Email Accounts", href: "/email-accounts", icon: Mail },
  { name: "Campaigns", href: "/campaigns", icon: Send },
  { name: "Analytics", href: "/analytics", icon: BarChart2 },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white">
      <nav className="mt-6 space-y-1 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100"
                }
              `}
            >
              {/* ✅ Animated active indicator */}
              {isActive && (
                <motion.span
                  layoutId="active-indicator"
                  className="absolute left-0 h-6 w-1 rounded-r bg-blue-600"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

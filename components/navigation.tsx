"use client"

import { Button } from "@/components/ui/button"
import { Home, BookOpen, TrendingUp, Map, Shield } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

export function Navigation() {
  const router = useRouter()
  const pathname = usePathname()

  const navItems = [
    { icon: Home, label: "Inicio", path: "/" },
    { icon: BookOpen, label: "Aprender", path: "/learn" },
    { icon: Map, label: "Mapa", path: "/knowledge-graph" },
    { icon: TrendingUp, label: "Progreso", path: "/progress" },
    { icon: Shield, label: "Admin", path: "/admin" },
  ]

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl">AprendeYa</span>
          </div>

          <div className="flex gap-2">
            {navItems.map((item) => (
              <Button
                key={item.path}
                variant={pathname === item.path ? "default" : "ghost"}
                onClick={() => router.push(item.path)}
                className="gap-2"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

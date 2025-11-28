"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, BookOpen, FileText, Settings } from "lucide-react"
import { TopicManager } from "@/components/admin/topic-manager"
import { ExerciseManager } from "@/components/admin/exercise-manager"
import { AnalyticsDashboard } from "@/components/admin/analytics-dashboard"

type AdminView = "analytics" | "topics" | "exercises" | "settings"

export default function AdminPage() {
  const [currentView, setCurrentView] = useState<AdminView>("analytics")

  const navItems: { view: AdminView; icon: any; label: string }[] = [
    { view: "analytics", icon: BarChart3, label: "Analytics" },
    { view: "topics", icon: BookOpen, label: "Topics" },
    { view: "exercises", icon: FileText, label: "Exercises" },
    { view: "settings", icon: Settings, label: "Settings" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-lg">Manage content and monitor platform performance</p>
          </div>

          <div className="grid md:grid-cols-[200px_1fr] gap-6">
            {/* Sidebar Navigation */}
            <Card className="p-4 h-fit">
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <Button
                    key={item.view}
                    variant={currentView === item.view ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setCurrentView(item.view)}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                ))}
              </nav>
            </Card>

            {/* Main Content */}
            <div>
              {currentView === "analytics" && <AnalyticsDashboard />}
              {currentView === "topics" && <TopicManager />}
              {currentView === "exercises" && <ExerciseManager />}
              {currentView === "settings" && (
                <Card className="p-8 text-center">
                  <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">Settings</h3>
                  <p className="text-muted-foreground">Platform settings and configuration options coming soon</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

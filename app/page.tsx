"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DashboardStats } from "@/components/dashboard-stats"
import { ProgressOverview } from "@/components/progress-overview"
import { SpacedRepetitionReminder } from "@/components/spaced-repetition-reminder"
import { RecentActivity } from "@/components/recent-activity"
import { AchievementBadges } from "@/components/achievement-badges"
import { dataStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { BookOpen, Target } from "lucide-react"
import { AnimatedContent } from "@/components/animated-content"

export default function HomePage() {
  const router = useRouter()
  const userId = "user-1" // Demo user

  const user = dataStore.getUser(userId)
  const topics = dataStore.getAllTopics()
  const userProgress = dataStore.getUserProgress(userId)
  const sessions = dataStore.getUserSessions(userId)
  const spacedRepetitionItems = dataStore.getSpacedRepetitionItems(userId)

  if (!user) {
    return <div>Cargando...</div>
  }

  const topicsCompleted = userProgress.filter((p) => p.masteryLevel >= 80).length
  const hasStarted = userProgress.length > 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <AnimatedContent animationType="fade" delay={0.1}>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">¡Bienvenido de nuevo, {user.name}!</h1>
                <p className="text-muted-foreground text-lg">¿Listo para continuar tu viaje de aprendizaje?</p>
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent animationType="slide-up" delay={0.2}>
            <DashboardStats
              totalXP={user.totalXP}
              level={user.level}
              currentStreak={user.currentStreak}
              topicsCompleted={topicsCompleted}
            />
          </AnimatedContent>

          {!hasStarted ? (
            <AnimatedContent animationType="scale" delay={0.3}>
              <Card className="p-8 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">Comienza tu Viaje de Aprendizaje</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Realiza una evaluación rápida para ayudarnos a entender tu nivel de conocimiento actual y crear una
                    ruta de aprendizaje personalizada.
                  </p>
                </div>
                <Button onClick={() => router.push("/assessment")} size="lg" className="min-w-48">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Tomar Evaluación
                </Button>
              </Card>
            </AnimatedContent>
          ) : (
            <>
              <AnimatedContent animationType="slide-up" delay={0.3}>
                <SpacedRepetitionReminder
                  topics={topics}
                  spacedRepetitionItems={spacedRepetitionItems}
                  userProgress={userProgress}
                />
              </AnimatedContent>

              <AnimatedContent animationType="slide-up" delay={0.4}>
                <ProgressOverview topics={topics} userProgress={userProgress} />
              </AnimatedContent>

              <AnimatedContent animationType="fade" delay={0.5}>
                <div className="grid md:grid-cols-2 gap-6">
                  <RecentActivity sessions={sessions} topics={topics} />
                  <AchievementBadges
                    userProgress={userProgress}
                    sessions={sessions}
                    totalXP={user.totalXP}
                    currentStreak={user.currentStreak}
                  />
                </div>
              </AnimatedContent>

              <AnimatedContent animationType="slide-up" delay={0.6}>
                <div className="flex gap-4">
                  <Button onClick={() => router.push("/learn")} size="lg" className="flex-1">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Continuar Aprendiendo
                  </Button>
                </div>
              </AnimatedContent>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

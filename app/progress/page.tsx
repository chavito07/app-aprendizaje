"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Calendar, Award, BarChart3 } from "lucide-react"
import { dataStore } from "@/lib/store"

export default function ProgressPage() {
  const userId = "user-1" // Demo user

  const user = dataStore.getUser(userId)
  const topics = dataStore.getAllTopics()
  const userProgress = dataStore.getUserProgress(userId)
  const sessions = dataStore.getUserSessions(userId)

  if (!user) {
    return <div>Loading...</div>
  }

  const progressMap = new Map(userProgress.map((p) => [p.topicId, p]))

  // Calculate stats
  const topicsMastered = userProgress.filter((p) => p.masteryLevel >= 80).length
  const topicsInProgress = userProgress.filter((p) => p.masteryLevel > 0 && p.masteryLevel < 80).length
  const totalExercises = sessions.reduce((sum, s) => sum + s.exercisesCompleted, 0)
  const totalCorrect = sessions.reduce((sum, s) => sum + s.correctAnswers, 0)
  const overallAccuracy = totalExercises > 0 ? Math.round((totalCorrect / totalExercises) * 100) : 0

  // Get recent sessions for activity chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date.toLocaleDateString("en-US", { weekday: "short" })
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Progress</h1>
            <p className="text-muted-foreground text-lg">Track your learning journey and achievements</p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{topicsMastered}</p>
                  <p className="text-xs text-muted-foreground">Mastered</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{topicsInProgress}</p>
                  <p className="text-xs text-muted-foreground">In Progress</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{overallAccuracy}%</p>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100">
                  <Calendar className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{sessions.length}</p>
                  <p className="text-xs text-muted-foreground">Sessions</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Topic Progress */}
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">Topic Mastery</h2>
              <p className="text-sm text-muted-foreground">Your progress across all topics</p>
            </div>

            <div className="space-y-4">
              {topics.map((topic) => {
                const progress = progressMap.get(topic.id)
                const masteryLevel = progress?.masteryLevel || 0

                return (
                  <div key={topic.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">{topic.name}</span>
                        {masteryLevel >= 80 && <Badge className="bg-green-500">Mastered</Badge>}
                        {masteryLevel > 0 && masteryLevel < 80 && <Badge variant="secondary">In Progress</Badge>}
                        {masteryLevel === 0 && <Badge variant="outline">Not Started</Badge>}
                      </div>
                      <span className="text-sm font-semibold text-primary">{masteryLevel}%</span>
                    </div>
                    <Progress value={masteryLevel} className="h-2" />
                    {progress && (
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>
                          {progress.correctAttempts}/{progress.totalAttempts} correct
                        </span>
                        <span>•</span>
                        <span>{progress.xpEarned} XP earned</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Activity Chart Placeholder */}
          <Card className="p-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">Weekly Activity</h2>
              <p className="text-sm text-muted-foreground">Your learning activity over the past 7 days</p>
            </div>

            <div className="flex items-end justify-between gap-2 h-48 px-4">
              {last7Days.map((day, i) => {
                const height = Math.random() * 100 + 20 // Placeholder data
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

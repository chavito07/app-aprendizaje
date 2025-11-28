"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, BookOpen, TrendingUp, Award } from "lucide-react"
import { dataStore } from "@/lib/store"

export function AnalyticsDashboard() {
  const userId = "user-1" // In a real app, this would be all users

  const topics = dataStore.getAllTopics()
  const userProgress = dataStore.getUserProgress(userId)
  const sessions = dataStore.getUserSessions(userId)
  const assessments = dataStore.getUserAssessments(userId)

  // Calculate stats
  const totalUsers = 1 // Placeholder
  const totalTopics = topics.length
  const totalSessions = sessions.length
  const totalAssessments = assessments.length
  const totalCorrect = assessments.filter((a) => a.isCorrect).length
  const overallAccuracy = totalAssessments > 0 ? Math.round((totalCorrect / totalAssessments) * 100) : 0

  // Topic engagement
  const topicEngagement = topics
    .map((topic) => {
      const topicAssessments = assessments.filter((a) => a.topicId === topic.id)
      const topicSessions = sessions.filter((s) => s.topicId === topic.id)
      const progress = userProgress.find((p) => p.topicId === topic.id)

      return {
        topic,
        assessments: topicAssessments.length,
        sessions: topicSessions.length,
        masteryLevel: progress?.masteryLevel || 0,
      }
    })
    .sort((a, b) => b.sessions - a.sessions)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Analytics</h2>
        <p className="text-sm text-muted-foreground">Overview of platform usage and performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalUsers}</p>
              <p className="text-xs text-muted-foreground">Active Users</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100">
              <BookOpen className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalTopics}</p>
              <p className="text-xs text-muted-foreground">Topics</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalSessions}</p>
              <p className="text-xs text-muted-foreground">Sessions</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100">
              <Award className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{overallAccuracy}%</p>
              <p className="text-xs text-muted-foreground">Accuracy</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Topic Engagement */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-1">Topic Engagement</h3>
          <p className="text-sm text-muted-foreground">Most popular topics by learning activity</p>
        </div>

        <div className="space-y-3">
          {topicEngagement.map(({ topic, assessments, sessions, masteryLevel }) => (
            <div key={topic.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{topic.name}</span>
                  <Badge variant="secondary">{topic.category}</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{sessions} sessions</span>
                  <span>•</span>
                  <span>{assessments} attempts</span>
                  <span>•</span>
                  <span>Avg. mastery: {masteryLevel}%</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{sessions}</div>
                <div className="text-xs text-muted-foreground">sessions</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-1">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">Latest learning sessions</p>
        </div>

        <div className="space-y-2">
          {sessions
            .slice(-5)
            .reverse()
            .map((session) => {
              const topic = topics.find((t) => t.id === session.topicId)
              const accuracy = Math.round((session.correctAnswers / session.exercisesCompleted) * 100)

              return (
                <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-semibold">{topic?.name || "Unknown Topic"}</div>
                    <div className="text-xs text-muted-foreground">
                      {session.correctAnswers}/{session.exercisesCompleted} correct • {session.xpEarned} XP earned
                    </div>
                  </div>
                  <Badge variant={accuracy >= 80 ? "default" : "secondary"}>{accuracy}%</Badge>
                </div>
              )
            })}
        </div>
      </Card>
    </div>
  )
}

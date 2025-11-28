"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { History, CheckCircle, XCircle } from "lucide-react"
import type { LearningSession, Topic } from "@/lib/types"

interface RecentActivityProps {
  sessions: LearningSession[]
  topics: Topic[]
}

export function RecentActivity({ sessions, topics }: RecentActivityProps) {
  const recentSessions = sessions.sort((a, b) => b.startTime.getTime() - a.startTime.getTime()).slice(0, 5)

  if (recentSessions.length === 0) {
    return null
  }

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

    if (seconds < 60) return "Just now"
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
          <History className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <p className="text-sm text-muted-foreground">Your latest learning sessions</p>
        </div>
      </div>

      <div className="space-y-2">
        {recentSessions.map((session) => {
          const topic = topics.find((t) => t.id === session.topicId)
          if (!topic) return null

          const accuracy = Math.round((session.correctAnswers / session.exercisesCompleted) * 100)

          return (
            <div key={session.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    accuracy >= 80 ? "bg-green-100" : accuracy >= 60 ? "bg-yellow-100" : "bg-red-100"
                  }`}
                >
                  {accuracy >= 80 ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{topic.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {session.correctAnswers}/{session.exercisesCompleted} correct • {formatTimeAgo(session.startTime)}
                  </p>
                </div>
              </div>
              <Badge variant={accuracy >= 80 ? "default" : "secondary"}>+{session.xpEarned} XP</Badge>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

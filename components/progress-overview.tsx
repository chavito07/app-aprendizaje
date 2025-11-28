"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { TrendingUp, ArrowRight } from "lucide-react"
import type { Topic, UserProgress } from "@/lib/types"
import { useRouter } from "next/navigation"

interface ProgressOverviewProps {
  topics: Topic[]
  userProgress: UserProgress[]
}

export function ProgressOverview({ topics, userProgress }: ProgressOverviewProps) {
  const router = useRouter()
  const progressMap = new Map(userProgress.map((p) => [p.topicId, p]))

  // Get in-progress topics (mastery between 1-79%)
  const inProgressTopics = topics
    .map((topic) => ({
      topic,
      progress: progressMap.get(topic.id),
    }))
    .filter(({ progress }) => progress && progress.masteryLevel > 0 && progress.masteryLevel < 80)
    .sort((a, b) => (b.progress?.masteryLevel || 0) - (a.progress?.masteryLevel || 0))
    .slice(0, 3)

  if (inProgressTopics.length === 0) {
    return null
  }

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">In Progress</h2>
          <p className="text-sm text-muted-foreground">Continue where you left off</p>
        </div>
      </div>

      <div className="space-y-3">
        {inProgressTopics.map(({ topic, progress }) => (
          <div
            key={topic.id}
            className="p-4 border rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => router.push(`/learn/${topic.id}`)}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{topic.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{topic.description}</p>
              </div>
              <Button size="sm" variant="ghost">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold text-primary">{progress?.masteryLevel}%</span>
              </div>
              <Progress value={progress?.masteryLevel || 0} className="h-2" />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

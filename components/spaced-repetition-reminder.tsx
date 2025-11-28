"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, RefreshCw } from "lucide-react"
import type { Topic, SpacedRepetitionItem, UserProgress } from "@/lib/types"
import { useRouter } from "next/navigation"

interface SpacedRepetitionReminderProps {
  topics: Topic[]
  spacedRepetitionItems: SpacedRepetitionItem[]
  userProgress: UserProgress[]
}

export function SpacedRepetitionReminder({
  topics,
  spacedRepetitionItems,
  userProgress,
}: SpacedRepetitionReminderProps) {
  const router = useRouter()
  const now = new Date()

  // Get topics due for review
  const topicsDueForReview = spacedRepetitionItems
    .filter((item) => item.nextReview <= now)
    .map((item) => {
      const topic = topics.find((t) => t.id === item.topicId)
      const progress = userProgress.find((p) => p.topicId === item.topicId)
      return { topic, item, progress }
    })
    .filter(({ topic, progress }) => topic && progress && progress.masteryLevel >= 50)
    .slice(0, 3)

  if (topicsDueForReview.length === 0) {
    return null
  }

  return (
    <Card className="p-6 space-y-4 border-orange-200 bg-orange-50/50">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100">
          <RefreshCw className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Review Time</h2>
          <p className="text-sm text-muted-foreground">These topics are ready for review to strengthen your memory</p>
        </div>
      </div>

      <div className="space-y-2">
        {topicsDueForReview.map(({ topic, item, progress }) => {
          if (!topic || !progress) return null

          return (
            <div key={topic.id} className="flex items-center justify-between p-3 bg-background rounded-lg border">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{topic.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {progress.masteryLevel}% mastered
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>Review {item.repetitions > 0 ? `(#${item.repetitions + 1})` : "now"}</span>
                </div>
              </div>
              <Button onClick={() => router.push(`/learn/${topic.id}`)} size="sm">
                Review
              </Button>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

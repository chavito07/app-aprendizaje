"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Lock, CheckCircle, Clock, ArrowRight } from "lucide-react"
import { dataStore } from "@/lib/store"
import { LearningEngine } from "@/lib/learning-engine"
import { useRouter } from "next/navigation"

export default function LearnPage() {
  const router = useRouter()
  const userId = "user-1" // Demo user

  const topics = dataStore.getAllTopics()
  const userProgress = dataStore.getUserProgress(userId)
  const progressMap = new Map(userProgress.map((p) => [p.topicId, p]))

  const topicsWithStatus = topics.map((topic) => {
    const progress = progressMap.get(topic.id)
    const isUnlocked = LearningEngine.isTopicUnlocked(topic, progressMap)
    const masteryLevel = progress?.masteryLevel || 0

    let status: "locked" | "available" | "in-progress" | "mastered" = "locked"
    if (isUnlocked) {
      if (masteryLevel >= 80) status = "mastered"
      else if (masteryLevel > 0) status = "in-progress"
      else status = "available"
    }

    return { topic, progress, status, masteryLevel, isUnlocked }
  })

  const handleStartTopic = (topicId: string) => {
    router.push(`/learn/${topicId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Learning Path</h1>
            <p className="text-muted-foreground text-lg">Choose a topic to continue your learning journey</p>
          </div>

          <div className="grid gap-4">
            {topicsWithStatus.map(({ topic, progress, status, masteryLevel, isUnlocked }) => (
              <Card
                key={topic.id}
                className={`p-6 ${!isUnlocked ? "opacity-60" : "hover:border-primary/50 transition-colors"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold">{topic.name}</h3>
                      {status === "mastered" && (
                        <Badge className="bg-green-500">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Mastered
                        </Badge>
                      )}
                      {status === "in-progress" && <Badge variant="secondary">In Progress</Badge>}
                      {!isUnlocked && (
                        <Badge variant="outline">
                          <Lock className="h-3 w-3 mr-1" />
                          Locked
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground">{topic.description}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{topic.estimatedTime} min</span>
                      </div>
                      <span>•</span>
                      <span>Level {topic.difficulty}</span>
                      <span>•</span>
                      <span>{topic.category}</span>
                    </div>

                    {isUnlocked && masteryLevel > 0 && (
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-primary">{masteryLevel}%</span>
                        </div>
                        <Progress value={masteryLevel} className="h-2" />
                      </div>
                    )}

                    {!isUnlocked && topic.prerequisites.length > 0 && (
                      <div className="text-sm text-muted-foreground">Complete prerequisites to unlock</div>
                    )}
                  </div>

                  <Button onClick={() => handleStartTopic(topic.id)} disabled={!isUnlocked} size="lg">
                    {status === "available" ? "Start" : status === "mastered" ? "Review" : "Continue"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, TrendingUp, ArrowRight } from "lucide-react"
import type { AssessmentResult } from "./assessment-quiz"
import type { Topic } from "@/lib/types"

interface AssessmentResultsProps {
  results: AssessmentResult[]
  topics: Topic[]
  onContinue: () => void
}

export function AssessmentResults({ results, topics, onContinue }: AssessmentResultsProps) {
  const correctCount = results.filter((r) => r.isCorrect).length
  const accuracy = Math.round((correctCount / results.length) * 100)

  // Calculate mastery by topic
  const topicMastery = new Map<string, { correct: number; total: number; topic: Topic }>()

  results.forEach((result) => {
    const topic = topics.find((t) => t.id === result.topicId)
    if (!topic) return

    const current = topicMastery.get(result.topicId) || { correct: 0, total: 0, topic }
    current.total++
    if (result.isCorrect) current.correct++
    topicMastery.set(result.topicId, current)
  })

  const topicScores = Array.from(topicMastery.values())
    .map(({ correct, total, topic }) => ({
      topic,
      score: Math.round((correct / total) * 100),
    }))
    .sort((a, b) => b.score - a.score)

  const recommendedStartTopic = topicScores.find((ts) => ts.score < 80)?.topic || topics[0]

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <Card className="p-8 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
          <Trophy className="h-10 w-10 text-primary" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Assessment Complete!</h1>
          <p className="text-muted-foreground text-lg">
            You got {correctCount} out of {results.length} questions correct
          </p>
        </div>

        <div className="pt-4">
          <div className="text-5xl font-bold text-primary mb-2">{accuracy}%</div>
          <p className="text-sm text-muted-foreground">Overall Accuracy</p>
        </div>
      </Card>

      <Card className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Target className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Your Topic Scores</h2>
            <p className="text-sm text-muted-foreground">How you performed in each area</p>
          </div>
        </div>

        <div className="space-y-4">
          {topicScores.map(({ topic, score }) => (
            <div key={topic.id} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{topic.name}</span>
                <span
                  className={`font-semibold ${score >= 80 ? "text-green-600" : score >= 50 ? "text-yellow-600" : "text-red-600"}`}
                >
                  {score}%
                </span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 space-y-4 border-primary/50 bg-primary/5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Recommended Starting Point</h2>
            <p className="text-sm text-muted-foreground">Based on your assessment results</p>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-lg">{recommendedStartTopic.name}</h3>
          <p className="text-sm text-muted-foreground">{recommendedStartTopic.description}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
            <span>Difficulty: Level {recommendedStartTopic.difficulty}</span>
            <span>•</span>
            <span>Est. time: {recommendedStartTopic.estimatedTime} min</span>
          </div>
        </div>

        <Button onClick={onContinue} size="lg" className="w-full">
          Start Learning
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Card>
    </div>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Star, TrendingUp, ArrowRight, Home } from "lucide-react"
import { useRouter } from "next/navigation"

interface SessionCompleteProps {
  topicName: string
  exercisesCompleted: number
  correctAnswers: number
  xpEarned: number
  masteryGain: number
  newMasteryLevel: number
}

export function SessionComplete({
  topicName,
  exercisesCompleted,
  correctAnswers,
  xpEarned,
  masteryGain,
  newMasteryLevel,
}: SessionCompleteProps) {
  const router = useRouter()
  const accuracy = Math.round((correctAnswers / exercisesCompleted) * 100)

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="p-8 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600">
          <Trophy className="h-10 w-10 text-white" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Lesson Complete!</h1>
          <p className="text-muted-foreground text-lg">Great work on {topicName}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">{accuracy}%</div>
            <p className="text-xs text-muted-foreground">Accuracy</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">+{xpEarned}</div>
            <p className="text-xs text-muted-foreground">XP Earned</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">{exercisesCompleted}</div>
            <p className="text-xs text-muted-foreground">Questions</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">Progress Update</h2>
            <p className="text-sm text-muted-foreground">Your mastery increased</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">{topicName}</span>
            <div className="flex items-center gap-2">
              {masteryGain > 0 && <span className="text-green-600 font-semibold">+{masteryGain}%</span>}
              <span className="font-semibold text-primary">{newMasteryLevel}%</span>
            </div>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-1000"
              style={{ width: `${newMasteryLevel}%` }}
            />
          </div>
        </div>

        {newMasteryLevel >= 80 && (
          <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <Star className="h-5 w-5 text-yellow-600 fill-yellow-600" />
            <p className="text-sm text-yellow-900 font-medium">Topic Mastered! You've achieved expert level.</p>
          </div>
        )}
      </Card>

      <div className="flex gap-3">
        <Button onClick={() => router.push("/")} variant="outline" size="lg" className="flex-1">
          <Home className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
        <Button onClick={() => router.push("/learn")} size="lg" className="flex-1">
          Continue Learning
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Target, ArrowRight } from "lucide-react"
import type { Topic } from "@/lib/types"

interface LessonIntroProps {
  topic: Topic
  masteryLevel: number
  onStart: () => void
}

export function LessonIntro({ topic, masteryLevel, onStart }: LessonIntroProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="p-8 space-y-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="secondary" className="mb-2">
                {topic.category}
              </Badge>
              <h1 className="text-3xl font-bold text-balance">{topic.name}</h1>
              <p className="text-muted-foreground text-lg text-pretty">{topic.description}</p>
            </div>
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 flex-shrink-0">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{topic.estimatedTime} minutes</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Target className="h-4 w-4" />
              <span>Level {topic.difficulty}</span>
            </div>
          </div>
        </div>

        {masteryLevel > 0 && (
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Your Progress</span>
              <span className="text-sm font-semibold text-primary">{masteryLevel}%</span>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${masteryLevel}%` }} />
            </div>
          </div>
        )}

        {topic.prerequisites.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">Prerequisites</h3>
            <div className="flex flex-wrap gap-2">
              {topic.prerequisites.map((prereqId) => (
                <Badge key={prereqId} variant="outline">
                  Topic {prereqId.split("-")[1]}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Button onClick={onStart} size="lg" className="w-full">
          Start Lesson
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Card>

      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="font-semibold mb-3">What you'll learn</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Master the fundamentals of {topic.name.toLowerCase()}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Practice with adaptive exercises tailored to your level</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span>Get instant feedback and detailed explanations</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}

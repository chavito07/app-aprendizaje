"use client"

import { useState } from "react"
import { AssessmentQuiz, type AssessmentResult } from "@/components/assessment-quiz"
import { AssessmentResults } from "@/components/assessment-results"
import { dataStore } from "@/lib/store"
import { LearningEngine } from "@/lib/learning-engine"
import { useRouter } from "next/navigation"
import type { Exercise, UserProgress } from "@/lib/types"

export default function AssessmentPage() {
  const router = useRouter()
  const [results, setResults] = useState<AssessmentResult[] | null>(null)

  // Get a diverse set of exercises for assessment (2 from each topic)
  const topics = dataStore.getAllTopics()
  const assessmentExercises: Exercise[] = []

  topics.slice(0, 5).forEach((topic) => {
    const topicExercises = dataStore.getExercisesByTopic(topic.id)
    assessmentExercises.push(...topicExercises.slice(0, 2))
  })

  const handleAssessmentComplete = (assessmentResults: AssessmentResult[]) => {
    const userId = "user-1" // Demo user

    // Process results and initialize user progress
    const topicResults = new Map<string, { correct: number; total: number }>()

    assessmentResults.forEach((result) => {
      const current = topicResults.get(result.topicId) || { correct: 0, total: 0 }
      current.total++
      if (result.isCorrect) current.correct++
      topicResults.set(result.topicId, current)

      // Save assessment
      dataStore.addAssessment(userId, {
        id: `assessment-${Date.now()}-${Math.random()}`,
        userId,
        topicId: result.topicId,
        exerciseId: result.exerciseId,
        isCorrect: result.isCorrect,
        timeSpent: result.timeSpent,
        timestamp: new Date(),
        difficulty: result.difficulty,
      })
    })

    // Initialize progress for each topic
    topicResults.forEach((stats, topicId) => {
      const masteryLevel = LearningEngine.calculateMasteryLevel(
        stats.correct,
        stats.total,
        assessmentResults.filter((r) => r.topicId === topicId).map((r) => r.isCorrect),
      )

      const progress: UserProgress = {
        userId,
        topicId,
        masteryLevel,
        lastReviewed: new Date(),
        nextReview: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        correctAttempts: stats.correct,
        totalAttempts: stats.total,
        xpEarned: 0,
      }

      dataStore.updateUserProgress(userId, progress)

      // Initialize spaced repetition
      if (masteryLevel > 50) {
        const srItem = LearningEngine.calculateNextReview(masteryLevel > 80 ? 4 : 3, 1, 2.5, 0)
        srItem.topicId = topicId
        dataStore.updateSpacedRepetitionItem(userId, srItem)
      }
    })

    setResults(assessmentResults)
  }

  const handleContinue = () => {
    router.push("/learn")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {!results ? (
          <div className="space-y-8">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-4xl font-bold text-balance">Initial Assessment</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Let's find your starting point! Answer these questions to help us understand your current knowledge
                level.
              </p>
            </div>

            <AssessmentQuiz exercises={assessmentExercises} onComplete={handleAssessmentComplete} />
          </div>
        ) : (
          <AssessmentResults results={results} topics={topics} onContinue={handleContinue} />
        )}
      </div>
    </div>
  )
}

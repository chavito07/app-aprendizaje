"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, ArrowRight, Heart } from "lucide-react"
import type { Exercise } from "@/lib/types"

interface LearningExerciseProps {
  exercise: Exercise
  totalExercises: number
  currentIndex: number
  hearts: number
  onAnswer: (isCorrect: boolean, timeSpent: number) => void
  onNext: () => void
  showExplanation: boolean
}

export function LearningExercise({
  exercise,
  totalExercises,
  currentIndex,
  hearts,
  onAnswer,
  onNext,
  showExplanation,
}: LearningExerciseProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [startTime, setStartTime] = useState(Date.now())

  const progress = ((currentIndex + 1) / totalExercises) * 100

  useEffect(() => {
    setStartTime(Date.now())
    setSelectedAnswer("")
  }, [exercise.id])

  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000)
    const isCorrect = selectedAnswer === exercise.correctAnswer
    onAnswer(isCorrect, timeSpent)
  }

  const handleAnswerChange = (answer: string) => {
    if (!showExplanation) {
      setSelectedAnswer(answer)
    }
  }

  const isCorrect = selectedAnswer === exercise.correctAnswer

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Progress value={progress} className="h-2" />
        </div>
        <div className="flex items-center gap-1 ml-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart
              key={i}
              className={`h-6 w-6 ${i < hearts ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
            />
          ))}
        </div>
      </div>

      <Card className="p-6 space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-balance">{exercise.question}</h2>

          {exercise.type === "multiple-choice" && exercise.options && (
            <div className="space-y-3">
              {exercise.options.map((option) => {
                const isSelected = selectedAnswer === option
                const isCorrectAnswer = option === exercise.correctAnswer

                let buttonClass = "w-full justify-start text-left h-auto py-4 px-6 text-base"

                if (showExplanation) {
                  if (isCorrectAnswer) {
                    buttonClass += " border-green-500 bg-green-50 hover:bg-green-50 text-green-900"
                  } else if (isSelected && !isCorrect) {
                    buttonClass += " border-red-500 bg-red-50 hover:bg-red-50 text-red-900"
                  }
                } else if (isSelected) {
                  buttonClass += " border-primary bg-primary/5"
                }

                return (
                  <Button
                    key={option}
                    variant={isSelected && !showExplanation ? "default" : "outline"}
                    className={buttonClass}
                    onClick={() => handleAnswerChange(option)}
                    disabled={showExplanation}
                  >
                    <span className="flex-1">{option}</span>
                    {showExplanation && isCorrectAnswer && <CheckCircle2 className="h-5 w-5 text-green-600 ml-2" />}
                    {showExplanation && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-600 ml-2" />}
                  </Button>
                )
              })}
            </div>
          )}

          {exercise.type === "fill-blank" && (
            <div className="space-y-3">
              <input
                type="text"
                value={selectedAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                disabled={showExplanation}
                className="w-full px-4 py-3 border rounded-lg text-lg focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                placeholder="Enter your answer"
                autoFocus
              />
            </div>
          )}
        </div>

        {showExplanation && (
          <div
            className={`p-4 rounded-lg ${isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="space-y-2 flex-1">
                <p className={`font-semibold ${isCorrect ? "text-green-900" : "text-red-900"}`}>
                  {isCorrect ? "Excellent work!" : "Not quite right"}
                </p>
                <p className={`text-sm ${isCorrect ? "text-green-800" : "text-red-800"}`}>{exercise.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          {!showExplanation ? (
            <Button onClick={handleSubmit} disabled={!selectedAnswer} size="lg" className="min-w-32">
              Check
            </Button>
          ) : (
            <Button onClick={onNext} size="lg" className="min-w-32">
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react"
import type { Exercise } from "@/lib/types"

interface AssessmentQuizProps {
  exercises: Exercise[]
  onComplete: (results: AssessmentResult[]) => void
}

export interface AssessmentResult {
  exerciseId: string
  topicId: string
  isCorrect: boolean
  timeSpent: number
  difficulty: number
}

export function AssessmentQuiz({ exercises, onComplete }: AssessmentQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showExplanation, setShowExplanation] = useState(false)
  const [results, setResults] = useState<AssessmentResult[]>([])
  const [startTime, setStartTime] = useState(Date.now())

  const currentExercise = exercises[currentIndex]
  const progress = ((currentIndex + 1) / exercises.length) * 100

  useEffect(() => {
    setStartTime(Date.now())
  }, [currentIndex])

  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000)
    const isCorrect = selectedAnswer === currentExercise.correctAnswer

    const result: AssessmentResult = {
      exerciseId: currentExercise.id,
      topicId: currentExercise.topicId,
      isCorrect,
      timeSpent,
      difficulty: currentExercise.difficulty,
    }

    setResults([...results, result])
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer("")
      setShowExplanation(false)
    } else {
      onComplete([...results])
    }
  }

  const handleAnswerChange = (answer: string) => {
    if (!showExplanation) {
      setSelectedAnswer(answer)
    }
  }

  const isCorrect = selectedAnswer === currentExercise.correctAnswer

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Question {currentIndex + 1} of {exercises.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="p-6 space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-balance">{currentExercise.question}</h2>

          {currentExercise.type === "multiple-choice" && currentExercise.options && (
            <div className="space-y-3">
              {currentExercise.options.map((option) => {
                const isSelected = selectedAnswer === option
                const isCorrectAnswer = option === currentExercise.correctAnswer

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

          {currentExercise.type === "fill-blank" && (
            <div className="space-y-3">
              <input
                type="text"
                value={selectedAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                disabled={showExplanation}
                className="w-full px-4 py-3 border rounded-lg text-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Enter your answer"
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
                  {isCorrect ? "Correct!" : "Not quite right"}
                </p>
                <p className={`text-sm ${isCorrect ? "text-green-800" : "text-red-800"}`}>
                  {currentExercise.explanation}
                </p>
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
            <Button onClick={handleNext} size="lg" className="min-w-32">
              {currentIndex < exercises.length - 1 ? (
                <>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              ) : (
                "Finish"
              )}
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}

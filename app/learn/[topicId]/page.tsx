"use client"

import { useState, use } from "react"
import { LessonIntro } from "@/components/lesson-intro"
import { MiniExplanation } from "@/components/mini-explanation"
import { LearningExercise } from "@/components/learning-exercise"
import { SessionComplete } from "@/components/session-complete"
import { dataStore } from "@/lib/store"
import { LearningEngine } from "@/lib/learning-engine"
import type { Exercise, Assessment, LearningSession } from "@/lib/types"
import { TopicTransition } from "@/components/animated-content"

type LessonStage = "intro" | "explanation" | "practice" | "complete"

export default function LearnTopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params)
  const [stage, setStage] = useState<LessonStage>("intro")
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)
  const [hearts, setHearts] = useState(3)
  const [sessionData, setSessionData] = useState({
    correct: 0,
    total: 0,
    xp: 0,
    assessments: [] as Assessment[],
  })

  const userId = "user-1" // Demo user
  const topic = dataStore.getTopic(topicId)
  const userProgress = dataStore.getTopicProgress(userId, topicId)
  const exercises = dataStore.getExercisesByTopic(topicId)

  if (!topic) {
    return <div className="min-h-screen flex items-center justify-center">Tema no encontrado</div>
  }

  // Select exercises based on current mastery
  const recentAssessments = dataStore
    .getUserAssessments(userId)
    .filter((a) => a.topicId === topicId)
    .slice(-5)

  const selectedExercises: Exercise[] = []
  const masteryLevel = userProgress?.masteryLevel || 0

  // Get 5 exercises adaptive to current level
  for (let i = 0; i < Math.min(5, exercises.length); i++) {
    const exercise = LearningEngine.selectNextExercise(
      exercises.filter((ex) => !selectedExercises.find((se) => se.id === ex.id)),
      userProgress || {
        userId,
        topicId,
        masteryLevel,
        lastReviewed: new Date(),
        nextReview: new Date(),
        correctAttempts: 0,
        totalAttempts: 0,
        xpEarned: 0,
      },
      recentAssessments,
    )
    if (exercise) selectedExercises.push(exercise)
  }

  const currentExercise = selectedExercises[currentExerciseIndex]

  const handleAnswer = (isCorrect: boolean, timeSpent: number) => {
    setShowExplanation(true)

    const exercise = currentExercise
    const xp = LearningEngine.calculateXP(exercise, isCorrect, timeSpent, masteryLevel)

    const assessment: Assessment = {
      id: `assessment-${Date.now()}-${Math.random()}`,
      userId,
      topicId,
      exerciseId: exercise.id,
      isCorrect,
      timeSpent,
      timestamp: new Date(),
      difficulty: exercise.difficulty,
    }

    dataStore.addAssessment(userId, assessment)

    setSessionData((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      xp: prev.xp + xp,
      assessments: [...prev.assessments, assessment],
    }))

    if (!isCorrect) {
      setHearts(Math.max(0, hearts - 1))
    }

    // Update user XP
    const user = dataStore.getUser(userId)
    if (user) {
      user.totalXP += xp
      user.level = Math.floor(user.totalXP / 1000) + 1
      dataStore.updateUser(user)
    }
  }

  const handleNext = () => {
    if (currentExerciseIndex < selectedExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
      setShowExplanation(false)
    } else {
      completeSession()
    }
  }

  const completeSession = () => {
    const { correct, total, xp, assessments } = sessionData

    // Calculate new mastery
    const recentPerformance = assessments.map((a) => a.isCorrect)
    const oldMastery = masteryLevel
    const newMastery = LearningEngine.calculateMasteryLevel(
      (userProgress?.correctAttempts || 0) + correct,
      (userProgress?.totalAttempts || 0) + total,
      recentPerformance,
    )

    // Update user progress
    const updatedProgress = {
      userId,
      topicId,
      masteryLevel: newMastery,
      lastReviewed: new Date(),
      nextReview: new Date(Date.now() + 24 * 60 * 60 * 1000),
      correctAttempts: (userProgress?.correctAttempts || 0) + correct,
      totalAttempts: (userProgress?.totalAttempts || 0) + total,
      xpEarned: (userProgress?.xpEarned || 0) + xp,
    }
    dataStore.updateUserProgress(userId, updatedProgress)

    // Update spaced repetition
    const quality = correct / total >= 0.8 ? 4 : correct / total >= 0.6 ? 3 : 2
    const existingSR = dataStore.getSpacedRepetitionItems(userId).find((sr) => sr.topicId === topicId)

    const srItem = LearningEngine.calculateNextReview(
      quality,
      existingSR?.interval || 1,
      existingSR?.easeFactor || 2.5,
      existingSR?.repetitions || 0,
    )
    srItem.topicId = topicId
    dataStore.updateSpacedRepetitionItem(userId, srItem)

    // Save session
    const session: LearningSession = {
      id: `session-${Date.now()}`,
      userId,
      topicId,
      startTime: new Date(),
      endTime: new Date(),
      exercisesCompleted: total,
      correctAnswers: correct,
      xpEarned: xp,
    }
    dataStore.addSession(userId, session)

    setStage("complete")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {stage === "intro" && (
          <TopicTransition topicKey="intro">
            <LessonIntro topic={topic} masteryLevel={masteryLevel} onStart={() => setStage("explanation")} />
          </TopicTransition>
        )}

        {stage === "explanation" && (
          <TopicTransition topicKey="explanation">
            <MiniExplanation topic={topic} onContinue={() => setStage("practice")} />
          </TopicTransition>
        )}

        {stage === "practice" && currentExercise && (
          <TopicTransition topicKey={`exercise-${currentExerciseIndex}`}>
            <LearningExercise
              exercise={currentExercise}
              totalExercises={selectedExercises.length}
              currentIndex={currentExerciseIndex}
              hearts={hearts}
              onAnswer={handleAnswer}
              onNext={handleNext}
              showExplanation={showExplanation}
            />
          </TopicTransition>
        )}

        {stage === "complete" && (
          <TopicTransition topicKey="complete">
            <SessionComplete
              topicName={topic.name}
              exercisesCompleted={sessionData.total}
              correctAnswers={sessionData.correct}
              xpEarned={sessionData.xp}
              masteryGain={Math.max(
                0,
                LearningEngine.calculateMasteryLevel(
                  (userProgress?.correctAttempts || 0) + sessionData.correct,
                  (userProgress?.totalAttempts || 0) + sessionData.total,
                  sessionData.assessments.map((a) => a.isCorrect),
                ) - masteryLevel,
              )}
              newMasteryLevel={LearningEngine.calculateMasteryLevel(
                (userProgress?.correctAttempts || 0) + sessionData.correct,
                (userProgress?.totalAttempts || 0) + sessionData.total,
                sessionData.assessments.map((a) => a.isCorrect),
              )}
            />
          </TopicTransition>
        )}
      </div>
    </div>
  )
}

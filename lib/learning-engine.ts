// Core logic for adaptive learning and spaced repetition

import type { Topic, Exercise, UserProgress, Assessment, SpacedRepetitionItem } from "./types"

export class LearningEngine {
  // Calculate mastery level based on recent performance
  static calculateMasteryLevel(correctAttempts: number, totalAttempts: number, recentPerformance: boolean[]): number {
    if (totalAttempts === 0) return 0

    // Base mastery on overall accuracy
    const overallAccuracy = (correctAttempts / totalAttempts) * 100

    // Weight recent performance more heavily
    const recentAccuracy =
      recentPerformance.length > 0
        ? (recentPerformance.filter(Boolean).length / recentPerformance.length) * 100
        : overallAccuracy

    // Combine overall and recent (60% recent, 40% overall)
    const mastery = Math.round(recentAccuracy * 0.6 + overallAccuracy * 0.4)

    return Math.max(0, Math.min(100, mastery))
  }

  // Spaced Repetition Algorithm (modified SM-2)
  static calculateNextReview(
    quality: number, // 0-5 rating of recall quality
    currentInterval: number,
    currentEaseFactor: number,
    currentRepetitions: number,
  ): SpacedRepetitionItem {
    let easeFactor = currentEaseFactor
    let interval = currentInterval
    let repetitions = currentRepetitions

    // Update ease factor based on quality
    easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))

    if (quality < 3) {
      // Failed recall - reset
      repetitions = 0
      interval = 1
    } else {
      repetitions += 1

      if (repetitions === 1) {
        interval = 1
      } else if (repetitions === 2) {
        interval = 6
      } else {
        interval = Math.round(interval * easeFactor)
      }
    }

    const nextReview = new Date()
    nextReview.setDate(nextReview.getDate() + interval)

    return {
      topicId: "",
      nextReview,
      interval,
      easeFactor,
      repetitions,
    }
  }

  // Select next exercise based on adaptive learning
  static selectNextExercise(
    exercises: Exercise[],
    userProgress: UserProgress,
    recentAssessments: Assessment[],
  ): Exercise | null {
    const availableExercises = exercises.filter((ex) => ex.topicId === userProgress.topicId)

    if (availableExercises.length === 0) return null

    // Calculate target difficulty based on mastery
    const targetDifficulty = Math.max(1, Math.ceil(userProgress.masteryLevel / 20))

    // Get recent performance
    const recentCorrect = recentAssessments.slice(-3).filter((a) => a.isCorrect).length

    // Adjust difficulty based on recent performance
    let adjustedDifficulty = targetDifficulty
    if (recentCorrect === 3) {
      adjustedDifficulty += 1 // Increase difficulty if doing well
    } else if (recentCorrect === 0) {
      adjustedDifficulty = Math.max(1, adjustedDifficulty - 1) // Decrease if struggling
    }

    // Find exercises close to target difficulty
    const suitableExercises = availableExercises.filter((ex) => Math.abs(ex.difficulty - adjustedDifficulty) <= 2)

    if (suitableExercises.length === 0) {
      return availableExercises[0]
    }

    // Randomly select from suitable exercises
    return suitableExercises[Math.floor(Math.random() * suitableExercises.length)]
  }

  // Determine if a topic should be unlocked based on prerequisites
  static isTopicUnlocked(topic: Topic, userProgressMap: Map<string, UserProgress>): boolean {
    if (topic.prerequisites.length === 0) return true

    return topic.prerequisites.every((prereqId) => {
      const progress = userProgressMap.get(prereqId)
      return progress && progress.masteryLevel >= 70 // 70% mastery required
    })
  }

  // Calculate XP earned for an exercise
  static calculateXP(exercise: Exercise, isCorrect: boolean, timeSpent: number, masteryLevel: number): number {
    if (!isCorrect) return Math.floor(exercise.points * 0.2) // 20% for trying

    let xp = exercise.points

    // Bonus for difficulty
    xp += exercise.difficulty * 2

    // Bonus for speed (if answered in less than 30 seconds)
    if (timeSpent < 30) {
      xp += 10
    }

    // Bonus for first time mastery
    if (masteryLevel >= 80 && masteryLevel < 85) {
      xp += 50
    }

    return Math.round(xp)
  }

  // Get topics that need review based on spaced repetition
  static getTopicsForReview(userProgress: UserProgress[], spacedRepetitionItems: SpacedRepetitionItem[]): string[] {
    const now = new Date()
    const topicsForReview: string[] = []

    for (const item of spacedRepetitionItems) {
      if (item.nextReview <= now) {
        const progress = userProgress.find((p) => p.topicId === item.topicId)
        if (progress && progress.masteryLevel >= 50) {
          topicsForReview.push(item.topicId)
        }
      }
    }

    return topicsForReview
  }
}

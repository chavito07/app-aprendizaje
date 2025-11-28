// Core data types for the adaptive learning system

export interface Topic {
  id: string
  name: string
  description: string
  prerequisites: string[] // Topic IDs that must be mastered first
  difficulty: number // 1-10 scale
  estimatedTime: number // minutes
  category: string
}

export interface Exercise {
  id: string
  topicId: string
  type: "multiple-choice" | "fill-blank" | "true-false" | "matching"
  question: string
  options?: string[] // For multiple choice
  correctAnswer: string | string[]
  explanation: string
  difficulty: number // 1-10 scale
  points: number
}

export interface UserProgress {
  userId: string
  topicId: string
  masteryLevel: number // 0-100
  lastReviewed: Date
  nextReview: Date
  correctAttempts: number
  totalAttempts: number
  xpEarned: number
}

export interface Assessment {
  id: string
  userId: string
  topicId: string
  exerciseId: string
  isCorrect: boolean
  timeSpent: number // seconds
  timestamp: Date
  difficulty: number
}

export interface LearningSession {
  id: string
  userId: string
  topicId: string
  startTime: Date
  endTime?: Date
  exercisesCompleted: number
  correctAnswers: number
  xpEarned: number
}

export interface User {
  id: string
  name: string
  email: string
  totalXP: number
  currentStreak: number
  longestStreak: number
  level: number
  createdAt: Date
}

export interface KnowledgeGraphNode {
  id: string
  topicId: string
  x: number
  y: number
  status: "locked" | "available" | "in-progress" | "mastered"
  masteryLevel: number
}

export interface SpacedRepetitionItem {
  topicId: string
  nextReview: Date
  interval: number // days
  easeFactor: number
  repetitions: number
}

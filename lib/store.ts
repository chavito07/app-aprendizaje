// Simple in-memory store (can be replaced with database later)

import type { User, Topic, Exercise, UserProgress, Assessment, LearningSession, SpacedRepetitionItem } from "./types"
import { sampleTopics, sampleExercises } from "./sample-data"

class DataStore {
  private users: Map<string, User> = new Map()
  private topics: Map<string, Topic> = new Map()
  private exercises: Map<string, Exercise> = new Map()
  private userProgress: Map<string, UserProgress[]> = new Map()
  private assessments: Map<string, Assessment[]> = new Map()
  private sessions: Map<string, LearningSession[]> = new Map()
  private spacedRepetition: Map<string, SpacedRepetitionItem[]> = new Map()

  constructor() {
    this.initializeSampleData()
  }

  private initializeSampleData() {
    // Load sample topics and exercises
    sampleTopics.forEach((topic) => this.topics.set(topic.id, topic))
    sampleExercises.forEach((exercise) => this.exercises.set(exercise.id, exercise))

    // Create a demo user
    const demoUser: User = {
      id: "user-1",
      name: "Demo User",
      email: "demo@example.com",
      totalXP: 0,
      currentStreak: 0,
      longestStreak: 0,
      level: 1,
      createdAt: new Date(),
    }
    this.users.set(demoUser.id, demoUser)

    // Initialize empty progress for demo user
    this.userProgress.set(demoUser.id, [])
    this.assessments.set(demoUser.id, [])
    this.sessions.set(demoUser.id, [])
    this.spacedRepetition.set(demoUser.id, [])
  }

  // Users
  getUser(userId: string): User | undefined {
    return this.users.get(userId)
  }

  updateUser(user: User): void {
    this.users.set(user.id, user)
  }

  // Topics
  getAllTopics(): Topic[] {
    return Array.from(this.topics.values())
  }

  getTopic(topicId: string): Topic | undefined {
    return this.topics.get(topicId)
  }

  // Exercises
  getExercisesByTopic(topicId: string): Exercise[] {
    return Array.from(this.exercises.values()).filter((ex) => ex.topicId === topicId)
  }

  getExercise(exerciseId: string): Exercise | undefined {
    return this.exercises.get(exerciseId)
  }

  // User Progress
  getUserProgress(userId: string): UserProgress[] {
    return this.userProgress.get(userId) || []
  }

  getTopicProgress(userId: string, topicId: string): UserProgress | undefined {
    const progress = this.userProgress.get(userId) || []
    return progress.find((p) => p.topicId === topicId)
  }

  updateUserProgress(userId: string, progress: UserProgress): void {
    const userProgressList = this.userProgress.get(userId) || []
    const index = userProgressList.findIndex((p) => p.topicId === progress.topicId)

    if (index >= 0) {
      userProgressList[index] = progress
    } else {
      userProgressList.push(progress)
    }

    this.userProgress.set(userId, userProgressList)
  }

  // Assessments
  getUserAssessments(userId: string): Assessment[] {
    return this.assessments.get(userId) || []
  }

  addAssessment(userId: string, assessment: Assessment): void {
    const userAssessments = this.assessments.get(userId) || []
    userAssessments.push(assessment)
    this.assessments.set(userId, userAssessments)
  }

  // Sessions
  getUserSessions(userId: string): LearningSession[] {
    return this.sessions.get(userId) || []
  }

  addSession(userId: string, session: LearningSession): void {
    const userSessions = this.sessions.get(userId) || []
    userSessions.push(session)
    this.sessions.set(userId, userSessions)
  }

  updateSession(userId: string, session: LearningSession): void {
    const userSessions = this.sessions.get(userId) || []
    const index = userSessions.findIndex((s) => s.id === session.id)

    if (index >= 0) {
      userSessions[index] = session
    }

    this.sessions.set(userId, userSessions)
  }

  // Spaced Repetition
  getSpacedRepetitionItems(userId: string): SpacedRepetitionItem[] {
    return this.spacedRepetition.get(userId) || []
  }

  updateSpacedRepetitionItem(userId: string, item: SpacedRepetitionItem): void {
    const items = this.spacedRepetition.get(userId) || []
    const index = items.findIndex((i) => i.topicId === item.topicId)

    if (index >= 0) {
      items[index] = item
    } else {
      items.push(item)
    }

    this.spacedRepetition.set(userId, items)
  }
}

// Singleton instance
export const dataStore = new DataStore()

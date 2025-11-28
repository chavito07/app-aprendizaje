"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Award, Star, Zap, Trophy } from "lucide-react"
import type { UserProgress, LearningSession } from "@/lib/types"

interface AchievementBadgesProps {
  userProgress: UserProgress[]
  sessions: LearningSession[]
  totalXP: number
  currentStreak: number
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
}

export function AchievementBadges({ userProgress, sessions, totalXP, currentStreak }: AchievementBadgesProps) {
  const topicsMastered = userProgress.filter((p) => p.masteryLevel >= 80).length
  const totalSessions = sessions.length

  const achievements: Achievement[] = [
    {
      id: "first-steps",
      name: "First Steps",
      description: "Complete your first lesson",
      icon: <Star className="h-5 w-5" />,
      unlocked: totalSessions >= 1,
    },
    {
      id: "dedicated-learner",
      name: "Dedicated Learner",
      description: "Complete 10 lessons",
      icon: <Zap className="h-5 w-5" />,
      unlocked: totalSessions >= 10,
    },
    {
      id: "streak-starter",
      name: "Streak Starter",
      description: "Maintain a 3-day streak",
      icon: <Award className="h-5 w-5" />,
      unlocked: currentStreak >= 3,
    },
    {
      id: "topic-master",
      name: "Topic Master",
      description: "Master your first topic",
      icon: <Trophy className="h-5 w-5" />,
      unlocked: topicsMastered >= 1,
    },
    {
      id: "xp-collector",
      name: "XP Collector",
      description: "Earn 1000 XP",
      icon: <Star className="h-5 w-5" />,
      unlocked: totalXP >= 1000,
    },
  ]

  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Achievements</h2>
          <p className="text-sm text-muted-foreground">
            {unlockedCount} of {achievements.length} unlocked
          </p>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
          <Trophy className="h-6 w-6 text-primary" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`p-4 border rounded-lg text-center ${
              achievement.unlocked ? "bg-primary/5 border-primary/30" : "opacity-50 grayscale"
            }`}
          >
            <div
              className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2 ${
                achievement.unlocked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {achievement.icon}
            </div>
            <h3 className="font-semibold text-sm mb-1">{achievement.name}</h3>
            <p className="text-xs text-muted-foreground">{achievement.description}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

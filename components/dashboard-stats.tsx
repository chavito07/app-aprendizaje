"use client"

import { Card } from "@/components/ui/card"
import { Trophy, Flame, Target, Zap } from "lucide-react"

interface DashboardStatsProps {
  totalXP: number
  level: number
  currentStreak: number
  topicsCompleted: number
}

export function DashboardStats({ totalXP, level, currentStreak, topicsCompleted }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-100">
            <Trophy className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">{totalXP}</p>
            <p className="text-xs text-muted-foreground">Total XP</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100">
            <Zap className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">{level}</p>
            <p className="text-xs text-muted-foreground">Level</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100">
            <Flame className="h-5 w-5 text-orange-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">{currentStreak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100">
            <Target className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold">{topicsCompleted}</p>
            <p className="text-xs text-muted-foreground">Mastered</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

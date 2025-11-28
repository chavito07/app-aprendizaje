"use client"

import { KnowledgeGraph } from "@/components/knowledge-graph"
import { dataStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export default function KnowledgeGraphPage() {
  const router = useRouter()
  const userId = "user-1" // Demo user

  const topics = dataStore.getAllTopics()
  const userProgress = dataStore.getUserProgress(userId)

  const handleTopicClick = (topicId: string) => {
    router.push(`/learn/${topicId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <KnowledgeGraph topics={topics} userProgress={userProgress} onTopicClick={handleTopicClick} />
      </div>
    </div>
  )
}

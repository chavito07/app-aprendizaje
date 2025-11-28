"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lock, CheckCircle, PlayCircle, BookOpen } from "lucide-react"
import type { Topic, UserProgress } from "@/lib/types"
import { LearningEngine } from "@/lib/learning-engine"
import { AnimatedContent } from "@/components/animated-content"

interface KnowledgeGraphProps {
  topics: Topic[]
  userProgress: UserProgress[]
  onTopicClick: (topicId: string) => void
}

interface GraphNode {
  id: string
  topic: Topic
  x: number
  y: number
  status: "locked" | "available" | "in-progress" | "mastered"
  masteryLevel: number
}

export function KnowledgeGraph({ topics, userProgress, onTopicClick }: KnowledgeGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [nodes, setNodes] = useState<GraphNode[]>([])
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null)

  useEffect(() => {
    const progressMap = new Map(userProgress.map((p) => [p.topicId, p]))

    // Calculate node positions and status
    const graphNodes: GraphNode[] = topics.map((topic, index) => {
      const progress = progressMap.get(topic.id)
      const isUnlocked = LearningEngine.isTopicUnlocked(topic, progressMap)
      const masteryLevel = progress?.masteryLevel || 0

      let status: "locked" | "available" | "in-progress" | "mastered" = "locked"
      if (isUnlocked) {
        if (masteryLevel >= 80) status = "mastered"
        else if (masteryLevel > 0) status = "in-progress"
        else status = "available"
      }

      // Position nodes in a hierarchical layout based on difficulty
      const row = Math.floor(index / 3)
      const col = index % 3
      const x = 150 + col * 200
      const y = 100 + row * 180

      return {
        id: topic.id,
        topic,
        x,
        y,
        status,
        masteryLevel,
      }
    })

    setNodes(graphNodes)
  }, [topics, userProgress])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = container.clientWidth
    canvas.height = Math.max(600, Math.ceil(topics.length / 3) * 180 + 100)

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw connections (prerequisites)
    nodes.forEach((node) => {
      node.topic.prerequisites.forEach((prereqId) => {
        const prereqNode = nodes.find((n) => n.id === prereqId)
        if (prereqNode) {
          ctx.beginPath()
          ctx.moveTo(prereqNode.x, prereqNode.y + 40)
          ctx.lineTo(node.x, node.y - 40)
          ctx.strokeStyle = prereqNode.status === "mastered" ? "#22c55e" : "#e5e7eb"
          ctx.lineWidth = 2
          ctx.stroke()

          // Draw arrow
          const angle = Math.atan2(node.y - 40 - (prereqNode.y + 40), node.x - prereqNode.x)
          const arrowLength = 10
          ctx.beginPath()
          ctx.moveTo(node.x, node.y - 40)
          ctx.lineTo(
            node.x - arrowLength * Math.cos(angle - Math.PI / 6),
            node.y - 40 - arrowLength * Math.sin(angle - Math.PI / 6),
          )
          ctx.lineTo(
            node.x - arrowLength * Math.cos(angle + Math.PI / 6),
            node.y - 40 - arrowLength * Math.sin(angle + Math.PI / 6),
          )
          ctx.closePath()
          ctx.fillStyle = prereqNode.status === "mastered" ? "#22c55e" : "#e5e7eb"
          ctx.fill()
        }
      })
    })

    // Draw nodes
    nodes.forEach((node) => {
      const isHovered = hoveredNode?.id === node.id
      const isSelected = selectedNode?.id === node.id

      // Node circle
      ctx.beginPath()
      ctx.arc(node.x, node.y, isHovered || isSelected ? 42 : 40, 0, 2 * Math.PI)

      // Fill based on status
      switch (node.status) {
        case "mastered":
          ctx.fillStyle = "#22c55e"
          break
        case "in-progress":
          ctx.fillStyle = "#3b82f6"
          break
        case "available":
          ctx.fillStyle = "#8b5cf6"
          break
        case "locked":
          ctx.fillStyle = "#9ca3af"
          break
      }
      ctx.fill()

      // Border
      ctx.strokeStyle = isSelected ? "#000000" : isHovered ? "#ffffff" : "transparent"
      ctx.lineWidth = 3
      ctx.stroke()

      // Progress ring for in-progress topics
      if (node.status === "in-progress" && node.masteryLevel > 0) {
        ctx.beginPath()
        ctx.arc(node.x, node.y, 45, -Math.PI / 2, -Math.PI / 2 + (node.masteryLevel / 100) * 2 * Math.PI)
        ctx.strokeStyle = "#22c55e"
        ctx.lineWidth = 4
        ctx.stroke()
      }
    })
  }, [nodes, hoveredNode, selectedNode, topics.length])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if click is on a node
    const clickedNode = nodes.find((node) => {
      const dx = x - node.x
      const dy = y - node.y
      return Math.sqrt(dx * dx + dy * dy) <= 40
    })

    if (clickedNode) {
      setSelectedNode(clickedNode)
    } else {
      setSelectedNode(null)
    }
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if hovering over a node
    const hoveredNode = nodes.find((node) => {
      const dx = x - node.x
      const dy = y - node.y
      return Math.sqrt(dx * dx + dy * dy) <= 40
    })

    setHoveredNode(hoveredNode || null)
    canvas.style.cursor = hoveredNode ? "pointer" : "default"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "mastered":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "in-progress":
        return <PlayCircle className="h-5 w-5 text-blue-600" />
      case "available":
        return <BookOpen className="h-5 w-5 text-purple-600" />
      case "locked":
        return <Lock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "mastered":
        return "Dominado"
      case "in-progress":
        return "En Progreso"
      case "available":
        return "Disponible"
      case "locked":
        return "Bloqueado"
    }
  }

  return (
    <div className="space-y-6">
      <AnimatedContent animationType="fade">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Ruta de Aprendizaje</h2>
            <p className="text-sm text-muted-foreground">Visualiza tu progreso a través de temas conectados</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500" />
              <span className="text-muted-foreground">Dominado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500" />
              <span className="text-muted-foreground">En Progreso</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-purple-500" />
              <span className="text-muted-foreground">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gray-400" />
              <span className="text-muted-foreground">Bloqueado</span>
            </div>
          </div>
        </div>
      </AnimatedContent>

      <AnimatedContent animationType="slide-up" delay={0.2}>
        <div className="grid md:grid-cols-[1fr_300px] gap-6">
          <Card className="p-6">
            <div ref={containerRef} className="w-full overflow-auto">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                onMouseMove={handleCanvasMouseMove}
                className="w-full"
              />
            </div>
          </Card>

          {selectedNode ? (
            <AnimatedContent animationType="slide" key={selectedNode.id}>
              <Card className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedNode.status)}
                    <Badge variant={selectedNode.status === "locked" ? "outline" : "secondary"}>
                      {getStatusText(selectedNode.status)}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold">{selectedNode.topic.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedNode.topic.description}</p>
                </div>

                <div className="space-y-2 py-2 border-y">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Dificultad</span>
                    <span className="font-semibold">Nivel {selectedNode.topic.difficulty}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tiempo Estimado</span>
                    <span className="font-semibold">{selectedNode.topic.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Categoría</span>
                    <span className="font-semibold">{selectedNode.topic.category}</span>
                  </div>
                </div>

                {selectedNode.masteryLevel > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Tu Progreso</span>
                      <span className="font-semibold text-primary">{selectedNode.masteryLevel}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${selectedNode.masteryLevel}%` }}
                      />
                    </div>
                  </div>
                )}

                {selectedNode.topic.prerequisites.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-muted-foreground">Prerrequisitos</h4>
                    <div className="space-y-1">
                      {selectedNode.topic.prerequisites.map((prereqId) => {
                        const prereqNode = nodes.find((n) => n.id === prereqId)
                        return prereqNode ? (
                          <div key={prereqId} className="flex items-center gap-2 text-sm">
                            {getStatusIcon(prereqNode.status)}
                            <span>{prereqNode.topic.name}</span>
                          </div>
                        ) : null
                      })}
                    </div>
                  </div>
                )}

                {selectedNode.status !== "locked" && (
                  <Button onClick={() => onTopicClick(selectedNode.topic.id)} className="w-full" size="lg">
                    {selectedNode.status === "available" ? "Comenzar a Aprender" : "Continuar"}
                  </Button>
                )}

                {selectedNode.status === "locked" && (
                  <div className="p-3 bg-muted rounded-lg text-sm text-center text-muted-foreground">
                    Completa los prerrequisitos para desbloquear este tema
                  </div>
                )}
              </Card>
            </AnimatedContent>
          ) : (
            <Card className="p-6 flex items-center justify-center text-center text-muted-foreground">
              <div className="space-y-2">
                <BookOpen className="h-12 w-12 mx-auto opacity-50" />
                <p className="text-sm">Haz clic en un tema para ver los detalles</p>
              </div>
            </Card>
          )}
        </div>
      </AnimatedContent>
    </div>
  )
}

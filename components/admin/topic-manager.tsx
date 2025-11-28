"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, X } from "lucide-react"
import type { Topic } from "@/lib/types"
import { dataStore } from "@/lib/store"

export function TopicManager() {
  const [topics, setTopics] = useState(dataStore.getAllTopics())
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const [formData, setFormData] = useState<Partial<Topic>>({
    name: "",
    description: "",
    prerequisites: [],
    difficulty: 1,
    estimatedTime: 15,
    category: "Mathematics",
  })

  const handleEdit = (topic: Topic) => {
    setEditingTopic(topic)
    setFormData(topic)
    setIsCreating(false)
  }

  const handleCreate = () => {
    setIsCreating(true)
    setEditingTopic(null)
    setFormData({
      name: "",
      description: "",
      prerequisites: [],
      difficulty: 1,
      estimatedTime: 15,
      category: "Mathematics",
    })
  }

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert("Please fill in all required fields")
      return
    }

    const topicData: Topic = {
      id: editingTopic?.id || `topic-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      prerequisites: formData.prerequisites || [],
      difficulty: formData.difficulty || 1,
      estimatedTime: formData.estimatedTime || 15,
      category: formData.category || "Mathematics",
    }

    // In a real app, this would call an API
    console.log("[v0] Saving topic:", topicData)

    setEditingTopic(null)
    setIsCreating(false)
    setTopics(dataStore.getAllTopics())
  }

  const handleCancel = () => {
    setEditingTopic(null)
    setIsCreating(false)
  }

  const handleDelete = (topicId: string) => {
    if (confirm("Are you sure you want to delete this topic?")) {
      console.log("[v0] Deleting topic:", topicId)
      // In a real app, this would call an API
      setTopics(dataStore.getAllTopics())
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Topics</h2>
          <p className="text-sm text-muted-foreground">Manage learning topics and their relationships</p>
        </div>
        <Button onClick={handleCreate} disabled={isCreating || editingTopic !== null}>
          <Plus className="h-4 w-4 mr-2" />
          Add Topic
        </Button>
      </div>

      {(isCreating || editingTopic) && (
        <Card className="p-6 space-y-4 border-primary/50">
          <h3 className="text-lg font-semibold">{isCreating ? "Create New Topic" : "Edit Topic"}</h3>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Topic Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Basic Addition"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what students will learn"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Mathematics"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="difficulty">Difficulty (1-10)</Label>
                <Input
                  id="difficulty"
                  type="number"
                  min="1"
                  max="10"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: Number.parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="estimatedTime">Estimated Time (minutes)</Label>
              <Input
                id="estimatedTime"
                type="number"
                min="5"
                max="120"
                value={formData.estimatedTime}
                onChange={(e) => setFormData({ ...formData, estimatedTime: Number.parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleCancel} variant="outline">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4">
        {topics.map((topic) => (
          <Card key={topic.id} className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{topic.name}</h3>
                  <Badge variant="secondary">{topic.category}</Badge>
                  <Badge variant="outline">Level {topic.difficulty}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{topic.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{topic.estimatedTime} minutes</span>
                  {topic.prerequisites.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{topic.prerequisites.length} prerequisite(s)</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleEdit(topic)}
                  variant="outline"
                  size="sm"
                  disabled={isCreating || editingTopic !== null}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => handleDelete(topic.id)}
                  variant="outline"
                  size="sm"
                  disabled={isCreating || editingTopic !== null}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

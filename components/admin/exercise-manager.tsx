"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Save, X } from "lucide-react"
import type { Exercise } from "@/lib/types"
import { dataStore } from "@/lib/store"

export function ExerciseManager() {
  const topics = dataStore.getAllTopics()
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id || "")
  const [exercises, setExercises] = useState(selectedTopicId ? dataStore.getExercisesByTopic(selectedTopicId) : [])
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const [formData, setFormData] = useState<Partial<Exercise>>({
    topicId: selectedTopicId,
    type: "multiple-choice",
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    explanation: "",
    difficulty: 1,
    points: 10,
  })

  const handleTopicChange = (topicId: string) => {
    setSelectedTopicId(topicId)
    setExercises(dataStore.getExercisesByTopic(topicId))
    setEditingExercise(null)
    setIsCreating(false)
  }

  const handleCreate = () => {
    setIsCreating(true)
    setEditingExercise(null)
    setFormData({
      topicId: selectedTopicId,
      type: "multiple-choice",
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
      explanation: "",
      difficulty: 1,
      points: 10,
    })
  }

  const handleEdit = (exercise: Exercise) => {
    setEditingExercise(exercise)
    setFormData(exercise)
    setIsCreating(false)
  }

  const handleSave = () => {
    if (!formData.question || !formData.correctAnswer || !formData.explanation) {
      alert("Please fill in all required fields")
      return
    }

    const exerciseData: Exercise = {
      id: editingExercise?.id || `ex-${Date.now()}`,
      topicId: formData.topicId || selectedTopicId,
      type: formData.type || "multiple-choice",
      question: formData.question,
      options: formData.type === "multiple-choice" ? formData.options : undefined,
      correctAnswer: formData.correctAnswer,
      explanation: formData.explanation,
      difficulty: formData.difficulty || 1,
      points: formData.points || 10,
    }

    console.log("[v0] Saving exercise:", exerciseData)

    setEditingExercise(null)
    setIsCreating(false)
    setExercises(dataStore.getExercisesByTopic(selectedTopicId))
  }

  const handleCancel = () => {
    setEditingExercise(null)
    setIsCreating(false)
  }

  const handleDelete = (exerciseId: string) => {
    if (confirm("Are you sure you want to delete this exercise?")) {
      console.log("[v0] Deleting exercise:", exerciseId)
      setExercises(dataStore.getExercisesByTopic(selectedTopicId))
    }
  }

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...(formData.options || [])]
    newOptions[index] = value
    setFormData({ ...formData, options: newOptions })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Exercises</h2>
          <p className="text-sm text-muted-foreground">Create and manage exercises for each topic</p>
        </div>
        <Button onClick={handleCreate} disabled={isCreating || editingExercise !== null}>
          <Plus className="h-4 w-4 mr-2" />
          Add Exercise
        </Button>
      </div>

      <Card className="p-4">
        <Label>Select Topic</Label>
        <Select value={selectedTopicId} onValueChange={handleTopicChange}>
          <SelectTrigger className="mt-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {topics.map((topic) => (
              <SelectItem key={topic.id} value={topic.id}>
                {topic.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      {(isCreating || editingExercise) && (
        <Card className="p-6 space-y-4 border-primary/50">
          <h3 className="text-lg font-semibold">{isCreating ? "Create New Exercise" : "Edit Exercise"}</h3>

          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Exercise Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as any })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                  <SelectItem value="fill-blank">Fill in the Blank</SelectItem>
                  <SelectItem value="true-false">True/False</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="question">Question *</Label>
              <Textarea
                id="question"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="Enter the question"
                rows={2}
              />
            </div>

            {formData.type === "multiple-choice" && (
              <div className="space-y-2">
                <Label>Answer Options *</Label>
                {(formData.options || []).map((option, index) => (
                  <Input
                    key={index}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="correctAnswer">Correct Answer *</Label>
              <Input
                id="correctAnswer"
                value={formData.correctAnswer}
                onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                placeholder={
                  formData.type === "multiple-choice" ? "Enter the exact correct option" : "Enter the correct answer"
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="explanation">Explanation *</Label>
              <Textarea
                id="explanation"
                value={formData.explanation}
                onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                placeholder="Explain why this is the correct answer"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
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

              <div className="space-y-2">
                <Label htmlFor="points">Points</Label>
                <Input
                  id="points"
                  type="number"
                  min="1"
                  max="100"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: Number.parseInt(e.target.value) })}
                />
              </div>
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

      <div className="space-y-3">
        {exercises.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            No exercises yet. Create your first exercise to get started.
          </Card>
        ) : (
          exercises.map((exercise) => (
            <Card key={exercise.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{exercise.type}</Badge>
                    <Badge variant="outline">Level {exercise.difficulty}</Badge>
                    <Badge>{exercise.points} pts</Badge>
                  </div>
                  <p className="font-medium">{exercise.question}</p>
                  {exercise.type === "multiple-choice" && exercise.options && (
                    <div className="text-sm text-muted-foreground">Options: {exercise.options.join(", ")}</div>
                  )}
                  <div className="text-sm">
                    <span className="text-muted-foreground">Correct: </span>
                    <span className="font-medium text-green-600">{exercise.correctAnswer}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleEdit(exercise)}
                    variant="outline"
                    size="sm"
                    disabled={isCreating || editingExercise !== null}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={() => handleDelete(exercise.id)}
                    variant="outline"
                    size="sm"
                    disabled={isCreating || editingExercise !== null}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

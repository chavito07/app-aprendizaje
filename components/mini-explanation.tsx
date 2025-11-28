"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, ArrowRight } from "lucide-react"
import type { Topic } from "@/lib/types"

interface MiniExplanationProps {
  topic: Topic
  onContinue: () => void
}

export function MiniExplanation({ topic, onContinue }: MiniExplanationProps) {
  // Generate mini-explanation based on topic
  const getExplanationContent = () => {
    switch (topic.id) {
      case "topic-1":
        return {
          title: "Understanding Addition",
          points: [
            "Addition means combining two or more numbers together",
            'The numbers being added are called "addends"',
            'The result is called the "sum"',
            "Example: 3 + 5 = 8 (3 and 5 are addends, 8 is the sum)",
          ],
        }
      case "topic-2":
        return {
          title: "Understanding Subtraction",
          points: [
            "Subtraction means taking away one number from another",
            'The number you start with is called the "minuend"',
            'The number you take away is called the "subtrahend"',
            "Example: 8 - 3 = 5 (8 is the minuend, 3 is the subtrahend, 5 is the difference)",
          ],
        }
      case "topic-3":
        return {
          title: "Addition with Carrying",
          points: [
            'When adding digits results in 10 or more, we "carry" to the next column',
            "Start from the rightmost digit and work left",
            "If the sum is 10 or more, write the ones digit and carry the tens digit",
            "Example: 15 + 7 → 5+7=12, write 2 and carry 1 → 1+1=2 → Answer: 22",
          ],
        }
      case "topic-4":
        return {
          title: "Multiplication Basics",
          points: [
            "Multiplication is repeated addition",
            "For example, 4 × 3 means adding 4 three times: 4 + 4 + 4 = 12",
            'The numbers being multiplied are called "factors"',
            'The result is called the "product"',
          ],
        }
      case "topic-5":
        return {
          title: "Division Basics",
          points: [
            "Division means splitting a number into equal groups",
            "It's the opposite operation of multiplication",
            'Example: 12 ÷ 3 = 4 means "12 split into 3 groups gives 4 in each group"',
            "You can check division: 3 × 4 = 12",
          ],
        }
      case "topic-6":
        return {
          title: "Understanding Fractions",
          points: [
            "A fraction represents part of a whole",
            "The top number (numerator) shows how many parts you have",
            "The bottom number (denominator) shows how many equal parts the whole is divided into",
            "Example: 3/4 means 3 out of 4 equal parts",
          ],
        }
      default:
        return {
          title: `Understanding ${topic.name}`,
          points: [
            `Learn the core concepts of ${topic.name.toLowerCase()}`,
            "Practice with examples and exercises",
            "Build mastery through repetition",
            "Apply your knowledge to solve problems",
          ],
        }
    }
  }

  const content = getExplanationContent()

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-100 flex-shrink-0">
            <Lightbulb className="h-6 w-6 text-yellow-600" />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <h2 className="text-2xl font-bold mb-2">{content.title}</h2>
              <p className="text-sm text-muted-foreground">Quick overview before we start</p>
            </div>

            <div className="space-y-3">
              {content.points.map((point, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-relaxed pt-0.5">{point}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button onClick={onContinue} size="lg" className="w-full">
                Got it! Let's practice
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuestionCardProps {
  question: string
  options: string[]
  selectedAnswer: number | null
  onSelectAnswer: (index: number) => void
  isAnswered: boolean
  correctAnswerIndex: number
}

export default function QuestionCard({
  question,
  options,
  selectedAnswer,
  onSelectAnswer,
  isAnswered,
  correctAnswerIndex,
}: QuestionCardProps) {
  return (
    <Card className="w-full border-gray-200">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">{question}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => !isAnswered && onSelectAnswer(index)}
              className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                selectedAnswer === index ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
              } ${isAnswered && "cursor-not-allowed"}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === index ? "border-primary bg-primary" : "border-gray-300"
                  }`}
                >
                  {selectedAnswer === index && <span className="text-white text-sm">✓</span>}
                </div>
                <span className="font-medium text-foreground">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

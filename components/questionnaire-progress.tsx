"use client"

import { useEffect, useState } from "react"
import { getResponseBySlug, getCompletionCount } from "@/lib/storage"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2 } from "lucide-react"

export function QuestionnaireProgress({
  slug,
  totalQuestions,
}: {
  slug: string
  totalQuestions: number
}) {
  const [completed, setCompleted] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    async function loadProgress() {
      const response = await getResponseBySlug(slug)
      setCompleted(getCompletionCount(response))
      setIsSubmitted(response?.submitted === true)
    }
    loadProgress()
  }, [slug])

  const percentage = (completed / totalQuestions) * 100

  if (isSubmitted) {
    return (
      <div className="flex-1">
        <div className="flex items-center gap-2 text-green-600">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-semibold">Completed</span>
        </div>
      </div>
    )
  }
  return (
    <div className="flex-1">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">
          {completed} of {totalQuestions} completed
        </span>
        <span className="text-sm text-muted-foreground">{Math.round(percentage)}%</span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}

"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import type { Questionnaire } from "@/lib/questionnaire-data"
import { getResponseBySlug, saveResponse, markAsSubmitted, isQuestionnaireSubmitted } from "@/lib/storage"
import { sendQuestionnaireEmail } from "@/lib/actions"
import { Loader2, CheckCircle2 } from "lucide-react"

export function QuestionnaireForm({ questionnaire }: { questionnaire: Questionnaire }) {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [errors, setErrors] = useState<Record<number, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    async function loadSavedAnswers() {
      const response = await getResponseBySlug(questionnaire.slug)
      
      const submitted = await isQuestionnaireSubmitted(questionnaire.slug)
      setIsSubmitted(submitted)

      if (response) {
        setAnswers(response.answers)
      }
      setIsLoading(false)
    }
    loadSavedAnswers()
  }, [questionnaire.slug])

  const handleAnswerChange = async (index: number, value: string) => {
      if (isSubmitted) return
    const newAnswers = { ...answers, [index]: value }
    setAnswers(newAnswers)

    if (errors[index]) {
      setErrors({ ...errors, [index]: "" })
    }

    await saveResponse(questionnaire.slug, newAnswers)
  }

  const validateForm = (): boolean => {
    const newErrors: Record<number, string> = {}
    let isValid = true

    questionnaire.questions.forEach((_, index) => {
      const answer = answers[index]?.trim() || ""
      if (answer.length === 0) {
        newErrors[index] = "Please provide an answer to this question"
        isValid = false
      } else if (answer.length < 10) {
        newErrors[index] = "Please provide a more detailed answer (at least 10 characters)"
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "Please complete all questions",
        description: "Make sure all questions have detailed answers before submitting.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const emailData = {
        questionnaireName: questionnaire.title,
        answers: questionnaire.questions.map((question, index) => ({
          question,
          answer: answers[index] || "",
        })),
      }

      await sendQuestionnaireEmail(emailData)

      toast({
        title: "Questionnaire submitted!",
        description: "Thank you for completing the questionnaire. We'll be in touch soon.",
      })

      setAnswers({})
      await saveResponse(questionnaire.slug, {})
    } catch (error) {
      console.error(error)
      toast({
        title: "Submission failed",
        description: "There was an error submitting your questionnaire. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-12 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {questionnaire.questions.map((question, index) => (
            <div key={index} className="space-y-3">
              <Label htmlFor={`question-${index}`} className="text-base font-medium">
                {index + 1}. {question}
              </Label>
              <Textarea
                id={`question-${index}`}
                value={answers[index] || ""}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Type your answer here..."
                className={`min-h-[120px] ${errors[index] ? "border-destructive" : ""}`}
                disabled={isSubmitting}
              />
              {errors[index] && <p className="text-sm text-destructive font-medium">{errors[index]}</p>}
            </div>
          ))}

          <div className="pt-4">
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Questionnaire"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}

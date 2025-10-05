import localforage from "localforage"

export type QuestionnaireResponse = {
  slug: string
  answers: Record<number, string>
  lastUpdated: number
  submitted?: boolean
  submittedAt?: number
}

const STORAGE_KEY = "questionnaire_responses"

export async function getResponses(): Promise<QuestionnaireResponse[]> {
  const responses = await localforage.getItem<QuestionnaireResponse[]>(STORAGE_KEY)
  return responses || []
}

export async function getResponseBySlug(slug: string): Promise<QuestionnaireResponse | null> {
  const responses = await getResponses()
  return responses.find((r) => r.slug === slug) || null
}

export async function saveResponse(slug: string, answers: Record<number, string>): Promise<void> {
  const responses = await getResponses()
  const existingIndex = responses.findIndex((r) => r.slug === slug)

  const response: QuestionnaireResponse = {
    slug,
    answers,
    lastUpdated: Date.now(),
  }

  if (existingIndex >= 0) {
    responses[existingIndex] = response
  } else {
    responses.push(response)
  }

  await localforage.setItem(STORAGE_KEY, responses)
}

export async function markAsSubmitted(slug: string): Promise<void> {
  const responses = await getResponses()
  const existingIndex = responses.findIndex((r) => r.slug === slug)

  if (existingIndex >= 0) {
    responses[existingIndex].submitted = true
    responses[existingIndex].submittedAt = Date.now()
    await localforage.setItem(STORAGE_KEY, responses)
  }
}

export async function isQuestionnaireSubmitted(slug: string): Promise<boolean> {
  const response = await getResponseBySlug(slug)
  return response?.submitted === true
}

export function getCompletionCount(response: QuestionnaireResponse | null): number {
  if (!response) return 0
  return Object.values(response.answers).filter((answer) => answer.trim().length > 0).length
}

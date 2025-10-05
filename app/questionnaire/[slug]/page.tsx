import { notFound } from "next/navigation"
import { questionnaires } from "@/lib/questionnaire-data"
import { QuestionnaireForm } from "@/components/questionnaire-form"
import { AnimatedBackground } from "@/components/animated-background"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function generateStaticParams() {
  return questionnaires.map((q) => ({
    slug: q.slug,
  }))
}

export default async function QuestionnairePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const questionnaire = questionnaires.find((q) => q.slug === slug)

  if (!questionnaire) {
    notFound()
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <Link href="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all questionnaires
              </Button>
            </Link>

            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-3 text-balance">{questionnaire.title}</h1>
              <p className="text-lg text-muted-foreground text-balance">{questionnaire.description}</p>
            </div>

            <QuestionnaireForm questionnaire={questionnaire} />
          </div>
        </div>
      </div>
    </div>
  )
}

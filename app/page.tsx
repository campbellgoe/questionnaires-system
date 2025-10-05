import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedBackground } from "@/components/animated-background"
import { questionnaires } from "@/lib/questionnaire-data"
import { QuestionnaireProgress } from "@/components/questionnaire-progress"

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4 text-balance">Let's understand your business</h1>
              <p className="text-xl text-muted-foreground text-balance">
                Complete these quick questionnaires to help us create the perfect website for your home services
                business
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-1">
              {questionnaires.map((questionnaire) => (
                <Card key={questionnaire.slug} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">{questionnaire.title}</CardTitle>
                    <CardDescription className="text-base">{questionnaire.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between gap-4">
                      <QuestionnaireProgress slug={questionnaire.slug} totalQuestions={4} />
                      <Link href={`/questionnaire/${questionnaire.slug}`}>
                        <Button size="lg">Start</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export type Questionnaire = {
  slug: string
  title: string
  description: string
  questions: [string, string, string, string]
}

export const questionnaires: Questionnaire[] = [
  {
    slug: "business",
    title: "Understanding Your Business",
    description: "What you do, who you help, and where you're heading.",
    questions: [
      "What kinds of home services do you currently offer?",
      "Who are your typical clients, and what areas do you mainly cover?",
      "What are your goals for the business over the next year or two?",
      "What would you most like your website to help with?",
    ],
  },
  {
    slug: "branding",
    title: "Branding, Website & Content",
    description: "Design preferences, tone, and assets.",
    questions: [
      "Do you already have a logo, colours, or photos you'd like to use?",
      "Any websites or brands you like the look/feel of? What about them?",
      "What impression should visitors get (friendly, professional, caring, etc.)?",
      "Do you have photos/videos/text, or would you like help creating them?",
    ],
  },
  {
    slug: "marketing",
    title: "Marketing, Setup & Future Plans",
    description: "Your digital presence today and where to invest next.",
    questions: [
      "Do you have social pages (Facebook/Instagram) or a Google Business listing?",
      "How do new clients usually find you now (word of mouth, online, flyers)?",
      "Would you like to manage website updates yourself?",
      "Interested in SEO, Google Ads, or social media support later on?",
    ],
  },
]

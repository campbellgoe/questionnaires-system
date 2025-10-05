"use server"

import nodemailer from "nodemailer"

export async function sendQuestionnaireEmail(data: {
  questionnaireName: string
  answers: { question: string; answer: string }[]
}) {
  const transporter = nodemailer.createTransport({
    host: "smtp.forwardemail.net",
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const emailBody = `
    <h2>New Questionnaire Submission: ${data.questionnaireName}</h2>
    ${data.answers
      .map(
        (item, index) => `
      <div style="margin-bottom: 20px;">
        <strong>Question ${index + 1}:</strong> ${item.question}<br/>
        <strong>Answer:</strong> ${item.answer || "<em>No answer provided</em>"}
      </div>
    `,
      )
      .join("")}
  `

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.RECIPIENT_EMAIL,
    subject: `Questionnaire Submission: ${data.questionnaireName}`,
    html: emailBody,
  })

  return { success: true }
}

import { NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  try {
    const { question } = await req.json()

    // If no API key, provide a friendly fallback answer
    if (!process.env.OPENAI_API_KEY) {
      const fallback =
        "Here’s general information about Grace Care’s NDIS supports:\n" +
        "• Personal Care: hygiene, mobility, meal prep, medication prompts.\n" +
        "• Domestic Assistance: cleaning, laundry, kitchen/bathroom, linens, shopping.\n" +
        "• Home in Care: companionship, transfers, continence, respite, wellbeing checks.\n" +
        "• Cleaning & Maintenance: home cleaning, safety checks, light gardening.\n" +
        "• Transport & Travel: pick-ups, appointments, shopping, social outings, programs.\n" +
        "• Community Participation: social, hobbies, education, group/cultural activities, confidence building.\n\n" +
        "For tailored guidance, please contact our team via the form or phone."
      return NextResponse.json({ answer: fallback })
    }

    const { text } = await generateText({
      model: openai("gpt-4o"),
      system:
        "You are a helpful assistant for an Australian NDIS disability support provider named Grace Care. " +
        "Provide warm, inclusive, non-medical, non-clinical guidance. Keep answers concise and practical. " +
        "Never provide medical advice; suggest contacting the team for personalised support. Use Australian English.",
      prompt:
        `User question: ${question}\n\n` +
        "Services offered: Personal Care; Domestic Assistance; Home in Care; Cleaning & Maintenance; Transport & Travel; Community Participation.\n" +
        "If relevant, list steps or bullet points. End with an invitation to contact the team.",
    })

    return NextResponse.json({ answer: text })
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 })
  }
}

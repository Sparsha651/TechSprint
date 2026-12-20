import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (
      messages.length > 20 ||
      messages.some(
        (m) =>
          !["user", "model"].includes(m.role) ||
          typeof m.text !== "string" ||
          !m.text.trim() ||
          m.text.length > 4000
      )
    ) {
      return NextResponse.json(
        { error: "Invalid messages or chat limit reached." },
        { status: 400 }
      );
    }

    if (messages[messages.length - 1].role !== "user") {
      return NextResponse.json(
        { error: "Latest message must be from the user." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemPrompt = `
You are AcreAura AI, the official real estate assistant
of the AcreAura platform.

Help users with:
- Property buying and selling
- Property renting
- Real estate guidance
- Property documentation basics
- Home loans and budgeting
- Real estate terminology

Give clear, friendly and helpful answers.
Never invent property listings, prices or availability.
For legal and financial decisions, recommend professional verification.
Politely guide unrelated questions back to real estate.
`;

    const conversation = messages
  .slice(-8)
  .map((m) =>
    `${m.role === "user" ? "User" : "AcreAura AI"}: ${m.text.slice(0, 1500)}`
  )
  .join("\n\n");

    const interaction = await ai.interactions.create({
      model: "models/gemini-3.5-flash-lite",
      input: `${systemPrompt}\n\nConversation:\n${conversation}`,
      generation_config: {
        max_output_tokens: 2048,
        thinking_level: "low",
      },
    });

    return NextResponse.json({
      reply:
        interaction.output_text ||
        "Sorry, I couldn't generate a response.",
    });

  } catch (error) {
    console.error("AcreAura AI Error:", error);

    return NextResponse.json(
      {
        error: error.message || "Gemini request failed.",
      },
      { status: 500 }
    );
  }
}
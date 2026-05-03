import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";
import { formatContext, retrieveKnowledge } from "@/lib/retrieval";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const userMessage = messages?.[messages.length - 1]?.content;

    if (!userMessage || typeof userMessage !== "string") {
      return NextResponse.json({ error: "Invalid message." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const retrieved = retrieveKnowledge(userMessage, 5);
    const context = formatContext(retrieved);

    const prompt = `${SYSTEM_PROMPT}\n\nالمحتوى الرسمي المتاح فقط:\n${context}\n\nسؤال المستخدم:\n${userMessage}`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        topP: 0.9,
        maxOutputTokens: 700,
      },
    });

    const text = result.response.text();

    return NextResponse.json({
      reply: text,
      references: retrieved.map((chunk) => ({ id: chunk.id, title: chunk.title })),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate response." }, { status: 500 });
  }
}

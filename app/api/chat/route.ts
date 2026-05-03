import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { KNOWLEDGE_BASE } from "@/data/knowledge";
import { SYSTEM_PROMPT } from "@/lib/systemPrompt";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const userMessage = messages?.[messages.length - 1]?.content;

    if (!userMessage || typeof userMessage !== "string") {
      return NextResponse.json({ error: "Invalid message." }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `${SYSTEM_PROMPT}\n\nقاعدة المعرفة الرسمية:\n${KNOWLEDGE_BASE}\n\nسؤال المستخدم:\n${userMessage}`;
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ reply: text });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate response." }, { status: 500 });
  }
}

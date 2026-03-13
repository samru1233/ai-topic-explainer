import { model } from "@/lib/aiClient";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {

    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json({
        error: "Please enter a topic"
      });
    }

    const prompt = `Explain the topic "${topic}" in simple terms for a student`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    return NextResponse.json({
      explanation: text
    });

  } catch (error) {

    return NextResponse.json({
      error: "Something went wrong"
    });

  }
}
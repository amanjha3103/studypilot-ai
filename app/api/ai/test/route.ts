import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const result = await generateText({
      model: google("gemini-3.5-flash-lite"),
      prompt: "Reply with exactly: Gemini connection successful",
    });

    return NextResponse.json({
      success: true,
      text: result.text,
    });
  } catch (error) {
    console.error("Gemini test failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Gemini request failed",
      },
      { status: 500 },
    );
  }
}
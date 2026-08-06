import { GoogleGenerativeAI, Schema } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT, validateParsedItinerary } from "@/lib/gemini";
import { PARSED_ITINERARY_SCHEMA, parseModelJson } from "@/lib/parse-schema";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured. Add it to .env.local" },
        { status: 500 }
      );
    }

    const { rawText } = await request.json();
    if (!rawText || typeof rawText !== "string" || rawText.trim().length < 10) {
      return NextResponse.json(
        { error: "Please paste a valid booking confirmation text" },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const modelName =
      process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash";
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: PARSED_ITINERARY_SCHEMA as Schema,
        temperature: 0.1,
      },
    });

    const result = await model.generateContent(
      `Parse this raw booking confirmation text:\n\n${rawText}`
    );

    const responseText = result.response.text();
    const parsed = validateParsedItinerary(parseModelJson(responseText));

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Parse error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to parse itinerary";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

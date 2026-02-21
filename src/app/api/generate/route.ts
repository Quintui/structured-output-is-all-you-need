/**
 * POST /api/generate
 *
 * Takes a NoteConfig + transcript, builds a dynamic Zod schema,
 * calls the LLM, and returns structured note data.
 */

import { openrouter } from "@openrouter/ai-sdk-provider";
import { generateObject } from "ai";
import { buildExtractionSchema } from "@/lib/schema-builder";
import type { NoteConfig } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const { transcript, config } = (await request.json()) as {
      transcript: string;
      config: NoteConfig;
    };

    if (!transcript || !config) {
      return Response.json(
        { error: "Missing transcript or config" },
        { status: 400 },
      );
    }

    const schema = buildExtractionSchema(config);

    // Show what schema keys we're sending (for the UI to display)
    const schemaKeys = config.sectionOrder.filter(
      (k) => config.sections[k]?.enabled,
    );

    const { object } = await generateObject({
      model: openrouter("google/gemini-2.5-flash"),
      schema,
      system: `You are a medical scribe AI. Given a doctor-patient transcript, extract clinical information into the structured format defined by the schema.

Each field has formatting instructions in its description — follow them precisely.
Only include information actually present in the transcript.
Do not fabricate clinical details.`,
      prompt: `Generate a clinical note from this transcript:\n\n${transcript}`,
    });

    return Response.json({ data: object, schemaKeys });
  } catch (error) {
    console.error("Generate error:", error);
    return Response.json(
      { error: "Failed to generate note" },
      { status: 500 },
    );
  }
}

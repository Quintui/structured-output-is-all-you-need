/**
 * POST /api/infer
 *
 * Takes an existing doctor's note and reverse-engineers
 * a NoteConfig using a "meta-schema".
 *
 * NOTE: We use z.array() for sections instead of z.record() because
 * z.record() produces JSON Schema with `additionalProperties` and no
 * required keys — LLMs interpret this as "empty object is valid" and
 * return {}. An explicit array forces the LLM to populate entries.
 * We convert the array back to a Record<string, SectionConfig> before
 * returning to the client.
 */

import { openrouter } from "@openrouter/ai-sdk-provider";
import { generateText, Output } from "ai";
import { z } from "zod";
import type { NoteConfig, SectionConfig } from "@/lib/types";

const sectionSchema = z.object({
  key: z.string().describe("snake_case key, e.g. chief_complaint, hpi, plan"),
  label: z
    .string()
    .describe("The exact heading this doctor uses, e.g. 'Chief Complaint'"),
  format: z
    .enum(["bullets", "prose", "numbered"])
    .describe("How content is formatted in this section"),
  verbosity: z
    .enum(["brief", "standard", "detailed"])
    .describe("How verbose this section is"),
  enabled: z.boolean().describe("Always true for sections found in the note"),
  description: z
    .string()
    .describe("What content belongs here, written as AI instructions"),
  customInstructions: z
    .string()
    .optional()
    .describe("Special style notes about this doctor's approach"),
});

const noteConfigSchema = z.object({
  name: z
    .string()
    .describe(
      "A short descriptive name for this note style, e.g. 'Terse Systems-Based'",
    ),
  sectionOrder: z
    .array(z.string())
    .describe(
      "Ordered section keys in snake_case matching the order they appear in the note. Use keys like: chief_complaint, hpi, ros, past_medical_history, medications, allergies, physical_exam, assessment, plan, social_history, family_history. Custom keys allowed.",
    ),
  sections: z
    .array(sectionSchema)
    .describe(
      "An array of section configurations, one for each section found in the note. Each entry's key must match an entry in sectionOrder. You MUST include at least one section for each key in sectionOrder.",
    ),
  globalPreferences: z.object({
    useAbbreviations: z
      .boolean()
      .describe("Does this doctor use abbreviations like HTN, DM2?"),
    includeTimestamps: z
      .boolean()
      .describe("Does the note include dates/times?"),
    separatorStyle: z.enum(["lines", "headers", "minimal"]),
  }),
});

type InferredOutput = z.infer<typeof noteConfigSchema>;

export async function POST(request: Request) {
  try {
    const { noteText } = (await request.json()) as { noteText: string };

    if (!noteText) {
      return Response.json({ error: "Missing noteText" }, { status: 400 });
    }

    const { output } = await generateText({
      model: openrouter("google/gemini-2.5-flash"),
      output: Output.object({ schema: noteConfigSchema }),
      system: `You are an expert medical documentation analyst. Given a doctor's clinical note, analyze its structure and produce a configuration that precisely captures this doctor's style.

Pay close attention to:
- What sections exist and what they're called
- Bullet points vs numbered lists vs prose
- Medical abbreviations vs full words
- How verbose or terse each section is
- How sections are visually separated

IMPORTANT: You MUST populate the sections array with one entry per section found in the note. Do NOT return an empty sections array.`,
      prompt: `Analyze this clinical note and produce a configuration that captures this doctor's documentation style:\n\n${noteText}`,
    });

    const inferred = output as InferredOutput;

    // Convert sections array → Record<string, SectionConfig>
    const sectionsRecord: Record<string, SectionConfig> = {};
    for (const section of inferred.sections) {
      sectionsRecord[section.key] = section;
    }

    const config: NoteConfig = {
      name: inferred.name,
      sectionOrder: inferred.sectionOrder,
      sections: sectionsRecord,
      globalPreferences: inferred.globalPreferences,
    };

    return Response.json({ config });
  } catch (error) {
    console.error("Infer error:", error);
    return Response.json({ error: "Failed to infer config" }, { status: 500 });
  }
}

/**
 * LAYER 2: Dynamic Zod schema builder.
 * Ported from CLI - identical logic.
 */

import { z } from "zod";
import type { NoteConfig, SectionConfig } from "./types";

export function buildExtractionSchema(config: NoteConfig): z.ZodObject<any> {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const sectionKey of config.sectionOrder) {
    const section = config.sections[sectionKey];
    if (!section || !section.enabled) continue;

    const instructions = buildFormatInstructions(
      section,
      config.globalPreferences,
    );
    shape[sectionKey] = z.string().describe(instructions);
  }

  return z.object(shape);
}

function buildFormatInstructions(
  section: SectionConfig,
  prefs: NoteConfig["globalPreferences"],
): string {
  const parts: string[] = [];

  parts.push(`${section.label}: ${section.description}`);

  switch (section.format) {
    case "bullets":
      parts.push(
        "Format as a bulleted list. Each item starting with '- '.",
      );
      break;
    case "numbered":
      parts.push(
        "Format as a numbered list. Each item starting with '1. ', '2. ', etc.",
      );
      break;
    case "prose":
      parts.push("Write as flowing prose in paragraph form.");
      break;
  }

  switch (section.verbosity) {
    case "brief":
      parts.push("Be concise — one to two sentences maximum.");
      break;
    case "standard":
      parts.push(
        "Use moderate detail — cover key points without being overly verbose.",
      );
      break;
    case "detailed":
      parts.push(
        "Be thorough — include all relevant details and clinical reasoning.",
      );
      break;
  }

  if (prefs.useAbbreviations) {
    parts.push(
      "Use standard medical abbreviations (HTN, DM2, CP, SOB, BID, qHS).",
    );
  } else {
    parts.push("Write out terms in full — avoid abbreviations.");
  }

  if (section.customInstructions) {
    parts.push(`Additional: ${section.customInstructions}`);
  }

  return parts.join(" ");
}

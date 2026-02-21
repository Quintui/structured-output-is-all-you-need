/**
 * LAYER 3: Renderer - formats extracted data for display.
 * Returns structured sections instead of a flat string.
 */

import type { NoteConfig } from "./types";

export interface RenderedSection {
  label: string;
  content: string;
  separatorStyle: NoteConfig["globalPreferences"]["separatorStyle"];
}

export interface RenderedNote {
  name: string;
  timestamp: string | null;
  sections: RenderedSection[];
}

export function renderNote(
  data: Record<string, string>,
  config: NoteConfig,
): RenderedNote {
  const sections: RenderedSection[] = [];

  for (const sectionKey of config.sectionOrder) {
    const section = config.sections[sectionKey];
    if (!section || !section.enabled) continue;

    const content = data[sectionKey];
    if (!content) continue;

    sections.push({
      label: section.label,
      content,
      separatorStyle: config.globalPreferences.separatorStyle,
    });
  }

  return {
    name: config.name,
    timestamp: config.globalPreferences.includeTimestamps
      ? new Date().toLocaleString()
      : null,
    sections,
  };
}

/** Plain text rendering for copy/export */
export function renderNoteAsText(
  data: Record<string, string>,
  config: NoteConfig,
): string {
  const lines: string[] = [];

  lines.push("=".repeat(60));
  lines.push(`  ${config.name}`);
  lines.push("=".repeat(60));

  if (config.globalPreferences.includeTimestamps) {
    lines.push(`  Generated: ${new Date().toLocaleString()}`);
  }

  lines.push("");

  for (const sectionKey of config.sectionOrder) {
    const section = config.sections[sectionKey];
    if (!section || !section.enabled) continue;

    const content = data[sectionKey];
    if (!content) continue;

    switch (config.globalPreferences.separatorStyle) {
      case "headers":
        lines.push(`--- ${section.label.toUpperCase()} ---`);
        break;
      case "lines":
        lines.push("-".repeat(40));
        lines.push(section.label);
        break;
      case "minimal":
        lines.push(`${section.label}:`);
        break;
    }

    lines.push(content);
    lines.push("");
  }

  lines.push("=".repeat(60));
  return lines.join("\n");
}

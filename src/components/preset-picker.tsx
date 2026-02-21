"use client";

import type { NoteConfig } from "@/lib/types";
import { PRESETS } from "@/lib/data";

interface PresetPickerProps {
  onSelect: (config: NoteConfig) => void;
}

const presetInfo = [
  {
    key: "soap",
    name: "SOAP Note",
    description:
      "Classic Subjective/Objective/Assessment/Plan format. The most widely used clinical note structure.",
    sections: 6,
    tags: ["Standard", "Comprehensive"],
  },
  {
    key: "problem_oriented",
    name: "Problem-Oriented Note",
    description:
      "Organized by clinical problem rather than SOAP categories. Great for complex patients with multiple issues.",
    sections: 4,
    tags: ["Problem-based", "Detailed"],
  },
  {
    key: "brief_follow_up",
    name: "Brief Follow-Up Note",
    description:
      "Concise format for return visits. Quick and focused on interval changes and plan updates.",
    sections: 4,
    tags: ["Concise", "Follow-up"],
  },
] as const;

export function PresetPicker({ onSelect }: PresetPickerProps) {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="size-2 rounded-full bg-success" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
            Quick Start
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Choose a Preset
        </h2>
        <p className="text-sm text-text-secondary">
          Pre-built configurations for common note formats. Skip the
          form and go straight to generation.
        </p>
      </div>

      <div className="grid gap-3 stagger-children">
        {presetInfo.map((preset) => {
          const config = PRESETS[preset.key]!;
          return (
            <button
              type="button"
              key={preset.key}
              onClick={() => onSelect(config)}
              className="group text-left p-5 rounded-lg border border-border bg-surface hover:bg-surface-raised hover:border-accent/30 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium mb-1 group-hover:text-accent transition-colors">
                    {preset.name}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-3">
                    {preset.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span>{preset.sections} sections</span>
                    <span className="text-border">&middot;</span>
                    <span>
                      {config.globalPreferences.useAbbreviations
                        ? "Abbreviations"
                        : "Full words"}
                    </span>
                    <span className="text-border">&middot;</span>
                    <span>{config.globalPreferences.separatorStyle}</span>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {preset.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-surface-raised text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Section preview */}
              <div className="mt-3 pt-3 border-t border-border-subtle flex gap-2 flex-wrap">
                {config.sectionOrder.map((key) => {
                  const s = config.sections[key];
                  if (!s) return null;
                  return (
                    <span
                      key={key}
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono rounded bg-bg text-text-muted"
                    >
                      <span className="text-accent">{s.format[0]}</span>
                      {s.label}
                    </span>
                  );
                })}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

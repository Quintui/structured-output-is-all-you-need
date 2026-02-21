"use client";

import { useState } from "react";
import type {
  NoteConfig,
  SectionConfig,
  SectionFormat,
  Verbosity,
} from "@/lib/types";
import { AVAILABLE_SECTIONS } from "@/lib/data";

interface FormBuilderProps {
  onComplete: (config: NoteConfig) => void;
}

const DEFAULT_SELECTED = [
  "chief_complaint",
  "hpi",
  "physical_exam",
  "assessment",
  "plan",
];

export function FormBuilder({ onComplete }: FormBuilderProps) {
  const [selectedKeys, setSelectedKeys] = useState<string[]>(DEFAULT_SELECTED);
  const [sectionConfigs, setSectionConfigs] = useState<
    Record<string, { format: SectionFormat; verbosity: Verbosity; customInstructions: string }>
  >(() => {
    const initial: Record<string, { format: SectionFormat; verbosity: Verbosity; customInstructions: string }> = {};
    for (const s of AVAILABLE_SECTIONS) {
      initial[s.key] = { format: s.format, verbosity: s.verbosity, customInstructions: "" };
    }
    return initial;
  });
  const [useAbbreviations, setUseAbbreviations] = useState(true);
  const [includeTimestamps, setIncludeTimestamps] = useState(false);
  const [separatorStyle, setSeparatorStyle] = useState<"headers" | "lines" | "minimal">("headers");
  const [name, setName] = useState("My Custom Note");
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  function toggleSection(key: string) {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }

  function updateSectionConfig(
    key: string,
    field: string,
    value: string,
  ) {
    setSectionConfigs((prev) => ({
      ...prev,
      [key]: { ...prev[key]!, [field]: value },
    }));
  }

  function handleSubmit() {
    const sections: Record<string, SectionConfig> = {};
    for (const key of selectedKeys) {
      const template = AVAILABLE_SECTIONS.find((s) => s.key === key)!;
      const cfg = sectionConfigs[key]!;
      sections[key] = {
        ...template,
        format: cfg.format,
        verbosity: cfg.verbosity,
        enabled: true,
        customInstructions: cfg.customInstructions || undefined,
      };
    }

    onComplete({
      name,
      sectionOrder: selectedKeys,
      sections,
      globalPreferences: { useAbbreviations, includeTimestamps, separatorStyle },
    });
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="size-2 rounded-full bg-accent" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
            Layer 1: Form Builder
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Configure Your Note Template
        </h2>
        <p className="text-sm text-text-secondary">
          Choose which sections to include, how each should be formatted, and
          set global preferences.
        </p>
      </div>

      {/* Template name */}
      <div className="mb-6">
        <label className="block text-xs font-medium text-text-secondary mb-1.5">
          Template Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full max-w-sm px-3 py-2 text-sm bg-surface border border-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 text-text placeholder:text-text-muted"
        />
      </div>

      {/* Section picker */}
      <div className="mb-8">
        <h3 className="text-xs font-medium text-text-secondary mb-3 uppercase tracking-wider">
          Sections
        </h3>
        <div className="grid gap-2 stagger-children">
          {AVAILABLE_SECTIONS.map((section) => {
            const isSelected = selectedKeys.includes(section.key);
            const isExpanded = expandedSection === section.key;
            const cfg = sectionConfigs[section.key]!;

            return (
              <div
                key={section.key}
                className={`rounded-lg border transition-all duration-200 ${
                  isSelected
                    ? "border-accent/30 bg-surface"
                    : "border-border bg-surface/50 opacity-60"
                }`}
              >
                <div className="flex items-center gap-3 p-3">
                  <button
                    type="button"
                    onClick={() => toggleSection(section.key)}
                    className={`size-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-accent border-accent text-white"
                        : "border-border hover:border-text-muted"
                    }`}
                  >
                    {isSelected && (
                      <svg width="10" height="10" viewBox="0 0 10 10">
                        <path
                          d="M2 5l2.5 2.5L8 3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">
                        {section.label}
                      </span>
                      <span className="text-[10px] font-mono text-text-muted px-1.5 py-0.5 bg-surface-raised rounded">
                        {cfg.format} / {cfg.verbosity}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted truncate">
                      {section.description}
                    </p>
                  </div>

                  {isSelected && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSection(isExpanded ? null : section.key)
                      }
                      className="text-xs text-text-muted hover:text-text transition-colors"
                    >
                      {isExpanded ? "Close" : "Edit"}
                    </button>
                  )}
                </div>

                {isSelected && isExpanded && (
                  <div className="px-3 pb-3 pt-1 border-t border-border-subtle animate-fade-in">
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <label className="block text-[10px] font-medium text-text-muted mb-1 uppercase tracking-wider">
                          Format
                        </label>
                        <div className="flex gap-1.5">
                          {(
                            ["bullets", "prose", "numbered"] as const
                          ).map((f) => (
                            <button
                              type="button"
                              key={f}
                              onClick={() =>
                                updateSectionConfig(section.key, "format", f)
                              }
                              className={`px-2.5 py-1 text-xs rounded transition-colors ${
                                cfg.format === f
                                  ? "bg-accent text-white"
                                  : "bg-surface-raised text-text-muted hover:text-text"
                              }`}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-medium text-text-muted mb-1 uppercase tracking-wider">
                          Verbosity
                        </label>
                        <div className="flex gap-1.5">
                          {(
                            ["brief", "standard", "detailed"] as const
                          ).map((v) => (
                            <button
                              type="button"
                              key={v}
                              onClick={() =>
                                updateSectionConfig(
                                  section.key,
                                  "verbosity",
                                  v,
                                )
                              }
                              className={`px-2.5 py-1 text-xs rounded transition-colors ${
                                cfg.verbosity === v
                                  ? "bg-accent text-white"
                                  : "bg-surface-raised text-text-muted hover:text-text"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-medium text-text-muted mb-1 uppercase tracking-wider">
                        Custom Instructions (optional)
                      </label>
                      <input
                        type="text"
                        value={cfg.customInstructions}
                        onChange={(e) =>
                          updateSectionConfig(
                            section.key,
                            "customInstructions",
                            e.target.value,
                          )
                        }
                        placeholder="e.g., Always include differential diagnosis"
                        className="w-full px-2.5 py-1.5 text-xs bg-bg border border-border rounded focus:outline-none focus:border-accent text-text placeholder:text-text-muted"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Global preferences */}
      <div className="mb-8 p-4 rounded-lg border border-border bg-surface">
        <h3 className="text-xs font-medium text-text-secondary mb-4 uppercase tracking-wider">
          Global Preferences
        </h3>

        <div className="grid gap-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <button
              type="button"
              onClick={() => setUseAbbreviations(!useAbbreviations)}
              className={`size-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                useAbbreviations
                  ? "bg-accent border-accent text-white"
                  : "border-border group-hover:border-text-muted"
              }`}
            >
              {useAbbreviations && (
                <svg width="10" height="10" viewBox="0 0 10 10">
                  <path
                    d="M2 5l2.5 2.5L8 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <div>
              <span className="text-sm">Use medical abbreviations</span>
              <span className="block text-xs text-text-muted">
                HTN, DM2, SOB, BID, qHS, etc.
              </span>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <button
              type="button"
              onClick={() => setIncludeTimestamps(!includeTimestamps)}
              className={`size-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                includeTimestamps
                  ? "bg-accent border-accent text-white"
                  : "border-border group-hover:border-text-muted"
              }`}
            >
              {includeTimestamps && (
                <svg width="10" height="10" viewBox="0 0 10 10">
                  <path
                    d="M2 5l2.5 2.5L8 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <div>
              <span className="text-sm">Include timestamps</span>
              <span className="block text-xs text-text-muted">
                Show generation date/time on notes
              </span>
            </div>
          </label>

          <div>
            <label className="block text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
              Separator Style
            </label>
            <div className="flex gap-2">
              {(["headers", "lines", "minimal"] as const).map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setSeparatorStyle(s)}
                  className={`px-3 py-1.5 text-xs rounded transition-colors ${
                    separatorStyle === s
                      ? "bg-accent text-white"
                      : "bg-surface-raised text-text-muted hover:text-text"
                  }`}
                >
                  {s === "headers"
                    ? "--- HEADERS ---"
                    : s === "lines"
                      ? "\u2500\u2500\u2500 lines"
                      : "minimal:"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={selectedKeys.length === 0}
        className="px-6 py-2.5 bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-md transition-colors"
      >
        Continue with {selectedKeys.length} section
        {selectedKeys.length !== 1 ? "s" : ""}
      </button>
    </div>
  );
}

"use client";

interface ModeSelectorProps {
  onSelect: (mode: string) => void;
}

const modes = [
  {
    key: "build",
    layer: "Layer 1",
    title: "Build from Preferences",
    description:
      "Interactive form where you choose sections, format, and verbosity. Your answers become a NoteConfig that drives everything else.",
    detail: "Form Builder \u2192 Config \u2192 Dynamic Schema",
    accent: "bg-accent",
  },
  {
    key: "infer",
    layer: "Layer 4",
    title: "Infer from Existing Note",
    description:
      "Feed an existing doctor's note to the AI. It reverse-engineers the formatting preferences into a config automatically.",
    detail: "Existing Note \u2192 AI + Meta-Schema \u2192 Config",
    accent: "bg-warning",
  },
  {
    key: "preset",
    layer: "Quick Start",
    title: "Use a Preset",
    description:
      "Skip configuration entirely. Pick SOAP, Problem-Oriented, or Brief Follow-Up and go straight to generation.",
    detail: "Preset \u2192 Ready to Use",
    accent: "bg-success",
  },
] as const;

export function ModeSelector({ onSelect }: ModeSelectorProps) {
  return (
    <div className="animate-fade-in">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">
          How do you want to create your note template?
        </h2>
        <p className="text-text-secondary text-sm leading-relaxed max-w-2xl">
          All three paths produce the same output: a{" "}
          <code className="text-accent font-mono text-xs px-1.5 py-0.5 bg-surface-raised rounded">
            NoteConfig
          </code>{" "}
          object. Everything downstream doesn't care which path you took.
        </p>
      </div>

      <div className="grid gap-4 stagger-children">
        {modes.map((mode) => (
          <button
            type="button"
            key={mode.key}
            onClick={() => onSelect(mode.key)}
            className="group text-left p-6 rounded-lg border border-border bg-surface hover:bg-surface-raised hover:border-border transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2.5 mb-2">
                  <div
                    className={`size-2 rounded-full ${mode.accent}`}
                  />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
                    {mode.layer}
                  </span>
                </div>
                <h3 className="text-base font-medium mb-1.5 group-hover:text-accent transition-colors">
                  {mode.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {mode.description}
                </p>
              </div>
              <div className="shrink-0 mt-6 px-3 py-1 rounded bg-surface-raised border border-border-subtle">
                <span className="text-[10px] font-mono text-text-muted">
                  {mode.detail}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-10 p-5 rounded-lg border border-border-subtle bg-surface/50">
        <p className="text-xs text-text-muted leading-relaxed font-mono">
          <span className="text-accent">THE ARCHITECTURE:</span> Doctor
          preferences &rarr; Config object &rarr; Dynamic Zod schema
          &rarr; LLM extraction &rarr; Code-only rendering. The schema
          layer is the key insight: different doctors = different schemas
          = different outputs, all type-safe.
        </p>
      </div>
    </div>
  );
}

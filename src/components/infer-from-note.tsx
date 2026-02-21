"use client";

import { useState } from "react";
import type { NoteConfig } from "@/lib/types";
import { SAMPLE_EXISTING_NOTES } from "@/lib/data";

interface InferFromNoteProps {
  onComplete: (config: NoteConfig) => void;
}

export function InferFromNote({ onComplete }: InferFromNoteProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inferredConfig, setInferredConfig] = useState<NoteConfig | null>(null);

  async function handleInfer() {
    if (selectedIdx === null) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/infer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          noteText: SAMPLE_EXISTING_NOTES[selectedIdx]!.text,
        }),
      });

      if (!res.ok) throw new Error("Failed to infer config");

      const { config } = await res.json();
      setInferredConfig(config);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="size-2 rounded-full bg-warning" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
            Layer 4: Schema Inference
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Infer Style from Existing Note
        </h2>
        <p className="text-sm text-text-secondary max-w-2xl">
          Select a sample doctor's note. The AI will analyze its structure and
          auto-generate a{" "}
          <code className="text-accent font-mono text-xs px-1 py-0.5 bg-surface-raised rounded">
            NoteConfig
          </code>{" "}
          that reproduces that style. Structured output generating the config
          for another structured output call.
        </p>
      </div>

      {/* Note selector */}
      {!inferredConfig && (
        <>
          <div className="grid gap-3 mb-6 stagger-children">
            {SAMPLE_EXISTING_NOTES.map((note, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={`text-left p-4 rounded-lg border transition-all duration-200 ${
                  selectedIdx === idx
                    ? "border-warning/50 bg-surface-raised"
                    : "border-border bg-surface hover:bg-surface-raised"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`size-3 rounded-full border-2 transition-colors ${
                      selectedIdx === idx
                        ? "border-warning bg-warning"
                        : "border-border"
                    }`}
                  />
                  <h3 className="text-sm font-medium">{note.name}</h3>
                </div>
                <p className="text-xs text-text-muted ml-5">
                  {note.description}
                </p>
              </button>
            ))}
          </div>

          {/* Preview */}
          {selectedIdx !== null && (
            <div className="mb-6 animate-fade-in">
              <h4 className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
                Note Preview
              </h4>
              <pre className="p-4 rounded-lg border border-border bg-bg text-xs font-mono text-text-secondary leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
                {SAMPLE_EXISTING_NOTES[selectedIdx]!.text}
              </pre>
            </div>
          )}

          <button
            type="button"
            onClick={handleInfer}
            disabled={selectedIdx === null || loading}
            className="px-6 py-2.5 bg-warning hover:bg-warning/90 disabled:opacity-40 disabled:cursor-not-allowed text-black text-sm font-medium rounded-md transition-colors flex items-center gap-2"
          >
            {loading && (
              <div className="size-3.5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            )}
            {loading ? "Analyzing note structure..." : "Analyze & Infer Config"}
          </button>

          {error && (
            <p className="mt-3 text-sm text-error">{error}</p>
          )}
        </>
      )}

      {/* Inferred config display */}
      {inferredConfig && (
        <div className="animate-fade-in">
          <div className="p-5 rounded-lg border border-warning/30 bg-surface mb-6">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <div className="size-2 rounded-full bg-warning" />
              Inferred Configuration
            </h3>

            <div className="grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-text-muted w-24 shrink-0 text-xs">Name:</span>
                <span className="font-mono text-xs">{inferredConfig.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-muted w-24 shrink-0 text-xs">Abbreviations:</span>
                <span className="font-mono text-xs">
                  {inferredConfig.globalPreferences.useAbbreviations ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-muted w-24 shrink-0 text-xs">Separator:</span>
                <span className="font-mono text-xs">
                  {inferredConfig.globalPreferences.separatorStyle}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border-subtle">
              <h4 className="text-xs text-text-muted mb-2">
                Sections ({inferredConfig.sectionOrder.length}):
              </h4>
              <div className="grid gap-1.5">
                {inferredConfig.sectionOrder.map((key) => {
                  const s = inferredConfig.sections[key];
                  if (!s) return null;
                  return (
                    <div
                      key={key}
                      className="flex items-center gap-2 text-xs font-mono"
                    >
                      <span className="text-accent">{key}</span>
                      <span className="text-text-muted">&mdash;</span>
                      <span className="text-text-secondary">
                        "{s.label}" &middot; {s.format} &middot; {s.verbosity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete(inferredConfig)}
            className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-md transition-colors"
          >
            Use this config &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

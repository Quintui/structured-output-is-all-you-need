"use client";

import { useState } from "react";
import type { NoteConfig } from "@/lib/types";
import { SAMPLE_TRANSCRIPTS } from "@/lib/data";

interface TranscriptPickerProps {
  config: NoteConfig;
  onSelect: (transcript: string) => void;
}

export function TranscriptPicker({ config, onSelect }: TranscriptPickerProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="size-2 rounded-full bg-accent" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">
            Layer 2 + 3: Extraction & Rendering
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Select a Patient Transcript
        </h2>
        <p className="text-sm text-text-secondary max-w-2xl">
          Using config:{" "}
          <span className="text-accent font-mono text-xs">
            "{config.name}"
          </span>{" "}
          with {config.sectionOrder.length} sections. The dynamic Zod schema
          will be built from this config and sent to the LLM with the
          transcript.
        </p>
      </div>

      {/* Config summary */}
      <div className="mb-6 p-4 rounded-lg border border-border-subtle bg-surface/50">
        <h4 className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
          Active Schema Shape
        </h4>
        <div className="flex gap-2 flex-wrap">
          {config.sectionOrder
            .filter((k) => config.sections[k]?.enabled)
            .map((key) => {
              const s = config.sections[key]!;
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono rounded bg-bg text-text-muted"
                >
                  <span className="text-accent">z.string()</span>
                  {key}
                </span>
              );
            })}
        </div>
      </div>

      {/* Transcript selector */}
      <div className="grid gap-3 mb-6 stagger-children">
        {SAMPLE_TRANSCRIPTS.map((t, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => setSelectedIdx(idx)}
            className={`text-left p-4 rounded-lg border transition-all duration-200 ${
              selectedIdx === idx
                ? "border-accent/50 bg-surface-raised"
                : "border-border bg-surface hover:bg-surface-raised"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <div
                className={`size-3 rounded-full border-2 transition-colors ${
                  selectedIdx === idx
                    ? "border-accent bg-accent"
                    : "border-border"
                }`}
              />
              <h3 className="text-sm font-medium">{t.name}</h3>
            </div>
            <p className="text-xs text-text-muted ml-5">{t.description}</p>
          </button>
        ))}
      </div>

      {/* Preview */}
      {selectedIdx !== null && (
        <div className="mb-6 animate-fade-in">
          <h4 className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
            Transcript Preview (first 10 lines)
          </h4>
          <pre className="p-4 rounded-lg border border-border bg-bg text-xs font-mono text-text-secondary leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
            {SAMPLE_TRANSCRIPTS[selectedIdx]!.text
              .split("\n")
              .slice(0, 10)
              .join("\n")}
            {"\n..."}
          </pre>
        </div>
      )}

      <button
        type="button"
        onClick={() =>
          selectedIdx !== null &&
          onSelect(SAMPLE_TRANSCRIPTS[selectedIdx]!.text)
        }
        disabled={selectedIdx === null}
        className="px-6 py-2.5 bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-md transition-colors"
      >
        Generate Note &rarr;
      </button>
    </div>
  );
}

"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { NoteConfig } from "@/lib/types";
import { renderNote, renderNoteAsText } from "@/lib/renderer";

interface NoteResultProps {
  config: NoteConfig;
  transcript: string;
  cachedData: Record<string, string> | null;
  onCacheData: (data: Record<string, string>) => void;
  onReset: () => void;
}

export function NoteResult({
  config,
  transcript,
  cachedData,
  onCacheData,
  onReset,
}: NoteResultProps) {
  const [noteData, setNoteData] = useState<Record<string, string> | null>(
    cachedData,
  );
  const [loading, setLoading] = useState(!cachedData);
  const [error, setError] = useState<string | null>(null);
  const [showAltRender, setShowAltRender] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, config }),
      });

      if (!res.ok) throw new Error("Failed to generate note");

      const { data } = await res.json();
      setNoteData(data);
      onCacheData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [transcript, config, onCacheData]);

  // Auto-generate on mount if no cached data
  const hasGenerated = useRef(false);
  useEffect(() => {
    if (!cachedData && !hasGenerated.current) {
      hasGenerated.current = true;
      generate();
    }
  }, [cachedData, generate]);

  const altConfig: NoteConfig = {
    ...config,
    name: `${config.name} (Alternate Rendering)`,
    globalPreferences: {
      useAbbreviations: !config.globalPreferences.useAbbreviations,
      includeTimestamps: !config.globalPreferences.includeTimestamps,
      separatorStyle:
        config.globalPreferences.separatorStyle === "headers"
          ? "minimal"
          : config.globalPreferences.separatorStyle === "minimal"
            ? "lines"
            : "headers",
    },
  };

  const activeConfig = showAltRender ? altConfig : config;
  const rendered = noteData ? renderNote(noteData, activeConfig) : null;

  async function handleCopy() {
    if (!noteData) return;
    const text = renderNoteAsText(noteData, activeConfig);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // Loading state
  if (loading) {
    return (
      <div className="animate-fade-in flex flex-col items-center justify-center py-20">
        <div className="relative mb-6">
          <div className="size-12 rounded-full border-2 border-border" />
          <div className="absolute inset-0 size-12 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        </div>
        <h3 className="text-sm font-medium mb-1">Generating clinical note...</h3>
        <p className="text-xs text-text-muted max-w-sm text-center">
          Building dynamic Zod schema from your config, sending it with the
          transcript to the LLM via{" "}
          <code className="text-accent font-mono">generateObject()</code>
        </p>
        <div className="mt-6 flex gap-2">
          {config.sectionOrder
            .filter((k) => config.sections[k]?.enabled)
            .map((key, i) => (
              <div
                key={key}
                className="px-2 py-0.5 text-[10px] font-mono rounded bg-surface-raised text-text-muted animate-pulse-glow"
                style={{ animationDelay: `${i * 200}ms` }}
              >
                {key}
              </div>
            ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="animate-fade-in">
        <div className="p-6 rounded-lg border border-error/30 bg-error/5">
          <h3 className="text-sm font-medium text-error mb-1">
            Generation Failed
          </h3>
          <p className="text-xs text-text-secondary mb-4">{error}</p>
          <button
            type="button"
            onClick={generate}
            className="px-4 py-2 text-xs bg-surface border border-border rounded-md hover:bg-surface-raised transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!noteData || !rendered) return null;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-1">
            {rendered.name}
          </h2>
          {rendered.timestamp && (
            <p className="text-xs text-text-muted">
              Generated: {rendered.timestamp}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs border border-border rounded-md hover:bg-surface-raised transition-colors"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-1.5 text-xs border border-border rounded-md hover:bg-surface-raised transition-colors"
          >
            Start Over
          </button>
        </div>
      </div>

      {/* Rendered note */}
      <div className="rounded-lg border border-border bg-surface overflow-hidden mb-6">
        <div className="stagger-children">
          {rendered.sections.map((section, idx) => (
            <div
              key={section.label}
              className={`p-5 ${idx > 0 ? "border-t border-border-subtle" : ""}`}
            >
              {section.separatorStyle === "headers" && (
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">
                  --- {section.label.toUpperCase()} ---
                </h3>
              )}
              {section.separatorStyle === "lines" && (
                <>
                  {idx > 0 && (
                    <div className="h-px bg-border-subtle mb-3" />
                  )}
                  <h3 className="text-xs font-medium text-text-secondary mb-2">
                    {section.label}
                  </h3>
                </>
              )}
              {section.separatorStyle === "minimal" && (
                <h3 className="text-xs font-medium text-text-secondary mb-2">
                  {section.label}:
                </h3>
              )}
              <div className="text-sm text-text leading-relaxed whitespace-pre-wrap font-[inherit]">
                {section.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Split demo toggle */}
      <div className="p-4 rounded-lg border border-border-subtle bg-surface/50 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-medium mb-0.5">
              The Extraction / Rendering Split
            </h4>
            <p className="text-[10px] text-text-muted">
              Toggle to re-render the same extracted data with different display
              settings. No second LLM call.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAltRender(!showAltRender)}
            className={`relative w-10 h-5 rounded-full transition-colors ${
              showAltRender ? "bg-accent" : "bg-surface-raised border border-border"
            }`}
          >
            <div
              className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform ${
                showAltRender ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {showAltRender && (
          <div className="mt-3 pt-3 border-t border-border-subtle text-[10px] font-mono text-text-muted animate-fade-in">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <span className="text-text-secondary">Abbreviations:</span>{" "}
                {config.globalPreferences.useAbbreviations ? "Yes" : "No"}{" "}
                &rarr;{" "}
                <span className="text-accent">
                  {altConfig.globalPreferences.useAbbreviations ? "Yes" : "No"}
                </span>
              </div>
              <div>
                <span className="text-text-secondary">Timestamps:</span>{" "}
                {config.globalPreferences.includeTimestamps ? "Yes" : "No"}{" "}
                &rarr;{" "}
                <span className="text-accent">
                  {altConfig.globalPreferences.includeTimestamps ? "Yes" : "No"}
                </span>
              </div>
              <div>
                <span className="text-text-secondary">Separator:</span>{" "}
                {config.globalPreferences.separatorStyle} &rarr;{" "}
                <span className="text-accent">
                  {altConfig.globalPreferences.separatorStyle}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Raw JSON toggle */}
      <div className="p-4 rounded-lg border border-border-subtle bg-surface/50">
        <button
          type="button"
          onClick={() => setShowRawJson(!showRawJson)}
          className="flex items-center justify-between w-full"
        >
          <div className="text-left">
            <h4 className="text-xs font-medium mb-0.5">Raw LLM Output</h4>
            <p className="text-[10px] text-text-muted">
              The structured JSON the LLM actually returned — pure data, no
              formatting.
            </p>
          </div>
          <span className="text-xs text-text-muted">
            {showRawJson ? "\u25B2" : "\u25BC"}
          </span>
        </button>

        {showRawJson && (
          <pre className="mt-3 pt-3 border-t border-border-subtle text-xs font-mono text-text-secondary leading-relaxed overflow-x-auto animate-fade-in">
            {JSON.stringify(noteData, null, 2)}
          </pre>
        )}
      </div>

      {/* Architecture recap */}
      <div className="mt-8 p-5 rounded-lg border border-border-subtle bg-surface/30">
        <h4 className="text-xs font-medium text-accent mb-3 uppercase tracking-wider">
          What Just Happened
        </h4>
        <div className="grid gap-2 text-xs text-text-muted font-mono">
          <div className="flex gap-2">
            <span className="text-text-secondary shrink-0">1.</span>
            <span>
              <strong className="text-text-secondary">Config</strong> &rarr;
              Your preferences became a NoteConfig object
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-text-secondary shrink-0">2.</span>
            <span>
              <strong className="text-text-secondary">Schema</strong> &rarr;
              Config was turned into a dynamic Zod schema with .describe()
              instructions
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-text-secondary shrink-0">3.</span>
            <span>
              <strong className="text-text-secondary">Extraction</strong> &rarr;
              LLM got schema + transcript, returned structured JSON
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-text-secondary shrink-0">4.</span>
            <span>
              <strong className="text-text-secondary">Rendering</strong> &rarr;
              Code formatted the data for display (no LLM needed)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

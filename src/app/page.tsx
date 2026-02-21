"use client";

import { useState } from "react";
import type { NoteConfig, WizardStep } from "@/lib/types";
import { ModeSelector } from "@/components/mode-selector";
import { FormBuilder } from "@/components/form-builder";
import { PresetPicker } from "@/components/preset-picker";
import { InferFromNote } from "@/components/infer-from-note";
import { TranscriptPicker } from "@/components/transcript-picker";
import { NoteResult } from "@/components/note-result";

export default function Home() {
  const [step, setStep] = useState<WizardStep>("mode");
  const [config, setConfig] = useState<NoteConfig | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [noteData, setNoteData] = useState<Record<string, string> | null>(
    null,
  );

  function handleConfigReady(c: NoteConfig) {
    setConfig(c);
    setStep("transcript");
  }

  function handleTranscriptSelected(t: string) {
    setTranscript(t);
    setStep("result");
  }

  function handleReset() {
    setStep("mode");
    setConfig(null);
    setTranscript(null);
    setNoteData(null);
  }

  function handleBack() {
    switch (step) {
      case "build":
      case "preset":
      case "infer":
        setStep("mode");
        break;
      case "transcript":
        // Go back to whichever config step we came from
        setStep("mode");
        setConfig(null);
        break;
      case "result":
        setStep("transcript");
        setNoteData(null);
        break;
    }
  }

  const stepLabels: Record<WizardStep, string> = {
    mode: "Choose Method",
    build: "Build Config",
    preset: "Pick Preset",
    infer: "Infer Style",
    transcript: "Select Transcript",
    result: "Generated Note",
  };

  const stepOrder: WizardStep[] = [
    "mode",
    step === "build" ? "build" : step === "preset" ? "preset" : step === "infer" ? "infer" : "build",
    "transcript",
    "result",
  ];

  const currentIdx = stepOrder.indexOf(step);

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Header */}
      <header className="border-b border-border-subtle px-6 py-4">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-md bg-accent/20 flex items-center justify-center">
              <div className="size-3 rounded-full bg-accent" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-text">
                Everything is Structured Output
              </h1>
              <p className="text-xs text-text-muted">
                Controlled customization through layered schemas
              </p>
            </div>
          </div>

          {step !== "mode" && (
            <button
              onClick={handleReset}
              className="text-xs text-text-muted hover:text-text transition-colors"
            >
              Start over
            </button>
          )}
        </div>
      </header>

      {/* Step indicator */}
      <div className="border-b border-border-subtle px-6 py-3">
        <div className="mx-auto max-w-5xl flex items-center gap-2">
          {["Choose Method", "Configure", "Transcript", "Result"].map(
            (label, idx) => {
              const isActive = idx === currentIdx;
              const isDone = idx < currentIdx;
              return (
                <div key={label} className="flex items-center gap-2">
                  {idx > 0 && (
                    <div
                      className={`w-8 h-px ${isDone ? "bg-accent" : "bg-border"}`}
                    />
                  )}
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`size-5 rounded-full text-[10px] font-mono flex items-center justify-center ${
                        isActive
                          ? "bg-accent text-white"
                          : isDone
                            ? "bg-accent/20 text-accent"
                            : "bg-surface-raised text-text-muted"
                      }`}
                    >
                      {isDone ? "\u2713" : idx + 1}
                    </div>
                    <span
                      className={`text-xs ${isActive ? "text-text font-medium" : "text-text-muted"}`}
                    >
                      {label}
                    </span>
                  </div>
                </div>
              );
            },
          )}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 px-6 py-8">
        <div className="mx-auto max-w-5xl">
          {step !== "mode" && step !== "result" && (
            <button
              onClick={handleBack}
              className="mb-6 flex items-center gap-1.5 text-xs text-text-muted hover:text-text transition-colors"
            >
              <span>&larr;</span> Back
            </button>
          )}

          {step === "mode" && (
            <ModeSelector
              onSelect={(mode) => setStep(mode as WizardStep)}
            />
          )}

          {step === "build" && (
            <FormBuilder onComplete={handleConfigReady} />
          )}

          {step === "preset" && (
            <PresetPicker onSelect={handleConfigReady} />
          )}

          {step === "infer" && (
            <InferFromNote onComplete={handleConfigReady} />
          )}

          {step === "transcript" && config && (
            <TranscriptPicker
              config={config}
              onSelect={handleTranscriptSelected}
            />
          )}

          {step === "result" && config && transcript && (
            <NoteResult
              config={config}
              transcript={transcript}
              cachedData={noteData}
              onCacheData={setNoteData}
              onReset={handleReset}
            />
          )}
        </div>
      </main>
    </div>
  );
}

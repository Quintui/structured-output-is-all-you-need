/**
 * Core types - identical to CLI version.
 */

export type SectionFormat = "bullets" | "prose" | "numbered";
export type Verbosity = "brief" | "standard" | "detailed";

export interface SectionConfig {
  key: string;
  label: string;
  format: SectionFormat;
  verbosity: Verbosity;
  enabled: boolean;
  description: string;
  customInstructions?: string;
}

export interface NoteConfig {
  name: string;
  sectionOrder: string[];
  sections: Record<string, SectionConfig>;
  globalPreferences: {
    useAbbreviations: boolean;
    includeTimestamps: boolean;
    separatorStyle: "lines" | "headers" | "minimal";
  };
}

/** Wizard step identifiers */
export type WizardStep =
  | "mode"
  | "build"
  | "preset"
  | "infer"
  | "transcript"
  | "result";

import { z } from "zod";

export type RiskLevel = "SCAM_LIKELY" | "SUSPICIOUS" | "NO_CLEAR_SIGNS";

export type ChannelType = "call" | "video_call" | "whatsapp" | "sms" | "email" | "other";

export type ScamStageId =
  | "contact"
  | "fake_authority"
  | "accusation"
  | "isolation"
  | "fake_proof"
  | "money_demand";

export interface RedFlag {
  category: string;
  explanation: string;
  matchedPhrase?: string;
}

export interface StageInfo {
  id: ScamStageId;
  label: string;
  detected: boolean;
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  riskScore: number; // 0-100
  headline: string;
  explanation: string;
  redFlags: RedFlag[];
  stages: StageInfo[];
  nextMovePrediction: string | null;
  source: "hybrid" | "rules_only";
  redactedCount: number;
}

export const GeminiResponseSchema = z.object({
  riskLevel: z.enum(["SCAM_LIKELY", "SUSPICIOUS", "NO_CLEAR_SIGNS"]),
  riskScore: z.number().min(0).max(100),
  headline: z.string(),
  explanation: z.string(),
  redFlags: z.array(
    z.object({
      category: z.string(),
      explanation: z.string(),
      matchedPhrase: z.string().optional(),
    })
  ),
  detectedStages: z
    .array(
      z.enum([
        "contact",
        "fake_authority",
        "accusation",
        "isolation",
        "fake_proof",
        "money_demand",
      ])
    )
    .optional(),
  nextMovePrediction: z.string().nullable().optional(),
});

export type GeminiResponse = z.infer<typeof GeminiResponseSchema>;

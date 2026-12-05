import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { redactPII } from "@/lib/redact";
import { ALL_STAGES, predictNextMove, runRuleEngine } from "@/lib/rules";
import { analyzeWithGemini } from "@/lib/gemini";
import { AnalysisResult, ScamStageId } from "@/lib/types";

const RequestSchema = z.object({
  text: z.string().max(4000).optional().default(""),
  channel: z
    .enum(["call", "video_call", "whatsapp", "sms", "email", "other"])
    .optional()
    .default("other"),
  imageBase64: z.string().optional(),
  imageMimeType: z.string().optional(),
  clientRedactedCount: z.number().optional().default(0),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request. Please check your input." },
        { status: 400 }
      );
    }

    const { text, channel, imageBase64, imageMimeType, clientRedactedCount } = parsed.data;
    if (!text.trim() && !imageBase64) {
      return NextResponse.json(
        { error: "Please enter what the caller said or upload a screenshot." },
        { status: 400 }
      );
    }

    // Defense-in-depth server-side PII redaction
    const { redactedText, count: serverCount } = redactPII(text);
    const totalRedacted = Math.max(clientRedactedCount, serverCount);

    // 1. Fast rule engine baseline
    const ruleResult = runRuleEngine(redactedText, totalRedacted);

    // 2. Try Gemini AI (with 8s timeout)
    try {
      const geminiPromise = analyzeWithGemini(
        redactedText,
        channel,
        imageBase64,
        imageMimeType
      );
      const timeoutPromise = new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), 8000)
      );
      const aiResult = await Promise.race([geminiPromise, timeoutPromise]);

      if (aiResult) {
        const combinedScore = Math.max(ruleResult.riskScore, aiResult.riskScore);
        const riskLevel =
          combinedScore >= 55
            ? "SCAM_LIKELY"
            : combinedScore >= 25
              ? "SUSPICIOUS"
              : aiResult.riskLevel;

        const stageSet = new Set<ScamStageId>(
          ruleResult.stages.filter((s) => s.detected).map((s) => s.id)
        );
        aiResult.detectedStages?.forEach((s) => stageSet.add(s));

        const merged: AnalysisResult = {
          riskLevel,
          riskScore: combinedScore,
          headline: aiResult.headline || ruleResult.headline,
          explanation: aiResult.explanation || ruleResult.explanation,
          redFlags:
            aiResult.redFlags.length > 0 ? aiResult.redFlags : ruleResult.redFlags,
          stages: ALL_STAGES.map((s) => ({
            id: s.id,
            label: s.label,
            detected: stageSet.has(s.id),
          })),
          nextMovePrediction:
            aiResult.nextMovePrediction ?? predictNextMove(stageSet),
          source: "hybrid",
          redactedCount: totalRedacted,
        };

        return NextResponse.json(merged);
      }
    } catch {
      // Fall back to rules_only silently
    }

    return NextResponse.json(ruleResult);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. If in doubt, hang up and call 1930." },
      { status: 500 }
    );
  }
}

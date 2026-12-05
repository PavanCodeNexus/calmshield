import { GoogleGenAI } from "@google/genai";
import { GeminiResponse, GeminiResponseSchema } from "./types";

const SYSTEM_PROMPT = `You are CalmShield, an anti-scam AI helping scared, non-tech-savvy people in India spot "Digital Arrest" and fake Police/CBI/Customs/TRAI scams.

Rules:
1. Respond ONLY with valid JSON matching the schema.
2. Write in simple, calm, Class-5 English.
3. Never use the word "safe" or "guaranteed". Use "NO_CLEAR_SIGNS" if no scam is detected.
4. Remember: "Digital arrest" does not exist in Indian law. Real police/CBI never arrest over video call, never demand secrecy from family, and never ask for money to a "safe/verification account".
5. If an image is provided, inspect it for fake CBI/Police/Supreme Court/RBI seals, grammatical errors, threats of arrest, or UPI/bank transfer demands.

JSON schema:
{
  "riskLevel": "SCAM_LIKELY" | "SUSPICIOUS" | "NO_CLEAR_SIGNS",
  "riskScore": number (0-100),
  "headline": string (short 1-line summary),
  "explanation": string (2-3 calm sentences),
  "redFlags": [{ "category": string, "explanation": string, "matchedPhrase": string }],
  "detectedStages": ["contact" | "fake_authority" | "accusation" | "isolation" | "fake_proof" | "money_demand"],
  "nextMovePrediction": string | null
}`;

export async function analyzeWithGemini(
  redactedText: string,
  channel: string,
  imageBase64?: string,
  imageMimeType?: string
): Promise<GeminiResponse | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const ai = new GoogleGenAI({ apiKey });

  const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> = [
    {
      text: `Channel: ${channel}\nMessage/Transcript:\n${redactedText || "(See attached screenshot)"}`,
    },
  ];

  if (imageBase64 && imageMimeType) {
    parts.push({
      inlineData: {
        data: imageBase64,
        mimeType: imageMimeType,
      },
    });
  }

  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts }],
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      temperature: 0.2,
    },
  });

  const raw = response.text;
  if (!raw) return null;

  const parsed = JSON.parse(raw);
  return GeminiResponseSchema.parse(parsed);
}

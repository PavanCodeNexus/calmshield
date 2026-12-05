import { AnalysisResult, RedFlag, RiskLevel, ScamStageId, StageInfo } from "./types";

interface RulePattern {
  id: string;
  stage: ScamStageId;
  category: string;
  weight: number;
  explanation: string;
  patterns: RegExp[];
}

const RULES: RulePattern[] = [
  {
    id: "digital_arrest",
    stage: "accusation",
    category: "Digital Arrest Claim",
    weight: 45,
    explanation:
      '"Digital arrest" does not exist in Indian law. Real police or CBI never arrest anyone over a phone or video call.',
    patterns: [
      /\bdigital\s*arrest\b/i,
      /\bunder\s*arrest\b/i,
      /\bhouse\s*arrest\b/i,
      /\barrest\s*warrant\b/i,
      /\bnon[-\s]?bailable\s*warrant\b/i,
    ],
  },
  {
    id: "fake_authority",
    stage: "fake_authority",
    category: "Fake Police / CBI / Govt Authority",
    weight: 25,
    explanation:
      "Scammers impersonate CBI, Police, Narcotics (NCB), Customs, ED, RBI, or TRAI to scare you into obeying.",
    patterns: [
      /\b(cbi|central bureau of investigation)\b/i,
      /\b(ncb|narcotics|crime\s*branch|cyber\s*cell|cyber\s*police)\b/i,
      /\b(enforcement\s*directorate|ed\s*officer|supreme\s*court|high\s*court)\b/i,
      /\b(trai|customs\s*department|mumbai\s*police|delhi\s*police)\b/i,
    ],
  },
  {
    id: "isolation_secrecy",
    stage: "isolation",
    category: "Isolation & Secrecy Pressure",
    weight: 30,
    explanation:
      "Real officers never forbid you from talking to your family or force you to stay on a continuous video call.",
    patterns: [
      /\b(do\s*not|don't|never)\s*(tell|inform|call|contact)\s*(anyone|family|relatives|friends|police)\b/i,
      /\bkeep\s*(this|it)\s*(secret|confidential)\b/i,
      /\b(stay|remain)\s*(on|in)\s*(the\s*)?(video\s*call|skype|whatsapp\s*video|call|line)\b/i,
      /\bdo\s*not\s*(hang\s*up|disconnect|cut\s*the\s*call)\b/i,
      /\bunder\s*surveillance\b/i,
    ],
  },
  {
    id: "money_demand",
    stage: "money_demand",
    category: "Money / Safe Account Demand",
    weight: 35,
    explanation:
      'No government agency ever asks you to transfer money to a "safe account" or "RBI verification account" to clear your name.',
    patterns: [
      /\b(safe|verification|escrow|clearance|rbi)\s*account\b/i,
      /\btransfer\s*(money|funds|amount|rs\.?|₹)\b/i,
      /\b(security\s*deposit|bail\s*amount|fine|penalty)\b/i,
      /\b(upi|rtgs|neft|imps)\s*(now|immediately|urgently)\b/i,
    ],
  },
  {
    id: "parcel_drugs_aadhaar",
    stage: "contact",
    category: "Fake Parcel / SIM / Aadhaar Accusation",
    weight: 25,
    explanation:
      "A classic scam opening: claiming a parcel with drugs/passports or an illegal SIM card was found in your name.",
    patterns: [
      /\b(fedex|dhl|bluedart|courier|parcel)\b/i,
      /\b(drugs|mdma|ecstasy|cocaine|fake\s*passport|illegal\s*sim)\b/i,
      /\baadhaar\s*(card|number)?\s*(is\s*)?(misused|linked|blocked)\b/i,
      /\bmoney\s*laundering\b/i,
    ],
  },
  {
    id: "fake_proof",
    stage: "fake_proof",
    category: "Fake Warrant / FIR / ID",
    weight: 20,
    explanation:
      "Scammers send fake FIRs, court orders, or police IDs on WhatsApp to look official.",
    patterns: [
      /\b(fir\s*copy|fir\s*number|warrant\s*copy|court\s*order|summon)\b/i,
      /\b(badge\s*number|officer\s*id|seizure\s*memo)\b/i,
    ],
  },
  {
    id: "urgency",
    stage: "accusation",
    category: "Extreme Urgency / Threat",
    weight: 15,
    explanation:
      "Creating panic with short deadlines ('within 1 hour', 'immediate arrest') stops you from thinking clearly.",
    patterns: [
      /\b(within\s*\d+\s*(hour|hours|min|minutes)|immediately|right\s*now)\b/i,
      /\b(bank\s*account\s*will\s*be\s*frozen|accounts\s*frozen|jail)\b/i,
    ],
  },
];

export const ALL_STAGES: Array<{ id: ScamStageId; label: string }> = [
  { id: "contact", label: "1. Contact (Parcel / SIM / Aadhaar)" },
  { id: "fake_authority", label: "2. Fake Authority (Police / CBI / Customs)" },
  { id: "accusation", label: "3. Accusation & Panic" },
  { id: "isolation", label: "4. Isolation (Stay on Video / Tell No One)" },
  { id: "fake_proof", label: "5. Fake Proof (Warrant / FIR / ID)" },
  { id: "money_demand", label: "6. Money Demand (Safe Account)" },
];

export function predictNextMove(detectedStages: Set<ScamStageId>): string | null {
  if (detectedStages.size < 2) return null;
  if (!detectedStages.has("money_demand")) {
    return 'They will probably ask you to transfer money to a "safe" or "verification" account next. Hang up now.';
  }
  return "They are trying to make you pay right now. Hang up immediately and do not share any OTP or UPI PIN.";
}

export function runRuleEngine(text: string, redactedCount = 0): AnalysisResult {
  const redFlags: RedFlag[] = [];
  const detectedStages = new Set<ScamStageId>();
  let totalScore = 0;

  for (const rule of RULES) {
    for (const regex of rule.patterns) {
      const match = text.match(regex);
      if (match) {
        totalScore += rule.weight;
        detectedStages.add(rule.stage);
        redFlags.push({
          category: rule.category,
          explanation: rule.explanation,
          matchedPhrase: match[0],
        });
        break; // count each rule category once
      }
    }
  }

  const riskScore = Math.min(100, totalScore);
  let riskLevel: RiskLevel = "NO_CLEAR_SIGNS";
  let headline = "No clear digital arrest scam signs found";
  let explanation =
    "We did not see common digital arrest phrases here. Still, never share OTPs, PINs, or transfer money to strangers.";

  if (riskScore >= 55) {
    riskLevel = "SCAM_LIKELY";
    headline = "SCAM LIKELY — This matches a Digital Arrest scam";
    explanation =
      "Real Indian Police, CBI, or Customs never arrest anyone on a video call and never ask you to pay money to clear your name. Hang up immediately.";
  } else if (riskScore >= 25) {
    riskLevel = "SUSPICIOUS";
    headline = "SUSPICIOUS — Be very careful";
    explanation =
      "This message uses pressure or authority tactics often seen in scams. Do not share personal details or money until you verify independently.";
  }

  const stages: StageInfo[] = ALL_STAGES.map((s) => ({
    id: s.id,
    label: s.label,
    detected: detectedStages.has(s.id),
  }));

  return {
    riskLevel,
    riskScore,
    headline,
    explanation,
    redFlags,
    stages,
    nextMovePrediction: predictNextMove(detectedStages),
    source: "rules_only",
    redactedCount,
  };
}

export function scoreRealityCheck(answers: boolean[]): AnalysisResult {
  // Questions:
  // 0: Said you are under arrest / investigated
  // 1: Asked to stay on call/video and not disconnect
  // 2: Told you not to tell anyone
  // 3: Asked to transfer money or share OTP/PIN/Aadhaar
  // 4: Claimed to be police / CBI / customs / TRAI / court
  // 5: Said it is urgent
  const yesCount = answers.filter(Boolean).length;
  const criticalHit = answers[0] || answers[1] || answers[3];
  const detectedStages = new Set<ScamStageId>();
  const redFlags: RedFlag[] = [];

  if (answers[4]) {
    detectedStages.add("fake_authority");
    redFlags.push({
      category: "Fake Authority",
      explanation: "Scammers pretend to be Police, CBI, Customs, or TRAI.",
    });
  }
  if (answers[0]) {
    detectedStages.add("accusation");
    redFlags.push({
      category: "Digital Arrest Claim",
      explanation: '"Digital arrest" does not exist in Indian law.',
    });
  }
  if (answers[1] || answers[2]) {
    detectedStages.add("isolation");
    redFlags.push({
      category: "Isolation & Secrecy",
      explanation: "Real officers never forbid you from talking to your family.",
    });
  }
  if (answers[3]) {
    detectedStages.add("money_demand");
    redFlags.push({
      category: "Money / OTP Demand",
      explanation: "No real agency asks for money to 'verify' your innocence.",
    });
  }

  const riskScore = Math.min(100, yesCount * 20 + (criticalHit ? 15 : 0));
  let riskLevel: RiskLevel = "NO_CLEAR_SIGNS";
  let headline = "No clear digital arrest signs";
  let explanation =
    "Based on your answers, this does not look like a classic digital arrest call. Stay alert and never share OTPs or PINs.";

  if ((yesCount >= 2 && criticalHit) || yesCount >= 3) {
    riskLevel = "SCAM_LIKELY";
    headline = "SCAM LIKELY — Hang up right now";
    explanation =
      "Your answers match a Digital Arrest scam. Police and CBI never conduct arrests over video calls or ask for money.";
  } else if (yesCount >= 1) {
    riskLevel = "SUSPICIOUS";
    headline = "SUSPICIOUS — Verify before doing anything";
    explanation =
      "Some of these signs are used by scammers. Hang up and call a family member or 1930 to double-check.";
  }

  return {
    riskLevel,
    riskScore,
    headline,
    explanation,
    redFlags,
    stages: ALL_STAGES.map((s) => ({
      id: s.id,
      label: s.label,
      detected: detectedStages.has(s.id),
    })),
    nextMovePrediction: predictNextMove(detectedStages),
    source: "rules_only",
    redactedCount: 0,
  };
}

export const DEMO_SCENARIOS = [
  {
    id: "cbi_arrest",
    label: "Try: Fake CBI Digital Arrest",
    channel: "video_call" as const,
    text: "This is Inspector Sharma from CBI Mumbai. Your Aadhaar 1234 5678 9012 is linked to a money laundering case. You are under digital arrest. Do not hang up the video call and do not tell anyone in your family. Transfer Rs 50,000 to our RBI verification account within 1 hour or we will send local police.",
  },
  {
    id: "customs_parcel",
    label: "Try: Fake Customs Parcel Scam",
    channel: "call" as const,
    text: "Calling from FedEx and Customs Department. A parcel in your name containing drugs and fake passports was seized. Stay on the line for a Skype statement with Narcotics officer. Keep this confidential.",
  },
  {
    id: "safe_bank",
    label: "Try: Normal Bank SMS",
    channel: "sms" as const,
    text: "Dear Customer, your A/c XX1234 is credited with Rs 2,500.00 on 05-12-2026. Available balance is Rs 14,200.00. If not done by you, call your bank branch.",
  },
];

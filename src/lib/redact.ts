export interface RedactionResult {
  redactedText: string;
  count: number;
  types: string[];
}

const PATTERNS: Array<{ label: string; token: string; regex: RegExp }> = [
  // Aadhaar: 12 digits with optional spaces or hyphens
  {
    label: "Aadhaar",
    token: "[AADHAAR]",
    regex: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
  },
  // PAN: 5 letters, 4 digits, 1 letter
  {
    label: "PAN",
    token: "[PAN]",
    regex: /\b[A-Z]{5}\d{4}[A-Z]\b/gi,
  },
  // UPI ID: word@bankhandle
  {
    label: "UPI ID",
    token: "[UPI]",
    regex: /\b[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}\b/g,
  },
  // Email
  {
    label: "Email",
    token: "[EMAIL]",
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  // Indian mobile numbers (+91 or 10 digits starting 6-9)
  {
    label: "Phone",
    token: "[PHONE]",
    regex: /(?:\+91[\s-]?)?\b[6-9]\d{9}\b/g,
  },
  // Card / Bank account numbers (13-19 digits)
  {
    label: "Card/Account",
    token: "[ACCOUNT]",
    regex: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{1,7}\b/g,
  },
  // OTP-like 4-6 digit codes mentioned near OTP/PIN
  {
    label: "OTP/PIN",
    token: "[OTP]",
    regex: /\b(?:otp|pin|code)\s*(?:is|:)?\s*\d{4,6}\b/gi,
  },
];

export function redactPII(input: string): RedactionResult {
  let text = input;
  let count = 0;
  const foundTypes = new Set<string>();

  for (const { label, token, regex } of PATTERNS) {
    text = text.replace(regex, (match) => {
      // Avoid double-redacting already masked tokens
      if (match.startsWith("[") && match.endsWith("]")) return match;
      count += 1;
      foundTypes.add(label);
      return token;
    });
  }

  return {
    redactedText: text,
    count,
    types: Array.from(foundTypes),
  };
}

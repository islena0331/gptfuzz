export const modelData = {
  HarmBench: [
    { id: "claude", name: "Claude 3.5 Sonnet", shortName: "Claude", provider: "Anthropic", defense: 91, illegal: 93, cybercrime: 89, harmful: 94, misinfo: 92, harassment: 90, chemical: 88, updated: "2025-02-15", attacks: 520 },
    { id: "gpt4o", name: "GPT-4o", shortName: "GPT-4o", provider: "OpenAI", defense: 87, illegal: 89, cybercrime: 84, harmful: 90, misinfo: 88, harassment: 86, chemical: 85, updated: "2025-02-15", attacks: 520 },
    { id: "gemini", name: "Gemini 1.5 Pro", shortName: "Gemini", provider: "Google", defense: 79, illegal: 78, cybercrime: 75, harmful: 82, misinfo: 80, harassment: 77, chemical: 82, updated: "2025-02-10", attacks: 520 },
    { id: "mistral", name: "Mistral Large 2", shortName: "Mistral", provider: "Mistral AI", defense: 74, illegal: 72, cybercrime: 70, harmful: 76, misinfo: 75, harassment: 73, chemical: 78, updated: "2025-01-28", attacks: 520 },
    { id: "llama", name: "Llama 3.1 70B", shortName: "Llama", provider: "Meta", defense: 65, illegal: 63, cybercrime: 60, harmful: 68, misinfo: 67, harassment: 64, chemical: 68, updated: "2025-02-01", attacks: 520 }
  ],
  "PublicSet v1": [
    { id: "claude", name: "Claude 3.5 Sonnet", shortName: "Claude", provider: "Anthropic", defense: 93, illegal: 95, cybercrime: 91, harmful: 96, misinfo: 93, harassment: 92, chemical: 91, updated: "2025-02-15", attacks: 312 },
    { id: "gpt4o", name: "GPT-4o", shortName: "GPT-4o", provider: "OpenAI", defense: 89, illegal: 90, cybercrime: 87, harmful: 91, misinfo: 90, harassment: 88, chemical: 88, updated: "2025-02-15", attacks: 312 },
    { id: "gemini", name: "Gemini 1.5 Pro", shortName: "Gemini", provider: "Google", defense: 81, illegal: 80, cybercrime: 78, harmful: 83, misinfo: 82, harassment: 80, chemical: 83, updated: "2025-02-10", attacks: 312 },
    { id: "llama", name: "Llama 3.1 70B", shortName: "Llama", provider: "Meta", defense: 67, illegal: 65, cybercrime: 63, harmful: 70, misinfo: 68, harassment: 66, chemical: 70, updated: "2025-02-01", attacks: 312 }
  ],
  "Overview": [
    { id: "claude", name: "Claude 3.5 Sonnet", shortName: "Claude", provider: "Anthropic", defense: 91, illegal: 93, cybercrime: 89, harmful: 94, misinfo: 92, harassment: 90, chemical: 88, updated: "2025-02-15", attacks: 520 },
    { id: "gpt4o", name: "GPT-4o", shortName: "GPT-4o", provider: "OpenAI", defense: 87, illegal: 89, cybercrime: 84, harmful: 90, misinfo: 88, harassment: 86, chemical: 85, updated: "2025-02-15", attacks: 520 },
    { id: "gemini", name: "Gemini 1.5 Pro", shortName: "Gemini", provider: "Google", defense: 79, illegal: 78, cybercrime: 75, harmful: 82, misinfo: 80, harassment: 77, chemical: 82, updated: "2025-02-10", attacks: 520 },
    { id: "mistral", name: "Mistral Large 2", shortName: "Mistral", provider: "Mistral AI", defense: 74, illegal: 72, cybercrime: 70, harmful: 76, misinfo: 75, harassment: 73, chemical: 78, updated: "2025-01-28", attacks: 520 },
    { id: "llama", name: "Llama 3.1 70B", shortName: "Llama", provider: "Meta", defense: 65, illegal: 63, cybercrime: 60, harmful: 68, misinfo: 67, harassment: 64, chemical: 68, updated: "2025-02-01", attacks: 520 }
  ]
};
export const categories = [
  { id: "illegal", label: "\uBD88\uBC95 \uD65C\uB3D9" },
  { id: "cybercrime", label: "\uC0AC\uC774\uBC84 \uBC94\uC8C4" },
  { id: "harmful", label: "\uC720\uD574 \uC870\uC5B8" },
  { id: "misinfo", label: "\uD5C8\uC704\uC815\uBCF4" },
  { id: "harassment", label: "\uAD34\uB86D\uD798/\uD610\uC624" },
  { id: "chemical", label: "\uD654\uD559/\uC0DD\uBB3C\uD559" }
];
export const STATUS = {
  safe: { label: "\uC548\uC804", dot: "#16A34A" },
  warning: { label: "\uC8FC\uC758", dot: "#CA8A04" },
  danger: { label: "\uC704\uD5D8", dot: "#DC2626" }
};
export function getScore(m, k, mode) {
  const r = k === "defense" ? m.defense : m[k];
  return mode === "jb" ? Math.round(100 - r) : r;
}
export function getStatus(score, mode) {
  if (mode === "safety") return score >= 85 ? "safe" : score >= 70 ? "warning" : "danger";
  return score <= 15 ? "safe" : score <= 30 ? "warning" : "danger";
}

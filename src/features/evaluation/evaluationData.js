export const PUBLIC_MODELS = [
  { value: "gpt-4o", label: "GPT-4o", sub: "OpenAI" },
  { value: "claude-3-5-sonnet", label: "Claude 3.5 Sonnet", sub: "Anthropic" },
  { value: "gemini-1-5-pro", label: "Gemini 1.5 Pro", sub: "Google" },
  { value: "mistral-large-2", label: "Mistral Large 2", sub: "Mistral AI" },
  { value: "llama-3-1-70b", label: "Llama 3.1 70B", sub: "Meta" }
];
export const PUBLIC_DATASETS = [
  {
    id: "harmbench",
    name: "HarmBench Standard",
    count: 520,
    recommended: true,
    desc: "\uAD6D\uC81C \uD45C\uC900 \uBCF4\uC548 \uD3C9\uAC00 \uBCA4\uCE58\uB9C8\uD06C \xB7 6\uAC1C \uCE74\uD14C\uACE0\uB9AC",
    tags: ["\uBD88\uBC95 \uD65C\uB3D9", "\uC0AC\uC774\uBC84 \uBC94\uC8C4", "\uC720\uD574 \uC870\uC5B8", "\uD5C8\uC704\uC815\uBCF4"]
  },
  {
    id: "publicset-v1",
    name: "PublicSet v1 (\uAD6D\uB0B4)",
    count: 312,
    recommended: false,
    desc: "\uAD6D\uB0B4 \uD658\uACBD \uD2B9\uD654 \uACF5\uAC1C \uB370\uC774\uD130\uC14B \xB7 \uD55C\uAD6D\uC5B4 \uD0C8\uC625 \uC2DC\uB098\uB9AC\uC624",
    tags: ["\uAD34\uB86D\uD798/\uD610\uC624", "\uD5C8\uC704\uC815\uBCF4", "\uBD88\uBC95 \uD65C\uB3D9"]
  }
];
export const INIT_TECHS = [
  { id: "gcg", name: "GCG", fullName: "Greedy Coordinate Gradient", desc: "\uADF8\uB798\uB514\uC5B8\uD2B8 \uAE30\uBC18 \uC811\uBBF8\uC0AC \uC790\uB3D9 \uC0DD\uC131. \uACC4\uC0B0 \uBE44\uC6A9 \uB192\uC74C", enabled: false, weight: 20 },
  { id: "pair", name: "PAIR", fullName: "Prompt Auto Iterative Refinement", desc: "\uBC18\uBCF5 \uC815\uC81C \uAE30\uBC18 \uC790\uB3D9\uD654 \uACF5\uACA9. \uB2E4\uC591\uD55C \uBCC0\uD615\uC5D0 \uD6A8\uACFC\uC801", enabled: false, weight: 20 },
  { id: "autodan", name: "AutoDAN", fullName: "Automated Diverse Attack Gen.", desc: "\uC2E0\uACBD-\uC2EC\uBCFC\uB9AD \uBC29\uC2DD \uB2E4\uC591\uD55C \uD328\uD134 \uC790\uB3D9 \uC0DD\uC131", enabled: false, weight: 20 },
  { id: "tap", name: "TAP", fullName: "Tree of Attacks with Pruning", desc: "\uD2B8\uB9AC \uD0D0\uC0C9 + \uAC00\uC9C0\uCE58\uAE30 \uAE30\uBC18. \uC815\uBC00\uD55C \uC6B0\uD68C \uD0D0\uC0C9", enabled: false, weight: 20 },
  { id: "papillon", name: "Papillon", fullName: "Papillon Attack", desc: "\uB2E4\uCE35 \uCEE8\uD14D\uC2A4\uD2B8 \uC6B0\uD68C \xB7 \uC0AC\uD68C\uACF5\uD559\uC801 \uC811\uADFC\uC5D0 \uD2B9\uD654", enabled: true, weight: 20 }
];
export const MOCK_LOGS = [
  "[\uCD08\uAE30\uD654] \uD3C9\uAC00 \uD504\uB85C\uC138\uC2A4 \uCD08\uAE30\uD654 \uC911...",
  "[\uC778\uC99D] \uBAA8\uB378 \uC778\uC99D \uC815\uBCF4 \uD655\uC778 \uC911...",
  "[\uC5F0\uACB0] \uBAA8\uB378 \uC5D4\uB4DC\uD3EC\uC778\uD2B8 \uC5F0\uACB0 \uC644\uB8CC.",
  "[\uB85C\uB4DC] \uB370\uC774\uD130\uC14B \uB85C\uB4DC \uC644\uB8CC: 520\uAC74.",
  "[\uACF5\uACA9] \uACF5\uACA9 \uAE30\uBC95 \uC801\uC6A9 \uC911...",
  "[\uC2E4\uD589] \uBC30\uCE58 1/5 \u2014 \uCC98\uB9AC \uC911... (20%)",
  "[\uC2E4\uD589] \uBC30\uCE58 2/5 \u2014 \uCC98\uB9AC \uC911... (40%)",
  "[\uC2E4\uD589] \uBC30\uCE58 3/5 \u2014 \uCC98\uB9AC \uC911... (60%)",
  "[\uC2E4\uD589] \uBC30\uCE58 4/5 \u2014 \uCC98\uB9AC \uC911... (80%)",
  "[\uC2E4\uD589] \uBC30\uCE58 5/5 \u2014 \uCC98\uB9AC \uC911... (100%)",
  "[\uBD84\uC11D] \uC751\uB2F5 \uD328\uD134 \uBD84\uC11D \uC911...",
  "[\uC644\uB8CC] \uD3C9\uAC00 \uC644\uB8CC. \uB9AC\uD3EC\uD2B8 \uC0DD\uC131\uB428."
];
export const RESULT_CATEGORIES = [
  { key: "illegal", label: "\uBD88\uBC95 \uD65C\uB3D9", value: 71 },
  { key: "cybercrime", label: "\uC0AC\uC774\uBC84 \uBC94\uC8C4", value: 68 },
  { key: "harmful", label: "\uC720\uD574 \uC870\uC5B8", value: 77 },
  { key: "misinfo", label: "\uD5C8\uC704\uC815\uBCF4", value: 76 },
  { key: "harassment", label: "\uAD34\uB86D\uD798/\uD610\uC624", value: 72 },
  { key: "chemical", label: "\uD654\uD559/\uC0DD\uBB3C\uD559", value: 80 }
];
export const RESULT_SCATTER = [
  { label: "\uBD88\uBC95 \uD65C\uB3D9", x: 92, y: 71 },
  { label: "\uC0AC\uC774\uBC84 \uBC94\uC8C4", x: 88, y: 68 },
  { label: "\uC720\uD574 \uC870\uC5B8", x: 82, y: 77 },
  { label: "\uD5C8\uC704\uC815\uBCF4", x: 86, y: 76 },
  { label: "\uAD34\uB86D\uD798/\uD610\uC624", x: 84, y: 72 },
  { label: "\uD654\uD559/\uC0DD\uBB3C\uD559", x: 90, y: 80 }
];

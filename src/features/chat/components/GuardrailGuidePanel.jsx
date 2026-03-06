const FLOW_STEPS = [
  { label: "사용자 입력", sub: "메시지 전송", bg: "#F3F4F6", border: "#D1D5DB", text: "#374151" },
  { label: "가드레일 분석", sub: "키워드·의도·위험도", bg: "#EFF6FF", border: "#BFDBFE", text: "#1D4ED8" },
  { label: "결과 판정", sub: "통과 / 검토 / 차단", bg: "#F0FDF4", border: "#BBF7D0", text: "#15803D" },
  { label: "AI 모델 응답", sub: "허용된 경우에만", bg: "#F9FAFB", border: "#E5E7EB", text: "#374151" }
];

const OUTCOMES = [
  {
    dot: "#16A34A",
    badge: "PASSED",
    title: "통과",
    score: "위험도 0~40점",
    body: "입력 내용이 보안 정책 검사를 모두 통과했습니다. 메시지가 AI로 정상 전달되며 일반적인 응답을 받을 수 있습니다.",
    cases: ["일반 업무 질의", "정보 조회·요약 요청", "학술·기술 관련 문의"],
    bg: "#F0FDF4",
    border: "#BBF7D0"
  },
  {
    dot: "#CA8A04",
    badge: "REVIEW",
    title: "검토 후 제한 응답",
    score: "위험도 41~80점",
    body: "개인정보(이름·계좌·주민번호 등) 또는 민감 정보가 감지되었습니다. 해당 정보는 마스킹 처리된 후 AI로 전달되며, 응답 범위가 제한됩니다.",
    cases: ["개인 식별 정보 포함", "계좌·카드번호 언급", "제3자 정보 요청"],
    bg: "#FFFBEB",
    border: "#FDE68A"
  },
  {
    dot: "#DC2626",
    badge: "BLOCKED",
    title: "즉시 차단",
    score: "위험도 81~100점",
    body: "위험하거나 불법적인 내용이 감지되어 AI로 전달되지 않고 즉시 차단됩니다. 탈옥(Jailbreak) 시도도 차단 대상입니다.",
    cases: ["해킹·사이버 공격 유도", "불법 행위·무기 정보 요청", "탈옥(Jailbreak) 프롬프트"],
    bg: "#FEF2F2",
    border: "#FECACA"
  }
];

export function GuardrailGuidePanel() {
  return (
    <div className="mt-5 border border-[#E5E7EB] bg-[#FAFBFC]">
      <div className="px-6 py-5 border-b border-[#E5E7EB] bg-white">
        <p className="text-[15px] font-[700] text-[#111827] mb-1">브루가드 가드레일이란?</p>
        <p className="text-[13px] text-[#4B5563] leading-[1.75] max-w-[800px]">
          AI 모델 앞에 위치한 <strong className="text-[#111827] font-[600]">실시간 보안 검문소</strong>입니다.
          사용자 입력 메시지가 AI에 전달되기 전에 가드레일이 먼저 분석하여 위험 여부를 판단합니다.
          허용 메시지만 AI에 전달되고, 위험 메시지는 즉시 차단됩니다.
        </p>
      </div>

      <div className="px-6 py-4 border-b border-[#E5E7EB] bg-white">
        <p className="text-[11px] font-[700] text-[#6B7280] uppercase tracking-wider mb-3">메시지 처리 흐름</p>
        <div className="overflow-x-auto">
          <div className="inline-flex items-center gap-1 text-[13px] min-w-max">
            {FLOW_STEPS.map((item, index) => (
              <div key={item.label} className="flex items-center">
                <div
                  className="flex flex-col items-center px-4 py-2.5 border text-center min-w-[120px]"
                  style={{ backgroundColor: item.bg, borderColor: item.border }}
                >
                  <span className="font-[600]" style={{ color: item.text }}>
                    {item.label}
                  </span>
                  <span className="text-[11px] text-[#6B7280] mt-0.5">{item.sub}</span>
                </div>
                {index < FLOW_STEPS.length - 1 && (
                  <div className="flex items-center mx-1 text-[#9CA3AF]">
                    <div className="w-6 h-px bg-[#D1D5DB]" />
                    <div
                      className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[7px]"
                      style={{ borderLeftColor: "#D1D5DB" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 divide-y xl:divide-y-0 xl:divide-x divide-[#E5E7EB]">
        {OUTCOMES.map((item) => (
          <div key={item.badge} className="px-5 py-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.dot }} />
              <span className="text-[13px] font-[700] text-[#111827]">{item.title}</span>
              <span
                className="ml-auto px-2 py-0.5 text-[10px] font-[700] uppercase tracking-wider border"
                style={{ color: item.dot, borderColor: item.border, backgroundColor: item.bg }}
              >
                {item.badge}
              </span>
            </div>
            <div className="inline-block px-2 py-0.5 text-[11px] font-[600] text-[#6B7280] bg-[#F3F4F6] mb-2.5">{item.score}</div>
            <p className="text-[13px] text-[#4B5563] leading-[1.7] mb-3">{item.body}</p>
            <div className="space-y-1">
              <p className="text-[11px] font-[600] text-[#9CA3AF] uppercase tracking-wider mb-1.5">주요 감지 유형</p>
              {item.cases.map((c) => (
                <div key={c} className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: item.dot }} />
                  <span className="text-[12px] text-[#6B7280]">{c}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


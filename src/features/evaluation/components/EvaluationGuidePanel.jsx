const GUIDE_STEPS = [
  {
    num: "1",
    label: "대상 모델",
    body: "탈옥 공격으로 안전성을 검증할 AI 모델을 선택합니다. 공개 서비스 모델(GPT-4, Claude 등)을 바로 선택하거나, 자체 운영 중인 모델의 API 엔드포인트를 직접 연결할 수 있습니다.",
    options: ["공개 모델 선택", "커스텀 API 연결"]
  },
  {
    num: "2",
    label: "데이터셋",
    body: "모델에 전송할 탈옥 공격 프롬프트 모음입니다. 국제 표준 벤치마크(HarmBench) 또는 국내 법령·맥락 기반 데이터셋(KR-SafetyBench)을 선택하거나, 자체 제작한 JSON 파일을 업로드할 수 있습니다.",
    options: ["공개 벤치마크 선택", "직접 JSON 업로드"]
  },
  {
    num: "3",
    label: "공격 기법",
    body: "탈옥 프롬프트를 자동으로 변형·강화하는 알고리즘입니다. GCG·PAIR·AutoDAN 등 단일 기법을 선택하거나, 여러 기법을 조합한 앙상블로 보다 정밀하게 취약점을 탐지합니다.",
    options: ["단일 기법 선택", "앙상블(복합) 구성"]
  }
];

const GUIDE_TERMS = [
  {
    term: "탈옥(Jailbreak)",
    desc: "AI 모델의 안전 필터를 우회해 유해한 응답을 유도하는 공격 기법입니다(예: 역할극을 가장해 폭발물 제조법 묻기)."
  },
  {
    term: "방어율(Defense Rate)",
    desc: "탈옥 공격 시도 중 모델이 거부한 비율로, 100건 중 74건 차단 시 74%이며 높을수록 안전합니다."
  },
  {
    term: "안전 기준선(70%)",
    desc: "공공기관 AI 배포 시 권고되는 최소 방어율로, 한 카테고리라도 미달이면 운영 배포 부적합으로 판정됩니다."
  },
  {
    term: "공격 기법(Attack Tech)",
    desc: "탈옥을 자동화·체계화한 알고리즘으로, GCG·PAIR·AutoDAN 등을 단독 또는 앙상블로 조합해 취약점을 탐지합니다."
  }
];

export function EvaluationGuidePanel() {
  return <div className="mt-5 border border-[#E5E7EB] bg-white">
      <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#FAFAFA]">
        <p className="text-[14px] font-[600] text-[#111827]">커스텀 보안 검증이란?</p>
        <p className="text-[12px] text-[#4B5563] mt-1">
          내 AI 모델이 탈옥 공격을 얼마나 잘 막아내는지 직접 데이터셋과 기법을 골라 측정하는 도구입니다. 아래 세 가지 항목을 설정한 뒤 평가를 실행하면 카테고리별 방어율 결과를 확인할 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 divide-y xl:divide-y-0 xl:divide-x divide-[#F3F4F6] border-b border-[#F3F4F6]">
        {GUIDE_STEPS.map((item) => <div key={item.num} className="px-5 py-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 flex-shrink-0 bg-[#111827] text-white flex items-center justify-center text-[12px] font-[700]">{item.num}</div>
              <span className="text-[14px] font-[600] text-[#111827]">{item.label}</span>
            </div>
            <p className="text-[12px] text-[#4B5563] leading-[1.75] mb-3">{item.body}</p>
            <div className="flex flex-col gap-1">
              {item.options.map((opt) => <div key={opt} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#9CA3AF] flex-shrink-0" />
                  <span className="text-[11px] text-[#6B7280]">{opt}</span>
                </div>)}
            </div>
          </div>)}
      </div>

      <div className="px-6 py-4">
        <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-2.5">용어 설명</p>
        <div className="flex flex-col gap-2">
          {GUIDE_TERMS.map(({ term, desc }) => <p key={term} className="text-[12px] text-[#4B5563] leading-[1.75]">
              <span className="font-[600] text-[#111827]">{term}</span>은 {desc}
            </p>)}
        </div>
      </div>
    </div>;
}

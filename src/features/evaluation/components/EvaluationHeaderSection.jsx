import { HelpCircle } from "lucide-react";
import { EvaluationGuidePanel } from "./EvaluationGuidePanel";

export function EvaluationHeaderSection({ showGuide, setShowGuide }) {
  return (
    <div className="mb-6 border-b border-[#E5E7EB] pb-6">
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 xl:gap-8">
        <div className="min-w-0">
          <p className="text-[11px] font-[600] text-[#2563EB] uppercase tracking-widest mb-2">Custom Evaluation</p>
          <h1 className="text-[26px] font-[700] text-[#111827] tracking-tight mb-2">커스텀 보안 검증</h1>
          <p className="text-[14px] text-[#6B7280] leading-[1.7]">
            평가 대상 모델, 데이터셋, 공격 기법을 선택하고 <span className="text-[#374151] font-[500]">평가 실행</span>을 누르면 카테고리별
            방어율 리포트를 생성합니다.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 border text-[13px] font-[600] transition-colors mt-1 ${
            showGuide ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]" : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          이용 안내
        </button>
      </div>

      {showGuide && <EvaluationGuidePanel />}
    </div>
  );
}


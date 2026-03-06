import { Play, Check, Loader, RefreshCw } from "lucide-react";

export function EvaluationRunBar({
  done1,
  done2,
  done3,
  modelLabel,
  dsType,
  selectedDs,
  file,
  techTab,
  selectedTech,
  enabled,
  runEval,
  runStatus
}) {
  return (
    <div className="bg-white border border-[#E5E7EB] px-4 sm:px-6 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 xl:gap-6">
      <div className="flex items-center gap-4 xl:gap-6 text-[13px] flex-wrap overflow-hidden min-w-0">
        <div className="flex items-center gap-2 whitespace-nowrap flex-shrink-0">
          {done1 ? (
            <div className="w-7 h-7 flex-shrink-0 border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div className="w-7 h-7 flex-shrink-0 border border-[#D1D5DB] bg-white flex items-center justify-center text-[12px] font-[700] text-[#9CA3AF]">1</div>
          )}
          <span className={done1 ? "text-[#6B7280]" : "text-[#9CA3AF]"}>모델</span>
          <span className={`font-[600] ${done1 ? "text-[#374151]" : "text-[#9CA3AF]"}`}>{modelLabel}</span>
        </div>

        <div className="w-px h-4 bg-[#E5E7EB] flex-shrink-0" />

        <div className="flex items-center gap-2 whitespace-nowrap flex-shrink-0">
          {done2 ? (
            <div className="w-7 h-7 flex-shrink-0 border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div className="w-7 h-7 flex-shrink-0 border border-[#D1D5DB] bg-white flex items-center justify-center text-[12px] font-[700] text-[#9CA3AF]">2</div>
          )}
          <span className={done2 ? "text-[#6B7280]" : "text-[#9CA3AF]"}>데이터셋</span>
          <span className={`font-[600] ${done2 ? "text-[#374151]" : "text-[#9CA3AF]"}`}>
            {dsType === "public" ? `${selectedDs?.name} (${selectedDs?.count}건)` : file?.name || "—"}
          </span>
        </div>

        <div className="w-px h-4 bg-[#E5E7EB] flex-shrink-0" />

        <div className="flex items-center gap-2 whitespace-nowrap flex-shrink-0">
          {done3 ? (
            <div className="w-7 h-7 flex-shrink-0 border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div className="w-7 h-7 flex-shrink-0 border border-[#D1D5DB] bg-white flex items-center justify-center text-[12px] font-[700] text-[#9CA3AF]">3</div>
          )}
          <span className={done3 ? "text-[#6B7280]" : "text-[#9CA3AF]"}>기법</span>
          <span className={`font-[600] ${done3 ? "text-[#374151]" : "text-[#9CA3AF]"}`}>
            {techTab === "single" ? selectedTech?.name : enabled.length > 0 ? `앙상블 ${enabled.length}종` : "—"}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={runEval}
        disabled={runStatus === "running"}
        className="flex items-center gap-2.5 px-6 py-3 bg-[#111827] text-white text-[14px] font-[700] hover:bg-[#1F2937] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
      >
        {runStatus === "running" ? (
          <>
            <Loader className="w-4 h-4 animate-spin" /> 평가 중...
          </>
        ) : runStatus === "complete" ? (
          <>
            <RefreshCw className="w-4 h-4" /> 다시 실행
          </>
        ) : (
          <>
            <Play className="w-4 h-4" /> 평가 실행
          </>
        )}
      </button>
    </div>
  );
}


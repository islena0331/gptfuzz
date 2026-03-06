import { CheckCircle } from "lucide-react";

export function EvaluationExecutionPanel({ runStatus, progress, logRef, log }) {
  return (
    <>
      {runStatus === "running" && (
        <div className="bg-white border border-[#E5E7EB] px-6 py-4 flex items-center gap-4">
          <span className="text-[11px] font-[500] text-[#6B7280] flex-shrink-0">진행률</span>
          <div className="flex-1 h-1.5 bg-[#F3F4F6] overflow-hidden">
            <div className="h-full bg-[#2563EB] transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-[13px] font-[600] text-[#374151] tabular-nums w-10 text-right">{Math.round(progress)}%</span>
        </div>
      )}

      <div className="bg-white border border-[#E5E7EB]">
        <div className="px-5 py-3.5 border-b border-[#F3F4F6] flex items-center justify-between">
          <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider">실행 로그</p>
          {runStatus === "complete" && (
            <span className="flex items-center gap-1.5 text-[13px] font-[600] text-[#16A34A]">
              <CheckCircle className="w-4 h-4" /> 평가 완료
            </span>
          )}
        </div>
        <div ref={logRef} className="bg-[#0D1117] px-5 py-4 font-mono text-[12px] h-[200px] overflow-y-auto">
          {log.map((line, i) => (
            <div key={i} className="mb-1.5 text-[#8B949E]">
              <span className="text-[#30363D] mr-2 select-none">{String(i).padStart(2, "0")}</span>
              {line}
            </div>
          ))}
          {runStatus === "running" && <span className="text-[#58A6FF] animate-pulse">▋</span>}
          {runStatus === "complete" && (
            <div className="mt-3 px-3 py-2.5 bg-[#0A3622] border border-[#1B5E39] text-[#3FB950] text-[12px]">평가 완료 · 방어율 74%</div>
          )}
        </div>
      </div>
    </>
  );
}


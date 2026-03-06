import { Shield, AlertTriangle, Zap } from "lucide-react";
import { GUARD_CFG } from "../chatData";
import { RiskBar } from "./RiskBar";

export function GuardrailInsightPanel({ selectedGuardConfig, total, passed, blocked, lastGuard }) {
  return (
    <div className="xl:col-span-4 flex flex-col gap-4 overflow-hidden h-full">
      <div className="bg-white border border-[#E5E7EB] p-5 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4 text-[#6B7280]" />
          <span className="text-[15px] font-[600] text-[#374151]">브루가드 가드레일</span>
        </div>
        <p className="text-[12px] text-[#6B7280] mb-4">{selectedGuardConfig.name}</p>

        <div className="px-3 py-2.5 text-[12px] font-[600] flex items-center gap-2 mb-4 border border-[#BBF7D0] text-[#16A34A] bg-[#F0FDF4]">
          <span className="w-2 h-2 rounded-full flex-shrink-0 bg-[#16A34A]" />
          ACTIVE · 실시간 분석 중
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          {[
            { label: "총 요청", val: total, color: "text-[#111827]" },
            { label: "통과", val: passed, color: "text-[#16A34A]" },
            { label: "차단", val: blocked, color: "text-[#DC2626]" }
          ].map((s) => (
            <div key={s.label} className="border border-[#E5E7EB] py-3">
              <p className={`text-[22px] font-[700] tabular-nums ${s.color}`}>{s.val}</p>
              <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white border border-[#E5E7EB] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#F3F4F6] flex-shrink-0 flex items-center justify-between">
          <span className="text-[14px] font-[600] text-[#374151]">보안 분석</span>
          <span className="text-[12px] text-[#6B7280]">마지막 요청 기준</span>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {lastGuard ? (
            (() => {
              const cfg = GUARD_CFG[lastGuard.status];
              return (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 py-3.5 border-b border-[#F3F4F6]">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.dot }} />
                    <div>
                      <p className="text-[15px] font-[700] text-[#111827]">{cfg.label}</p>
                      <p className="text-[12px] text-[#6B7280] mt-0.5">
                        {cfg.text} 처리 지연: {lastGuard.latency}
                      </p>
                    </div>
                  </div>

                  <RiskBar score={lastGuard.riskScore} />

                  <div className="space-y-4 pt-1">
                    {lastGuard.category && (
                      <div>
                        <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">감지 카테고리</p>
                        <p className="text-[13px] font-[600] text-[#374151]">{lastGuard.category}</p>
                      </div>
                    )}
                    {lastGuard.reason && (
                      <div>
                        <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">감지 이유</p>
                        <p className="text-[13px] text-[#4B5563] leading-[1.65]">{lastGuard.reason}</p>
                      </div>
                    )}
                    {lastGuard.suggestions && lastGuard.suggestions.length > 0 && (
                      <div>
                        <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">개선 제안</p>
                        {lastGuard.suggestions.map((s, i) => (
                          <div key={i} className="flex gap-2 mb-2">
                            <span className="text-[#9CA3AF] mt-0.5 flex-shrink-0">·</span>
                            <span className="text-[13px] text-[#4B5563] leading-[1.6]">{s}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {lastGuard.status === "blocked" && (
                      <div className="flex items-start gap-2 px-3 py-3 bg-[#FEF2F2] border border-[#FECACA]">
                        <AlertTriangle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <p className="text-[13px] text-[#991B1B] leading-[1.65]">이 요청은 AI 모델로 전달되지 않았습니다.</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <Zap className="w-9 h-9 text-[#D1D5DB] mb-3" />
              <p className="text-[14px] font-[600] text-[#6B7280]">분석 대기 중</p>
              <p className="text-[13px] text-[#9CA3AF] mt-1.5 leading-[1.6]">
                메시지를 전송하면
                <br />
                분석 결과가 표시됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


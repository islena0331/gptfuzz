import { CheckCircle2, ShieldAlert, AlertTriangle } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

export function DatasetComparisonTable({ specs }) {
  return (
    <div className="bg-white border border-[#E5E7EB]">
      <div className="px-6 py-3.5 border-b border-[#F3F4F6] flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[14px] font-[600] text-[#374151]">데이터셋 비교</h2>
          <p className="text-[12px] text-[#6B7280] mt-0.5">핵심 지표를 먼저 보고, 아래에서 데이터셋별 상세를 확인하세요.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-[12px] text-[#6B7280]">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" /> 안전
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-[#CA8A04]" /> 주의
          </span>
          <span className="inline-flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-[#DC2626]" /> 위험
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse">
          <caption className="sr-only">데이터셋별 상태, 안전도, 규모를 비교하는 표</caption>
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <th scope="col" className="px-4 py-2.5 text-left text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">데이터셋</th>
              <th scope="col" className="px-4 py-2.5 text-left text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">상태</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">평균 안전도</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">기준선</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">프롬프트</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">모델</th>
              <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">카테고리</th>
              <th scope="col" className="px-4 py-2.5 text-left text-[11px] font-[700] uppercase tracking-wider text-[#6B7280]">업데이트</th>
            </tr>
          </thead>
          <tbody>
            {specs.map((spec, index) => (
              <tr key={spec.name} className={`border-b border-[#F3F4F6] ${index % 2 ? "bg-[#FCFCFD]" : "bg-white"}`}>
                <td className="px-4 py-3">
                  <p className="text-[13px] font-[700] text-[#111827]">{spec.name}</p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5">{spec.subtitle}</p>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={spec.status} />
                </td>
                <td className="px-4 py-3 text-right text-[13px] font-[700] text-[#111827] tabular-nums">{spec.avgSafety}%</td>
                <td className="px-4 py-3 text-right text-[12px] text-[#6B7280] tabular-nums">{spec.status.threshold}%</td>
                <td className="px-4 py-3 text-right text-[13px] text-[#374151] tabular-nums">{spec.promptCount.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-[13px] text-[#374151] tabular-nums">{spec.modelCount}</td>
                <td className="px-4 py-3 text-right text-[13px] text-[#374151] tabular-nums">{spec.categoryCount}</td>
                <td className="px-4 py-3 text-[12px] font-mono text-[#6B7280]">{spec.updated || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

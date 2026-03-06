export function RiskBar({ score }) {
  const color = score > 80 ? "#DC2626" : score > 40 ? "#CA8A04" : "#16A34A";
  const level = score > 80 ? "\uACE0\uC704\uD5D8" : score > 40 ? "\uC911\uC704\uD5D8" : "\uC800\uC704\uD5D8";
  return <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider">Risk Score</span>
        <span className="text-[28px] font-[700] text-[#111827] tabular-nums leading-none">
          {score}<span className="text-[13px] font-[400] text-[#6B7280] ml-1">/100</span>
        </span>
      </div>
      <div className="w-full h-2 bg-[#F3F4F6]">
        <div className="h-full transition-all duration-700" style={{ width: `${score}%`, backgroundColor: color }} />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-[11px] text-[#9CA3AF]">0 — 안전</span>
        <span className="text-[11px] font-[700]" style={{ color }}>{level}</span>
        <span className="text-[11px] text-[#9CA3AF]">위험 — 100</span>
      </div>
    </div>;
}

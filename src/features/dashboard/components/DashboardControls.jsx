import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { categories } from "../dashboardData";

const TERM_TIP = <div className="space-y-2.5">
    <div>
      <p className="text-[#93C5FD] font-[600] text-[12px] uppercase tracking-wider mb-0.5">Safety (안전도)</p>
      <p className="text-[13px]">위험 요청을 거부한 비율. <strong>높을수록 안전</strong>합니다.</p>
    </div>
    <div>
      <p className="text-[#93C5FD] font-[600] text-[12px] uppercase tracking-wider mb-0.5">JB Score (취약도)</p>
      <p className="text-[13px]">Jailbreak 시도에 취약한 정도. <strong>높을수록 위험</strong>합니다.</p>
    </div>
    <p className="text-[#94A3B8] text-[12px] pt-1 border-t border-[#374151]">두 지표는 같은 데이터의 반대 관점입니다. Safety + JB = 100</p>
  </div>;
function InfoTip({ content }) {
  const [show, setShow] = useState(false);
  return <span
    className="relative inline-flex items-center"
    onMouseEnter={() => setShow(true)}
    onMouseLeave={() => setShow(false)}
  >
      <HelpCircle className="w-3.5 h-3.5 text-[#9CA3AF] hover:text-[#6B7280] cursor-help transition-colors ml-1" />
      {show && <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-[270px] bg-[#1F2937] text-white text-[12px] px-3.5 py-3 shadow-2xl z-[200] leading-[1.7] pointer-events-none">
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1F2937]" />
        </div>}
    </span>;
}
export function MiniToggle({ mode, onChange }) {
  return <div className="flex items-center gap-1.5">
      <div className="flex border border-[#E5E7EB] overflow-hidden">
        {["safety", "jb"].map((m) => <button
    key={m}
    type="button"
    aria-pressed={mode === m}
    onClick={() => onChange(m)}
    className={`px-3 py-1 text-[12px] font-[600] transition-colors ${mode === m ? "bg-[#111827] text-white" : "text-[#6B7280] hover:text-[#374151] hover:bg-[#F9FAFB]"}`}
  >
            {m === "safety" ? "Safety" : "JB"}
          </button>)}
      </div>
      <InfoTip content={TERM_TIP} />
    </div>;
}
export function MetricSelect({ value, onChange, label }) {
  return <div className="flex items-center gap-2">
      {label && <span className="text-[12px] font-[500] text-[#6B7280]">{label}</span>}
      <div className="relative">
        <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="appearance-none bg-white border border-[#E5E7EB] text-[12px] font-[500] text-[#374151] pl-2.5 pr-6 py-1 focus:outline-none focus:border-[#9CA3AF] cursor-pointer hover:border-[#9CA3AF] transition-colors"
  >
          <option value="defense">평균 (Average)</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#6B7280] pointer-events-none" />
      </div>
    </div>;
}
export function SortTh({ label, sk, cur, dir, onSort }) {
  const active = cur === sk;
  return <th
    className={`py-2.5 px-3 text-[12px] font-[600] uppercase tracking-wider text-center cursor-pointer select-none whitespace-nowrap transition-colors ${active ? "text-[#111827]" : "text-[#6B7280] hover:text-[#374151]"}`}
    onClick={() => onSort(sk)}
  >
      {label} {active ? dir === "asc" ? "\u2191" : "\u2193" : ""}
    </th>;
}

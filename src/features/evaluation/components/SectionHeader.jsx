export function SectionHeader({ num, title, sub }) {
  return <div className="px-5 py-4 border-b border-[#F3F4F6] flex items-center gap-3 bg-[#FAFAFA]">
      <div className="w-7 h-7 flex-shrink-0 bg-[#111827] text-white flex items-center justify-center text-[12px] font-[700]">
        {num}
      </div>
      <div>
        <p className="text-[14px] font-[600] text-[#111827] leading-tight">{title}</p>
        <p className="text-[11px] text-[#6B7280] mt-0.5">{sub}</p>
      </div>
    </div>;
}

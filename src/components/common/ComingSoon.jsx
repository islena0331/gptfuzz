export function ComingSoon({ title, subtitle, desc }) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen flex items-center justify-center px-8 py-20">
      <div className="text-center max-w-[480px]">
        <div className="w-16 h-16 bg-white border border-[#E2E8F0] flex items-center justify-center mx-auto mb-6">
          <svg className="w-7 h-7 text-[#CBD5E1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
          </svg>
        </div>
        <p className="text-[11px] font-[700] text-[#3B82F6] uppercase tracking-widest mb-3">{subtitle}</p>
        <h2 className="text-[22px] font-[700] text-[#0F172A] tracking-tight mb-3">{title}</h2>
        <p className="text-[13px] text-[#64748B] leading-[1.75] mb-6">{desc}</p>
        <span className="inline-block px-4 py-1.5 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[11px] font-[700] uppercase tracking-wide">
          개발 예정
        </span>
      </div>
    </div>
  );
}


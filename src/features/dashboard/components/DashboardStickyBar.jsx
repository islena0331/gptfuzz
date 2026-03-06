export function DashboardStickyBar({ dataset, setDataset, data, kpiAttackCount, recentUpdate }) {
  return (
    <div className="sticky z-30 bg-white border-b border-[#E5E7EB]" style={{ top: "120px" }}>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[44px]">
        <div className="flex items-center gap-3">
          <span className="text-[12px] font-[600] text-[#6B7280] uppercase tracking-wider">데이터셋</span>
          <div className="flex border border-[#E5E7EB] overflow-hidden">
            {["Overview", "HarmBench", "PublicSet v1"].map((ds) => (
              <button
                key={ds}
                type="button"
                onClick={() => setDataset(ds)}
                className={`px-4 py-1.5 text-[13px] font-[600] transition-colors ${
                  dataset === ds ? "bg-[#111827] text-white" : "text-[#6B7280] hover:text-[#374151] hover:bg-[#F9FAFB]"
                }`}
              >
                {ds === "Overview" ? "데이터셋 비교" : ds}
              </button>
            ))}
          </div>
        </div>

        {dataset !== "Overview" && (
          <div className="hidden lg:flex items-center gap-5 text-[13px]">
            <span className="text-[#6B7280]">
              모델 <strong className="text-[#374151] font-[600]">{data.length}개</strong>
            </span>
            <span className="w-px h-3 bg-[#E5E7EB]" />
            <span className="text-[#6B7280]">
              검증 공격 <strong className="text-[#374151] font-[600]">{kpiAttackCount.toLocaleString()}건</strong>
            </span>
            <span className="w-px h-3 bg-[#E5E7EB]" />
            <span className="text-[#6B7280]">
              최근 업데이트 <strong className="text-[#374151] font-[600] font-mono">{recentUpdate}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}


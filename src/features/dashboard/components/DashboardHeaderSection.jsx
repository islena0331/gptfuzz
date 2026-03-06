import { ChevronUp, ChevronDown, BarChart3, Crosshair, Layers, ArrowRight } from "lucide-react";

const analysisCards = [
  { Icon: BarChart3, label: "모델 비교", sub: "막대그래프" },
  { Icon: Crosshair, label: "분포 분석", sub: "산점도" },
  { Icon: Layers, label: "프로필 비교", sub: "레이더" }
];

const dashboardInsights = [
  ["모델 간 비교", "어떤 모델이 더 안전하거나 취약한지 빠르게 확인"],
  ["카테고리별 확인", "특정 위험 영역에서 취약한 모델 파악"],
  ["분포/상관 분석", "평균 점수와 카테고리 점수의 관계를 산점도로 확인"],
  ["프로필 비교", "두 모델의 강점/약점을 레이더 차트로 비교"]
];

const recommendedFlow = [
  "상단 바에서 데이터셋 선택",
  "그래프별 Safety/JB Score 모드 전환",
  "막대그래프로 전체 순위 확인",
  "산점도로 분포와 상관관계 확인",
  "레이더로 모델별 프로필 비교"
];

export function DashboardHeaderSection({ dataset, infoOpen, setInfoOpen }) {
  return (
    <div className="mb-6 border-b border-[#E5E7EB] pb-6">
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 xl:gap-8">
        <div className="flex-1 max-w-[720px]">
          <p className="text-[12px] font-[600] text-[#2563EB] uppercase tracking-widest mb-2">Public Dataset Dashboard</p>
          <h1 className="text-[26px] font-[700] text-[#111827] tracking-tight mb-2">
            {dataset === "Overview" ? "데이터셋 비교 개요" : "공개 데이터셋 기반 보안 평가 대시보드"}
          </h1>
          <p className="text-[14px] text-[#6B7280] leading-[1.7]">
            {dataset === "Overview"
              ? "HarmBench, PublicSet v1 등 데이터셋별 평균 안전도와 구성 정보를 한눈에 비교합니다."
              : "공개 벤치마크(HarmBench) 기반으로 모델 응답의 안전도(Safety)와 취약성(JB Score)을 비교합니다. 각 그래프에서 Safety/JB 모드를 전환할 수 있습니다."}
          </p>
        </div>

        {dataset !== "Overview" && (
          <div className="flex-shrink-0 grid grid-cols-1 sm:grid-cols-3 gap-2">
            {analysisCards.map((card) => (
              <div key={card.label} className="flex items-center gap-2.5 px-3 py-2.5 bg-white border border-[#E5E7EB] hover:border-[#9CA3AF] cursor-pointer transition-all group">
                <card.Icon className="w-4 h-4 text-[#6B7280] group-hover:text-[#374151] transition-colors flex-shrink-0" />
                <div>
                  <p className="text-[13px] font-[600] text-[#374151] leading-tight">{card.label}</p>
                  <p className="text-[12px] text-[#6B7280] leading-tight">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {dataset !== "Overview" && (
        <div className="mt-5 border border-[#E5E7EB] bg-white">
          <button
            type="button"
            onClick={() => setInfoOpen((v) => !v)}
            className="w-full flex items-center justify-between px-5 py-3 hover:bg-[#F9FAFB] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-1 h-4 bg-[#2563EB] flex-shrink-0" />
              <span className="text-[13px] font-[600] text-[#374151]">대시보드 사용법 및 추천 순서</span>
            </div>
            {infoOpen ? <ChevronUp className="w-3.5 h-3.5 text-[#6B7280]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />}
          </button>

          {infoOpen && (
            <div className="border-t border-[#F3F4F6] grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#F3F4F6]">
              <div className="px-6 py-4">
                <p className="text-[12px] font-[600] text-[#6B7280] uppercase tracking-wider mb-3">이 페이지에서 보는 것</p>
                <div className="space-y-2">
                  {dashboardInsights.map(([title, description]) => (
                    <div key={title} className="flex items-start gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-[#6B7280] flex-shrink-0 mt-0.5" />
                      <p className="text-[13px] text-[#6B7280] leading-[1.65]">
                        <span className="text-[#374151] font-[600]">{title}</span> - {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-6 py-4">
                <p className="text-[12px] font-[600] text-[#6B7280] uppercase tracking-wider mb-3">추천 사용 순서</p>
                <ol className="space-y-2">
                  {recommendedFlow.map((step, index) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="text-[12px] font-[600] text-[#6B7280] w-4 flex-shrink-0 mt-0.5 tabular-nums">{index + 1}.</span>
                      <p className="text-[13px] text-[#6B7280] leading-[1.65]">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

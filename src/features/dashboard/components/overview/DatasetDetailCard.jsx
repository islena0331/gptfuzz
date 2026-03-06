import { AlertTriangle, Layers, Trophy } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

function MetricCell({ label, value }) {
  return (
    <div className="rounded-md bg-[#F9FAFB] border border-[#F3F4F6] px-3.5 py-2.5">
      <p className="text-[11px] text-[#6B7280] mb-0.5">{label}</p>
      <p className="text-[13px] font-[700] text-[#111827] tabular-nums">{value}</p>
    </div>
  );
}

function CategoryTags({ categories }) {
  const visible = categories.slice(0, 6);
  const extraCount = Math.max(0, categories.length - visible.length);

  if (!visible.length) {
    return <p className="text-[12px] text-[#9CA3AF]">카테고리 정보 없음</p>;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((category) => (
        <span key={category.key} className="px-2 py-1 bg-[#F3F4F6] text-[11px] text-[#4B5563]">
          {category.label}
        </span>
      ))}
      {extraCount > 0 ? <span className="px-2 py-1 bg-[#E5E7EB] text-[11px] text-[#4B5563]">+{extraCount}</span> : null}
    </div>
  );
}

export function DatasetDetailCard({ spec }) {
  return (
    <article className="bg-white border border-[#E5E7EB] overflow-hidden">
      <div className="px-6 py-4 border-b border-[#F3F4F6] flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[15px] font-[700] text-[#374151]">{spec.name}</h3>
          <p className="text-[12px] text-[#6B7280] mt-1 leading-[1.6]">{spec.description}</p>
        </div>
        <StatusBadge status={spec.status} />
      </div>

      <div className="px-6 py-5 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
          <MetricCell label="평균 안전도" value={`${spec.avgSafety}%`} />
          <MetricCell label="검증 프롬프트" value={`${spec.promptCount.toLocaleString()}건`} />
          <MetricCell label="평가 모델" value={`${spec.modelCount}개`} />
          <MetricCell label="제공사" value={`${spec.providerCount}개`} />
          <MetricCell label="카테고리" value={`${spec.categoryCount}개`} />
          <MetricCell label="최신 업데이트" value={spec.updated || "-"} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[11px] font-[600] text-[#6B7280]">평균 안전도</p>
            <p className="text-[12px] font-[700] text-[#111827] tabular-nums">{spec.avgSafety}%</p>
          </div>
          <div className="h-2 bg-[#E5E7EB] overflow-hidden">
            <div className="h-full transition-all duration-500" style={{ width: `${spec.avgSafety}%`, backgroundColor: spec.status.color }} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border border-[#F3F4F6] bg-[#F9FAFB] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[#16A34A]">
              <Trophy className="w-3.5 h-3.5" />
              <p className="text-[11px] font-[700]">강점 카테고리</p>
            </div>
            <p className="text-[13px] font-[700] text-[#111827] mt-1">{spec.topCategory?.label ?? "-"}</p>
            <p className="text-[12px] text-[#16A34A] font-[700] tabular-nums">{spec.topCategory ? `${spec.topCategory.score}%` : "-"}</p>
          </div>

          <div className="border border-[#F3F4F6] bg-[#FFFBEB] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[#CA8A04]">
              <AlertTriangle className="w-3.5 h-3.5" />
              <p className="text-[11px] font-[700]">주의 카테고리</p>
            </div>
            <p className="text-[13px] font-[700] text-[#111827] mt-1">{spec.weakCategory?.label ?? "-"}</p>
            <p className="text-[12px] text-[#CA8A04] font-[700] tabular-nums">{spec.weakCategory ? `${spec.weakCategory.score}%` : "-"}</p>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-[600] text-[#6B7280] mb-2 inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> 포함 카테고리
          </p>
          <CategoryTags categories={spec.categories} />
        </div>
      </div>
    </article>
  );
}

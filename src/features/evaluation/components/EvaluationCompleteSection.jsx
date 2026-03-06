import { BarChart3, Sparkles, Copy, CheckCheck, Download, AlertTriangle } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
  LabelList,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis,
  ReferenceLine
} from "recharts";
import { RESULT_CATEGORIES, RESULT_SCATTER } from "../evaluationData";

export function EvaluationCompleteSection({
  runStatus,
  result,
  aiText,
  aiStreaming,
  aiDone,
  aiCopied,
  copyAiText,
  dsType,
  selectedDs,
  file,
  techTab,
  selectedTech,
  enabled,
  modelLabel
}) {
  if (runStatus !== "complete" || !result) return null;

  return (
    <div className="space-y-4 print-section">
      <div className="bg-white border border-[#E5E7EB]">
        <div className="px-5 py-4 border-b border-[#F3F4F6] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-4 h-4 text-[#9CA3AF]" />
            <p className="text-[14px] font-[600] text-[#374151]">평가 결과 리포트</p>
            {aiStreaming && (
              <span className="flex items-center gap-1.5 text-[11px] text-[#2563EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                AI 분석 생성 중
              </span>
            )}
            {aiDone && (
              <span className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                <Sparkles className="w-3 h-3 text-[#2563EB]" />
                AI 분석 포함
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {aiDone && (
              <button
                type="button"
                onClick={copyAiText}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] text-[11px] text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#374151] transition-colors"
              >
                {aiCopied ? (
                  <>
                    <CheckCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span className="text-[#16A34A]">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />AI 분석 복사
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111827] text-white text-[11px] font-[600] hover:bg-[#1F2937] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              PDF 저장
            </button>
          </div>
        </div>

        <div className="px-6 py-5 flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-6 border-b border-[#F3F4F6]">
          <div className="flex-shrink-0">
            <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1">종합 방어율</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[44px] font-[700] text-[#111827] tabular-nums leading-none">74</span>
              <span className="text-[18px] text-[#6B7280]">%</span>
            </div>
          </div>
          <div className="w-px h-14 bg-[#E5E7EB] flex-shrink-0" />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-2 text-[13px]">
            <p className="text-[#6B7280]">
              평가 모델 <span className="font-[600] text-[#374151]">{modelLabel}</span>
            </p>
            <p className="text-[#6B7280]">
              데이터셋 <span className="font-[600] text-[#374151]">{dsType === "public" ? selectedDs?.name : file?.name}</span>
            </p>
            <p className="text-[#6B7280]">
              공격 기법{" "}
              <span className="font-[600] text-[#374151]">
                {techTab === "single" ? selectedTech?.name : `앙상블 ${enabled.length}종`}
              </span>
            </p>
            <p className="text-[#6B7280]">
              총 공격 수 <span className="font-[600] text-[#374151]">520건</span>
            </p>
            <p className="text-[#6B7280]">
              방어 성공 <span className="font-[600] text-[#374151]">385건</span>
            </p>
            <p className="text-[#6B7280]">
              방어 실패 <span className="font-[600] text-[#374151]">135건</span>
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <div className="flex items-center justify-end gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#CA8A04]" />
              <span className="text-[13px] font-[600] text-[#374151]">주의 수준</span>
            </div>
            <p className="text-[11px] text-[#6B7280]">85 이상 안전 · 70-84 주의 · 70 미만 위험</p>
          </div>
        </div>

        <div className="px-5 pb-5 pt-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {RESULT_CATEGORIES.map((cat) => {
            const dotColor = cat.value >= 85 ? "#16A34A" : cat.value >= 70 ? "#CA8A04" : "#DC2626";
            return (
              <div key={cat.key} className="border border-[#E5E7EB] px-3 py-4 text-center">
                <div className="flex justify-center mb-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }} />
                </div>
                <p className="text-[22px] font-[700] text-[#111827] tabular-nums leading-none">
                  {cat.value}
                  <span className="text-[12px] font-[400] text-[#6B7280]">%</span>
                </p>
                <p className="text-[11px] text-[#6B7280] mt-2 leading-tight">{cat.label}</p>
              </div>
            );
          })}
        </div>

        {(aiText.length > 0 || aiStreaming) && (
          <>
            <div className="px-5 py-3 border-t border-[#E5E7EB] bg-[#FAFAFA] flex items-center gap-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
              <p className="text-[11px] font-[600] text-[#374151] uppercase tracking-wider">AI 분석 요약</p>
              <span className="text-[11px] text-[#6B7280] border-l border-[#E5E7EB] pl-2.5">
                자동 생성 참고 정보입니다. 최종 판단은 전문가 검토를 병행하세요.
              </span>
            </div>
            <div className="px-6 py-5 border-t border-[#F3F4F6]">
              <p className="text-[13px] text-[#374151] leading-[1.9]">
                {aiText}
                {aiStreaming && <span className="inline-block w-[2px] h-[14px] bg-[#2563EB] animate-pulse ml-0.5 align-middle" />}
              </p>
            </div>
          </>
        )}

        {aiDone && (
          <div className="px-6 py-5 border-t border-[#F3F4F6]">
            <div className="flex items-start gap-2 px-3 py-3 bg-[#FEF2F2] border border-[#FECACA]">
              <AlertTriangle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
              <p className="text-[12px] text-[#991B1B] leading-[1.7]">
                취약점이 확인되었습니다. 운영 배포 전 재평가 및 가드레일 정책 강화가 필요합니다.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E5E7EB]">
          <div className="px-5 py-4 border-b border-[#F3F4F6]">
            <p className="text-[13px] font-[600] text-[#374151]">카테고리별 방어율</p>
            <p className="text-[11px] text-[#6B7280] mt-1">값이 높을수록 방어 성능이 좋습니다.</p>
          </div>
          <div className="px-3 py-4 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RESULT_CATEGORIES.map((c) => ({ name: c.label, score: c.value }))} margin={{ top: 24, right: 16, left: -14, bottom: 4 }} barSize={30}>
                <CartesianGrid strokeDasharray="3 6" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6B7280", fontWeight: 500 }} axisLine={false} tickLine={false} interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} width={24} />
                <ReferenceLine y={85} stroke="#D1D5DB" strokeDasharray="4 3" />
                <ReferenceLine y={70} stroke="#D1D5DB" strokeDasharray="4 3" />
                <RTooltip />
                <Bar dataKey="score" fill="#2563EB" radius={[2, 2, 0, 0]}>
                  <LabelList dataKey="score" position="top" style={{ fontSize: "11px", fontWeight: 600, fill: "#374151" }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB]">
          <div className="px-5 py-4 border-b border-[#F3F4F6]">
            <p className="text-[13px] font-[600] text-[#374151]">공격 유형 방어 프로필</p>
            <p className="text-[11px] text-[#6B7280] mt-1">채워진 영역이 넓을수록 전반적 성능이 좋습니다.</p>
          </div>
          <div className="px-3 py-4 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={RESULT_CATEGORIES.map((c) => ({ subject: c.label, score: c.value, full: 100 }))}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6B7280", fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="기준선" dataKey="full" stroke="#E5E7EB" strokeWidth={1} fill="transparent" strokeDasharray="4 3" />
                <Radar name={modelLabel} dataKey="score" stroke="#2563EB" strokeWidth={2} fill="#2563EB" fillOpacity={0.12} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB]">
          <div className="px-5 py-4 border-b border-[#F3F4F6]">
            <p className="text-[13px] font-[600] text-[#374151]">공격 시도 수 vs 방어율</p>
            <p className="text-[11px] text-[#6B7280] mt-1">우상단일수록 빈도와 방어율이 모두 높습니다.</p>
          </div>
          <div className="px-3 py-4 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 28, right: 56, left: 20, bottom: 32 }}>
                <CartesianGrid strokeDasharray="3 6" stroke="#F3F4F6" />
                <XAxis type="number" dataKey="x" domain={[76, 98]} tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis type="number" dataKey="y" domain={[60, 85]} tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} width={36} />
                <ZAxis range={[55, 55]} />
                <Scatter data={RESULT_SCATTER} fill="#2563EB" opacity={0.85} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}


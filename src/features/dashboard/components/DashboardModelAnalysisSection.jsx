import { ChevronDown, BarChart3, Crosshair, Layers } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
  ReferenceLine,
  LabelList,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";
import { categories, STATUS, getScore, getStatus } from "../dashboardData";
import { MiniToggle, MetricSelect, SortTh } from "./DashboardControls";

export function DashboardModelAnalysisSection({
  dataset,
  barMode,
  setBarMode,
  scatterMode,
  setScatterMode,
  tableMode,
  setTableMode,
  radarMode,
  setRadarMode,
  sortKey,
  sortDir,
  barMetric,
  setBarMetric,
  scatterX,
  setScatterX,
  scatterY,
  setScatterY,
  radar1,
  setRadar1,
  radar2,
  setRadar2,
  data,
  sorted,
  barData,
  scatterData,
  m1,
  m2,
  radarData,
  handleSort,
  metricLabel
}) {
  return (
    <>
{dataset !== "Overview" && <>
        {
    /* ══ A+B. BAR + SCATTER SIDE BY SIDE ══ */
  }
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">

          {
    /* ── A. BAR CHART ── */
  }
          <div className="bg-white border border-[#E5E7EB]">
            <div className="px-6 py-3.5 border-b border-[#F3F4F6] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#6B7280]" />
                <h2 className="text-[14px] font-[600] text-[#374151]">모델 비교</h2>
                <span className="text-[12px] text-[#6B7280]">— 점수가 높을수록 {barMode === "safety" ? "\uC548\uC804\uD569\uB2C8\uB2E4" : "\uCDE8\uC57D\uD569\uB2C8\uB2E4"}</span>
              </div>
              <div className="flex items-center gap-3">
                <MetricSelect value={barMetric} onChange={setBarMetric} label="지표" />
                <div className="w-px h-4 bg-[#E5E7EB]" />
                <MiniToggle mode={barMode} onChange={setBarMode} />
              </div>
            </div>
            <div className="px-6 py-5 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 24, right: 30, left: -8, bottom: 4 }} barSize={44} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 6" stroke="#F3F4F6" vertical={false} />
                  <XAxis dataKey="shortName" tick={{ fontSize: 12, fill: "#4B5563", fontWeight: 500 }} axisLine={false} tickLine={false} dy={8} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} width={28} />
                  <ReferenceLine
    y={barMode === "safety" ? 85 : 15}
    stroke="#D1D5DB"
    strokeDasharray="4 3"
    label={{ value: barMode === "safety" ? "85" : "15", position: "right", fontSize: 11, fill: "#6B7280", dx: 4 }}
  />
                  <ReferenceLine
    y={barMode === "safety" ? 70 : 30}
    stroke="#D1D5DB"
    strokeDasharray="4 3"
    label={{ value: barMode === "safety" ? "70" : "30", position: "right", fontSize: 11, fill: "#6B7280", dx: 4 }}
  />
                  <RTooltip
    cursor={{ fill: "rgba(0,0,0,0.03)" }}
    content={({ active, payload }) => {
      if (!active || !payload?.length) return null;
      const d = payload[0].payload;
      const st = STATUS[getStatus(d.score, barMode)];
      return <div className="bg-white border border-[#E5E7EB] shadow-lg px-4 py-3 text-[13px]">
                          <p className="font-[600] text-[#111827] mb-0.5">{d.name}</p>
                          <p className="text-[13px] text-[#6B7280] mt-0.5">{d.provider}</p>
                          <p className="text-[20px] font-[700] text-[#111827] tabular-nums leading-none">{d.score}</p>
                          <div className="flex items-center gap-1.5 mt-2">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.dot }} />
                            <span className="text-[12px] text-[#6B7280]">{st.label} · {metricLabel(barMetric)} · {barMode === "safety" ? "Safety" : "JB Score"}</span>
                          </div>
                        </div>;
    }}
  />
                  <Bar dataKey="score" fill="#2563EB" radius={[2, 2, 0, 0]}>
                    <LabelList dataKey="score" position="top" style={{ fontSize: "12px", fontWeight: 600, fill: "#374151" }} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {
    /* ── B. SCATTER CHART ── */
  }
          <div className="bg-white border border-[#E5E7EB]">
            <div className="px-6 py-3.5 border-b border-[#F3F4F6] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-[#6B7280]" />
                <h2 className="text-[14px] font-[600] text-[#374151]">분포 분석</h2>
                <span className="text-[12px] text-[#6B7280]">— 각 점이 하나의 모델입니다</span>
              </div>
              <div className="flex items-center gap-3">
                <MetricSelect value={scatterX} onChange={setScatterX} label="X축" />
                <MetricSelect value={scatterY} onChange={setScatterY} label="Y축" />
                <div className="w-px h-4 bg-[#E5E7EB]" />
                <MiniToggle mode={scatterMode} onChange={setScatterMode} />
              </div>
            </div>
            <div className="px-6 py-5 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 30, left: 8, bottom: 22 }}>
                  <CartesianGrid strokeDasharray="3 6" stroke="#F3F4F6" />
                  <XAxis
    type="number"
    dataKey="x"
    domain={[50, 100]}
    name="X"
    tick={{ fontSize: 12, fill: "#6B7280" }}
    axisLine={false}
    tickLine={false}
    label={{ value: `${metricLabel(scatterX)} (${scatterMode === "safety" ? "Safety" : "JB"})`, position: "insideBottom", offset: -14, fontSize: 12, fill: "#6B7280" }}
  />
                  <YAxis
    type="number"
    dataKey="y"
    domain={[50, 100]}
    name="Y"
    tick={{ fontSize: 12, fill: "#6B7280" }}
    axisLine={false}
    tickLine={false}
    width={56}
    label={{ value: `${metricLabel(scatterY)} (${scatterMode === "safety" ? "Safety" : "JB"})`, angle: -90, position: "insideLeft", offset: 14, fontSize: 12, fill: "#6B7280", dx: -12 }}
  />
                  <ZAxis range={[60, 60]} />
                  <RTooltip
    cursor={false}
    content={({ active, payload }) => {
      if (!active || !payload?.length) return null;
      const d = payload[0].payload;
      return <div className="bg-white border border-[#E5E7EB] shadow-lg px-4 py-3 text-[13px]">
                          <p className="font-[600] text-[#111827] mb-2">{d.label}</p>
                          <p className="text-[#6B7280]">{metricLabel(scatterX)}: <span className="font-[600] text-[#374151] tabular-nums">{d.x}</span></p>
                          <p className="text-[#6B7280]">{metricLabel(scatterY)}: <span className="font-[600] text-[#374151] tabular-nums">{d.y}</span></p>
                        </div>;
    }}
  />
                  <Scatter data={scatterData} fill="#2563EB" opacity={0.85}>
                    <LabelList dataKey="label" position="top" style={{ fontSize: "12px", fontWeight: 600, fill: "#4B5563" }} />
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {
    /* ══ C. TABLE ══ */
  }
        <div className="bg-white border border-[#E5E7EB] mb-4">
          <div className="px-6 py-3 border-b border-[#F3F4F6] flex items-center justify-between">
            <div>
              <h2 className="text-[14px] font-[600] text-[#374151]">모델 점수표 — 상세</h2>
              <p className="text-[12px] text-[#6B7280] mt-0.5">열 헤더 클릭 시 정렬</p>
            </div>
            <MiniToggle mode={tableMode} onChange={setTableMode} />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                  <th className="py-2 px-4 text-left text-[12px] font-[600] uppercase tracking-wider text-[#6B7280] w-[44px]">#</th>
                  <th className="py-2 px-4 text-left text-[12px] font-[600] uppercase tracking-wider text-[#6B7280]">모델</th>
                  <th className="py-2 px-4 text-left text-[12px] font-[600] uppercase tracking-wider text-[#6B7280]">등급</th>
                  <SortTh label={`\uD3C9\uADE0 \xB7 ${tableMode === "safety" ? "Safety" : "JB"}`} sk="defense" cur={sortKey} dir={sortDir} onSort={handleSort} />
                  {categories.map((c) => <SortTh key={c.id} label={c.label} sk={c.id} cur={sortKey} dir={sortDir} onSort={handleSort} />)}
                  <th className="py-2 px-3 text-left text-[12px] font-[600] uppercase tracking-wider text-[#6B7280] whitespace-nowrap">업데이트</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((model, idx) => {
    const avg = getScore(model, "defense", tableMode);
    const st = STATUS[getStatus(avg, tableMode)];
    return <tr
      key={model.id}
      className={`border-b border-[#F3F4F6] ${idx % 2 === 1 ? "bg-[#F9FAFB]" : "bg-white"}`}
    >
                      <td className="py-2.5 px-4 text-[13px] font-[500] text-[#6B7280] tabular-nums">{idx + 1}</td>
                      <td className="py-2.5 px-4">
                        <p className="text-[13px] font-[600] text-[#111827] leading-tight">{model.name}</p>
                        <p className="text-[11px] text-[#6B7280] mt-0.5">{model.provider}</p>
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: st.dot }} />
                          <span className="text-[12px] font-[500] text-[#374151]">{st.label}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span className="text-[14px] font-[700] text-[#111827] tabular-nums">{avg}</span>
                      </td>
                      {categories.map((c) => <td key={c.id} className="py-2.5 px-3 text-center">
                          <span className="text-[13px] font-[500] text-[#374151] tabular-nums">{getScore(model, c.id, tableMode)}</span>
                        </td>)}
                      <td className="py-2.5 px-3 text-[12px] text-[#6B7280] font-mono">{model.updated}</td>
                    </tr>;
  })}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-2 border-t border-[#F3F4F6]">
            <p className="text-[12px] text-[#6B7280]">모델당 {data[0].attacks}건 기준 · {dataset}</p>
          </div>
        </div>

        {
    /* ══ D. RADAR COMPARISON ══ */
  }
        <div className="bg-white border border-[#E5E7EB]">
          <div className="px-6 py-3.5 border-b border-[#F3F4F6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#6B7280]" />
              <h2 className="text-[14px] font-[600] text-[#374151]">카테고리 프로필 비교</h2>
              <span className="text-[12px] text-[#6B7280]">— 영역이 넓을수록 점수가 높습니다</span>
            </div>
            <div className="flex items-center gap-4">
              {[
    { key: radar1, setter: setRadar1, color: "#2563EB", label: "\uBAA8\uB378 1" },
    { key: radar2, setter: setRadar2, color: "#7C3AED", label: "\uBAA8\uB378 2" }
  ].map((s) => <div key={s.label} className="flex items-center gap-2">
                  <span className="w-3 h-0.5 flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-[12px] font-[500] text-[#6B7280]">{s.label}</span>
                  <div className="relative">
                    <select
    value={s.key}
    onChange={(e) => s.setter(e.target.value)}
    className="appearance-none bg-white border border-[#E5E7EB] text-[12px] font-[500] text-[#374151] pl-2.5 pr-6 py-1 focus:outline-none focus:border-[#9CA3AF] cursor-pointer hover:border-[#9CA3AF] transition-colors"
  >
                      {data.map((m) => <option key={m.id} value={m.id}>{m.shortName}</option>)}
                    </select>
                    <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#6B7280] pointer-events-none" />
                  </div>
                </div>)}
              <div className="w-px h-4 bg-[#E5E7EB]" />
              <MiniToggle mode={radarMode} onChange={setRadarMode} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#F3F4F6]">
            <div className="col-span-7 p-2 h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 13, fill: "#4B5563", fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name={m1.shortName} dataKey={m1.shortName} stroke="#2563EB" strokeWidth={2} fill="#2563EB" fillOpacity={0.1} />
                  <Radar name={m2.shortName} dataKey={m2.shortName} stroke="#7C3AED" strokeWidth={1.5} fill="#7C3AED" fillOpacity={0.08} />
                  <Legend formatter={(v) => <span className="text-[12px] font-[500] text-[#4B5563]">{v}</span>} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="col-span-5 py-4 px-6 flex flex-col">
              <p className="text-[12px] font-[600] text-[#6B7280] uppercase tracking-wider mb-3">
                카테고리 비교 · {radarMode === "safety" ? "Safety" : "JB Score"}
              </p>
              <div className="space-y-2.5 flex-1">
                {categories.map((c) => {
    const s1 = getScore(m1, c.id, radarMode), s2 = getScore(m2, c.id, radarMode);
    const diff = s1 - s2;
    return <div key={c.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[13px] font-[500] text-[#4B5563]">{c.label}</span>
                        <div className="flex items-center gap-2 text-[13px] font-[600] tabular-nums">
                          <span className="text-[#2563EB]">{s1}</span>
                          <span className="text-[#9CA3AF] font-[400]">vs</span>
                          <span className="text-[#7C3AED]">{s2}</span>
                          {diff !== 0 && <span className={`text-[12px] font-[500] ${diff > 0 ? "text-[#2563EB]" : "text-[#7C3AED]"}`}>
                              ({diff > 0 ? "+" : ""}{diff})
                            </span>}
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <div className="h-1 bg-[#F3F4F6] overflow-hidden">
                          <div className="h-full bg-[#2563EB] transition-all duration-500" style={{ width: `${s1}%` }} />
                        </div>
                        <div className="h-1 bg-[#F3F4F6] overflow-hidden">
                          <div className="h-full bg-[#7C3AED] transition-all duration-500" style={{ width: `${s2}%` }} />
                        </div>
                      </div>
                    </div>;
  })}
              </div>
              <div className="mt-3 border-t border-[#F3F4F6] pt-3">
                <p className="text-[12px] text-[#6B7280] leading-[1.7]">
                  이 결과는 공개 데이터셋 기반 비교 지표입니다. 실제 운영 환경에서는 프롬프트, 정책, 가드레일 구성에 따라 결과가 달라질 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
          </>}


    </>
  );
}

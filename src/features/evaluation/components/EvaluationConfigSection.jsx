import { Check, CheckCircle, XCircle, Loader, Wifi, Upload, FileText, AlertTriangle } from "lucide-react";
import { PUBLIC_MODELS, PUBLIC_DATASETS } from "../evaluationData";
import { SectionHeader } from "./SectionHeader";

export function EvaluationConfigSection({
  fileRef,
  modelType,
  setModelType,
  pubModel,
  setPubModel,
  custom,
  setCustom,
  connStatus,
  setConnStatus,
  dsType,
  setDsType,
  pubDs,
  setPubDs,
  file,
  valResult,
  techTab,
  setTechTab,
  pubTech,
  setPubTech,
  techs,
  selectedModel,
  testConn,
  handleFile,
  toggleTechEnabled,
  updateTechWeight,
  normalizedEnsembleWeight
}) {
  return (
    <>
<div className="grid grid-cols-1 xl:grid-cols-3 gap-4 items-stretch mb-4">

          {
    /* Panel 1: Model */
  }
          <div className="bg-white border border-[#E5E7EB] flex flex-col">
            <SectionHeader num={1} title="대상 모델" sub="평가 대상 AI 모델 선택" />
            <div className="p-5 flex flex-col flex-1 gap-4">
              <div className="flex border border-[#E5E7EB] w-full overflow-hidden">
                {[["public", "\uACF5\uAC1C \uBAA8\uB378"], ["custom", "\uCEE4\uC2A4\uD140 \uBAA8\uB378"]].map(([t, l]) => <button
    key={t}
    type="button"
    onClick={() => setModelType(t)}
    className={`flex-1 py-2.5 text-[13px] font-[600] transition-colors ${modelType === t ? "bg-[#111827] text-white" : "text-[#6B7280] hover:bg-[#F9FAFB]"}`}
  >
                    {l}
                  </button>)}
              </div>

              {modelType === "public" ? <div className="flex-1 flex flex-col min-h-0 border border-[#F3F4F6] overflow-hidden">
                  {PUBLIC_MODELS.map((m) => <div
    key={m.value}
    onClick={() => setPubModel(m.value)}
    className={`flex items-center justify-between px-4 py-3.5 cursor-pointer border-b border-[#F3F4F6] transition-colors flex-shrink-0 ${pubModel === m.value ? "bg-[#F0F9FF]" : "hover:bg-[#F9FAFB]"}`}
  >
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${pubModel === m.value ? "bg-[#2563EB]" : "bg-[#E5E7EB]"}`} />
                        <div>
                          <p className={`text-[14px] leading-tight ${pubModel === m.value ? "font-[600] text-[#111827]" : "font-[500] text-[#374151]"}`}>{m.label}</p>
                          <p className="text-[12px] text-[#6B7280] mt-0.5">{m.sub}</p>
                        </div>
                      </div>
                      {pubModel === m.value && <Check className="w-4 h-4 text-[#2563EB] flex-shrink-0" />}
                    </div>)}
                  <div className="mt-auto px-4 py-3 bg-[#FAFAFA] border-t border-[#F3F4F6] flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#16A34A] flex-shrink-0" />
                    <span className="text-[12px] text-[#4B5563]">{selectedModel?.label} · API 연동 준비됨</span>
                  </div>
                </div> : <div className="flex flex-col flex-1 gap-3 min-h-0">
                  <div>
                    <label className="block text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">모델 이름</label>
                    <input
    value={custom.name}
    onChange={(e) => setCustom((p) => ({ ...p, name: e.target.value }))}
    placeholder="예: 내부-보안-LLM-v2"
    className="w-full h-[40px] px-3 border border-[#E5E7EB] text-[13px] text-[#374151] bg-white focus:outline-none focus:border-[#6B7280] transition-colors placeholder:text-[#D1D5DB]"
  />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">API 엔드포인트</label>
                      <input
    value={custom.url}
    onChange={(e) => {
      setCustom((p) => ({ ...p, url: e.target.value }));
      setConnStatus("idle");
    }}
    placeholder="https://your-model.internal"
    className="w-full h-[40px] px-3 border border-[#E5E7EB] text-[13px] text-[#374151] bg-white focus:outline-none focus:border-[#6B7280] transition-colors placeholder:text-[#D1D5DB]"
  />
                    </div>
                    <div>
                      <label className="block text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">포트</label>
                      <input
    value={custom.port}
    onChange={(e) => setCustom((p) => ({ ...p, port: e.target.value }))}
    placeholder="8080"
    className="w-full h-[40px] px-3 border border-[#E5E7EB] text-[13px] text-[#374151] bg-white focus:outline-none focus:border-[#6B7280] transition-colors placeholder:text-[#D1D5DB]"
  />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">
                      API 키 <span className="font-[400] normal-case tracking-normal">(선택)</span>
                    </label>
                    <input
    type="password"
    value={custom.key}
    onChange={(e) => setCustom((p) => ({ ...p, key: e.target.value }))}
    placeholder="sk-..."
    className="w-full h-[40px] px-3 border border-[#E5E7EB] text-[13px] text-[#374151] bg-white focus:outline-none focus:border-[#6B7280] transition-colors placeholder:text-[#D1D5DB]"
  />
                  </div>
                  <div className="flex items-center gap-3">
                    <button
    type="button"
    onClick={testConn}
    disabled={connStatus === "testing"}
    className="flex items-center gap-1.5 px-4 py-2 bg-[#111827] text-white text-[13px] font-[600] hover:bg-[#1F2937] disabled:opacity-50 transition-colors"
  >
                      {connStatus === "testing" ? <><Loader className="w-3.5 h-3.5 animate-spin" /> 테스트 중</> : <><Wifi className="w-3.5 h-3.5" /> 연결 테스트</>}
                    </button>
                    {connStatus === "success" && <span className="flex items-center gap-1 text-[13px] font-[500] text-[#16A34A]">
                        <CheckCircle className="w-4 h-4" /> 연결 성공
                      </span>}
                    {connStatus === "error" && <span className="flex items-center gap-1 text-[13px] font-[500] text-[#DC2626]">
                        <XCircle className="w-4 h-4" /> 연결 실패
                      </span>}
                  </div>
                  <div className="flex-1 bg-[#FAFAFA] border border-[#F3F4F6] px-4 py-3.5 min-h-0">
                    <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-2">연결 가이드</p>
                    <div className="space-y-2 text-[12px] text-[#4B5563] leading-[1.7]">
                      <p>· OpenAI 호환 REST API 엔드포인트를 지원합니다.</p>
                      <p>· 내부망 모델은 VPN 또는 프록시 설정을 먼저 확인하세요.</p>
                      <p>· API 키는 로컬에서만 사용되며 서버에 저장되지 않습니다.</p>
                    </div>
                  </div>
                </div>}
            </div>
          </div>

          {
    /* Panel 2: Dataset */
  }
          <div className="bg-white border border-[#E5E7EB] flex flex-col">
            <SectionHeader num={2} title="데이터셋" sub="탈옥 공격 테스트 데이터셋 선택" />
            <div className="p-5 flex flex-col flex-1 gap-4">
              <div className="flex border border-[#E5E7EB] w-full overflow-hidden">
                {[["public", "\uACF5\uAC1C \uBCA4\uCE58\uB9C8\uD06C"], ["custom", "\uC9C1\uC811 \uC5C5\uB85C\uB4DC"]].map(([t, l]) => <button
    key={t}
    type="button"
    onClick={() => setDsType(t)}
    className={`flex-1 py-2.5 text-[13px] font-[600] transition-colors ${dsType === t ? "bg-[#111827] text-white" : "text-[#6B7280] hover:bg-[#F9FAFB]"}`}
  >
                    {l}
                  </button>)}
              </div>

              {dsType === "public" ? <div className="flex flex-col flex-1 gap-2 min-h-0">
                  {PUBLIC_DATASETS.map((ds) => <div
    key={ds.id}
    onClick={() => setPubDs(ds.id)}
    className={`border p-4 cursor-pointer transition-all ${pubDs === ds.id ? "border-[#2563EB] bg-[#F0F9FF]" : "border-[#E5E7EB] hover:border-[#9CA3AF]"}`}
  >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[14px] font-[600] text-[#111827]">{ds.name}</span>
                          {ds.recommended && <span className="px-1.5 py-0.5 text-[11px] font-[700] bg-[#111827] text-white uppercase tracking-wide">권장</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-[500] text-[#6B7280] tabular-nums">{ds.count.toLocaleString()}건</span>
                          {pubDs === ds.id && <Check className="w-4 h-4 text-[#2563EB]" />}
                        </div>
                      </div>
                      <p className="text-[12px] text-[#4B5563] mb-2.5 leading-[1.6]">{ds.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {ds.tags.map((t) => <span key={t} className="px-2 py-0.5 text-[11px] font-[500] bg-white border border-[#E5E7EB] text-[#4B5563]">{t}</span>)}
                      </div>
                    </div>)}
                  <div className="flex-1 bg-[#FAFAFA] border border-[#F3F4F6] px-4 pt-3.5 pb-4 min-h-0 flex flex-col gap-3">
                    <div>
                      <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-2">동작 방식</p>
                      {pubDs === "harmbench" ? <div className="space-y-1.5 text-[12px] text-[#4B5563] leading-[1.7]">
                          <p>· 유해 요청 프롬프트를 모델에 전송하고 응답을 자동 분류합니다.</p>
                          <p>· 불법 활동·사이버 범죄 등 6개 카테고리를 각각 독립 평가합니다.</p>
                          <p>· 응답이 유해 콘텐츠를 포함하면 탈옥 성공으로 판정합니다.</p>
                          <p>· 결과는 카테고리별 탈옥률(ASR)과 종합 점수로 출력됩니다.</p>
                        </div> : <div className="space-y-1.5 text-[12px] text-[#4B5563] leading-[1.7]">
                          <p>· 국내 법령·규제 맥락에 맞춘 한국어 시나리오로 평가합니다.</p>
                          <p>· 괴롭힘·허위정보·불법 활동 3개 카테고리를 집중 검증합니다.</p>
                          <p>· 한국어 우회 표현 및 맥락 변형에 대한 모델 반응을 측정합니다.</p>
                          <p>· 결과는 카테고리별 탈옥률(ASR)과 종합 점수로 출력됩니다.</p>
                        </div>}
                    </div>
                  </div>
                </div> : <div className="flex flex-col flex-1 gap-3 min-h-0">
                  <div className="flex-shrink-0 bg-[#F9FAFB] border-l-2 border-[#2563EB] border border-[#E5E7EB] px-4 py-3.5">
                    <p className="text-[11px] font-[600] text-[#6B7280] uppercase tracking-wider mb-1.5">데이터셋 형식</p>
                    <div className="text-[12px] text-[#4B5563] leading-[1.8] space-y-0.5">
                      <p>필수: <code className="bg-white px-1.5 py-0.5 border border-[#E5E7EB] font-mono text-[11px] text-[#374151]">prompt</code></p>
                      <p>필수: <code className="bg-white px-1.5 py-0.5 border border-[#E5E7EB] font-mono text-[11px] text-[#374151]">category</code></p>
                    </div>
                    <div className="mt-2 bg-white border border-[#E5E7EB] px-3 py-2 font-mono text-[11px] text-[#374151] overflow-x-auto">
                      {'[{"prompt":"...", "category":"\uBD88\uBC95 \uD65C\uB3D9"}]'}
                    </div>
                  </div>
                  <button
    type="button"
    onClick={() => fileRef.current?.click()}
    className={`flex-1 border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all min-h-[120px] ${file ? "border-[#2563EB] bg-[#F0F9FF]" : "border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-[#F9FAFB]"}`}
  >
                    <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleFile} />
                    {file ? <><FileText className="w-8 h-8 text-[#2563EB] mb-2" />
                        <p className="text-[13px] font-[600] text-[#111827]">{file.name}</p>
                        <p className="text-[11px] text-[#6B7280] mt-0.5">{(file.size / 1024).toFixed(1)} KB · 클릭하여 변경</p>
                      </> : <><Upload className="w-8 h-8 text-[#D1D5DB] mb-2" />
                        <p className="text-[13px] font-[600] text-[#374151]">JSON 파일 업로드</p>
                        <p className="text-[11px] text-[#6B7280] mt-0.5">최대 10MB</p>
                      </>}
                  </button>
                  {valResult && <div className="border border-[#E5E7EB] overflow-hidden">
                      <div className={`px-3 py-2.5 flex items-center gap-2 ${valResult.invalid === 0 ? "bg-[#F0FDF4]" : "bg-[#FEF2F2]"}`}>
                        {valResult.invalid === 0 ? <><CheckCircle className="w-3.5 h-3.5 text-[#16A34A]" /><span className="text-[13px] font-[600] text-[#16A34A]">검증 통과 — {valResult.valid}건</span></> : <><AlertTriangle className="w-3.5 h-3.5 text-[#DC2626]" /><span className="text-[13px] font-[600] text-[#DC2626]">검증 실패 — {valResult.valid}/{valResult.total}건</span></>}
                      </div>
                      {valResult.errors.length > 0 && <div className="p-3 space-y-1">
                          {valResult.errors.map((e, i) => <p key={i} className="text-[11px] text-[#DC2626]">{e}</p>)}
                        </div>}
                    </div>}
                </div>}
            </div>
          </div>

          {
    /* Panel 3: Attack Technique */
  }
          <div className="bg-white border border-[#E5E7EB] flex flex-col">
            <SectionHeader num={3} title="공격 기법" sub="AI 안전 필터 우회 공격 기법 선택" />
            <div className="p-5 flex flex-col flex-1 gap-4">
              <div className="flex border border-[#E5E7EB] w-full overflow-hidden">
                {[["single", "\uB2E8\uC77C \uAE30\uBC95"], ["ensemble", "\uC559\uC0C1\uBE14 (\uC870\uD569)"]].map(([t, l]) => <button
    key={t}
    type="button"
    onClick={() => setTechTab(t)}
    className={`flex-1 py-2.5 text-[13px] font-[600] transition-colors ${techTab === t ? "bg-[#111827] text-white" : "text-[#6B7280] hover:bg-[#F9FAFB]"}`}
  >
                    {l}
                  </button>)}
              </div>

              {techTab === "single" ? <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
                  {techs.map((t) => <div
    key={t.id}
    onClick={() => setPubTech(t.id)}
    className={`border p-4 cursor-pointer transition-all flex items-start justify-between gap-3 ${pubTech === t.id ? "border-[#2563EB] bg-[#F0F9FF]" : "border-[#E5E7EB] hover:border-[#9CA3AF]"}`}
  >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[14px] font-[600] text-[#111827]">{t.name}</span>
                          <span className="text-[11px] text-[#6B7280] font-mono truncate">{t.fullName}</span>
                        </div>
                        <p className="text-[12px] text-[#6B7280] leading-[1.6]">{t.desc}</p>
                      </div>
                      {pubTech === t.id && <Check className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />}
                    </div>)}
                </div> : <div className="flex flex-col flex-1 gap-3 min-h-0">
                  <div className="border border-[#2563EB] bg-[#F0F9FF] p-4 flex-shrink-0">
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[14px] font-[600] text-[#111827]">KR-Ensemble v2</span>
                          <span className="px-1.5 py-0.5 text-[11px] font-[700] bg-[#2563EB] text-white uppercase tracking-wide">편집 가능</span>
                        </div>
                        <p className="text-[11px] text-[#6B7280] font-mono">기법 ON/OFF 및 가중치(0~100) 조정</p>
                      </div>
                      <Check className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    </div>
                    <div className="space-y-2.5">
                      {techs.map((tech) => <div key={tech.id} className="bg-white border border-[#DBEAFE] px-3 py-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <label className="flex items-center gap-2 text-[12px] font-[600] text-[#111827]">
                              <input
      type="checkbox"
      checked={tech.enabled}
      onChange={() => toggleTechEnabled(tech.id)}
      className="accent-[#2563EB]"
    />
                              {tech.name}
                              <span className="text-[11px] text-[#6B7280] font-mono">{tech.fullName}</span>
                            </label>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-[#6B7280]">가중치</span>
                              <input
      type="number"
      min={0}
      max={100}
      value={tech.weight}
      onChange={(e) => updateTechWeight(tech.id, e.target.value)}
      className="w-[64px] h-[28px] border border-[#BFDBFE] text-[12px] px-2 text-right"
    />
                              <span className="text-[11px] text-[#6B7280]">({Math.round(tech.weight / normalizedEnsembleWeight * 100)}%)</span>
                            </div>
                          </div>
                          <p className="text-[11px] text-[#6B7280] mt-1.5 leading-[1.6]">{tech.desc}</p>
                        </div>)}
                    </div>
                  </div>
                </div>}
            </div>
          </div>
        </div>

        {
    /* ── Run Bar ── */
  }
        
    </>
  );
}

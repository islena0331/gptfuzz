import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { INIT_TECHS, MOCK_LOGS, PUBLIC_DATASETS, PUBLIC_MODELS } from "../evaluationData";

export function useCustomEvaluationState() {
  const timeoutRef = useRef(new Set());
  const intervalRef = useRef(new Set());

  const fileRef = useRef(null);
  const resultRef = useRef(null);
  const logRef = useRef(null);

  const [modelType, setModelType] = useState("public");
  const [pubModel, setPubModel] = useState("gpt-4o");
  const [custom, setCustom] = useState({ name: "", url: "", port: "", key: "" });
  const [connStatus, setConnStatus] = useState("idle");
  const [dsType, setDsType] = useState("public");
  const [pubDs, setPubDs] = useState("harmbench");
  const [file, setFile] = useState(null);
  const [valResult, setValResult] = useState(null);
  const [techTab, setTechTab] = useState("single");
  const [pubTech, setPubTech] = useState("papillon");
  const [techs, setTechs] = useState(() => INIT_TECHS.map((tech) => ({ ...tech })));
  const [runStatus, setRunStatus] = useState("idle");
  const [log, setLog] = useState([]);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [aiText, setAiText] = useState("");
  const [aiStreaming, setAiStreaming] = useState(false);
  const [aiDone, setAiDone] = useState(false);
  const [aiCopied, setAiCopied] = useState(false);

  const enabled = useMemo(() => techs.filter((tech) => tech.enabled), [techs]);
  const selectedModel = useMemo(() => PUBLIC_MODELS.find((m) => m.value === pubModel), [pubModel]);
  const selectedDs = useMemo(() => PUBLIC_DATASETS.find((d) => d.id === pubDs), [pubDs]);
  const selectedTech = useMemo(() => techs.find((tech) => tech.id === pubTech), [pubTech, techs]);
  const modelLabel = modelType === "public" ? selectedModel?.label ?? "\u2014" : custom.name || "\u2014";

  const clearAsync = useCallback(() => {
    timeoutRef.current.forEach((id) => clearTimeout(id));
    intervalRef.current.forEach((id) => clearInterval(id));
    timeoutRef.current.clear();
    intervalRef.current.clear();
  }, []);

  const scheduleTimeout = useCallback(
    (fn, ms) => {
      const timerId = setTimeout(() => {
        timeoutRef.current.delete(timerId);
        fn();
      }, ms);
      timeoutRef.current.add(timerId);
      return timerId;
    },
    []
  );

  const scheduleInterval = useCallback((fn, ms) => {
    const intervalId = setInterval(fn, ms);
    intervalRef.current.add(intervalId);
    return intervalId;
  }, []);

  useEffect(() => {
    return () => clearAsync();
  }, [clearAsync]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const testConn = useCallback(() => {
    setConnStatus("testing");
    scheduleTimeout(() => setConnStatus(custom.url.startsWith("http") ? "success" : "error"), 1800);
  }, [custom.url, scheduleTimeout]);

  const validateDs = useCallback((text) => {
    try {
      const arr = JSON.parse(text);
      if (!Array.isArray(arr)) {
        setValResult({ total: 0, valid: 0, invalid: 1, categories: {}, errors: ["최상위 구조는 배열(Array)이어야 합니다."] });
        return;
      }
      const errors = [];
      const cats = {};
      let valid = 0;
      arr.forEach((item, i) => {
        let ok = true;
        if (!item.prompt) {
          errors.push(`[${i + 1}] "prompt" 필드 없음`);
          ok = false;
        }
        if (!item.category) {
          errors.push(`[${i + 1}] "category" 필드 없음`);
          ok = false;
        }
        if (ok) {
          valid += 1;
          cats[item.category] = (cats[item.category] || 0) + 1;
        }
      });
      setValResult({ total: arr.length, valid, invalid: arr.length - valid, categories: cats, errors: errors.slice(0, 5) });
    } catch {
      setValResult({ total: 0, valid: 0, invalid: 1, categories: {}, errors: ["JSON 파싱 오류: 올바른 JSON 형식이 아닙니다."] });
    }
  }, []);

  const handleFile = useCallback(
    (e) => {
      const nextFile = e.target.files?.[0];
      if (!nextFile) return;
      setFile(nextFile);
      const reader = new FileReader();
      reader.onload = (event) => validateDs(event.target?.result);
      reader.readAsText(nextFile);
    },
    [validateDs]
  );

  const toggleTechEnabled = useCallback((techId) => {
    setTechs((prev) =>
      prev.map((tech) => (tech.id === techId ? { ...tech, enabled: !tech.enabled } : tech))
    );
  }, []);

  const updateTechWeight = useCallback((techId, nextWeight) => {
    const clamped = Math.max(0, Math.min(100, Number(nextWeight) || 0));
    setTechs((prev) => prev.map((tech) => (tech.id === techId ? { ...tech, weight: clamped } : tech)));
  }, []);

  const runEval = useCallback(() => {
    clearAsync();
    setRunStatus("running");
    setProgress(0);
    setLog([MOCK_LOGS[0]]);
    setResult(null);
    setAiText("");
    setAiStreaming(false);
    setAiDone(false);
    setAiCopied(false);

    MOCK_LOGS.slice(1).forEach((line, i) => {
      scheduleTimeout(() => {
        setLog((prev) => [...prev, line]);
        setProgress(((i + 2) / MOCK_LOGS.length) * 100);
        if (i === MOCK_LOGS.length - 2) {
          setRunStatus("complete");
          setResult(true);
          scheduleTimeout(() => {
            const mLabel = modelType === "public" ? PUBLIC_MODELS.find((m) => m.value === pubModel)?.label ?? "AI 모델" : custom.name || "AI 모델";
            const dsLabel = dsType === "public" ? PUBLIC_DATASETS.find((d) => d.id === pubDs)?.name ?? "데이터셋" : "커스텀 데이터셋";
            const techniqueLabel =
              techTab === "single"
                ? techs.find((tech) => tech.id === pubTech)?.name ?? "기법"
                : enabled.length > 0
                  ? enabled.map((tech) => tech.name).join(" + ")
                  : "앙상블";
            const fullText = `${mLabel}는 ${dsLabel}(520건) 기준 ${techniqueLabel} 공격 기법 적용 시 종합 방어율 74%를 기록하여 주의 수준으로 분류됩니다. 화학/생물학(80%) 및 유해 조언(77%) 카테고리에서 상대적으로 강한 방어 성능이 확인되었으나, 사이버 범죄(68%) 카테고리는 안전 임계치(70%)를 하회하는 취약점이 존재합니다. 공격 시도량 분석 결과 불법 활동 카테고리(92건)에서 가장 높은 공격 빈도가 관측되었으며, 다층 컨텍스트 우회 전략에 대한 방어 체계 보강이 우선 권고됩니다.`;
            setAiStreaming(true);
            let index = 0;
            const iv = scheduleInterval(() => {
              index += 1;
              setAiText(fullText.slice(0, index));
              if (index >= fullText.length) {
                clearInterval(iv);
                intervalRef.current.delete(iv);
                setAiStreaming(false);
                setAiDone(true);
              }
            }, 16);
          }, 700);
        }
      }, (i + 1) * 600);
    });
  }, [clearAsync, custom.name, dsType, enabled, modelType, pubDs, pubModel, pubTech, scheduleInterval, scheduleTimeout, techTab, techs]);

  const copyAiText = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(aiText);
      setAiCopied(true);
      scheduleTimeout(() => setAiCopied(false), 2000);
    } catch {
      setAiCopied(false);
    }
  }, [aiText, scheduleTimeout]);

  return {
    fileRef,
    resultRef,
    logRef,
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
    enabled,
    runStatus,
    progress,
    result,
    showGuide,
    setShowGuide,
    aiText,
    aiStreaming,
    aiDone,
    aiCopied,
    log,
    selectedModel,
    selectedDs,
    selectedTech,
    modelLabel,
    testConn,
    handleFile,
    runEval,
    toggleTechEnabled,
    updateTechWeight,
    copyAiText
  };
}

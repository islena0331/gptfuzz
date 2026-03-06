import { useMemo } from "react";
import { EvaluationHeaderSection } from "./EvaluationHeaderSection";
import { EvaluationConfigSection } from "./EvaluationConfigSection";
import { EvaluationRunBar } from "./EvaluationRunBar";
import { EvaluationResultsSection } from "./EvaluationResultsSection";

export function CustomEvaluationView({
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
}) {
  const normalizedEnsembleWeight = useMemo(() => {
    const total = enabled.reduce((sum, tech) => sum + tech.weight, 0);
    return total > 0 ? total : 1;
  }, [enabled]);

  const done1 = modelType === "public" || connStatus === "success";
  const done2 = dsType === "public" || file !== null;
  const done3 = techTab === "single" || enabled.length > 0;

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <EvaluationHeaderSection showGuide={showGuide} setShowGuide={setShowGuide} />

        <EvaluationConfigSection
          fileRef={fileRef}
          modelType={modelType}
          setModelType={setModelType}
          pubModel={pubModel}
          setPubModel={setPubModel}
          custom={custom}
          setCustom={setCustom}
          connStatus={connStatus}
          setConnStatus={setConnStatus}
          dsType={dsType}
          setDsType={setDsType}
          pubDs={pubDs}
          setPubDs={setPubDs}
          file={file}
          valResult={valResult}
          techTab={techTab}
          setTechTab={setTechTab}
          pubTech={pubTech}
          setPubTech={setPubTech}
          techs={techs}
          selectedModel={selectedModel}
          testConn={testConn}
          handleFile={handleFile}
          toggleTechEnabled={toggleTechEnabled}
          updateTechWeight={updateTechWeight}
          normalizedEnsembleWeight={normalizedEnsembleWeight}
        />

        <EvaluationRunBar
          done1={done1}
          done2={done2}
          done3={done3}
          modelLabel={modelLabel}
          dsType={dsType}
          selectedDs={selectedDs}
          file={file}
          techTab={techTab}
          selectedTech={selectedTech}
          enabled={enabled}
          runEval={runEval}
          runStatus={runStatus}
        />

        <EvaluationResultsSection
          runStatus={runStatus}
          resultRef={resultRef}
          progress={progress}
          logRef={logRef}
          log={log}
          result={result}
          aiText={aiText}
          aiStreaming={aiStreaming}
          aiDone={aiDone}
          aiCopied={aiCopied}
          copyAiText={copyAiText}
          dsType={dsType}
          selectedDs={selectedDs}
          file={file}
          techTab={techTab}
          selectedTech={selectedTech}
          enabled={enabled}
          modelLabel={modelLabel}
        />
      </div>
    </div>
  );
}


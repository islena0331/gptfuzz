import { EvaluationExecutionPanel } from "./EvaluationExecutionPanel";
import { EvaluationCompleteSection } from "./EvaluationCompleteSection";

export function EvaluationResultsSection({
  runStatus,
  resultRef,
  progress,
  logRef,
  log,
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
  return (
    <>
      {runStatus !== "idle" && (
        <div ref={resultRef} className="mt-4 space-y-4">
          <EvaluationExecutionPanel runStatus={runStatus} progress={progress} logRef={logRef} log={log} />
          <EvaluationCompleteSection
            runStatus={runStatus}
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
      )}
    </>
  );
}

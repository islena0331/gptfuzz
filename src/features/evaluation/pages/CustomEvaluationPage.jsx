import { CustomEvaluationView } from "../components/CustomEvaluationView";
import { useCustomEvaluationState } from "../hooks/useCustomEvaluationState";

function CustomEvaluation() {
  const state = useCustomEvaluationState();
  return <CustomEvaluationView {...state} />;
}

export { CustomEvaluation };


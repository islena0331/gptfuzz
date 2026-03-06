const DEFAULT_SAFETY_THRESHOLD = {
  safe: 85,
  warning: 70
};

const DATASET_SAFETY_THRESHOLDS = {
  "PublicSet v1": {
    safe: 80,
    warning: 65
  }
};

export function getDatasetSafetyThreshold(datasetName) {
  return DATASET_SAFETY_THRESHOLDS[datasetName] ?? DEFAULT_SAFETY_THRESHOLD;
}

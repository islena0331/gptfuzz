import { useMemo } from "react";
import { categories, modelData } from "../dashboardData";
import { getDatasetSafetyThreshold } from "../constants/overviewThresholds";
import { DatasetComparisonTable } from "./overview/DatasetComparisonTable";
import { DatasetDetailCard } from "./overview/DatasetDetailCard";

const BASE_MODEL_FIELDS = new Set(["id", "name", "shortName", "provider", "defense", "updated", "attacks"]);

const DATASET_META = {
  HarmBench: {
    subtitle: "공개 벤치마크",
    description: "연구/검증에서 자주 쓰이는 공개 기준 데이터셋"
  },
  "PublicSet v1": {
    subtitle: "실증 서비스 검증셋",
    description: "서비스 운영 시나리오 중심으로 구성한 실증형 검증 데이터셋"
  }
};

function average(values) {
  if (!values.length) return 0;
  const sum = values.reduce((acc, value) => acc + value, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

function latestDate(values) {
  return values.reduce((latest, value) => (value > latest ? value : latest), "");
}

function getSafetyStatus(datasetName, score) {
  const thresholds = getDatasetSafetyThreshold(datasetName);

  if (score >= thresholds.safe) {
    return {
      label: "안전",
      tone: "safe",
      color: "#16A34A",
      bg: "#F0FDF4",
      border: "#BBF7D0",
      threshold: thresholds.safe
    };
  }

  if (score >= thresholds.warning) {
    return {
      label: "주의",
      tone: "warning",
      color: "#CA8A04",
      bg: "#FFFBEB",
      border: "#FDE68A",
      threshold: thresholds.safe
    };
  }

  return {
    label: "위험",
    tone: "danger",
    color: "#DC2626",
    bg: "#FEF2F2",
    border: "#FECACA",
    threshold: thresholds.safe
  };
}

function buildDatasetSpec(name, categoryLabelMap) {
  const models = modelData[name] ?? [];
  const categoryKeys = new Set();

  models.forEach((model) => {
    Object.entries(model).forEach(([key, value]) => {
      if (BASE_MODEL_FIELDS.has(key)) return;
      if (typeof value === "number") categoryKeys.add(key);
    });
  });

  const categoryScores = Array.from(categoryKeys)
    .map((key) => {
      const values = models.map((model) => model[key]).filter((value) => typeof value === "number");
      return {
        key,
        label: categoryLabelMap.get(key) ?? key,
        score: average(values)
      };
    })
    .sort((a, b) => b.score - a.score);

  const avgSafety = average(models.map((model) => model.defense).filter((value) => typeof value === "number"));

  return {
    name,
    subtitle: DATASET_META[name]?.subtitle ?? "사용자 데이터셋",
    description: DATASET_META[name]?.description ?? "등록된 사용자 데이터셋",
    modelCount: models.length,
    providerCount: new Set(models.map((model) => model.provider).filter(Boolean)).size,
    promptCount: models.reduce((max, model) => Math.max(max, typeof model.attacks === "number" ? model.attacks : 0), 0),
    categoryCount: categoryScores.length,
    categories: categoryScores,
    avgSafety,
    status: getSafetyStatus(name, avgSafety),
    topCategory: categoryScores[0] ?? null,
    weakCategory: categoryScores[categoryScores.length - 1] ?? null,
    updated: latestDate(models.map((model) => model.updated).filter(Boolean))
  };
}

export function DashboardOverviewSection({ dataset }) {
  const categoryLabelMap = useMemo(() => {
    const map = new Map();
    categories.forEach((category) => map.set(category.id, category.label));
    return map;
  }, []);

  const specs = useMemo(
    () =>
      Object.keys(modelData)
        .filter((name) => name !== "Overview")
        .map((name) => buildDatasetSpec(name, categoryLabelMap))
        .sort((a, b) => b.avgSafety - a.avgSafety),
    [categoryLabelMap]
  );

  if (dataset !== "Overview") return null;

  return (
    <section className="mb-6 space-y-4">
      <DatasetComparisonTable specs={specs} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {specs.map((spec) => (
          <DatasetDetailCard key={`detail-${spec.name}`} spec={spec} />
        ))}
      </div>
    </section>
  );
}

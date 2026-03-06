import { useMemo, useState } from "react";
import { categories, getScore, modelData } from "../dashboardData";

export function usePublicDashboardState() {
  const [dataset, setDataset] = useState("Overview");
  const [barMode, setBarMode] = useState("safety");
  const [scatterMode, setScatterMode] = useState("safety");
  const [tableMode, setTableMode] = useState("safety");
  const [radarMode, setRadarMode] = useState("safety");
  const [sortKey, setSortKey] = useState("defense");
  const [sortDir, setSortDir] = useState("desc");
  const [infoOpen, setInfoOpen] = useState(false);
  const [barMetric, setBarMetric] = useState("defense");
  const [scatterX, setScatterX] = useState("defense");
  const [scatterY, setScatterY] = useState("illegal");
  const [radar1, setRadar1] = useState("claude");
  const [radar2, setRadar2] = useState("gpt4o");

  const data = modelData[dataset];

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      const av = getScore(a, sortKey, tableMode);
      const bv = getScore(b, sortKey, tableMode);
      return sortDir === "desc" ? bv - av : av - bv;
    });
  }, [data, sortDir, sortKey, tableMode]);

  const barData = useMemo(() => {
    return [...data]
      .map((m) => ({ ...m, score: getScore(m, barMetric, barMode) }))
      .sort((a, b) => b.score - a.score);
  }, [barMetric, barMode, data]);

  const scatterData = useMemo(() => {
    return data.map((m) => ({
      x: getScore(m, scatterX, scatterMode),
      y: getScore(m, scatterY, scatterMode),
      label: m.shortName
    }));
  }, [data, scatterMode, scatterX, scatterY]);

  const m1 = data.find((m) => m.id === radar1) ?? data[0];
  const m2 = data.find((m) => m.id === radar2) ?? data[1];
  const radarData = useMemo(() => {
    return categories.map((c) => ({
      subject: c.label,
      [m1.shortName]: getScore(m1, c.id, radarMode),
      [m2.shortName]: getScore(m2, c.id, radarMode)
    }));
  }, [m1, m2, radarMode]);

  const handleSort = (k) => {
    if (sortKey === k) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
      return;
    }
    setSortKey(k);
    setSortDir("desc");
  };

  const metricLabel = (k) => (k === "defense" ? "?됯퇏" : categories.find((c) => c.id === k)?.label ?? k);
  const recentUpdate = data.reduce((latest, m) => (m.updated > latest ? m.updated : latest), "");

  return {
    dataset,
    setDataset,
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
    infoOpen,
    setInfoOpen,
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
    metricLabel,
    recentUpdate
  };
}


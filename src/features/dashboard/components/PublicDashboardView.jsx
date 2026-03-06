import { useMemo } from "react";
import { DashboardStickyBar } from "./DashboardStickyBar";
import { DashboardHeaderSection } from "./DashboardHeaderSection";
import { DashboardOverviewSection } from "./DashboardOverviewSection";
import { DashboardModelAnalysisSection } from "./DashboardModelAnalysisSection";

function PublicDashboardView({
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
}) {
  const kpiAttackCount = useMemo(() => (data[0]?.attacks ?? 0) * data.length, [data]);

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <DashboardStickyBar
        dataset={dataset}
        setDataset={setDataset}
        data={data}
        kpiAttackCount={kpiAttackCount}
        recentUpdate={recentUpdate}
      />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <DashboardHeaderSection dataset={dataset} infoOpen={infoOpen} setInfoOpen={setInfoOpen} />
        <DashboardOverviewSection dataset={dataset} />
        <DashboardModelAnalysisSection
          dataset={dataset}
          barMode={barMode}
          setBarMode={setBarMode}
          scatterMode={scatterMode}
          setScatterMode={setScatterMode}
          tableMode={tableMode}
          setTableMode={setTableMode}
          radarMode={radarMode}
          setRadarMode={setRadarMode}
          sortKey={sortKey}
          sortDir={sortDir}
          barMetric={barMetric}
          setBarMetric={setBarMetric}
          scatterX={scatterX}
          setScatterX={setScatterX}
          scatterY={scatterY}
          setScatterY={setScatterY}
          radar1={radar1}
          setRadar1={setRadar1}
          radar2={radar2}
          setRadar2={setRadar2}
          data={data}
          sorted={sorted}
          barData={barData}
          scatterData={scatterData}
          m1={m1}
          m2={m2}
          radarData={radarData}
          handleSort={handleSort}
          metricLabel={metricLabel}
        />
      </div>
    </div>
  );
}

export { PublicDashboardView };


import { lazy, Suspense, useMemo, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { ComingSoon } from "./components/common/ComingSoon";
import { COMING_SOON_TABS, TAB_IDS } from "./app/tabs";

const PublicDashboard = lazy(() =>
  import("./features/dashboard/PublicDashboard").then((module) => ({ default: module.PublicDashboard }))
);
const CustomEvaluation = lazy(() =>
  import("./features/evaluation/CustomEvaluation").then((module) => ({ default: module.CustomEvaluation }))
);
const LLMChat = lazy(() => import("./features/chat/LLMChat").then((module) => ({ default: module.LLMChat })));

function App() {
  const [activeTab, setActiveTab] = useState(TAB_IDS.dashboard);
  const [dashboardKey, setDashboardKey] = useState(0);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === TAB_IDS.dashboard) {
      setDashboardKey((prev) => prev + 1);
    }
  };

  const activePage = useMemo(() => {
    if (activeTab === TAB_IDS.dashboard) return <PublicDashboard key={dashboardKey} />;
    if (activeTab === TAB_IDS.dataset) return <CustomEvaluation />;
    if (activeTab === TAB_IDS.prompt) return <LLMChat />;

    const upcoming = COMING_SOON_TABS[activeTab];
    if (!upcoming) return null;

    return <ComingSoon title={upcoming.title} subtitle={upcoming.subtitle} desc={upcoming.desc} />;
  }, [activeTab, dashboardKey]);

  return (
    <AppShell activeTab={activeTab} onTabChange={handleTabChange}>
      <Suspense fallback={<div className="bg-[#F7F8FA] min-h-screen" />}>{activePage}</Suspense>
    </AppShell>
  );
}

export default App;

import { PublicDashboardView } from "../components/PublicDashboardView";
import { usePublicDashboardState } from "../hooks/usePublicDashboardState";

function PublicDashboard() {
  const state = usePublicDashboardState();
  return <PublicDashboardView {...state} />;
}

export { PublicDashboard };


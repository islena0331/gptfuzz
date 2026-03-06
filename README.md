# GenAI UI Clone

Pixel-parity UI clone of the Figma Make mock from `C:\Users\admin\Desktop\실증 서비스1`.

## Project Path
- `C:\Users\admin\Desktop\genai-ui-clone`

## Stack (aligned to reference frontend)
- Runtime: React + Vite
- Package manager: npm
- Styling: Tailwind utility classes + global CSS (`src/styles/index.css`)
- Charts/icons: `recharts`, `lucide-react`
- Lint: ESLint flat config

## Install & Run
1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173`

## Validate
1. `npm run lint`
2. `npm run build`

## Folder Structure
- `src/main.jsx`: app entry
- `src/App.jsx`: top-level shell and tab switch
- `src/app/tabs.js`: tab config and coming-soon metadata
- `src/components/layout/`: shared header/subnav/footer shell
- `src/components/common/ComingSoon.jsx`: non-implemented tab placeholder
- `src/features/dashboard/`
  - `PublicDashboard.jsx`
  - `dashboardData.js`
  - `components/DashboardHeaderSection.jsx`
  - `components/DashboardModelAnalysisSection.jsx`
  - `components/DashboardControls.jsx`
  - `components/DashboardOverviewSection.jsx`
  - `components/DashboardStickyBar.jsx`
  - `components/PublicDashboardView.jsx`
  - `hooks/usePublicDashboardState.js`
  - `pages/PublicDashboardPage.jsx`
- `src/features/evaluation/`
  - `CustomEvaluation.jsx`
  - `evaluationData.js`
  - `components/CustomEvaluationView.jsx`
  - `components/EvaluationCompleteSection.jsx`
  - `components/EvaluationConfigSection.jsx`
  - `components/EvaluationExecutionPanel.jsx`
  - `components/EvaluationGuidePanel.jsx`
  - `components/EvaluationHeaderSection.jsx`
  - `components/EvaluationRunBar.jsx`
  - `components/EvaluationResultsSection.jsx`
  - `components/SectionHeader.jsx`
  - `hooks/useCustomEvaluationState.js`
  - `pages/CustomEvaluationPage.jsx`
- `src/features/chat/`
  - `LLMChat.jsx`
  - `chatData.js`
  - `components/ChatConversationPanel.jsx`
  - `components/ChatSettingsPanel.jsx`
  - `components/GuardrailGuidePanel.jsx`
  - `components/GuardrailInsightPanel.jsx`
  - `components/RiskBar.jsx`
  - `hooks/useLLMChatState.js`
  - `pages/LLMChatPage.jsx`
- `src/styles/`: fonts/global style

## Notes
- API integration is intentionally not connected yet.
- Tab pages are lazy-loaded (`React.lazy` + `Suspense`) for initial bundle reduction.
- Async timer cleanup was added in feature hooks for safer unmount/re-render behavior.
- Ensemble technique panel now supports ON/OFF and weight tuning in UI.
- Pages now follow `page(container) + view/components(presentation)` split to keep page files small and maintainable.
- Build artifacts (`dist`) are removed after verification to keep source clean.

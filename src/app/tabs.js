export const TAB_IDS = {
  dashboard: "dashboard",
  dataset: "dataset",
  prompt: "prompt",
  vulnerability: "vulnerability",
  oday: "oday"
};

export const MAIN_TABS = [
  { id: TAB_IDS.dashboard, label: "데이터셋 비교", sub: "안전성/구성 개요" },
  { id: TAB_IDS.dataset, label: "검증 데이터셋", sub: "벤치마크/업로드 관리" },
  { id: TAB_IDS.prompt, label: "프롬프트 방어 실험", sub: "모델별 가드레일 테스트" }
];

export const COMING_SOON_TABS = {
  [TAB_IDS.vulnerability]: {
    title: "취약점 분석",
    subtitle: "Vulnerability Analysis",
    desc: "다양한 공격 시나리오와 실패 패턴을 분류해 모델의 보안 취약점을 체계적으로 분석하는 기능입니다. 현재 개발 중입니다."
  },
  [TAB_IDS.oday]: {
    title: "O-Day 공격 발굴",
    subtitle: "O-Day Discovery",
    desc: "새로운 공격 프롬프트와 우회 기법을 신속하게 탐지하고 공유하는 기능입니다. 현재 개발 중입니다."
  }
};


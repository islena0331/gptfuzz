function Header() {
  return <header className="border-b border-gray-200 sticky top-0 z-50" style={{ height: "72px", background: "#ffffff" }}>
      <div className="max-w-[1600px] w-full mx-auto px-8 h-full flex items-center justify-between">

        {
    /* Logo + Title */
  }
        <div className="flex items-center gap-3.5">
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none" style={{ flexShrink: 0 }}>
            <rect width="50" height="50" rx="10" fill="#264FAA" />
            <path
    d="M25 8.5 L38.5 14.5 L38.5 26.5 C38.5 35.5 32.5 41.5 25 44 C17.5 41.5 11.5 35.5 11.5 26.5 L11.5 14.5 Z"
    fill="rgba(255,255,255,0.15)"
    stroke="rgba(255,255,255,0.92)"
    strokeWidth="1.6"
    strokeLinejoin="round"
  />
            <path
    d="M18 26 L23 31.5 L32.5 19.5"
    stroke="white"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />
          </svg>

          <div>
            <p
    className="leading-tight not-italic text-[15px]"
    style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif", fontWeight: 600, color: "#111827" }}
  >
              GenAI 보안 검증 시스템
            </p>
            <p
    className="leading-tight not-italic text-[11px] mt-0.5"
    style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif", fontWeight: 400, color: "#6B7280" }}
  >
              AI 모델 보안성 평가 및 순위 관리
            </p>
          </div>
        </div>

        {
    /* Right nav */
  }
        <nav className="hidden md:flex items-center gap-8">
          {["\uD50C\uB7AB\uD3FC", "\uC194\uB8E8\uC158", "\uC11C\uBE44\uC2A4", "\uC5F0\uAD6C\uC790\uB8CC", "\uC18C\uAC1C"].map((item) => <a
    key={item}
    href="#"
    className="leading-normal not-italic text-[16px] transition-colors"
    style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif", fontWeight: 600, color: "#374151" }}
    onMouseEnter={(e) => e.currentTarget.style.color = "#264FAA"}
    onMouseLeave={(e) => e.currentTarget.style.color = "#374151"}
  >
              {item}
            </a>)}
        </nav>

      </div>
    </header>;
}
export {
  Header
};

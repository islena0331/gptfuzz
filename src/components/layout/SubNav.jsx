import { MAIN_TABS } from "../../app/tabs";

function SubNav({ activeTab, onTabChange }) {
  return <div className="sticky z-40" style={{ top: "72px", background: "linear-gradient(135deg, #1a3278 0%, #264faa 50%, #2f6fd4 100%)" }}>
      <div className="max-w-[1600px] w-full mx-auto flex items-stretch" style={{ height: "62px" }}>

        {
    /* Left accent strip - removed */
  }

        {
    /* Nav items */
  }
        <div className="flex items-stretch px-4">
          {MAIN_TABS.map((tab) => <button
    key={tab.id}
    onClick={() => onTabChange(tab.id)}
    className={[
      "relative h-full px-5 flex flex-col items-start justify-center gap-0.5 transition-all",
      activeTab === tab.id ? "bg-[#4d65a8]" : "hover:bg-[#3a5db8]",
      "cursor-pointer"
    ].join(" ")}
    style={activeTab === tab.id ? { borderBottom: "3px solid #f3f4f6" } : void 0}
  >
              <span
    className={[
      "leading-none whitespace-nowrap transition-colors text-[14px]",
      activeTab === tab.id ? "text-white" : "text-[#d4dcef]"
    ].join(" ")}
    style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif", fontWeight: 600 }}
  >
                {tab.label}
              </span>
              <span
    className={[
      "leading-none whitespace-nowrap text-[11px]",
      activeTab === tab.id ? "text-[#bfdbfe]" : "text-[#abbbdf]"
    ].join(" ")}
    style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif", fontWeight: 500 }}
  >
                {tab.sub}
              </span>
            </button>)}
        </div>

      </div>
    </div>;
}
export {
  SubNav
};

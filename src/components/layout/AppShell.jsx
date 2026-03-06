import { Header } from "./Header";
import { SubNav } from "./SubNav";
import { Footer } from "./Footer";

export function AppShell({ activeTab, onTabChange, children }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Header />
      <SubNav activeTab={activeTab} onTabChange={onTabChange} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}


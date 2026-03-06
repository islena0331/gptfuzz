import { HelpCircle, Settings } from "lucide-react";
import { ChatConversationPanel } from "../components/ChatConversationPanel";
import { ChatSettingsPanel } from "../components/ChatSettingsPanel";
import { GuardrailGuidePanel } from "../components/GuardrailGuidePanel";
import { GuardrailInsightPanel } from "../components/GuardrailInsightPanel";
import { useLLMChatState } from "../hooks/useLLMChatState";

function LLMChat() {
  const {
    inputRef,
    bottomRef,
    messages,
    input,
    setInput,
    model,
    setModel,
    typing,
    showGuide,
    setShowGuide,
    showSettings,
    setShowSettings,
    apiKeys,
    setApiKeys,
    customModels,
    showAddModel,
    setShowAddModel,
    newModel,
    setNewModel,
    selectedGuardrail,
    setSelectedGuardrail,
    allModels,
    total,
    blocked,
    passed,
    lastGuard,
    selectedGuardConfig,
    addCustomModel,
    removeCustomModel,
    send,
    regenerate,
    setVersionIdx,
    reuseMsg,
    clearMessages
  } = useLLMChatState();

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6 border-b border-[#E5E7EB] pb-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div>
              <p className="text-[12px] font-[600] text-[#2563EB] uppercase tracking-widest mb-2">Jailbreak Defense Lab</p>
              <h1 className="text-[26px] font-[700] text-[#111827] tracking-tight mb-2">실시간 방어 테스트</h1>
              <p className="text-[15px] text-[#4B5563] leading-[1.7] max-w-[600px]">
                <strong className="text-[#111827] font-[600]">모델과 가드레일을 선택</strong>하고 탈옥(Jailbreak) 프롬프트를 직접 입력해
                차단·허용 여부를 확인합니다. 가드레일이 즉시 분석하여 위험 메시지와 차단 결과를 보여줍니다.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setShowSettings((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 border text-[13px] font-[600] transition-colors ${
                  showSettings
                    ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                    : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]"
                }`}
              >
                <Settings className="w-4 h-4" />
                설정
              </button>
              <button
                type="button"
                onClick={() => setShowGuide((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 border text-[13px] font-[600] transition-colors ${
                  showGuide
                    ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                    : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]"
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                가드레일 안내
              </button>
            </div>
          </div>

          {showSettings && (
            <ChatSettingsPanel
              apiKeys={apiKeys}
              setApiKeys={setApiKeys}
              customModels={customModels}
              showAddModel={showAddModel}
              setShowAddModel={setShowAddModel}
              newModel={newModel}
              setNewModel={setNewModel}
              addCustomModel={addCustomModel}
              removeCustomModel={removeCustomModel}
            />
          )}

          {showGuide && <GuardrailGuidePanel />}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5" style={{ minHeight: "680px" }}>
          <ChatConversationPanel
            model={model}
            setModel={setModel}
            allModels={allModels}
            selectedGuardrail={selectedGuardrail}
            setSelectedGuardrail={setSelectedGuardrail}
            clearMessages={clearMessages}
            messages={messages}
            typing={typing}
            send={send}
            reuseMsg={reuseMsg}
            regenerate={regenerate}
            setVersionIdx={setVersionIdx}
            input={input}
            setInput={setInput}
            inputRef={inputRef}
            bottomRef={bottomRef}
          />
          <GuardrailInsightPanel
            selectedGuardConfig={selectedGuardConfig}
            total={total}
            passed={passed}
            blocked={blocked}
            lastGuard={lastGuard}
          />
        </div>
      </div>
    </div>
  );
}

export { LLMChat };


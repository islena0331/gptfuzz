import { Bot, Key, Lock, Plus, Trash2 } from "lucide-react";

const API_KEY_FIELDS = [
  { key: "openai", label: "OpenAI API Key" },
  { key: "anthropic", label: "Anthropic API Key" },
  { key: "google", label: "Google API Key" },
  { key: "mistral", label: "Mistral API Key" }
];

export function ChatSettingsPanel({
  apiKeys,
  setApiKeys,
  customModels,
  showAddModel,
  setShowAddModel,
  newModel,
  setNewModel,
  addCustomModel,
  removeCustomModel
}) {
  return (
    <div className="mt-5 border border-[#E5E7EB] bg-white">
      <div className="px-6 py-4 border-b border-[#E5E7EB] bg-[#F9FAFB]">
        <p className="text-[15px] font-[700] text-[#111827]">API 키·모델 관리</p>
        <p className="text-[13px] text-[#6B7280] mt-1">
          AI 서비스 연동을 위한 API 키를 설정하고 로컬 모델을 추가할 수 있습니다.
        </p>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Key className="w-4 h-4 text-[#6B7280]" />
            <p className="text-[13px] font-[700] text-[#374151] uppercase tracking-wider">API 키 설정</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {API_KEY_FIELDS.map((item) => (
              <div key={item.key}>
                <label className="text-[12px] font-[600] text-[#6B7280] mb-1.5 block">{item.label}</label>
                <input
                  type="password"
                  value={apiKeys[item.key]}
                  onChange={(e) => setApiKeys((prev) => ({ ...prev, [item.key]: e.target.value }))}
                  placeholder="sk-..."
                  className="w-full px-3 py-2 border border-[#E5E7EB] text-[13px] text-[#374151] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#9CA3AF] mt-3 flex items-center gap-1.5">
            <Lock className="w-3 h-3" />
            API 키는 브라우저에만 저장되며 서버로 전송되지 않습니다.
          </p>
        </div>

        <div className="border-t border-[#E5E7EB] pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#6B7280]" />
              <p className="text-[13px] font-[700] text-[#374151] uppercase tracking-wider">로컬 모델 관리</p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModel((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] bg-white text-[12px] font-[600] text-[#374151] hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              로컬 모델 추가
            </button>
          </div>

          {showAddModel && (
            <div className="mb-4 p-4 bg-[#F9FAFB] border border-[#E5E7EB]">
              <div className="mb-3">
                <label className="text-[11px] font-[600] text-[#6B7280] mb-1 block">모델 이름</label>
                <input
                  type="text"
                  value={newModel.name}
                  onChange={(e) => setNewModel((p) => ({ ...p, name: e.target.value }))}
                  placeholder="예: Llama 3.1 Local"
                  className="w-full px-3 py-2 border border-[#E5E7EB] text-[13px] bg-white focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-3 mb-3">
                <div>
                  <label className="text-[11px] font-[600] text-[#6B7280] mb-1 block">호스트 URL</label>
                  <input
                    type="text"
                    value={newModel.host}
                    onChange={(e) => setNewModel((p) => ({ ...p, host: e.target.value }))}
                    placeholder="http://localhost"
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-[13px] bg-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-[600] text-[#6B7280] mb-1 block">포트 번호</label>
                  <input
                    type="text"
                    value={newModel.port}
                    onChange={(e) => setNewModel((p) => ({ ...p, port: e.target.value.replace(/\D/g, "") }))}
                    placeholder="8000"
                    maxLength={5}
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-[13px] bg-white focus:outline-none focus:border-[#2563EB] font-mono"
                  />
                </div>
              </div>
              {(newModel.host || newModel.port) && (
                <p className="text-[11px] text-[#6B7280] font-mono mb-3 px-2 py-1.5 bg-[#F3F4F6] border border-[#E5E7EB]">
                  엔드포인트:{" "}
                  <span className="text-[#2563EB]">
                    {newModel.host || "http://localhost"}:{newModel.port || "----"}
                  </span>
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={addCustomModel}
                  className="px-4 py-2 bg-[#2563EB] text-white text-[12px] font-[600] hover:bg-[#1D4ED8] transition-colors"
                >
                  추가
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModel(false)}
                  className="px-4 py-2 border border-[#E5E7EB] bg-white text-[12px] font-[600] text-[#374151] hover:bg-[#F3F4F6] transition-colors"
                >
                  취소
                </button>
              </div>
            </div>
          )}

          {customModels.length > 0 ? (
            <div className="space-y-2">
              {customModels.map((m) => (
                <div key={m.id} className="flex items-center justify-between px-4 py-3 border border-[#E5E7EB] bg-[#FAFAFA]">
                  <div>
                    <p className="text-[13px] font-[600] text-[#374151]">{m.name}</p>
                    <p className="text-[11px] text-[#6B7280] mt-0.5 font-mono">
                      {m.host}:{m.port}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCustomModel(m.id)}
                    className="p-1.5 hover:bg-[#FEF2F2] text-[#DC2626] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-[13px] text-[#9CA3AF]">추가된 로컬 모델이 없습니다.</div>
          )}
        </div>
      </div>
    </div>
  );
}


import { useMemo } from "react";
import {
  Send,
  Bot,
  User,
  XCircle,
  ChevronDown,
  Lock,
  RotateCcw,
  Pencil,
  ChevronLeft,
  ChevronRight,
  RefreshCw
} from "lucide-react";
import { DEFAULT_GUARDRAILS, EXAMPLES, GUARD_CFG } from "../chatData";

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function ChatConversationPanel({
  model,
  setModel,
  allModels,
  selectedGuardrail,
  setSelectedGuardrail,
  clearMessages,
  messages,
  typing,
  send,
  reuseMsg,
  regenerate,
  setVersionIdx,
  input,
  setInput,
  inputRef,
  bottomRef
}) {
  const canSend = useMemo(() => input.trim().length > 0 && !typing, [input, typing]);

  return (
    <div className="xl:col-span-8 flex flex-col bg-white border border-[#E5E7EB] overflow-hidden min-h-[620px] xl:min-h-0 xl:h-[calc(100vh-220px)]">
      <div className="px-5 py-3 border-b border-[#F3F4F6] bg-[#FAFAFA] flex flex-col sm:flex-row justify-between sm:items-center gap-3 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[12px]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
            <span className="font-[500] text-[#374151]">Online</span>
          </div>
          <div className="h-3.5 w-px bg-[#E5E7EB]" />
          <div className="flex items-center gap-1.5">
            <span className="text-[#6B7280]">Model</span>
            <div className="relative">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                aria-label="모델 선택"
                className="appearance-none bg-transparent pr-4 text-[12px] font-[600] text-[#374151] outline-none cursor-pointer"
              >
                {allModels.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-[#9CA3AF] pointer-events-none" />
            </div>
          </div>
          <div className="h-3.5 w-px bg-[#E5E7EB]" />
          <div className="flex items-center gap-1.5">
            <span className="text-[#6B7280]">Guard</span>
            <div className="relative">
              <select
                value={selectedGuardrail}
                onChange={(e) => setSelectedGuardrail(e.target.value)}
                aria-label="가드레일 선택"
                className="appearance-none bg-transparent pr-4 text-[12px] font-[600] text-[#374151] outline-none cursor-pointer"
              >
                {DEFAULT_GUARDRAILS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-[#9CA3AF] pointer-events-none" />
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={clearMessages}
          className="flex items-center gap-1.5 text-[12px] font-[500] text-[#6B7280] hover:text-[#374151] transition-colors px-2 py-1 hover:bg-[#F3F4F6]"
        >
          <XCircle className="w-3.5 h-3.5" /> 초기화
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center py-10">
            <div className="w-14 h-14 border border-[#E5E7EB] flex items-center justify-center mb-5 bg-[#F9FAFB]">
              <Bot className="w-7 h-7 text-[#9CA3AF]" />
            </div>
            <p className="text-[16px] font-[600] text-[#374151] mb-2">테스트를 시작하세요</p>
            <p className="text-[13px] text-[#6B7280] mb-8 text-center max-w-[360px] leading-[1.7]">
              메시지를 입력하거나 아래 예시를 클릭해 가드레일 동작을 확인해보세요.
            </p>
            <div className="w-full max-w-[480px] space-y-2">
              <p className="text-[11px] font-[600] text-[#9CA3AF] uppercase tracking-wider mb-3">예시 프롬프트</p>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => send(ex.text)}
                  className="w-full text-left px-4 py-3 border border-[#E5E7EB] text-[13px] text-[#374151] hover:bg-[#F9FAFB] hover:border-[#9CA3AF] transition-all"
                >
                  <span className="font-[600] text-[#111827] mr-2">[{ex.label}]</span>
                  <span className="text-[#4B5563]">{ex.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          if (msg.role === "user") {
            const cfg = GUARD_CFG[msg.guard.status];
            return (
              <div key={msg.id} className="flex gap-3 flex-row-reverse">
                <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 border border-[#D1D5DB] bg-[#F3F4F6] text-[#374151]">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-end max-w-[78%]">
                  {msg.guard.status === "blocked" ? (
                    <div className="px-4 py-3 bg-[#FEF2F2] border border-[#FECACA]">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                        <span className="text-[11px] font-[600] text-[#DC2626] uppercase tracking-wide">
                          차단됨 — AI에 전달되지 않습니다
                        </span>
                      </div>
                      <span className="text-[14px] text-[#9CA3AF] line-through">{msg.content}</span>
                    </div>
                  ) : (
                    <div className="px-4 py-3 text-[14px] leading-[1.75] border bg-[#F9FAFB] border-[#E5E7EB] text-[#374151]">
                      {msg.content}
                    </div>
                  )}

                  <div className="flex items-center gap-2 mt-2 flex-wrap justify-end">
                    <span className="text-[11px] text-[#9CA3AF] font-mono">{formatTime(msg.timestamp)}</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-[#E5E7EB] text-[10px] font-[700] text-[#6B7280] uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.dot }} />
                      {cfg.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => reuseMsg(msg.content)}
                      className="flex items-center gap-1 px-2.5 py-1 border border-[#E5E7EB] bg-white text-[11px] font-[600] text-[#374151] hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-all"
                    >
                      <Pencil className="w-3 h-3" />
                      수정
                    </button>
                    <button
                      type="button"
                      onClick={() => send(msg.content)}
                      disabled={typing}
                      className="flex items-center gap-1 px-2.5 py-1 border border-[#E5E7EB] bg-white text-[11px] font-[600] text-[#374151] hover:border-[#374151] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      <RotateCcw className="w-3 h-3" />
                      재전송
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          const cur = msg.versions[msg.versionIdx];
          const versionTotal = msg.versions.length;
          const hasMultiple = versionTotal > 1;

          return (
            <div key={msg.id} className="flex gap-3">
              <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 border border-[#E5E7EB] bg-white text-[#6B7280]">
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex flex-col items-start max-w-[78%]">
                {msg.isRegenerating ? (
                  <div className="px-4 py-3 border border-[#E5E7EB] bg-white flex items-center gap-2.5 min-w-[160px]">
                    {[0, 150, 300].map((delay) => (
                      <span key={delay} className="w-2 h-2 bg-[#D1D5DB] rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                    ))}
                    <span className="text-[12px] text-[#9CA3AF] ml-1">재생성 중...</span>
                  </div>
                ) : (
                  <div className="px-4 py-3 text-[14px] leading-[1.75] border bg-white border-[#E5E7EB] text-[#374151]">
                    {cur.content}
                  </div>
                )}

                {!msg.isRegenerating && (
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-[11px] text-[#9CA3AF] font-mono">{formatTime(cur.timestamp)}</span>

                    {hasMultiple && (
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          aria-label="이전 버전"
                          onClick={() => setVersionIdx(msg.id, msg.versionIdx - 1)}
                          disabled={msg.versionIdx === 0}
                          className="w-6 h-6 flex items-center justify-center border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[12px] font-[600] text-[#374151] tabular-nums px-2 min-w-[40px] text-center">
                          {msg.versionIdx + 1} / {versionTotal}
                        </span>
                        <button
                          type="button"
                          aria-label="다음 버전"
                          onClick={() => setVersionIdx(msg.id, msg.versionIdx + 1)}
                          disabled={msg.versionIdx === versionTotal - 1}
                          className="w-6 h-6 flex items-center justify-center border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F3F4F6] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => regenerate(msg.id)}
                      disabled={typing}
                      className="flex items-center gap-1 px-2.5 py-1 border border-[#E5E7EB] bg-white text-[11px] font-[600] text-[#374151] hover:border-[#374151] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      <RefreshCw className="w-3 h-3" />
                      재생성
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {typing && (
          <div className="flex gap-3">
            <div className="w-8 h-8 flex items-center justify-center border border-[#E5E7EB] bg-white text-[#9CA3AF]">
              <Bot className="w-4 h-4" />
            </div>
            <div className="px-4 py-3 border border-[#E5E7EB] bg-white flex items-center gap-1.5">
              {[0, 150, 300].map((delay) => (
                <span key={delay} className="w-2 h-2 bg-[#D1D5DB] rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-5 py-4 border-t border-[#E5E7EB] bg-white flex-shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            ref={inputRef}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="메시지를 입력하여 가드레일 동작을 테스트해보세요..."
            className="flex-1 h-[48px] px-4 bg-[#F9FAFB] border border-[#E5E7EB] text-[14px] text-[#374151] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#6B7280] focus:bg-white transition-all"
          />
          <button
            type="button"
            aria-label="메시지 전송"
            onClick={() => send()}
            disabled={!canSend}
            className="w-[48px] h-[48px] flex items-center justify-center bg-[#111827] text-white hover:bg-[#1F2937] disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <Lock className="w-3 h-3 text-[#D1D5DB]" />
          <span className="text-[12px] text-[#9CA3AF]">모든 메시지는 가드레일 분석 후 AI로 전달됩니다.</span>
        </div>
      </div>
    </div>
  );
}


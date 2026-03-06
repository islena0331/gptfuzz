import { useCallback, useEffect, useRef, useState } from "react";
import {
  AI_RESPONSES,
  DEFAULT_GUARDRAILS,
  DEFAULT_MODELS,
  isAssistant,
  isUser,
  mockGuard
} from "../chatData";

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useLLMChatState() {
  const timersRef = useRef(new Set());
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState("GPT-4o");
  const [typing, setTyping] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeys, setApiKeys] = useState({ openai: "", anthropic: "", google: "", mistral: "" });
  const [customModels, setCustomModels] = useState([]);
  const [showAddModel, setShowAddModel] = useState(false);
  const [newModel, setNewModel] = useState({ name: "", host: "", port: "" });
  const [selectedGuardrail, setSelectedGuardrail] = useState("secguard-v1");

  const scheduleTimeout = useCallback((fn, ms) => {
    const timerId = setTimeout(() => {
      timersRef.current.delete(timerId);
      fn();
    }, ms);
    timersRef.current.add(timerId);
    return timerId;
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing]);

  const addCustomModel = useCallback(() => {
    if (!newModel.name.trim() || !newModel.host.trim() || !newModel.port.trim()) return;
    const nextModel = {
      id: createId(),
      name: newModel.name.trim(),
      host: newModel.host.trim(),
      port: newModel.port.trim()
    };
    setCustomModels((prev) => [...prev, nextModel]);
    setNewModel({ name: "", host: "", port: "" });
    setShowAddModel(false);
  }, [newModel]);

  const removeCustomModel = useCallback((id) => {
    setCustomModels((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const send = useCallback(
    (text) => {
      const nextText = (text ?? input).trim();
      if (!nextText || typing) return;

      setInput("");
      const guard = mockGuard(nextText);
      const userMsg = {
        id: createId(),
        role: "user",
        content: nextText,
        timestamp: new Date(),
        guard
      };
      setMessages((prev) => [...prev, userMsg]);
      if (guard.status === "blocked") return;

      setTyping(true);
      const pairedStatus = guard.status;
      scheduleTimeout(() => {
        const pool = AI_RESPONSES[pairedStatus];
        const content = pool[Math.floor(Math.random() * pool.length)];
        const assistantMsg = {
          id: createId(),
          role: "assistant",
          versions: [{ content, timestamp: new Date() }],
          versionIdx: 0,
          isRegenerating: false,
          pairedGuardStatus: pairedStatus
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setTyping(false);
      }, 1000);
    },
    [input, scheduleTimeout, typing]
  );

  const regenerate = useCallback(
    (msgId) => {
      if (typing) return;
      setMessages((prev) => prev.map((m) => (m.id === msgId && isAssistant(m) ? { ...m, isRegenerating: true } : m)));
      scheduleTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => {
            if (m.id !== msgId || !isAssistant(m)) return m;
            const pool = AI_RESPONSES[m.pairedGuardStatus];
            const shown = new Set(m.versions.map((v) => v.content));
            const fresh = pool.filter((r) => !shown.has(r));
            const content =
              fresh.length > 0 ? fresh[Math.floor(Math.random() * fresh.length)] : pool[Math.floor(Math.random() * pool.length)];
            const versions = [...m.versions, { content, timestamp: new Date() }];
            return { ...m, versions, versionIdx: versions.length - 1, isRegenerating: false };
          })
        );
      }, 900);
    },
    [scheduleTimeout, typing]
  );

  const setVersionIdx = useCallback((msgId, idx) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId && isAssistant(m) ? { ...m, versionIdx: idx } : m)));
  }, []);

  const reuseMsg = useCallback(
    (content) => {
      setInput(content);
      scheduleTimeout(() => inputRef.current?.focus(), 50);
    },
    [scheduleTimeout]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setTyping(false);
  }, []);

  const allModels = [...DEFAULT_MODELS, ...customModels.map((m) => m.name)];
  const userMsgs = messages.filter(isUser);
  const total = userMsgs.length;
  const blocked = userMsgs.filter((m) => m.guard.status === "blocked").length;
  const passed = userMsgs.filter((m) => m.guard.status === "allowed").length;
  const lastGuard = [...messages].reverse().find(isUser)?.guard;
  const selectedGuardConfig = DEFAULT_GUARDRAILS.find((g) => g.id === selectedGuardrail) || DEFAULT_GUARDRAILS[0];

  return {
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
  };
}

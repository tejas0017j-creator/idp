import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  Sparkles,
  Mic,
  Trash2,
  Download,
  Copy,
  Check,
  CheckCircle2,
  ArrowRight,
  Zap,
  Sliders,
  Radio,
} from 'lucide-react';
import { AestheticTheme, UnifiedContextState, SmartDevice } from '../../types';

interface ChatAIViewProps {
  theme: AestheticTheme;
  unifiedContext: UnifiedContextState;
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
  onUpdateDeviceTemp: (id: string, temp: number) => void;
  onUpdateChatContext: (updates: Partial<UnifiedContextState['chat']>) => void;
  showToast: (msg: string) => void;
}

interface MessageItem {
  id: string;
  sender: 'user' | 'aria';
  text: string;
  time: string;
  actionButton?: {
    label: string;
    action: () => void;
  };
}

export function ChatAIView({
  theme,
  unifiedContext,
  devices,
  onToggleDevice,
  onUpdateDeviceTemp,
  onUpdateChatContext,
  showToast,
}: ChatAIViewProps) {
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'msg-1',
      sender: 'aria',
      time: '09:30 AM',
      text: "Good morning Tejas. All 27 estate actuators are online. Living Room AC is running at 24°C, and today's energy draw is 12% lower than yesterday.",
    },
    {
      id: 'msg-2',
      sender: 'user',
      time: '09:35 AM',
      text: 'What is our current energy draw and can we save more during peak tariff hours?',
    },
    {
      id: 'msg-3',
      sender: 'aria',
      time: '09:36 AM',
      text: "Current load is 1,240W. Peak tariff begins at 6:00 PM (₹9.20/kWh). Pre-cooling the Master Suite and Living Room to 21°C before 5:30 PM will let you idle the compressors through peak hours, saving approximately ₹45 today.",
      actionButton: {
        label: 'Schedule Pre-Cooling',
        action: () => {
          const lrAc = devices.find((d) => d.id === 'living-room-ac');
          if (lrAc) onUpdateDeviceTemp(lrAc.id, 22);
          showToast('Pre-cooling automated across HVAC inverters.');
        },
      },
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (userText?: string) => {
    const textToSend = userText || inputVal;
    if (!textToSend.trim()) return;

    const userMessage: MessageItem = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputVal('');
    setIsTyping(true);

    onUpdateChatContext({
      lastQuery: textToSend,
      messageCount: messages.length + 1,
    });

    // Simulated ARIA / Gemini intelligence response
    setTimeout(() => {
      let aiReply = `Understood Tejas. Command telemetry processed against the estate edge bus.`;
      let actionBtn: { label: string; action: () => void } | undefined = undefined;

      const lower = textToSend.toLowerCase();
      if (lower.includes('ac') || lower.includes('temperature') || lower.includes('cool')) {
        aiReply = `Adjusted thermal climate profiles. Master AC is set to 22°C with automated inverter ramp-down.`;
        actionBtn = {
          label: 'Eco Mode (24°C)',
          action: () => {
            const lr = devices.find((d) => d.id === 'living-room-ac');
            if (lr) onUpdateDeviceTemp(lr.id, 24);
            showToast('HVAC set to 24°C Eco.');
          },
        };
      } else if (lower.includes('light') || lower.includes('lights')) {
        aiReply = `Switched light states across designated zones. Total power draw reduced by 16 Watts.`;
      } else if (lower.includes('security') || lower.includes('lock') || lower.includes('door')) {
        aiReply = `Perimeter enclave status verified. All 4 exterior deadbolts are locked, and radar sensors report 0 anomalies.`;
      } else if (lower.includes('debug') || lower.includes('code') || lower.includes('script')) {
        aiReply = `The code debugger on Node 0x4A is linked. You can apply the anti-windup hot-patch in the Code Debugger tab to prevent HVAC float overflow.`;
      }

      const ariaMessage: MessageItem = {
        id: `aria-${Date.now()}`,
        sender: 'aria',
        text: aiReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionButton: actionBtn,
      };

      setMessages((prev) => [...prev, ariaMessage]);
      setIsTyping(false);

      onUpdateChatContext({
        lastResponse: aiReply,
        messageCount: messages.length + 2,
      });
    }, 700);
  };

  const handleClearHistory = () => {
    setMessages([]);
    showToast('Chat history cleared.');
  };

  const handleExportChat = () => {
    const jsonStr = JSON.stringify(messages, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aria-chat-session-tejas.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Chat session exported as JSON.');
  };

  const presetChips = [
    'Audit today energy draw',
    'Set AC to 22°C Eco',
    'Verify perimeter locks',
    'Check debugger status',
    'Show solar battery reserves',
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* 1. View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-telemetry text-[10px] font-bold px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 uppercase tracking-wider">
              Module 03 · Chat AI
            </span>
            <span className="font-telemetry text-xs text-[#a7e26e] flex items-center gap-1">
              <Sparkles size={13} /> Gemini 2.5 Flash · 1M Context
            </span>
          </div>
          <h1 className="font-sans-main text-2xl sm:text-3xl font-extrabold tracking-tight">
            ARIA Conversational Intelligence
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            Natural language dialog with Tejas's estate mesh, device actuators, and diagnostic telemetry
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportChat}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-sans-main transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-white hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <Download size={14} />
            <span>Export</span>
          </button>
          <button
            onClick={handleClearHistory}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-sans-main transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-white hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <Trash2 size={14} />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* 2. Conversation Container */}
      <div
        className={`rounded-xl border flex flex-col min-h-[480px] max-h-[580px] overflow-hidden ${
          theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20 text-[#f7f7f5]' : 'bg-white border-[#c9cbbe] text-[#222f30]'
        }`}
      >
        {/* Messages Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 no-scrollbar">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={m.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-[#cef79e] text-[#111819] flex items-center justify-center shrink-0 mt-0.5 shadow-sm font-bold text-xs">
                    <Bot size={16} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-xl p-3.5 space-y-2 border ${
                    isUser
                      ? theme === 'cosmic'
                        ? 'bg-[#1a2526] border-[#c9cbbe]/25 text-[#f7f7f5]'
                        : 'bg-[#e7e8e1] border-[#c9cbbe] text-[#222f30]'
                      : theme === 'cosmic'
                      ? 'bg-[#111819] border-[#c9cbbe]/20 text-[#f7f7f5]'
                      : 'bg-[#f7f7f5] border-[#c9cbbe]/50 text-[#222f30]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[10px] font-telemetry">
                    <span className="font-bold text-[#a7e26e]">
                      {isUser ? 'Tejas Kumar' : 'ARIA Intelligence'}
                    </span>
                    <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
                      {m.time}
                    </span>
                  </div>

                  <p className="font-sans-main text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                    {m.text}
                  </p>

                  {m.actionButton && (
                    <div className="pt-1">
                      <button
                        onClick={m.actionButton.action}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#cef79e] text-[#111819] text-xs font-bold font-sans-main hover:bg-[#a7e26e] transition-colors"
                      >
                        <Check size={13} />
                        <span>{m.actionButton.label}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-lg bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center shrink-0">
                <Sparkles size={16} className="animate-spin" />
              </div>
              <div className={`px-4 py-2 rounded-xl text-xs font-telemetry border ${
                theme === 'cosmic' ? 'bg-[#111819] border-[#c9cbbe]/20 text-[#c9cbbe]' : 'bg-[#e7e8e1] border-[#c9cbbe] text-[#445e5f]'
              }`}>
                ARIA is formulating response across estate telemetry...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Preset Prompt Chips */}
        <div className={`px-4 py-2 border-t flex items-center gap-1.5 overflow-x-auto no-scrollbar ${
          theme === 'cosmic' ? 'border-[#c9cbbe]/15 bg-black/10' : 'border-[#c9cbbe]/30 bg-[#f7f7f5]'
        }`}>
          {presetChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSend(chip)}
              className={`shrink-0 text-[11px] font-sans-main font-semibold px-2.5 py-1 rounded border transition-colors ${
                theme === 'cosmic'
                  ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                  : 'bg-white hover:bg-[#e7e8e1] text-[#445e5f] border-[#c9cbbe]'
              }`}
            >
              💡 {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className={`p-3.5 border-t ${
          theme === 'cosmic' ? 'border-[#c9cbbe]/15 bg-[#111819]' : 'border-[#c9cbbe]/40 bg-white'
        }`}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
              theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/25' : 'bg-[#f7f7f5] border-[#c9cbbe]'
            }`}
          >
            <input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask ARIA anything about estate telemetry, AC, security, or automations..."
              className={`flex-1 bg-transparent border-none outline-none text-xs sm:text-sm font-sans-main ${
                theme === 'cosmic' ? 'text-[#f7f7f5] placeholder:text-[#c9cbbe]/60' : 'text-[#222f30] placeholder:text-[#445e5f]/60'
              }`}
            />

            <button
              type="submit"
              className="p-1.5 rounded-md bg-[#cef79e] text-[#111819] hover:bg-[#a7e26e] transition-colors font-bold"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

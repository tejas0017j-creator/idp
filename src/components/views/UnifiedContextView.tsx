import React, { useState } from 'react';
import {
  Network,
  Mic,
  Bug,
  MessageSquare,
  Activity,
  ArrowRight,
  Copy,
  Check,
  Zap,
  Play,
  Share2,
  Cpu,
  Radio,
  Sliders,
} from 'lucide-react';
import {
  AestheticTheme,
  UnifiedContextState,
  NavigationTab,
  SmartDevice,
} from '../../types';

interface UnifiedContextViewProps {
  theme: AestheticTheme;
  unifiedContext: UnifiedContextState;
  devices: SmartDevice[];
  onNavigate: (tab: NavigationTab) => void;
  onExecuteVoiceCommand: (cmd: string) => void;
  onUpdateDebuggerContext: (updates: Partial<UnifiedContextState['debugger']>) => void;
  onUpdateChatContext: (updates: Partial<UnifiedContextState['chat']>) => void;
  showToast: (msg: string) => void;
}

export function UnifiedContextView({
  theme,
  unifiedContext,
  devices,
  onNavigate,
  onExecuteVoiceCommand,
  onUpdateDebuggerContext,
  onUpdateChatContext,
  showToast,
}: UnifiedContextViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(JSON.stringify(unifiedContext, null, 2));
    setCopied(true);
    showToast('Unified Context JSON copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBridgeVoiceToDebugger = () => {
    const scriptSnippet = `// Generated Test Harness from Voice Command: "${unifiedContext.voice.lastCommand}"
export function testVoiceTrigger() {
  console.log("Simulating Voice Dispatch: ${unifiedContext.voice.lastCommand}");
  const dispatchConfidence = ${unifiedContext.voice.confidence};
  if (dispatchConfidence > 0.95) {
    return { status: "DISPATCHED", target: "${unifiedContext.voice.targetDevice || 'Estate'}" };
  }
  return { status: "REJECTED" };
}`;
    onUpdateDebuggerContext({
      fileName: 'voice-automation-test.ts',
      code: scriptSnippet,
      errorsCount: 0,
      isPatched: true,
      lastAnalysis: 'Voice dispatch harness generated from live acoustic engine.',
      status: 'clean',
    });
    onNavigate('debugger');
    showToast('Voice command exported as TypeScript test harness in Debugger.');
  };

  const handleBridgeDebuggerToChat = () => {
    onUpdateChatContext({
      lastQuery: `Can you explain why the PID integral error causes thermal overshoot in ${unifiedContext.debugger.fileName}?`,
      messageCount: unifiedContext.chat.messageCount + 1,
    });
    onNavigate('chat');
    showToast('Pushed Debugger diagnostic query into Chat AI.');
  };

  const handleInjectPeakScenario = () => {
    showToast('Injected Peak Grid Scenario into Unified Matrix.');
    onExecuteVoiceCommand('Activate Eco 24°C Mode for Peak Tariff');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-telemetry text-[10px] font-bold px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 uppercase tracking-wider">
              Module 04 · Unified Context
            </span>
            <span className="font-telemetry text-xs text-[#a7e26e] flex items-center gap-1">
              <Radio size={13} className="animate-pulse" /> 4-Way Bidirectional Bus
            </span>
          </div>
          <h1 className="font-sans-main text-2xl sm:text-3xl font-extrabold tracking-tight">
            Unified Context Matrix
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            Centralized shared state bridging Voice Engine, Code Debugger, Chat AI, and Estate Actuators
          </p>
        </div>

        <button
          onClick={handleCopyPayload}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-sans-main transition-colors ${
            copied
              ? 'bg-[#cef79e] text-[#111819] border-[#cef79e]'
              : theme === 'cosmic'
              ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
              : 'bg-white hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
          }`}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy State JSON'}</span>
        </button>
      </div>

      {/* 2. 4-Way Cross-Module Node Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Node 1: Voice Engine */}
        <div
          className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
            theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-telemetry text-[11px] font-bold text-[#cef79e] flex items-center gap-1.5">
                <Mic size={14} /> 01 · VOICE MODULE
              </span>
              <span className="w-2 h-2 rounded-full bg-[#a7e26e] animate-pulse" />
            </div>

            <p className="font-sans-main text-sm font-bold truncate">
              "{unifiedContext.voice.lastCommand}"
            </p>

            <div className="space-y-1 mt-2 text-xs font-telemetry">
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Confidence:</span>
                <span className="font-bold text-[#a7e26e]">{(unifiedContext.voice.confidence * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Dispatch:</span>
                <span className="font-bold text-[#cef79e] uppercase">{unifiedContext.voice.status}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('voice-control')}
            className={`w-full py-1.5 rounded text-xs font-bold font-sans-main flex items-center justify-center gap-1 border transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <span>Open Voice Engine</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Node 2: Code Debugger */}
        <div
          className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
            theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-telemetry text-[11px] font-bold text-[#cef79e] flex items-center gap-1.5">
                <Bug size={14} /> 02 · CODE DEBUGGER
              </span>
              <span className={`text-[10px] font-telemetry font-bold px-1.5 py-0.2 rounded ${
                unifiedContext.debugger.isPatched ? 'bg-[#cef79e]/20 text-[#cef79e]' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {unifiedContext.debugger.isPatched ? 'PATCHED' : 'ISSUES'}
              </span>
            </div>

            <p className="font-sans-main text-sm font-bold truncate">
              {unifiedContext.debugger.fileName}
            </p>

            <div className="space-y-1 mt-2 text-xs font-telemetry">
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Active Issues:</span>
                <span className="font-bold text-[#a7e26e]">{unifiedContext.debugger.errorsCount}</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Status:</span>
                <span className="font-bold text-[#cef79e] uppercase">{unifiedContext.debugger.status}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('debugger')}
            className={`w-full py-1.5 rounded text-xs font-bold font-sans-main flex items-center justify-center gap-1 border transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <span>Open Debugger</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Node 3: Chat AI */}
        <div
          className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
            theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-telemetry text-[11px] font-bold text-[#cef79e] flex items-center gap-1.5">
                <MessageSquare size={14} /> 03 · CHAT AI
              </span>
              <span className="font-telemetry text-[10px] text-[#a7e26e] font-semibold">
                Gemini 2.5 Flash
              </span>
            </div>

            <p className="font-sans-main text-sm font-bold truncate">
              {unifiedContext.chat.lastQuery || 'Ready for prompt'}
            </p>

            <div className="space-y-1 mt-2 text-xs font-telemetry">
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Messages:</span>
                <span className="font-bold text-[#a7e26e]">{unifiedContext.chat.messageCount} turns</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Tokens:</span>
                <span className="font-bold text-[#cef79e]">1.04M Window</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('chat')}
            className={`w-full py-1.5 rounded text-xs font-bold font-sans-main flex items-center justify-center gap-1 border transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <span>Open Chat AI</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Node 4: Hardware Actuators */}
        <div
          className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
            theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-telemetry text-[11px] font-bold text-[#cef79e] flex items-center gap-1.5">
                <Activity size={14} /> 04 · HARDWARE BUS
              </span>
              <span className="font-telemetry text-[10px] text-[#a7e26e] font-bold">
                0.8ms Edge
              </span>
            </div>

            <p className="font-sans-main text-sm font-bold truncate">
              {unifiedContext.hardware.activeDevicesCount} / {unifiedContext.hardware.totalDevicesCount} Online Actuators
            </p>

            <div className="space-y-1 mt-2 text-xs font-telemetry">
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Active Load:</span>
                <span className="font-bold text-[#a7e26e]">{unifiedContext.hardware.totalPowerWatts} Watts</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Estate Mode:</span>
                <span className="font-bold text-[#cef79e] uppercase">{unifiedContext.hardware.activeMode}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('devices')}
            className={`w-full py-1.5 rounded text-xs font-bold font-sans-main flex items-center justify-center gap-1 border transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
            }`}
          >
            <span>Open Hardware Grid</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* 3. Cross-Module Bridges */}
      <div
        className={`rounded-xl border p-5 ${
          theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
        }`}
      >
        <h3 className="font-sans-main text-sm font-bold mb-3 flex items-center gap-2">
          <Share2 size={16} className="text-[#cef79e]" />
          <span>Cross-Module Bridge Actions</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={handleBridgeVoiceToDebugger}
            className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] border-[#c9cbbe]/15'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] border-[#c9cbbe]'
            }`}
          >
            <span className="font-telemetry text-[10px] text-[#cef79e] font-bold block mb-1">
              VOICE ➔ DEBUGGER
            </span>
            <p className="font-sans-main text-xs font-bold">Generate Test Harness</p>
            <span className={`block text-[11px] mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              Compiles last voice command into test assertions in Debugger.
            </span>
          </button>

          <button
            onClick={handleBridgeDebuggerToChat}
            className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] border-[#c9cbbe]/15'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] border-[#c9cbbe]'
            }`}
          >
            <span className="font-telemetry text-[10px] text-[#cef79e] font-bold block mb-1">
              DEBUGGER ➔ CHAT AI
            </span>
            <p className="font-sans-main text-xs font-bold">Query ARIA on Bug</p>
            <span className={`block text-[11px] mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              Sends PID anti-windup error directly to Gemini 2.5 Flash.
            </span>
          </button>

          <button
            onClick={handleInjectPeakScenario}
            className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] border-[#c9cbbe]/15'
                : 'bg-[#f7f7f5] hover:bg-[#e7e8e1] border-[#c9cbbe]'
            }`}
          >
            <span className="font-telemetry text-[10px] text-[#cef79e] font-bold block mb-1">
              SCENARIO INJECTION
            </span>
            <p className="font-sans-main text-xs font-bold">Simulate Peak Tariff Event</p>
            <span className={`block text-[11px] mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              Pushes peak tariff event across Voice, Chat, and Climate inverters.
            </span>
          </button>
        </div>
      </div>

      {/* 4. Live Unified State JSON Inspector */}
      <div
        className={`rounded-xl border p-4 font-telemetry text-xs overflow-hidden ${
          theme === 'cosmic' ? 'bg-[#0d1415] border-[#c9cbbe]/20' : 'bg-[#111819] border-[#c9cbbe] text-[#cef79e]'
        }`}
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-[#a7e26e]" />
            <span className="font-bold text-[#f7f7f5]">Live Unified Context State Bus</span>
          </div>
          <span className="text-[10px] text-[#c9cbbe]">JSON Schema v2.1 · Broadcast: Active</span>
        </div>
        <pre className="text-[11px] leading-relaxed overflow-x-auto text-[#cef79e] font-mono max-h-60 no-scrollbar">
          {JSON.stringify(unifiedContext, null, 2)}
        </pre>
      </div>
    </div>
  );
}

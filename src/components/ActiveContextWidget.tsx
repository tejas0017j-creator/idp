import React from 'react';
import { Mic, Bug, MessageSquare, Network, ArrowRight, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';
import { UnifiedContextState, AestheticTheme, NavigationTab } from '../types';

interface ActiveContextWidgetProps {
  theme: AestheticTheme;
  context: UnifiedContextState;
  onNavigate: (tab: NavigationTab) => void;
}

export function ActiveContextWidget({
  theme,
  context,
  onNavigate,
}: ActiveContextWidgetProps) {
  return (
    <div
      id="unified-active-context-widget"
      className={`rounded-xl border p-4 sm:p-5 transition-all ${
        theme === 'cosmic'
          ? 'bg-[#162223] border-[#c9cbbe]/20 text-[#f7f7f5]'
          : 'bg-[#f7f7f5] border-[#c9cbbe]/60 text-[#222f30]'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#c9cbbe]/15">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/30 flex items-center justify-center">
            <Network size={15} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-sans-main text-sm font-bold tracking-tight">Active Context Matrix</h3>
              <span className="font-telemetry text-[10px] px-1.5 py-0.2 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 font-semibold">
                Live 4-Way Sync
              </span>
            </div>
            <p className={`text-[11px] ${theme === 'cosmic' ? 'text-[#c9cbbe]/80' : 'text-[#445e5f]'}`}>
              Real-time shared state across Voice, Debugger, Chat, and Estate Actuators
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('context')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold font-sans-main border transition-colors ${
            theme === 'cosmic'
              ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#cef79e] border-[#c9cbbe]/25'
              : 'bg-white hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
          }`}
        >
          <span>Open Full Matrix</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* 4 Interactive Context Cells */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3.5">
        {/* 1. Voice State */}
        <button
          onClick={() => onNavigate('voice-control')}
          className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
            theme === 'cosmic'
              ? 'bg-[#1a2526]/80 hover:bg-[#222f30] border-[#c9cbbe]/15'
              : 'bg-white hover:bg-[#e7e8e1]/70 border-[#c9cbbe]/50 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-telemetry text-[10px] font-bold text-[#cef79e] flex items-center gap-1">
              <Mic size={12} /> 01 · VOICE
            </span>
            <span className="w-2 h-2 rounded-full bg-[#a7e26e] animate-pulse" />
          </div>
          <p className="font-sans-main text-xs font-bold truncate">
            "{context.voice.lastCommand || 'Idle - listening'}"
          </p>
          <div className="flex items-center justify-between mt-1 text-[10px] font-telemetry">
            <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
              Conf: {(context.voice.confidence * 100).toFixed(0)}%
            </span>
            <span className="text-[#a7e26e] font-semibold">{context.voice.status.toUpperCase()}</span>
          </div>
        </button>

        {/* 2. Debugger State */}
        <button
          onClick={() => onNavigate('debugger')}
          className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
            theme === 'cosmic'
              ? 'bg-[#1a2526]/80 hover:bg-[#222f30] border-[#c9cbbe]/15'
              : 'bg-white hover:bg-[#e7e8e1]/70 border-[#c9cbbe]/50 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-telemetry text-[10px] font-bold text-[#cef79e] flex items-center gap-1">
              <Bug size={12} /> 02 · DEBUG
            </span>
            {context.debugger.errorsCount > 0 && !context.debugger.isPatched ? (
              <span className="text-amber-400"><AlertTriangle size={12} /></span>
            ) : (
              <span className="text-[#a7e26e]"><CheckCircle2 size={12} /></span>
            )}
          </div>
          <p className="font-sans-main text-xs font-bold truncate">
            {context.debugger.fileName}
          </p>
          <div className="flex items-center justify-between mt-1 text-[10px] font-telemetry">
            <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
              {context.debugger.isPatched ? 'Hot-Patched' : `${context.debugger.errorsCount} issues`}
            </span>
            <span className="text-[#cef79e] font-semibold">
              {context.debugger.isPatched ? 'VERIFIED' : 'ANALYZED'}
            </span>
          </div>
        </button>

        {/* 3. Chat AI State */}
        <button
          onClick={() => onNavigate('chat')}
          className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
            theme === 'cosmic'
              ? 'bg-[#1a2526]/80 hover:bg-[#222f30] border-[#c9cbbe]/15'
              : 'bg-white hover:bg-[#e7e8e1]/70 border-[#c9cbbe]/50 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-telemetry text-[10px] font-bold text-[#cef79e] flex items-center gap-1">
              <MessageSquare size={12} /> 03 · CHAT AI
            </span>
            <span className="font-telemetry text-[9px] px-1 rounded bg-[#cef79e]/20 text-[#cef79e]">
              {context.chat.model.split(' ')[0]}
            </span>
          </div>
          <p className="font-sans-main text-xs font-bold truncate">
            {context.chat.lastQuery || 'Ready for prompt'}
          </p>
          <div className="flex items-center justify-between mt-1 text-[10px] font-telemetry">
            <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
              {context.chat.messageCount} messages
            </span>
            <span className="text-[#a7e26e] font-semibold">SYNCED</span>
          </div>
        </button>

        {/* 4. Hardware Actuator State */}
        <button
          onClick={() => onNavigate('devices')}
          className={`p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${
            theme === 'cosmic'
              ? 'bg-[#1a2526]/80 hover:bg-[#222f30] border-[#c9cbbe]/15'
              : 'bg-white hover:bg-[#e7e8e1]/70 border-[#c9cbbe]/50 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-telemetry text-[10px] font-bold text-[#cef79e] flex items-center gap-1">
              <Activity size={12} /> 04 · HARDWARE
            </span>
            <span className="text-[10px] font-telemetry text-[#a7e26e] font-bold">
              {context.hardware.hubLatencyMs}ms
            </span>
          </div>
          <p className="font-sans-main text-xs font-bold truncate">
            {context.hardware.activeDevicesCount} / {context.hardware.totalDevicesCount} Online
          </p>
          <div className="flex items-center justify-between mt-1 text-[10px] font-telemetry">
            <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
              {context.hardware.totalPowerWatts}W Load
            </span>
            <span className="text-[#cef79e] font-semibold">{context.hardware.activeMode.toUpperCase()}</span>
          </div>
        </button>
      </div>
    </div>
  );
}

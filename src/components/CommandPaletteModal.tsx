import { useState, useEffect } from 'react';
import {
  Search,
  Zap,
  Power,
  Shield,
  Sliders,
  Bot,
  Map,
  X,
  ArrowRight,
  Sparkles,
  Mic,
  Bug,
  MessageSquare,
  Network,
} from 'lucide-react';
import { NavigationTab, SmartDevice, RoomData, ScenePreset } from '../types';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationTab) => void;
  devices: SmartDevice[];
  rooms: RoomData[];
  scenes: ScenePreset[];
  onToggleDevice: (id: string) => void;
  onSelectScene: (id: string) => void;
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  onNavigate,
  devices,
  rooms,
  scenes,
  onToggleDevice,
  onSelectScene,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle is handled in parent or here
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredDevices = devices.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.room.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  const filteredRooms = rooms.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredScenes = scenes.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  return (
    <div
      id="command-palette-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[#0b0e17] border border-white/20 shadow-2xl overflow-hidden"
      >
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-white/10 gap-3">
          <Search size={18} className="text-cyan-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, device, or room..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-[#859398]"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#859398] hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results Stream */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs font-sans no-scrollbar">
          {/* Quick Actions */}
          <div className="space-y-1">
            <span className="font-telemetry text-[10px] text-[#859398] uppercase px-2">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                onClick={() => {
                  onNavigate('voice-control');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] text-left transition-colors font-medium"
              >
                <Mic size={14} />
                <span>Voice & Devices</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('debugger');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] text-left transition-colors font-medium"
              >
                <Bug size={14} />
                <span>Code Debugger</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('chat');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <MessageSquare size={14} className="text-[#a7e26e]" />
                <span>Chat AI (Gemini)</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('context');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <Network size={14} className="text-cyan-400" />
                <span>Unified Context</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('devices');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <Power size={14} className="text-cyan-400" />
                <span>All Devices (27)</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('ai-assistant');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <Bot size={14} className="text-[#d1bcff]" />
                <span>Ask ARIA Assistant</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('floor-plan');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <Map size={14} className="text-amber-400" />
                <span>2.5D Floor Plan</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('energy');
                  onClose();
                }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-left transition-colors"
              >
                <Zap size={14} className="text-[#00ff88]" />
                <span>Energy Telemetry</span>
              </button>
            </div>
          </div>

          {/* Scenes */}
          {filteredScenes.length > 0 && (
            <div className="space-y-1">
              <span className="font-telemetry text-[10px] text-[#859398] uppercase px-2">
                Execute Scenes
              </span>
              <div className="space-y-1 pt-1">
                {filteredScenes.map((scene) => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      onSelectScene(scene.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white/10 text-white text-left transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span>{scene.emoji}</span>
                      <span className="font-medium">{scene.name}</span>
                      <span className="text-[#859398] text-[11px]">— {scene.subtitle}</span>
                    </div>
                    <ArrowRight size={13} className="text-[#859398]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Devices matching search */}
          {filteredDevices.length > 0 && (
            <div className="space-y-1">
              <span className="font-telemetry text-[10px] text-[#859398] uppercase px-2">
                Devices
              </span>
              <div className="space-y-1 pt-1">
                {filteredDevices.map((dev) => (
                  <div
                    key={dev.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-white/10 text-white transition-colors"
                  >
                    <div>
                      <span className="font-medium block">{dev.name}</span>
                      <span className="text-[11px] text-[#859398]">
                        {dev.room} · {dev.statusText}
                      </span>
                    </div>
                    <button
                      onClick={() => onToggleDevice(dev.id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-space font-medium ${
                        dev.isOn
                          ? 'bg-cyan-500/20 text-[#3cd7ff]'
                          : 'bg-white/10 text-[#859398]'
                      }`}
                    >
                      {dev.isOn ? 'Turn OFF' : 'Turn ON'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-2.5 bg-black/40 border-t border-white/10 flex items-center justify-between text-[11px] font-telemetry text-[#859398] px-4">
          <span>Navigate with ↑ ↓ or click</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Zap,
  Bell,
  Send,
  Mic,
  MicOff,
  Check,
  X,
  AlertTriangle,
  Lock,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { AestheticTheme, SmartDevice } from '../types';

interface RightUtilityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
  onUpdateDeviceTemp: (id: string, temp: number) => void;
  activeTab: 'ai' | 'quick' | 'alerts';
  onTabChange: (tab: 'ai' | 'quick' | 'alerts') => void;
  unreadAlertsCount: number;
}

export function RightUtilityDrawer({
  isOpen,
  onClose,
  theme,
  devices,
  onToggleDevice,
  onUpdateDeviceTemp,
  activeTab,
  onTabChange,
  unreadAlertsCount,
}: RightUtilityDrawerProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'aria'; text: string; action?: string }>>([
    {
      sender: 'user',
      text: "What's my energy usage today?",
    },
    {
      sender: 'aria',
      text: "Today you've used 8.4 kWh, which is 12% less than yesterday. Your AC accounts for 60% of usage. Raising to 25°C saves ₹45 today. 💡",
    },
    {
      sender: 'user',
      text: 'Turn off bedroom lights',
    },
    {
      sender: 'aria',
      text: 'Done! Bedroom lights turned off.',
      action: 'Set Schedule',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeTab]);

  const handleSendMessage = (msgText?: string) => {
    const textToSend = msgText || inputMessage;
    if (!textToSend.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMessages);
    setInputMessage('');

    // Generate intelligent responsive answer from ARIA
    setTimeout(() => {
      const lower = textToSend.toLowerCase();
      let reply = "I've processed your telemetry request across the estate bus.";
      let action: string | undefined = undefined;

      if (lower.includes('energy') || lower.includes('usage') || lower.includes('power')) {
        reply = "Current instantaneous power is 3.2 kW. Total daily energy is 8.4 kWh (₹134.20). Solar output is peaking at 2.4 kW.";
        action = "Energy Diagnostics";
      } else if (lower.includes('light') || lower.includes('bedroom')) {
        reply = "Updated lighting states. Living room is at 60%, Master bedroom lights are OFF, and office spots are dimmed.";
        action = "Confirm State";
      } else if (lower.includes('lock') || lower.includes('security')) {
        reply = "Perimeter security is armed. All deadbolts (front & patio) locked. 2 cameras streaming live.";
        action = "Arm Enclave";
      } else if (lower.includes('ac') || lower.includes('temp') || lower.includes('climate')) {
        reply = "Living Room AC is set to 24°C Cooling (980W). Office temp is 27°C (high load alert).";
        action = "Cool Down Office";
      } else {
        reply = `Executed: "${textToSend}". Smart telemetry verified with 0.8ms hub response time.`;
      }

      setMessages((prev) => [...prev, { sender: 'aria', text: reply, action }]);
    }, 650);
  };

  const livingRoomAc = devices.find((d) => d.id === 'living-room-ac');
  const lrLight = devices.find((d) => d.id === 'lr-light-1');
  const frontLock = devices.find((d) => d.id === 'front-door-lock');
  const officeAc = devices.find((d) => d.id === 'office-ac');

  if (!isOpen) return null;

  return (
    <aside
      id="right-utility-drawer"
      className={`fixed right-0 top-14 bottom-0 w-80 z-40 flex flex-col justify-between transition-all duration-300 shadow-[-4px_0_24px_rgba(0,0,0,0.3)] border-l ${
        theme === 'cosmic'
          ? 'bg-[#111819] border-[#c9cbbe]/20 text-[#f7f7f5]'
          : 'bg-[#f7f7f5] border-[#c9cbbe]/40 text-[#222f30]'
      }`}
    >
      {/* Header Tabs */}
      <div className={`flex items-center justify-between p-1.5 border-b gap-1 ${
        theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/15' : 'bg-[#e7e8e1] border-[#c9cbbe]/40'
      }`}>
        <button
          id="tab-ai-chat"
          onClick={() => onTabChange('ai')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-semibold transition-all ${
            activeTab === 'ai'
              ? 'bg-[#cef79e] text-[#111819] shadow-sm'
              : theme === 'cosmic'
              ? 'text-[#c9cbbe] hover:text-white'
              : 'text-[#445e5f] hover:text-[#222f30]'
          }`}
        >
          <Bot size={14} />
          <span>AI Bus</span>
        </button>

        <button
          id="tab-quick-controls"
          onClick={() => onTabChange('quick')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-semibold transition-all ${
            activeTab === 'quick'
              ? 'bg-[#cef79e] text-[#111819] shadow-sm'
              : theme === 'cosmic'
              ? 'text-[#c9cbbe] hover:text-white'
              : 'text-[#445e5f] hover:text-[#222f30]'
          }`}
        >
          <Zap size={14} />
          <span>Actuators</span>
        </button>

        <button
          id="tab-alerts"
          onClick={() => onTabChange('alerts')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-semibold transition-all relative ${
            activeTab === 'alerts'
              ? 'bg-[#cef79e] text-[#111819] shadow-sm'
              : theme === 'cosmic'
              ? 'text-[#c9cbbe] hover:text-white'
              : 'text-[#445e5f] hover:text-[#222f30]'
          }`}
        >
          <Bell size={14} />
          <span>Alerts ({unreadAlertsCount})</span>
        </button>

        <button
          id="close-drawer-btn"
          onClick={onClose}
          className={`p-1 rounded text-xs ml-1 ${
            theme === 'cosmic' ? 'text-[#c9cbbe] hover:text-white hover:bg-white/10' : 'text-[#445e5f] hover:text-black hover:bg-black/5'
          }`}
          aria-label="Close Drawer"
        >
          <X size={16} />
        </button>
      </div>

      {/* Tab 1: AI CHAT */}
      {activeTab === 'ai' && (
        <>
          <div className="flex-1 flex flex-col p-3.5 overflow-y-auto space-y-4 no-scrollbar">
            {/* Header Orb Avatar */}
            <div className={`flex flex-col items-center justify-center py-2 border-b ${theme === 'cosmic' ? 'border-[#c9cbbe]/15' : 'border-[#c9cbbe]/30'}`}>
              <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#cef79e]/20 border border-[#a7e26e]">
                <div className="w-8 h-8 rounded-full bg-[#111819] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#cef79e] text-[18px]">
                    auto_awesome
                  </span>
                </div>
              </div>
              <h4 className={`mt-2 font-sans-main text-sm font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                ARIA Intelligence
              </h4>
              <span className={`font-telemetry text-[10px] ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Gemini 2.5 Flash · Edge Hardware Bus
              </span>
            </div>

            {/* Messages */}
            <div className="space-y-3 text-xs font-sans">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-lg px-3 py-2 leading-relaxed border ${
                      m.sender === 'user'
                        ? theme === 'cosmic'
                          ? 'bg-[#1a2526] text-[#f7f7f5] border-[#c9cbbe]/20'
                          : 'bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
                        : theme === 'cosmic'
                        ? 'bg-[#222f30] text-[#f7f7f5] border-[#cef79e]/30'
                        : 'bg-white text-[#222f30] border-[#222f30]/20'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.action && (
                      <button
                        onClick={() => handleSendMessage(m.action)}
                        className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/40 text-[10px] transition-all font-sans-main uppercase font-bold"
                      >
                        <Check size={11} />
                        {m.action}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick suggestions & Message Input */}
          <div className={`p-3 space-y-2 border-t ${theme === 'cosmic' ? 'border-[#c9cbbe]/15 bg-[#0d1415]' : 'border-[#c9cbbe]/30 bg-[#e7e8e1]'}`}>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => handleSendMessage('Check devices status')}
                className={`shrink-0 text-[10px] uppercase font-bold px-2 py-0.5 rounded border transition-colors ${
                  theme === 'cosmic' ? 'bg-white/5 border-[#c9cbbe]/20 text-[#c9cbbe] hover:text-white' : 'bg-white border-[#c9cbbe] text-[#445e5f] hover:text-[#222f30]'
                }`}
              >
                💡 Actuators
              </button>
              <button
                onClick={() => handleSendMessage('Energy consumption today')}
                className={`shrink-0 text-[10px] uppercase font-bold px-2 py-0.5 rounded border transition-colors ${
                  theme === 'cosmic' ? 'bg-white/5 border-[#c9cbbe]/20 text-[#c9cbbe] hover:text-white' : 'bg-white border-[#c9cbbe] text-[#445e5f] hover:text-[#222f30]'
                }`}
              >
                ⚡ Energy
              </button>
              <button
                onClick={() => handleSendMessage('Check perimeter security')}
                className={`shrink-0 text-[10px] uppercase font-bold px-2 py-0.5 rounded border transition-colors ${
                  theme === 'cosmic' ? 'bg-white/5 border-[#c9cbbe]/20 text-[#c9cbbe] hover:text-white' : 'bg-white border-[#c9cbbe] text-[#445e5f] hover:text-[#222f30]'
                }`}
              >
                🔒 Security
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                theme === 'cosmic' ? 'bg-[#111819] border-[#c9cbbe]/25' : 'bg-white border-[#c9cbbe]'
              }`}
            >
              <input
                id="drawer-message-input"
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Query ARIA estate bus..."
                className={`flex-1 bg-transparent border-none outline-none text-xs ${
                  theme === 'cosmic' ? 'text-[#f7f7f5] placeholder:text-[#c9cbbe]/60' : 'text-[#222f30] placeholder:text-[#445e5f]/60'
                }`}
              />
              <button
                type="button"
                onClick={() => setIsListening(!isListening)}
                className={`p-1 rounded transition-colors ${
                  isListening ? 'text-red-400 animate-pulse' : theme === 'cosmic' ? 'text-[#c9cbbe] hover:text-[#cef79e]' : 'text-[#445e5f] hover:text-[#222f30]'
                }`}
                aria-label="Toggle voice input"
              >
                {isListening ? <MicOff size={15} /> : <Mic size={15} />}
              </button>
              <button
                type="submit"
                className="p-1 rounded bg-[#cef79e] text-[#111819] hover:bg-[#a7e26e] transition-colors"
                aria-label="Send message"
              >
                <Send size={13} />
              </button>
            </form>
          </div>
        </>
      )}

      {/* Tab 2: QUICK CONTROLS */}
      {activeTab === 'quick' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
          <div className="space-y-0.5">
            <span className={`text-[10px] uppercase tracking-wider font-telemetry font-bold ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              01. Hardware Actuators
            </span>
            <p className={`text-xs ${theme === 'cosmic' ? 'text-[#c9cbbe]/80' : 'text-[#445e5f]'}`}>Direct hardware control for dominant zones</p>
          </div>

          {/* Living Room AC slider */}
          {livingRoomAc && (
            <div className={`p-3.5 rounded-lg border space-y-2.5 ${
              theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h5 className={`font-sans-main text-xs font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                    Living Room AC
                  </h5>
                  <span className="text-[11px] font-telemetry text-[#a7e26e] font-semibold">
                    {livingRoomAc.targetTemp || 24}°C · Cooling
                  </span>
                </div>
                <button
                  onClick={() => onToggleDevice(livingRoomAc.id)}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                    livingRoomAc.isOn ? 'bg-[#cef79e]' : 'bg-black/20'
                  }`}
                  aria-label="Toggle Living Room AC"
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-[#111819] shadow-sm transform transition-transform ${
                      livingRoomAc.isOn ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {livingRoomAc.isOn && (
                <div className="space-y-1 pt-1">
                  <div className={`flex justify-between text-[10px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    <span>18°C</span>
                    <span className="font-bold text-[#a7e26e]">{livingRoomAc.targetTemp || 24}°C</span>
                    <span>30°C</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="30"
                    value={livingRoomAc.targetTemp || 24}
                    onChange={(e) => onUpdateDeviceTemp(livingRoomAc.id, parseInt(e.target.value))}
                    className="w-full h-1.5 bg-black/10 rounded appearance-none cursor-pointer accent-[#cef79e]"
                  />
                </div>
              )}
            </div>
          )}

          {/* Office AC Quick Controller */}
          {officeAc && (
            <div className={`p-3.5 rounded-lg border space-y-2.5 ${
              theme === 'cosmic' ? 'bg-[#162223] border-amber-500/30' : 'bg-white border-amber-500/40'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h5 className={`font-sans-main text-xs font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                      Office AC
                    </h5>
                    <span className="text-[9px] px-1 rounded bg-amber-500/20 text-amber-300 font-telemetry font-bold">
                      27°C Load
                    </span>
                  </div>
                  <span className="text-[11px] font-telemetry text-amber-300">
                    {officeAc.targetTemp || 22}°C Target
                  </span>
                </div>
                <button
                  onClick={() => onToggleDevice(officeAc.id)}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                    officeAc.isOn ? 'bg-amber-400' : 'bg-black/20'
                  }`}
                  aria-label="Toggle Office AC"
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-[#111819] shadow-sm transform transition-transform ${
                      officeAc.isOn ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Living Room Light */}
          {lrLight && (
            <div className={`p-3.5 rounded-lg border flex items-center justify-between ${
              theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
            }`}>
              <div>
                <h5 className={`font-sans-main text-xs font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                  LR Light Matrix
                </h5>
                <span className={`text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                  85% Warm White · 8W
                </span>
              </div>
              <button
                onClick={() => onToggleDevice(lrLight.id)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                  lrLight.isOn ? 'bg-[#cef79e]' : 'bg-black/20'
                }`}
                aria-label="Toggle LR Light 1"
              >
                <div
                  className={`w-4 h-4 rounded-full bg-[#111819] shadow-sm transform transition-transform ${
                    lrLight.isOn ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}

          {/* Front Door Lock */}
          {frontLock && (
            <div className={`p-3.5 rounded-lg border flex items-center justify-between ${
              theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
            }`}>
              <div className="flex items-center gap-2">
                <Lock size={15} className="text-[#a7e26e]" />
                <div>
                  <h5 className={`font-sans-main text-xs font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                    Front Enclave Deadbolt
                  </h5>
                  <span className="text-[11px] font-telemetry text-[#a7e26e] font-semibold">
                    {frontLock.isOn ? 'Locked Securely' : 'Unlocked'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onToggleDevice(frontLock.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-sans-main font-bold uppercase tracking-wider transition-colors border ${
                  frontLock.isOn
                    ? 'bg-red-500/15 border-red-500/30 text-red-400 hover:bg-red-500/25'
                    : 'bg-[#cef79e]/20 border-[#cef79e]/40 text-[#a7e26e] hover:bg-[#cef79e]/30'
                }`}
              >
                {frontLock.isOn ? 'Unlock' : 'Lock'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: ALERTS */}
      {activeTab === 'alerts' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-3 no-scrollbar">
          <div className="space-y-0.5">
            <span className={`text-[10px] uppercase tracking-wider font-telemetry font-bold ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              02. Notifications
            </span>
            <p className={`text-xs ${theme === 'cosmic' ? 'text-[#c9cbbe]/80' : 'text-[#445e5f]'}`}>Prioritized anomalies and telemetry watchdogs</p>
          </div>

          {/* Alert 1 */}
          <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/30 space-y-1.5">
            <div className="flex items-center gap-2 text-red-400 font-bold text-xs font-sans-main">
              <AlertTriangle size={15} />
              <span>Unusual Motion at Perimeter</span>
            </div>
            <p className={`text-xs ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              ARIA flagged motion outside your normal occupancy profile at 3:42 AM.
            </p>
            <div className="flex items-center justify-between pt-1 text-[10px] font-telemetry text-[#c9cbbe]">
              <span>3:42 AM · Cam 1</span>
              <button className="text-red-400 hover:underline flex items-center gap-0.5 font-bold">
                View Stream <ArrowRight size={10} />
              </button>
            </div>
          </div>

          {/* Alert 2 */}
          <div className="p-3.5 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-sans-main">
              <Flame size={15} />
              <span>Office Thermal Spike</span>
            </div>
            <p className={`text-xs ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              Workstation thermal output spiked room to 27°C. Cooling boost advised.
            </p>
            <div className="flex items-center justify-between pt-1 text-[10px] font-telemetry text-[#c9cbbe]">
              <span>28m ago · BLE Beacon</span>
              <button
                onClick={() => {
                  if (officeAc) onUpdateDeviceTemp(officeAc.id, 20);
                }}
                className="text-amber-300 hover:underline font-bold"
              >
                Boost Cooling
              </button>
            </div>
          </div>

          {/* Alert 3 */}
          <div className={`p-3.5 rounded-lg border space-y-1.5 ${
            theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
          }`}>
            <div className="flex items-center gap-2 text-[#a7e26e] font-bold text-xs font-sans-main">
              <Zap size={15} />
              <span>Grid Peak Tariff Imminent</span>
            </div>
            <p className={`text-xs ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              Peak rates (₹9.20/kWh) start at 6:00 PM. Pre-cooling automated.
            </p>
            <div className={`flex items-center justify-between pt-1 text-[10px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              <span>Starts in 45m · Smart Meter</span>
              <span className="text-[#a7e26e] font-bold">Automated</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

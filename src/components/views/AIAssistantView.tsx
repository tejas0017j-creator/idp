import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Mic,
  MicOff,
  Paperclip,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Share2,
  Check,
  Zap,
  Shield,
  Home,
  Calendar,
  Layers,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sliders,
  Settings,
} from 'lucide-react';
import {
  ChatMessage,
  PredictiveSuggestion,
  AestheticTheme,
} from '../../types';

interface AIAssistantViewProps {
  theme: AestheticTheme;
  initialMessages: ChatMessage[];
  predictiveSuggestions: PredictiveSuggestion[];
  onExecuteSuggestion: (id: string) => void;
}

export function AIAssistantView({
  theme,
  initialMessages,
  predictiveSuggestions,
  onExecuteSuggestion,
}: AIAssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputVal, setInputVal] = useState('');
  const [activeContext, setActiveContext] = useState<'all' | 'today' | 'energy' | 'security'>('all');
  const [isRecording, setIsRecording] = useState(false);
  const [ruleCreated, setRuleCreated] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    // Responsive AI logic simulation
    setTimeout(() => {
      const lower = text.toLowerCase();
      let aiResponse: ChatMessage = {
        id: `aria-${Date.now()}`,
        sender: 'aria',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        pathBadge: 'Gemini 1.5 Pro Reasoning',
        text: 'Analyzing full smart estate state and live MQTT telemetry...',
      };

      if (lower.includes('solar') || lower.includes('generate')) {
        aiResponse.text =
          'Your rooftop solar array generated 14.2 kWh today, peaking at 2.8 kW at 1:15 PM. You exported 4.1 kWh back to the grid for a ₹32.80 credit.';
        aiResponse.savingsNote =
          'Battery storage is currently at 88%. Optimal window to charge the EV is active until 4:30 PM.';
      } else if (lower.includes('power') || lower.includes('draw') || lower.includes('appliance')) {
        aiResponse.text =
          'Current instantaneous draw is 3.14 kW. Top active consumers right now:';
        aiResponse.breakdown = [
          { name: 'Office Workstation', kwh: 0.48, pct: 15, color: '#00d4ff', icon: 'desktop_windows' },
          { name: 'Living Room AC (Cooling 24°C)', kwh: 0.98, pct: 31, color: '#d1bcff', icon: 'hvac' },
          { name: 'Water Heater Heat Pump', kwh: 1.2, pct: 38, color: '#00ff88', icon: 'water_heater' },
        ];
      } else if (lower.includes('away') || lower.includes('security')) {
        aiResponse.text =
          'Simulated Away Scene protocol: All 8 zones locked, HVAC set to 28°C eco standby, motorized blinds lowered to 80%, external motion radar armed.';
        aiResponse.savingsNote = 'Zero perimeter anomalies detected in the last 24 hours.';
      } else {
        aiResponse.text = `Executed telemetry audit for "${text}". All estate controllers report normal parameters with zero bus bottlenecks.`;
      }

      setMessages((prev) => [...prev, aiResponse]);
    }, 700);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. HERO ARIA NEURAL ORB HEADER */}
      <section
        id="ai-orb-hero"
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 ${
          theme === 'cosmic'
            ? 'bg-gradient-to-br from-[#0c101d] via-[#121829] to-[#0a0d16] border border-cyan-500/20 shadow-[0_0_40px_rgba(0,212,255,0.15)]'
            : 'bg-[#020407] border border-[#3c494e]/40'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left z-10">
          {/* Pulsing, multi-layered rotating ARIA neural orb */}
          <div className="relative flex items-center justify-center w-28 h-28 shrink-0">
            {/* Outer dashed spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/40 animate-spin-slow" />
            {/* Middle glowing gradient ring */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#00d4ff] via-[#6800ec] to-[#ff00ea] opacity-80 blur-sm animate-pulse" />
            {/* Inner core */}
            <div className="absolute inset-3 rounded-full bg-[#0b0e17] flex items-center justify-center border border-white/20">
              <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 text-[36px]">
                auto_awesome
              </span>
            </div>
            {/* Orbiting particle */}
            <div className="absolute w-3 h-3 rounded-full bg-[#00ff88] shadow-[0_0_10px_#00ff88] -top-1 left-1/2 -translate-x-1/2" />
          </div>

          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
              <span className="font-telemetry text-xs uppercase px-2 py-0.5 rounded-full bg-cyan-500/15 text-[#3cd7ff] border border-cyan-500/25">
                Gemini 1.5 Pro Neural Core
              </span>
              <span className="flex items-center gap-1 text-[11px] font-telemetry text-[#00ff88]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-ping" />
                Active Sensory Bus
              </span>
            </div>
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white tracking-tight">
              ARIA Smart Estate Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-[#bbc9cf] max-w-lg mt-1">
              Autonomous micro-climate optimization, real-time power arbitration, and reactive perimeter defense.
            </p>
          </div>
        </div>

        {/* Sensory state chip */}
        <div className="z-10 flex flex-col items-center md:items-end gap-2 shrink-0">
          <div className="px-3.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-xs font-telemetry text-[#e0e2ef]">
            <span>Sensory Bus: </span>
            <span className="text-[#00ff88] font-semibold">27 Nodes Online</span>
          </div>
          <span className="text-[11px] font-telemetry text-[#859398]">Cycle latency: 0.8ms</span>
        </div>

        {/* Background glow effects */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* 2. CONTEXT QUICK CHIPS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: 'Whole Home', icon: Home },
          { id: 'today', label: 'Today', icon: Calendar },
          { id: 'energy', label: 'Energy Focus', icon: Zap },
          { id: 'security', label: 'Security Priority', icon: Shield },
        ].map((ctx) => {
          const Icon = ctx.icon;
          const isActive = activeContext === ctx.id;
          return (
            <button
              key={ctx.id}
              onClick={() => setActiveContext(ctx.id as any)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-space transition-all ${
                isActive
                  ? 'bg-white/15 text-white font-semibold border border-white/20 shadow-sm'
                  : 'bg-white/[0.04] text-[#859398] hover:text-[#e0e2ef] hover:bg-white/[0.08]'
              }`}
            >
              <Icon size={14} />
              <span>{ctx.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. MAIN WORKSPACE: CONVERSATIONAL TIMELINE (LEFT 8) + INSIGHTS & PREDICTIONS (RIGHT 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Chat Conversation Thread */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
          <div className="rounded-2xl p-5 bg-[#0b0e17] border border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.4)] min-h-[480px] flex flex-col justify-between">
            {/* Messages */}
            <div className="space-y-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-4 transition-all ${
                        isUser
                          ? 'rounded-tr-none bg-white/[0.08] text-white border border-white/[0.08]'
                          : 'rounded-tl-none bg-[#111726] text-[#e0e2ef] border border-cyan-500/20 shadow-md'
                      }`}
                    >
                      {/* Message header */}
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-space text-xs font-bold text-white">
                            {isUser ? 'Tejas' : 'ARIA'}
                          </span>
                          {msg.pathBadge && (
                            <span className="font-telemetry text-[10px] px-2 py-0.2 rounded-full bg-cyan-500/15 text-[#3cd7ff] border border-cyan-500/30">
                              {msg.pathBadge}
                            </span>
                          )}
                        </div>
                        <span className="font-telemetry text-[10px] text-[#859398]">
                          {msg.time}
                        </span>
                      </div>

                      {/* Main text content */}
                      <p className="text-xs sm:text-sm leading-relaxed text-[#e0e2ef]">
                        {msg.text}
                      </p>

                      {/* Energy Breakdown graphical bars if present */}
                      {msg.breakdown && (
                        <div className="mt-3.5 p-3 rounded-xl bg-black/40 border border-white/[0.06] space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] font-telemetry text-[#859398]">
                            <span>CONSUMER BREAKDOWN</span>
                            <span>TOTAL: 3.8 kWh</span>
                          </div>

                          {msg.breakdown.map((item, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex items-center justify-between text-xs font-telemetry">
                                <span className="text-white flex items-center gap-1.5">
                                  <span className="material-symbols-outlined text-[14px]">
                                    {item.icon}
                                  </span>
                                  {item.name}
                                </span>
                                <span className="text-[#bbc9cf]">
                                  {item.kwh} kWh ({item.pct}%)
                                </span>
                              </div>
                              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${item.pct}%`,
                                    backgroundColor: item.color,
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Savings Note if present */}
                      {msg.savingsNote && (
                        <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs text-[#00ff88] flex items-start gap-2">
                          <Sparkles size={14} className="shrink-0 mt-0.5" />
                          <span>{msg.savingsNote}</span>
                        </div>
                      )}

                      {/* Peak Saver Rule DRAFT card if present */}
                      {msg.isRuleDraft && msg.ruleData && (
                        <div className="mt-3 p-4 rounded-xl bg-purple-950/25 border border-purple-500/30 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-space text-sm font-bold text-white">
                                {msg.ruleData.title}
                              </span>
                              <span className="font-telemetry text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-[#d1bcff] border border-purple-500/30">
                                {ruleCreated ? 'ACTIVE' : msg.ruleData.status}
                              </span>
                            </div>
                          </div>

                          {/* IF Block */}
                          <div className="space-y-1 text-xs">
                            <span className="font-telemetry text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                              IF (Triggers):
                            </span>
                            <ul className="list-disc list-inside text-[#bbc9cf] text-[11px] space-y-0.5">
                              {msg.ruleData.ifConditions.map((cond, i) => (
                                <li key={i}>{cond}</li>
                              ))}
                            </ul>
                          </div>

                          {/* THEN Block */}
                          <div className="space-y-1 text-xs">
                            <span className="font-telemetry text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                              THEN (Actions):
                            </span>
                            <ul className="list-disc list-inside text-[#bbc9cf] text-[11px] space-y-0.5">
                              {msg.ruleData.thenActions.map((act, i) => (
                                <li key={i}>{act}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => setRuleCreated(true)}
                              disabled={ruleCreated}
                              className={`px-3 py-1.5 rounded-lg text-xs font-space font-semibold transition-all ${
                                ruleCreated
                                  ? 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/30 flex items-center gap-1'
                                  : 'bg-[#00d4ff] hover:bg-[#3cd7ff] text-[#003642]'
                              }`}
                            >
                              {ruleCreated ? (
                                <>
                                  <Check size={14} /> Rule Activated
                                </>
                              ) : (
                                'Create This Rule'
                              )}
                            </button>
                            <button className="px-3 py-1.5 rounded-lg text-xs font-space bg-white/10 hover:bg-white/15 text-white transition-colors">
                              Edit Logic
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Message Footer: Actions */}
                      {!isUser && (
                        <div className="flex items-center gap-3 mt-3 pt-2 border-t border-white/[0.06] text-[#859398] text-xs">
                          <button
                            className="hover:text-white transition-colors"
                            aria-label="Thumbs up"
                          >
                            <ThumbsUp size={13} />
                          </button>
                          <button
                            className="hover:text-white transition-colors"
                            aria-label="Thumbs down"
                          >
                            <ThumbsDown size={13} />
                          </button>
                          <button
                            onClick={() => handleCopy(msg.id, msg.text)}
                            className="hover:text-white transition-colors flex items-center gap-1"
                            aria-label="Copy text"
                          >
                            {copiedId === msg.id ? (
                              <Check size={13} className="text-[#00ff88]" />
                            ) : (
                              <Copy size={13} />
                            )}
                          </button>
                          <button
                            className="hover:text-white transition-colors"
                            aria-label="Share"
                          >
                            <Share2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Input Area */}
            <div className="pt-4 border-t border-white/[0.08] space-y-2 mt-4">
              {/* Quick suggestion prompt chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {[
                  'What appliances are drawing power now?',
                  'Simulate Away scene security',
                  'How much solar did I generate today?',
                ].map((promptText, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(promptText)}
                    className="shrink-0 text-[11px] font-space px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#bbc9cf] hover:text-white transition-colors border border-white/[0.06]"
                  >
                    {promptText}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08]"
              >
                <button
                  type="button"
                  className="p-1.5 rounded-lg text-[#859398] hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Attach context file"
                >
                  <Paperclip size={16} />
                </button>

                <input
                  id="ai-assistant-input"
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask ARIA anything about your home, energy, or devices..."
                  className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-white placeholder:text-[#859398]"
                />

                <button
                  type="button"
                  onClick={() => setIsRecording(!isRecording)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isRecording
                      ? 'text-red-400 bg-red-500/20 animate-pulse'
                      : 'text-[#859398] hover:text-white hover:bg-white/10'
                  }`}
                  aria-label="Voice input"
                >
                  {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                </button>

                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-[#00d4ff] hover:bg-[#3cd7ff] text-[#003642] font-semibold text-xs transition-all flex items-center gap-1.5"
                >
                  <span>Send</span>
                  <Send size={13} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column: Predictive Suggestions & AI Actions Log */}
        <div className="lg:col-span-4 space-y-4">
          {/* Predictive AI Suggestions Card */}
          <div className="rounded-2xl p-4 sm:p-5 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-cyan-400" />
                <h3 className="font-space text-sm font-bold text-white uppercase tracking-wider">
                  Predictive Insights
                </h3>
              </div>
              <span className="font-telemetry text-[11px] text-[#859398]">3 Queued</span>
            </div>

            <div className="space-y-3">
              {predictiveSuggestions.map((sug) => (
                <div
                  key={sug.id}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2 hover:bg-white/[0.05] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-[#3cd7ff] border border-cyan-500/20">
                      {sug.badge}
                    </span>
                    <span className="text-[11px] font-telemetry text-[#859398]">
                      {sug.subtitle}
                    </span>
                  </div>

                  <p className="text-xs text-white leading-relaxed">{sug.title}</p>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => onExecuteSuggestion(sug.id)}
                      disabled={sug.executed}
                      className={`px-3 py-1 rounded-lg text-xs font-space font-medium transition-all ${
                        sug.executed
                          ? 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/30'
                          : 'bg-white/10 hover:bg-cyan-500/20 text-[#3cd7ff]'
                      }`}
                    >
                      {sug.executed ? 'Executed' : sug.actionLabel}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent AI Autonomous Actions */}
          <div className="rounded-2xl p-4 sm:p-5 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-[#d1bcff]" />
                <h3 className="font-space text-sm font-bold text-white uppercase tracking-wider">
                  Autonomous Decisions
                </h3>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { time: '21:00', text: 'Dimmed architectural cove lights to 40% based on circadian curve.' },
                { time: '08:30', text: 'Switched HVAC to Eco mode when occupant left Master Suite.' },
                { time: '06:00', text: 'Pre-heated Master Bathroom radiant flooring to 24°C.' },
                { time: '23:15', text: 'Engaged night perimeter guard & locked garage roller.' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 pb-2 border-b border-white/[0.03] last:border-0"
                >
                  <span className="font-telemetry text-[11px] text-[#859398] shrink-0 mt-0.5">
                    {item.time}
                  </span>
                  <p className="text-[#bbc9cf] text-[11px] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Zap,
  Cpu,
  ShieldCheck,
  Wind,
  TrendingDown,
  Sparkles,
  ArrowRight,
  Sliders,
  AlertCircle,
  Clock,
  ChevronRight,
  Play,
  RotateCcw,
  Lightbulb,
  Tv,
  Volume2,
  Lock,
  Smartphone,
  Coffee,
  Monitor,
  Droplets,
  DoorClosed,
  Thermometer,
  Warehouse,
  BatteryCharging,
} from 'lucide-react';
import {
  RoomData,
  ScenePreset,
  ActivityLogItem,
  AestheticTheme,
  NavigationTab,
  UnifiedContextState,
} from '../../types';
import { ActiveContextWidget } from '../ActiveContextWidget';

function renderDeviceTypeIcon(iconName: string) {
  switch (iconName) {
    case 'lightbulb':
    case 'light':
      return <Lightbulb size={14} className="text-amber-300 shrink-0" />;
    case 'tv':
      return <Tv size={14} className="text-cyan-400 shrink-0" />;
    case 'ac_unit':
    case 'air':
      return <Wind size={14} className="text-sky-300 shrink-0" />;
    case 'volume_up':
      return <Volume2 size={14} className="text-violet-300 shrink-0" />;
    case 'lock':
      return <Lock size={14} className="text-emerald-400 shrink-0" />;
    case 'smartphone':
      return <Smartphone size={14} className="text-blue-300 shrink-0" />;
    case 'coffee_maker':
      return <Coffee size={14} className="text-amber-500 shrink-0" />;
    case 'power':
      return <Zap size={14} className="text-yellow-400 shrink-0" />;
    case 'desktop_windows':
      return <Monitor size={14} className="text-indigo-300 shrink-0" />;
    case 'water_drop':
      return <Droplets size={14} className="text-cyan-400 shrink-0" />;
    case 'door_front':
      return <DoorClosed size={14} className="text-teal-400 shrink-0" />;
    case 'thermostat':
      return <Thermometer size={14} className="text-rose-400 shrink-0" />;
    case 'garage':
      return <Warehouse size={14} className="text-slate-300 shrink-0" />;
    case 'ev_station':
      return <BatteryCharging size={14} className="text-emerald-400 shrink-0" />;
    default:
      return <Cpu size={14} className="text-[#a7e26e] shrink-0" />;
  }
}

function renderActivityIcon(iconName: string) {
  switch (iconName) {
    case 'wb_twilight':
    case 'wb_sunny':
    case 'lightbulb':
      return <Lightbulb size={15} className="text-amber-300 shrink-0" />;
    case 'nest_thermostat_gen_3':
    case 'thermostat':
      return <Thermometer size={15} className="text-sky-300 shrink-0" />;
    case 'shield':
    case 'security':
      return <ShieldCheck size={15} className="text-emerald-400 shrink-0" />;
    case 'bolt':
    case 'energy':
      return <Zap size={15} className="text-yellow-400 shrink-0" />;
    case 'warning':
    case 'error':
      return <AlertCircle size={15} className="text-rose-400 shrink-0" />;
    default:
      return <Sparkles size={15} className="text-[#a7e26e] shrink-0" />;
  }
}

interface DashboardViewProps {
  theme: AestheticTheme;
  rooms: RoomData[];
  scenes: ScenePreset[];
  activities: ActivityLogItem[];
  onSelectScene: (id: string) => void;
  onRoomAction: (roomId: string) => void;
  onNavigate: (tab: NavigationTab) => void;
  activeMode: string;
  onChangeMode: (mode: string) => void;
  unifiedContext?: UnifiedContextState;
}

export function DashboardView({
  theme,
  rooms,
  scenes,
  activities,
  onSelectScene,
  onRoomAction,
  onNavigate,
  activeMode,
  onChangeMode,
  unifiedContext,
}: DashboardViewProps) {
  const [activityFilter, setActivityFilter] = useState<string>('all');
  const [activeTipIndex, setActiveTipIndex] = useState(0);

  const tips = [
    'Raising Living Room AC to 25°C saves ~₹45 today with zero noticeable comfort loss.',
    'EV charging reached 84% on solar surplus. Expected full charge by 4:30 PM.',
    'Perimeter deadbolts locked. Zero motion detected across all 4 exterior radar enclaves.',
  ];

  const filteredActivities = activities.filter((act) => {
    if (activityFilter === 'all') return true;
    if (activityFilter === 'devices') return act.category === 'lights' || act.category === 'climate';
    if (activityFilter === 'security') return act.category === 'security';
    if (activityFilter === 'ai') return act.category === 'ai';
    if (activityFilter === 'energy') return act.category === 'energy';
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* 1. HERO AMBIENT GREETING & TELEMETRY STRIP */}
      <section
        id="dashboard-hero"
        className={`relative overflow-hidden rounded-xl p-5 sm:p-7 transition-all border ${
          theme === 'cosmic'
            ? 'bg-[#162223] border-[#c9cbbe]/20 text-[#f7f7f5] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
            : 'bg-[#f7f7f5] border-[#c9cbbe]/60 text-[#222f30]'
        }`}
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-telemetry text-[11px] px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 font-semibold tracking-wider uppercase">
                01 / 04 · Live Telemetry
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#a7e26e] animate-pulse" />
              <span className={`font-telemetry text-xs tracking-wide ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Wednesday, 15 January · 09:42 AM IST
              </span>
            </div>
            
            <h1 className="font-sans-main text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome, Tejas · <span className="text-[#cef79e]">Estate Synchronized</span>
            </h1>
            
            <p className={`text-xs sm:text-sm mt-1.5 max-w-xl leading-relaxed ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              Autonomous climate equilibrium, voice actuators, code debugging runtime, and biometric security monitoring running across 6 micro-zones.
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-3.5 text-xs font-telemetry">
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'cosmic'
                  ? 'bg-[#1a2526] text-[#cef79e] border-[#c9cbbe]/20'
                  : 'bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
              }`}>
                Indoor 24°C
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'cosmic'
                  ? 'bg-[#1a2526] text-[#a7e26e] border-[#c9cbbe]/20'
                  : 'bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
              }`}>
                Outdoor 28°C Sunny
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'cosmic'
                  ? 'bg-[#1a2526] text-[#c9cbbe] border-[#c9cbbe]/20'
                  : 'bg-[#e7e8e1] text-[#445e5f] border-[#c9cbbe]'
              }`}>
                Hub Latency 0.8ms
              </span>
            </div>
          </div>

          {/* Mode Selector Pill & AI Tip Ticker */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Mode switch */}
            <div className={`flex items-center p-1 rounded-lg border gap-1 ${
              theme === 'cosmic' ? 'bg-[#111819] border-[#c9cbbe]/20' : 'bg-[#e7e8e1] border-[#c9cbbe]'
            }`}>
              {['Home', 'Away', 'Night', 'Eco'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => onChangeMode(mode.toLowerCase())}
                  className={`px-3 py-1.5 rounded text-xs font-sans-main font-semibold transition-all ${
                    activeMode === mode.toLowerCase()
                      ? 'bg-[#cef79e] text-[#111819] shadow-sm'
                      : theme === 'cosmic'
                      ? 'text-[#c9cbbe] hover:text-white'
                      : 'text-[#445e5f] hover:text-[#222f30]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* AI Tip Quick Ticker */}
            <div
              onClick={() => setActiveTipIndex((activeTipIndex + 1) % tips.length)}
              className={`cursor-pointer max-w-xs px-3.5 py-2.5 rounded-lg border flex items-start gap-2.5 transition-colors ${
                theme === 'cosmic'
                  ? 'bg-[#111819]/80 border-[#cef79e]/30 hover:border-[#cef79e]/60 text-[#c9cbbe]'
                  : 'bg-white border-[#c9cbbe] hover:border-[#222f30] text-[#222f30]'
              }`}
              title="Click to cycle smart insights"
            >
              <Sparkles size={16} className="text-[#a7e26e] shrink-0 mt-0.5" />
              <div className="text-xs leading-snug">
                <span className="font-bold text-[#cef79e]">ARIA Insight: </span>
                {tips[activeTipIndex]}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE UNIFIED CONTEXT MATRIX WIDGET (4-Way Shared State) */}
      {unifiedContext && (
        <ActiveContextWidget
          theme={theme}
          context={unifiedContext}
          onNavigate={onNavigate}
        />
      )}

      {/* 2. STAT MATRIX ROW (ASYMMETRIC CARDS DERIVED FROM INTEGRATED BIO USP CARDS) */}
      <section id="stat-row" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Energy (Soft Mint #cef79e highlight card like Card 01 in Integrated Bio) */}
        <div
          onClick={() => onNavigate('energy')}
          className="cursor-pointer group relative rounded-xl p-5 transition-all bg-[#cef79e] text-[#111819] border border-[#a7e26e] shadow-sm hover:translate-y-[-2px]"
        >
          <div className="flex items-center justify-between text-xs mb-3 font-telemetry">
            <span className="font-bold text-xs tracking-wider uppercase text-[#222f30]/80">01. / Metric</span>
            <span className="inline-flex items-center text-[#111819] font-bold text-xs gap-0.5 bg-black/10 px-2 py-0.5 rounded-full">
              <TrendingDown size={13} /> -12%
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans-main font-bold text-sm text-[#111819] mb-1">
            <Zap size={16} className="text-[#222f30]" />
            <span>Daily Power Draw</span>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="font-sans-main text-3xl font-extrabold text-[#111819]">8.4</span>
              <span className="text-xs font-telemetry text-[#222f30]/80 ml-1 font-semibold">kWh</span>
            </div>
            <div className="text-right">
              <span className="font-telemetry text-sm font-bold text-[#111819]">₹134.20</span>
              <p className="text-[10px] text-[#222f30]/80 font-medium">Est. day total</p>
            </div>
          </div>

          {/* SVG Sparkline Wave */}
          <div className="h-7 w-full mt-3">
            <svg viewBox="0 0 100 28" className="w-full h-full overflow-visible">
              <path
                d="M 0 22 Q 15 8 30 16 T 60 10 T 85 14 T 100 6"
                fill="none"
                stroke="#111819"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Card 2: Devices (Dark Charcoal #222f30 like Card 02 in Integrated Bio) */}
        <div
          onClick={() => onNavigate('devices')}
          className="cursor-pointer group relative rounded-xl p-5 transition-all bg-[#222f30] text-[#f7f7f5] border border-[#445e5f]/50 shadow-sm hover:translate-y-[-2px]"
        >
          <div className="flex items-center justify-between text-xs mb-3 font-telemetry">
            <span className="font-bold text-xs tracking-wider uppercase text-[#c9cbbe]">02. / Hardware</span>
            <span className="text-[#cef79e] text-xs font-semibold bg-[#cef79e]/10 px-2 py-0.5 rounded border border-[#cef79e]/20">
              27 Total
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans-main font-bold text-sm text-[#f7f7f5] mb-1">
            <Cpu size={16} className="text-[#cef79e]" />
            <span>Mesh Actuators</span>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="font-sans-main text-3xl font-extrabold text-[#f7f7f5]">24</span>
              <span className="text-xs font-telemetry text-[#cef79e] ml-1 font-semibold">Online</span>
            </div>
            <div className="text-right">
              <span className="font-telemetry text-sm font-semibold text-amber-300">3 Standby</span>
              <p className="text-[10px] text-[#c9cbbe]">0 disconnected</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-4">
            <div className="bg-[#cef79e] h-full w-[89%]" />
          </div>
        </div>

        {/* Card 3: Perimeter Security (Sage/Bone card #e7e8e1 like Card 03 in Integrated Bio) */}
        <div
          onClick={() => onNavigate('security')}
          className={`cursor-pointer group relative rounded-xl p-5 transition-all border shadow-sm hover:translate-y-[-2px] ${
            theme === 'cosmic'
              ? 'bg-[#1a2526] text-[#f7f7f5] border-[#c9cbbe]/20'
              : 'bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
          }`}
        >
          <div className="flex items-center justify-between text-xs mb-3 font-telemetry">
            <span className={`font-bold text-xs tracking-wider uppercase ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              03. / Perimeter
            </span>
            <span className="w-2 h-2 rounded-full bg-[#a7e26e] shadow-[0_0_6px_#a7e26e]" />
          </div>

          <div className="flex items-center gap-1.5 font-sans-main font-bold text-sm mb-1">
            <ShieldCheck size={16} className="text-[#a7e26e]" />
            <span>Enclave Security</span>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="font-sans-main text-2xl font-extrabold text-[#a7e26e]">All Secured</span>
            </div>
          </div>

          <div className={`flex items-center justify-between text-xs font-telemetry mt-3 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            <span>2 Optical Feeds</span>
            <span className="font-semibold">0 Anomalies</span>
          </div>
        </div>

        {/* Card 4: Environmental AQI */}
        <div
          onClick={() => onNavigate('environment')}
          className={`cursor-pointer group relative rounded-xl p-5 transition-all border shadow-sm hover:translate-y-[-2px] ${
            theme === 'cosmic'
              ? 'bg-[#162021] text-[#f7f7f5] border-[#c9cbbe]/20'
              : 'bg-white text-[#222f30] border-[#c9cbbe]'
          }`}
        >
          <div className="flex items-center justify-between text-xs mb-3 font-telemetry">
            <span className={`font-bold text-xs tracking-wider uppercase ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              04. / Biosphere
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-telemetry font-bold bg-[#cef79e]/20 text-[#111819] border border-[#a7e26e]">
              Optimal
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans-main font-bold text-sm mb-1">
            <Wind size={16} className="text-[#a7e26e]" />
            <span>Atmospheric Index</span>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="font-sans-main text-3xl font-extrabold">89</span>
              <span className={`text-xs font-telemetry ml-1 font-semibold ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>AQI</span>
            </div>
            <div className="text-right">
              <span className="font-telemetry text-sm font-bold">412 ppm</span>
              <p className={`text-[10px] ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>CO2 Level</p>
            </div>
          </div>

          <div className={`flex items-center gap-1.5 text-xs mt-2 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7e26e]" />
            <span className="font-telemetry text-[11px]">PM2.5: 12 μg/m³ · 48% Hum</span>
          </div>
        </div>
      </section>

      {/* 3. QUICK SCENES BAR */}
      <section id="quick-scenes-bar" className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders size={15} className="text-[#a7e26e]" />
            <h3 className={`font-sans-main text-xs font-bold uppercase tracking-wider ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              Autonomous Presets
            </h3>
          </div>
          <span className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            Direct hardware orchestration
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              id={`scene-btn-${scene.id}`}
              onClick={() => onSelectScene(scene.id)}
              className={`p-3.5 rounded-lg text-left transition-all relative overflow-hidden group border ${
                scene.isActive
                  ? 'bg-[#cef79e] text-[#111819] border-[#a7e26e] shadow-[0_2px_12px_rgba(206,247,158,0.35)]'
                  : theme === 'cosmic'
                  ? 'bg-[#162021] hover:bg-[#1f2d2e] border-[#c9cbbe]/20 text-[#f7f7f5]'
                  : 'bg-white hover:bg-[#f7f7f5] border-[#c9cbbe]/60 text-[#222f30]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-lg">{scene.emoji}</span>
                {scene.isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#111819] shadow-sm" />
                )}
              </div>
              <h4 className="font-sans-main text-xs font-bold truncate">
                {scene.name}
              </h4>
              <p className={`text-[10px] truncate ${scene.isActive ? 'text-[#111819]/80 font-medium' : theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                {scene.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 4. ROOMS GRID (ASYMMETRIC LIVING ROOM & WORKSTATIONS) */}
      <section id="rooms-section" className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className={`font-sans-main text-xs font-bold uppercase tracking-wider ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              Penthouse Habitats ({rooms.length})
            </h3>
          </div>
          <button
            onClick={() => onNavigate('floor-plan')}
            className={`text-xs font-semibold flex items-center gap-1 font-sans-main transition-colors ${
              theme === 'cosmic' ? 'text-[#cef79e] hover:underline' : 'text-[#222f30] hover:underline'
            }`}
          >
            Spatial Floor Blueprint <ArrowRight size={13} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rooms.map((room) => {
            const isLivingRoom = room.id === 'living-room';
            const hasWarning = !!room.warning;

            return (
              <div
                key={room.id}
                id={`room-card-${room.id}`}
                className={`relative rounded-xl p-4 transition-all flex flex-col justify-between border ${
                  isLivingRoom
                    ? theme === 'cosmic'
                      ? 'sm:col-span-2 bg-[#1a2526] border-[#cef79e]/40 shadow-sm'
                      : 'sm:col-span-2 bg-white border-[#222f30] shadow-sm'
                    : hasWarning
                    ? 'bg-amber-950/15 border-amber-500/30'
                    : theme === 'cosmic'
                    ? 'bg-[#162021] hover:bg-[#1a2526] border-[#c9cbbe]/20'
                    : 'bg-white hover:bg-[#f7f7f5] border-[#c9cbbe]/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{room.icon}</span>
                      <div>
                        <h4 className={`font-sans-main text-sm font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                          {room.name}
                        </h4>
                        <div className={`flex items-center gap-1.5 text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                          <span>{room.statusText}</span>
                          {hasWarning && (
                            <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-semibold flex items-center gap-0.5">
                              <AlertCircle size={10} /> {room.warning}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`font-sans-main text-lg font-bold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                        {room.temperature}°C
                      </span>
                      <p className={`text-[10px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>{room.energyWatts}W draw</p>
                    </div>
                  </div>

                  {/* Device icons */}
                  <div className="flex items-center gap-1.5 my-3 flex-wrap">
                    {room.deviceTypes.map((iconName, i) => (
                      <span
                        key={i}
                        className={`w-7 h-7 rounded-md flex items-center justify-center border shrink-0 ${
                          theme === 'cosmic'
                            ? 'bg-[#111819] border-[#c9cbbe]/15 text-[#c9cbbe]'
                            : 'bg-[#e7e8e1] border-[#c9cbbe] text-[#222f30]'
                        }`}
                        title={`Device ${iconName}`}
                      >
                        {renderDeviceTypeIcon(iconName)}
                      </span>
                    ))}
                    {isLivingRoom && (
                      <span className="text-[11px] text-[#cef79e] font-telemetry ml-2 font-medium">
                        • 4 active actuators
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className={`pt-2.5 flex items-center justify-between border-t ${theme === 'cosmic' ? 'border-[#c9cbbe]/15' : 'border-[#c9cbbe]/30'}`}>
                  <span className={`text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    {room.activeDevicesCount}/{room.totalDevicesCount} Active
                  </span>
                  <button
                    onClick={() => onRoomAction(room.id)}
                    className={`px-3 py-1 rounded text-xs font-sans-main font-semibold transition-all border ${
                      hasWarning
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30 hover:bg-amber-500/30'
                        : isLivingRoom
                        ? 'bg-[#cef79e] text-[#111819] border-[#a7e26e] hover:bg-[#a7e26e]'
                        : theme === 'cosmic'
                        ? 'bg-[#111819] text-[#c9cbbe] hover:text-white border-[#c9cbbe]/20'
                        : 'bg-[#e7e8e1] text-[#222f30] hover:bg-[#d4d6cb] border-[#c9cbbe]'
                    }`}
                  >
                    {room.actionLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. RECENT ACTIVITY STREAM */}
      <section id="activity-stream-section" className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock size={15} className="text-[#a7e26e]" />
            <h3 className={`font-sans-main text-xs font-bold uppercase tracking-wider ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
              Autonomous Activity Ledger
            </h3>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {['all', 'devices', 'security', 'ai', 'energy'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActivityFilter(filter)}
                className={`px-2.5 py-0.5 rounded text-xs font-sans-main capitalize transition-colors border ${
                  activityFilter === filter
                    ? 'bg-[#cef79e] text-[#111819] border-[#a7e26e] font-bold'
                    : theme === 'cosmic'
                    ? 'border-[#c9cbbe]/20 text-[#c9cbbe] hover:text-white hover:bg-white/5'
                    : 'border-[#c9cbbe] text-[#445e5f] hover:text-[#222f30] hover:bg-black/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className={`rounded-xl border divide-y overflow-hidden ${
          theme === 'cosmic'
            ? 'bg-[#162021] border-[#c9cbbe]/20 divide-[#c9cbbe]/10'
            : 'bg-white border-[#c9cbbe]/60 divide-[#c9cbbe]/40'
        }`}>
          {filteredActivities.slice(0, 5).map((act) => (
            <div
              key={act.id}
              className={`p-3.5 flex items-center justify-between gap-3 transition-colors ${
                theme === 'cosmic' ? 'hover:bg-white/[0.02]' : 'hover:bg-black/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                    act.authorBadgeType === 'ai'
                      ? 'bg-[#cef79e]/20 text-[#cef79e] border-[#cef79e]/30'
                      : act.authorBadgeType === 'user'
                      ? 'bg-[#445e5f]/20 text-[#445e5f] border-[#445e5f]/30'
                      : act.isAlert
                      ? 'bg-red-500/20 text-red-400 border-red-500/30'
                      : theme === 'cosmic'
                      ? 'bg-[#111819] text-[#c9cbbe] border-[#c9cbbe]/20'
                      : 'bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
                  }`}
                >
                  {renderActivityIcon(act.icon)}
                </div>
                <div>
                  <p className={`text-xs font-semibold ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                    {act.description}
                  </p>
                  <div className={`flex items-center gap-2 text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    <span>{act.timeAgo}</span>
                    <span>•</span>
                    <span className="uppercase text-[9px] tracking-wider font-semibold">{act.source}</span>
                  </div>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded text-[9px] font-telemetry uppercase tracking-wider font-bold border ${
                  act.authorBadgeType === 'ai'
                    ? 'bg-[#cef79e]/15 text-[#cef79e] border-[#cef79e]/30'
                    : act.authorBadgeType === 'user'
                    ? 'bg-[#222f30] text-[#cef79e] border-[#222f30]'
                    : theme === 'cosmic'
                    ? 'bg-white/5 text-[#c9cbbe] border-white/10'
                    : 'bg-[#e7e8e1] text-[#445e5f] border-[#c9cbbe]'
                }`}
              >
                {act.authorBadge}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

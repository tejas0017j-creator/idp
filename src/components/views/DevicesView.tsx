import { useState } from 'react';
import {
  Search,
  Plus,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Power,
  Sparkles,
  ChevronRight,
  TrendingDown,
  Check,
  RotateCw,
  Clock,
  Wifi,
  AlertTriangle,
  Flame,
  Wind,
  Droplets,
  Sun,
  ShieldCheck,
  X,
  Minus,
} from 'lucide-react';
import {
  SmartDevice,
  DeviceCategory,
  AestheticTheme,
} from '../../types';

interface DevicesViewProps {
  theme: AestheticTheme;
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
  onUpdateDeviceTemp: (id: string, temp: number) => void;
  onOpenAddDevice: () => void;
  onOpenBatchAction: () => void;
}

export function DevicesView({
  theme,
  devices,
  onToggleDevice,
  onUpdateDeviceTemp,
  onOpenAddDevice,
  onOpenBatchAction,
}: DevicesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<DeviceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [sortBy, setSortBy] = useState<'room' | 'energy' | 'status' | 'name'>('room');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('living-room-ac');
  const [suggestionApplied, setSuggestionApplied] = useState(false);

  const selectedDevice = devices.find((d) => d.id === selectedDeviceId) || devices[0];

  const categories: Array<{ id: DeviceCategory; label: string; icon: string; count: number }> = [
    { id: 'all', label: 'All', icon: 'apps', count: devices.length },
    { id: 'lights', label: 'Lights', icon: 'lightbulb', count: 8 },
    { id: 'climate', label: 'Climate', icon: 'thermostat', count: 4 },
    { id: 'security', label: 'Security', icon: 'shield', count: 6 },
    { id: 'sensors', label: 'Sensors', icon: 'sensors', count: 5 },
    { id: 'entertainment', label: 'Entertainment', icon: 'tv', count: 3 },
    { id: 'appliances', label: 'Appliances', icon: 'coffee_maker', count: 4 },
    { id: 'custom', label: 'Custom', icon: 'tune', count: 1 },
  ];

  // Filtering
  const filteredDevices = devices
    .filter((device) => {
      const matchesCategory = selectedCategory === 'all' || device.category === selectedCategory;
      const matchesSearch =
        device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        device.room.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'energy') return b.powerWatts - a.powerWatts;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return a.room.localeCompare(b.room);
    });

  const onlineCount = devices.filter((d) => d.status === 'online').length;
  const offlineCount = devices.filter((d) => d.status === 'offline').length;

  const handleApplySuggestion = () => {
    if (selectedDevice && selectedDevice.category === 'climate') {
      onUpdateDeviceTemp(selectedDevice.id, 25);
      setSuggestionApplied(true);
      setTimeout(() => setSuggestionApplied(false), 3000);
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* 1. HEADER WITH STATS & ACTIONS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-[#e0e2ef]">
              Devices
            </h1>
            <span className="font-telemetry text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-[#bbc9cf] border border-white/[0.08]">
              {devices.length} total · {onlineCount} online · {offlineCount} offline
            </span>
          </div>
          <p className="text-xs text-[#859398]">
            Manage Zigbee, Matter, WiFi and BLE endpoints with live telemetry
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="batch-actions-btn"
            onClick={onOpenBatchAction}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs font-space font-medium text-[#e0e2ef] transition-colors border border-white/[0.08]"
          >
            <SlidersHorizontal size={14} />
            <span>Batch Actions</span>
          </button>
          <button
            id="add-device-btn"
            onClick={onOpenAddDevice}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00d4ff] hover:bg-[#3cd7ff] text-[#003642] text-xs font-space font-bold transition-all shadow-[0_0_16px_rgba(0,212,255,0.3)]"
          >
            <Plus size={15} />
            <span>Add Device</span>
          </button>
        </div>
      </div>

      {/* 2. CATEGORY PILL FILTER BAR */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`category-btn-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-space transition-all ${
              selectedCategory === cat.id
                ? 'bg-white/15 text-white font-semibold border border-white/20 shadow-sm'
                : 'bg-white/[0.04] text-[#859398] hover:text-[#e0e2ef] hover:bg-white/[0.08]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">{cat.icon}</span>
            <span>{cat.label}</span>
            <span className="text-[10px] font-telemetry opacity-60 ml-0.5">{cat.count}</span>
          </button>
        ))}
      </div>

      {/* 3. SEARCH & CONTROLS TOOLBAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#859398]" />
          <input
            id="device-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by device or room..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-white/[0.05] border border-white/[0.08] text-white placeholder:text-[#859398] outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <div className="flex items-center gap-1.5 text-xs text-[#859398]">
            <span className="font-space">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white/[0.05] border border-white/[0.08] rounded-lg px-2 py-1 text-xs text-[#e0e2ef] outline-none"
            >
              <option value="room">Room</option>
              <option value="energy">Power (W)</option>
              <option value="status">Status</option>
              <option value="name">Name</option>
            </select>
          </div>

          <div className="flex items-center bg-white/[0.05] rounded-lg p-0.5 border border-white/[0.08]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1 rounded ${viewMode === 'grid' ? 'bg-white/15 text-white' : 'text-[#859398]'}`}
              aria-label="Grid view"
            >
              <LayoutGrid size={14} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1 rounded ${viewMode === 'table' ? 'bg-white/15 text-white' : 'text-[#859398]'}`}
              aria-label="Table view"
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 4. MAIN WORKSPACE: DEVICES GRID + DETAIL SLIDE-IN PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Devices list (8 cols on desktop when detail active) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredDevices.map((device) => {
              const isSelected = selectedDeviceId === device.id;
              const isWarning = device.status === 'warning';
              const isOffline = device.status === 'offline';

              return (
                <div
                  key={device.id}
                  id={`device-card-${device.id}`}
                  onClick={() => setSelectedDeviceId(device.id)}
                  className={`cursor-pointer group relative rounded-2xl p-4 transition-all flex flex-col justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#121927] to-[#0c101c] border-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.2)]'
                      : isWarning
                      ? 'bg-amber-950/15 border-amber-500/30'
                      : isOffline
                      ? 'bg-white/[0.01] border-white/[0.04] opacity-70'
                      : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.06]'
                  }`}
                >
                  <div>
                    {/* Card Top: protocol and toggle */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            device.isOn
                              ? 'bg-[#00ff88] shadow-[0_0_6px_#00ff88]'
                              : isOffline
                              ? 'bg-neutral-600'
                              : 'bg-neutral-500'
                          }`}
                        />
                        <span className="font-telemetry text-[10px] text-[#859398] uppercase">
                          {device.protocol}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleDevice(device.id);
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          device.isOn
                            ? 'bg-[#00d4ff] text-[#003642] shadow-[0_0_12px_rgba(0,212,255,0.4)]'
                            : 'bg-white/10 text-[#859398] hover:text-white'
                        }`}
                        aria-label={`Toggle ${device.name}`}
                      >
                        <Power size={14} />
                      </button>
                    </div>

                    {/* Device name & room */}
                    <h3 className="font-space text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {device.name}
                    </h3>
                    <p className="text-xs text-[#859398]">{device.room}</p>
                  </div>

                  {/* Status & Watts readout */}
                  <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-telemetry">
                    <span
                      className={`truncate ${
                        device.isOn ? 'text-cyan-300' : isOffline ? 'text-neutral-500' : 'text-[#859398]'
                      }`}
                    >
                      {device.statusText}
                    </span>
                    {device.isOn && (
                      <span className="shrink-0 font-medium text-white ml-2">
                        {device.powerWatts}W
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredDevices.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <p className="text-sm text-[#859398]">No devices found matching your search filter.</p>
            </div>
          )}
        </div>

        {/* 5. DEVICE DETAIL PANEL (Right 4-5 cols) */}
        {selectedDevice && (
          <div
            id="device-detail-panel"
            className="lg:col-span-5 xl:col-span-4 rounded-2xl p-5 bg-[#0b0e17] border border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)] space-y-5 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between pb-3 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-telemetry text-[11px] text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10">
                      {selectedDevice.category.toUpperCase()}
                    </span>
                    <span className="font-telemetry text-xs text-[#859398]">
                      {selectedDevice.protocol}
                    </span>
                  </div>
                  <h2 className="font-space text-xl font-bold text-white mt-1">
                    {selectedDevice.name}
                  </h2>
                  <p className="text-xs text-[#859398]">
                    {selectedDevice.model || 'Daikin 1.5T Inverter'} · {selectedDevice.room}
                  </p>
                </div>

                <button
                  onClick={() => onToggleDevice(selectedDevice.id)}
                  className={`px-3 py-1.5 rounded-xl font-space text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    selectedDevice.isOn
                      ? 'bg-[#00d4ff] text-[#003642] shadow-[0_0_14px_rgba(0,212,255,0.4)]'
                      : 'bg-white/10 text-[#859398] hover:text-white'
                  }`}
                >
                  <Power size={13} />
                  <span>{selectedDevice.isOn ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              {/* Circular Temperature Dial (for Climate / AC devices) */}
              {selectedDevice.category === 'climate' && (
                <div className="flex flex-col items-center justify-center py-4 relative">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    {/* SVG Dial Arc */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle track */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke="#1a2030"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      {/* Animated active gradient track */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke="#00d4ff"
                        strokeWidth="8"
                        strokeDasharray={264}
                        strokeDashoffset={264 - (264 * ((selectedDevice.targetTemp || 24) - 16)) / 16}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-500"
                      />
                    </svg>

                    {/* Center Dial Readouts & Temp Controls */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-[11px] font-telemetry text-[#859398] uppercase tracking-wider">
                        Target Temp
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <button
                          onClick={() =>
                            onUpdateDeviceTemp(
                              selectedDevice.id,
                              Math.max(16, (selectedDevice.targetTemp || 24) - 1)
                            )
                          }
                          className="w-7 h-7 rounded-full bg-white/10 hover:bg-cyan-500/20 text-[#bbc9cf] hover:text-cyan-400 flex items-center justify-center transition-colors"
                          aria-label="Decrease temperature"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-space text-4xl font-bold text-white tracking-tight">
                          {selectedDevice.targetTemp || 24}°C
                        </span>
                        <button
                          onClick={() =>
                            onUpdateDeviceTemp(
                              selectedDevice.id,
                              Math.min(32, (selectedDevice.targetTemp || 24) + 1)
                            )
                          }
                          className="w-7 h-7 rounded-full bg-white/10 hover:bg-cyan-500/20 text-[#bbc9cf] hover:text-cyan-400 flex items-center justify-center transition-colors"
                          aria-label="Increase temperature"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-[11px] font-telemetry text-cyan-400 mt-1">
                        Ambient: {selectedDevice.temperature || 28}°C · 48% RH
                      </span>
                    </div>
                  </div>

                  {/* Mode Selector Buttons */}
                  <div className="grid grid-cols-4 gap-2 w-full mt-3">
                    {['cool', 'heat', 'fan', 'auto'].map((mode) => (
                      <button
                        key={mode}
                        className={`py-1.5 rounded-lg text-xs font-space capitalize transition-colors ${
                          selectedDevice.coolingMode === mode
                            ? 'bg-cyan-500/20 text-[#3cd7ff] border border-cyan-500/30 font-medium'
                            : 'bg-white/[0.04] text-[#859398] hover:text-white'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {/* Fan Speed Buttons */}
                  <div className="flex items-center justify-between w-full mt-2.5 text-xs text-[#859398]">
                    <span className="font-space text-[11px]">Fan Speed:</span>
                    <div className="flex gap-1">
                      {['Auto', 'Low', 'Med', 'High'].map((spd) => (
                        <button
                          key={spd}
                          className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/10 text-[11px] font-telemetry text-[#bbc9cf]"
                        >
                          {spd}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Energy Telemetry mini card */}
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-space font-medium text-[#e0e2ef]">Live Telemetry</span>
                  <span className="font-telemetry text-[#3cd7ff]">
                    {selectedDevice.powerWatts}W · ₹{selectedDevice.costPerHour || 3.2}/hr
                  </span>
                </div>

                {/* 7-day mini bar chart */}
                <div className="pt-2">
                  <div className="flex items-end justify-between h-14 gap-1 px-1">
                    {[
                      { day: 'M', val: 35 },
                      { day: 'T', val: 55 },
                      { day: 'W', val: 40 },
                      { day: 'T', val: 75 },
                      { day: 'F', val: 90 },
                      { day: 'S', val: 65 },
                      { day: 'Today', val: 50 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className={`w-full rounded-t transition-all ${
                            idx === 6 ? 'bg-cyan-400' : 'bg-white/20'
                          }`}
                          style={{ height: `${item.val}%` }}
                        />
                        <span className="text-[9px] font-telemetry text-[#859398]">{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ARIA Gemini Intelligence Insight Box */}
              <div className="mt-3 p-3 rounded-xl bg-purple-950/20 border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#d1bcff]">
                  <div className="flex items-center gap-1.5 font-semibold font-space">
                    <Sparkles size={14} className="text-cyan-400" />
                    <span>ARIA Intelligence (Gemini 1.5)</span>
                  </div>
                </div>

                <p className="text-xs text-[#e0e2ef] leading-relaxed">
                  Raising to 25°C between 2–5 PM saves ~₹380/mo with minimal impact on comfort profile.
                </p>

                <button
                  onClick={handleApplySuggestion}
                  disabled={suggestionApplied}
                  className={`w-full py-1.5 rounded-lg text-xs font-space font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    suggestionApplied
                      ? 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/30'
                      : 'bg-white/10 hover:bg-cyan-500/20 text-white hover:text-cyan-300'
                  }`}
                >
                  {suggestionApplied ? (
                    <>
                      <Check size={14} /> Applied! Target is now 25°C
                    </>
                  ) : (
                    'Apply Suggestion'
                  )}
                </button>
              </div>
            </div>

            {/* Bottom status timestamp */}
            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-telemetry text-[#859398]">
              <span>Last sync: 2s ago</span>
              <span className="text-[#00ff88]">Signal: -54 dBm (Excellent)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

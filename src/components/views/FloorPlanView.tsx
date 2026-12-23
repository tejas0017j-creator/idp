import { useState } from 'react';
import {
  Layers,
  Thermometer,
  Eye,
  Sliders,
  Power,
  Flame,
  Wind,
  Shield,
  Sun,
  Maximize2,
} from 'lucide-react';
import { RoomData, SmartDevice, AestheticTheme } from '../../types';

interface FloorPlanViewProps {
  theme: AestheticTheme;
  rooms: RoomData[];
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
}

export function FloorPlanView({
  theme,
  rooms,
  devices,
  onToggleDevice,
}: FloorPlanViewProps) {
  const [activeLayer, setActiveLayer] = useState<'normal' | 'thermal' | 'security'>('normal');
  const [selectedRoomId, setSelectedRoomId] = useState<string>('living-room');

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];
  const roomDevices = devices.filter((d) =>
    d.room.toLowerCase().includes(selectedRoom.name.toLowerCase().replace('room', '').trim())
  );

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-[#e0e2ef]">
              2.5D Architectural Floor Plan
            </h1>
            <span className="font-telemetry text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-[#3cd7ff] border border-cyan-500/20">
              Penthouse Level 42 · 3,450 sq ft
            </span>
          </div>
          <p className="text-xs text-[#859398]">
            Spatial device positioning, real-time thermal gradient mapping, and motion radar
          </p>
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08]">
          <button
            onClick={() => setActiveLayer('normal')}
            className={`px-3 py-1 rounded-lg text-xs font-space font-medium transition-all ${
              activeLayer === 'normal'
                ? 'bg-cyan-500/20 text-[#3cd7ff] border border-cyan-500/30'
                : 'text-[#859398] hover:text-white'
            }`}
          >
            Spatial Map
          </button>
          <button
            onClick={() => setActiveLayer('thermal')}
            className={`px-3 py-1 rounded-lg text-xs font-space font-medium transition-all flex items-center gap-1 ${
              activeLayer === 'thermal'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-[#859398] hover:text-white'
            }`}
          >
            <Thermometer size={13} />
            <span>Thermal Zones</span>
          </button>
          <button
            onClick={() => setActiveLayer('security')}
            className={`px-3 py-1 rounded-lg text-xs font-space font-medium transition-all flex items-center gap-1 ${
              activeLayer === 'security'
                ? 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/30'
                : 'text-[#859398] hover:text-white'
            }`}
          >
            <Shield size={13} />
            <span>Security Radar</span>
          </button>
        </div>
      </div>

      {/* Main Floor Plan Interactive Canvas + Room Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Floor Plan Graphic Canvas */}
        <div className="lg:col-span-8 rounded-3xl p-5 sm:p-6 bg-[#0b0e17] border border-white/[0.08] relative overflow-hidden flex flex-col items-center justify-center min-h-[480px]">
          {/* Spatial Architectural Layout Diagram */}
          <div className="w-full max-w-2xl aspect-[16/10] relative rounded-2xl border-2 border-white/15 p-4 bg-[#070a11]/90 shadow-2xl">
            {/* Grid background lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Room 1: Living Room (Large area left/center) */}
            <div
              onClick={() => setSelectedRoomId('living-room')}
              className={`absolute top-4 left-4 w-[54%] h-[58%] rounded-xl border-2 transition-all cursor-pointer p-3 flex flex-col justify-between ${
                selectedRoomId === 'living-room'
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_rgba(0,212,255,0.25)]'
                  : activeLayer === 'thermal'
                  ? 'border-blue-400/40 bg-blue-500/10'
                  : 'border-white/20 bg-white/[0.03] hover:border-white/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-space text-xs font-bold text-white flex items-center gap-1">
                  🛋️ Living Room
                </span>
                <span className="font-telemetry text-[11px] text-cyan-300">24°C</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                <span className="text-[10px] font-telemetry text-[#859398]">4 actuators on</span>
              </div>
            </div>

            {/* Room 2: Kitchen Bar (Top right) */}
            <div
              onClick={() => setSelectedRoomId('kitchen')}
              className={`absolute top-4 right-4 w-[38%] h-[40%] rounded-xl border-2 transition-all cursor-pointer p-3 flex flex-col justify-between ${
                selectedRoomId === 'kitchen'
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_rgba(0,212,255,0.25)]'
                  : activeLayer === 'thermal'
                  ? 'border-amber-400/40 bg-amber-500/10'
                  : 'border-white/20 bg-white/[0.03] hover:border-white/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-space text-xs font-bold text-white flex items-center gap-1">
                  🍳 Kitchen
                </span>
                <span className="font-telemetry text-[11px] text-amber-300">25°C</span>
              </div>
              <span className="text-[10px] font-telemetry text-[#859398]">3 devices on</span>
            </div>

            {/* Room 3: Study / Office (Middle right) */}
            <div
              onClick={() => setSelectedRoomId('office')}
              className={`absolute top-[48%] right-4 w-[38%] h-[26%] rounded-xl border-2 transition-all cursor-pointer p-2.5 flex flex-col justify-between ${
                selectedRoomId === 'office'
                  ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_24px_rgba(255,180,0,0.25)]'
                  : activeLayer === 'thermal'
                  ? 'border-red-400/50 bg-red-500/15'
                  : 'border-amber-500/40 bg-amber-950/20 hover:border-amber-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-space text-xs font-bold text-white flex items-center gap-1">
                  💼 Office
                </span>
                <span className="font-telemetry text-[11px] text-amber-400 font-bold">27°C 🔥</span>
              </div>
              <span className="text-[10px] font-telemetry text-amber-300">High load 1680W</span>
            </div>

            {/* Room 4: Master Suite (Bottom left) */}
            <div
              onClick={() => setSelectedRoomId('master-bedroom')}
              className={`absolute bottom-4 left-4 w-[54%] h-[32%] rounded-xl border-2 transition-all cursor-pointer p-3 flex flex-col justify-between ${
                selectedRoomId === 'master-bedroom'
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_24px_rgba(0,212,255,0.25)]'
                  : activeLayer === 'thermal'
                  ? 'border-cyan-400/40 bg-cyan-500/10'
                  : 'border-white/20 bg-white/[0.03] hover:border-white/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-space text-xs font-bold text-white flex items-center gap-1">
                  🛏️ Master Suite
                </span>
                <span className="font-telemetry text-[11px] text-cyan-300">22°C</span>
              </div>
              <span className="text-[10px] font-telemetry text-[#859398]">Sleep preset armed</span>
            </div>

            {/* Room 5: Garage / Terrace (Bottom right) */}
            <div
              onClick={() => setSelectedRoomId('garage')}
              className={`absolute bottom-4 right-4 w-[38%] h-[20%] rounded-xl border-2 transition-all cursor-pointer p-2 flex flex-col justify-between ${
                selectedRoomId === 'garage'
                  ? 'border-cyan-400 bg-cyan-500/15'
                  : 'border-white/20 bg-white/[0.03] hover:border-white/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-space text-xs font-bold text-white flex items-center gap-1">
                  🚗 Garage
                </span>
                <span className="font-telemetry text-[10px] text-[#00ff88]">EV 84%</span>
              </div>
              <span className="text-[9px] font-telemetry text-[#859398]">Locked</span>
            </div>
          </div>

          {/* Compass and legend */}
          <div className="w-full flex items-center justify-between pt-4 text-xs font-telemetry text-[#859398]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Optimal (21-24°C)</span>
              <span className="w-2 h-2 rounded-full bg-amber-400 ml-2" />
              <span>Warm (25-27°C)</span>
            </div>
            <span>NORTH ↑</span>
          </div>
        </div>

        {/* Selected Room Inspector Panel */}
        <div className="lg:col-span-4 rounded-3xl p-5 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-4">
          <div className="pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{selectedRoom.icon}</span>
              <div>
                <h3 className="font-space text-lg font-bold text-white">
                  {selectedRoom.name}
                </h3>
                <span className="text-xs text-[#859398]">{selectedRoom.statusText}</span>
              </div>
            </div>
          </div>

          {/* Room Telemetry */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-[10px] font-telemetry text-[#859398] block">TEMP</span>
              <span className="font-space text-lg font-bold text-white">
                {selectedRoom.temperature}°C
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-[10px] font-telemetry text-[#859398] block">HUMIDITY</span>
              <span className="font-space text-lg font-bold text-white">
                {selectedRoom.humidity}%
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-[10px] font-telemetry text-[#859398] block">LIGHT</span>
              <span className="font-space text-lg font-bold text-white">
                {selectedRoom.lux} lx
              </span>
            </div>
          </div>

          {/* Connected Devices in this Room */}
          <div className="space-y-2">
            <h4 className="font-space text-xs font-bold text-white uppercase tracking-wider">
              Installed Devices ({roomDevices.length})
            </h4>

            <div className="space-y-2">
              {roomDevices.map((dev) => (
                <div
                  key={dev.id}
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between"
                >
                  <div>
                    <h5 className="font-space text-xs font-semibold text-white">{dev.name}</h5>
                    <span className="text-[11px] font-telemetry text-[#859398]">
                      {dev.statusText}
                    </span>
                  </div>

                  <button
                    onClick={() => onToggleDevice(dev.id)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      dev.isOn
                        ? 'bg-[#00d4ff] text-[#003642] shadow-[0_0_10px_rgba(0,212,255,0.4)]'
                        : 'bg-white/10 text-[#859398]'
                    }`}
                    aria-label={`Toggle ${dev.name}`}
                  >
                    <Power size={13} />
                  </button>
                </div>
              ))}

              {roomDevices.length === 0 && (
                <p className="text-xs text-[#859398] py-2">
                  All devices in this zone are currently synchronized.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Thermometer,
  Shield,
  Wind,
  RefreshCw,
  Users,
  BarChart3,
  Puzzle,
  Power,
  Lock,
  Camera,
  Play,
  Check,
  AlertTriangle,
  Plus,
  ArrowRight,
  Sun,
  Eye,
  Key,
  Wifi,
} from 'lucide-react';
import { SmartDevice, AestheticTheme } from '../../types';

interface AdditionalViewsProps {
  view: 'climate' | 'security' | 'environment' | 'automations' | 'members' | 'analytics' | 'integrations';
  theme: AestheticTheme;
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
  onUpdateDeviceTemp: (id: string, temp: number) => void;
}

export function AdditionalViews({
  view,
  theme,
  devices,
  onToggleDevice,
  onUpdateDeviceTemp,
}: AdditionalViewsProps) {
  // Climate View
  if (view === 'climate') {
    const climateDevices = devices.filter((d) => d.category === 'climate');

    return (
      <div className="space-y-6 pb-14 font-sans">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
              Climate & HVAC Architecture
            </h1>
            <p className="text-xs text-[#859398]">
              Zone thermostats, Daikin inverters, and airflow balancing
            </p>
          </div>
          <span className="font-telemetry text-xs px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            Average: 24.2°C
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {climateDevices.map((dev) => (
            <div
              key={dev.id}
              className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08] shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-space text-base font-bold text-white">{dev.name}</h3>
                  <span className="text-xs text-[#859398]">{dev.room}</span>
                </div>
                <button
                  onClick={() => onToggleDevice(dev.id)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    dev.isOn
                      ? 'bg-[#00d4ff] text-[#003642] shadow-[0_0_12px_rgba(0,212,255,0.4)]'
                      : 'bg-white/10 text-[#859398]'
                  }`}
                >
                  <Power size={15} />
                </button>
              </div>

              <div className="flex items-baseline justify-between pt-2">
                <div>
                  <span className="text-[10px] font-telemetry text-[#859398] uppercase block">
                    Target Temp
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() =>
                        onUpdateDeviceTemp(dev.id, Math.max(16, (dev.targetTemp || 24) - 1))
                      }
                      className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="font-space text-3xl font-bold text-white">
                      {dev.targetTemp || 24}°C
                    </span>
                    <button
                      onClick={() =>
                        onUpdateDeviceTemp(dev.id, Math.min(32, (dev.targetTemp || 24) + 1))
                      }
                      className="w-7 h-7 rounded-lg bg-white/10 text-white flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-telemetry text-[#859398] uppercase block">
                    Ambient
                  </span>
                  <span className="font-telemetry text-lg font-bold text-cyan-400 mt-1 block">
                    {dev.temperature || 24}°C
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-telemetry text-[#859398]">
                <span>{dev.isOn ? `${dev.powerWatts}W draw` : 'Powered Off'}</span>
                <span className="capitalize text-cyan-300">{dev.coolingMode || 'Cool'} mode</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Security View
  if (view === 'security') {
    return (
      <div className="space-y-6 pb-14 font-sans">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
              Perimeter Security & Surveillance
            </h1>
            <p className="text-xs text-[#859398]">
              High-definition camera feeds, radar tripwires, and encrypted deadbolts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="font-telemetry text-xs text-[#00ff88]">System Armed: Home Shield</span>
          </div>
        </div>

        {/* Live Camera Feeds simulation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Cam 1: Front Entrance */}
          <div className="rounded-3xl overflow-hidden bg-[#0b0e17] border border-white/[0.08] relative group">
            <div className="aspect-video w-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black relative flex items-center justify-center">
              {/* Simulated scan lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none" />
              <Camera size={36} className="text-white/20" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-red-600/80 text-white font-telemetry text-[10px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /> LIVE
                </span>
                <span className="font-telemetry text-[11px] text-white/80 bg-black/60 px-2 py-0.5 rounded">
                  CAM_01 // FRONT_FOYER
                </span>
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] font-telemetry text-[#859398] bg-black/60 px-2 py-0.5 rounded">
                4K 60FPS · 128-BIT TLS
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <span className="text-xs font-space font-semibold text-white">Main Entrance & Gate</span>
              <span className="text-xs font-telemetry text-[#00ff88]">Motion: Clear</span>
            </div>
          </div>

          {/* Cam 2: Patio Terrace */}
          <div className="rounded-3xl overflow-hidden bg-[#0b0e17] border border-white/[0.08] relative group">
            <div className="aspect-video w-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none" />
              <Camera size={36} className="text-white/20" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-red-600/80 text-white font-telemetry text-[10px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /> LIVE
                </span>
                <span className="font-telemetry text-[11px] text-white/80 bg-black/60 px-2 py-0.5 rounded">
                  CAM_02 // PATIO_GARDEN
                </span>
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] font-telemetry text-[#859398] bg-black/60 px-2 py-0.5 rounded">
                4K 60FPS · 128-BIT TLS
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <span className="text-xs font-space font-semibold text-white">Patio Garden & Pool Deck</span>
              <span className="text-xs font-telemetry text-[#00ff88]">Motion: Clear</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Environment View
  if (view === 'environment') {
    return (
      <div className="space-y-6 pb-14 font-sans">
        <div>
          <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
            Ambient Environment Telemetry
          </h1>
          <p className="text-xs text-[#859398]">
            Multi-sensor air quality, carbon dioxide, volatile organics, and acoustics
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
            <span className="text-[11px] font-telemetry text-[#859398] block">AIR QUALITY (AQI)</span>
            <span className="font-space text-3xl font-bold text-[#00ff88] mt-1 block">89</span>
            <span className="text-[11px] font-telemetry text-[#859398] mt-1 block">Optimal (Good)</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
            <span className="text-[11px] font-telemetry text-[#859398] block">CO2 CONCENTRATION</span>
            <span className="font-space text-3xl font-bold text-white mt-1 block">412 ppm</span>
            <span className="text-[11px] font-telemetry text-cyan-400 mt-1 block">Fresh Atmospheric</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
            <span className="text-[11px] font-telemetry text-[#859398] block">HUMIDITY</span>
            <span className="font-space text-3xl font-bold text-white mt-1 block">48%</span>
            <span className="text-[11px] font-telemetry text-[#bbc9cf] mt-1 block">Comfort Zone</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
            <span className="text-[11px] font-telemetry text-[#859398] block">ACOUSTIC NOISE</span>
            <span className="font-space text-3xl font-bold text-white mt-1 block">34 dB</span>
            <span className="text-[11px] font-telemetry text-[#00ff88] mt-1 block">Whisper Quiet</span>
          </div>
        </div>
      </div>
    );
  }

  // Automations View
  if (view === 'automations') {
    return (
      <div className="space-y-6 pb-14 font-sans">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
              Autonomous Estate Rules (12)
            </h1>
            <p className="text-xs text-[#859398]">
              Reactive triggers, Gemini autonomous policies, and scheduled macros
            </p>
          </div>
          <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00d4ff] text-[#003642] text-xs font-space font-bold">
            <Plus size={14} /> New Rule
          </button>
        </div>

        <div className="space-y-3">
          {[
            {
              name: 'Circadian Sunrise Progression',
              trigger: '06:30 AM Daily',
              action: 'Ramp Master suite warm light from 1% to 80% over 30 mins',
              status: true,
            },
            {
              name: 'Peak Hour Load Shedder',
              trigger: 'Tariff > ₹8.00 / kWh',
              action: 'Lower HVAC draw by 1.2kW and hold laundry cycles',
              status: true,
            },
            {
              name: 'Perimeter Night Lockout',
              trigger: '23:00 or Sleep Scene',
              action: 'Verify all deadbolts locked, engage radar and exterior lights',
              status: true,
            },
            {
              name: 'Rain Storm Skylight Closes',
              trigger: 'Atmospheric pressure drop or precipitation sensor',
              action: 'Close motorized penthouse skylights and terrace awnings',
              status: true,
            },
          ].map((rule, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08] flex items-center justify-between gap-4"
            >
              <div>
                <h4 className="font-space text-sm font-semibold text-white">{rule.name}</h4>
                <p className="text-xs text-[#859398] mt-0.5">
                  <span className="text-cyan-400 font-telemetry">IF: </span>
                  {rule.trigger} · <span className="text-purple-400 font-telemetry">THEN: </span>
                  {rule.action}
                </p>
              </div>
              <span className="w-9 h-5 rounded-full bg-cyan-500 p-0.5 flex justify-end">
                <span className="w-4 h-4 rounded-full bg-white shadow" />
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Members View
  if (view === 'members') {
    return (
      <div className="space-y-6 pb-14 font-sans">
        <div>
          <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">Estate Members & Access</h1>
          <p className="text-xs text-[#859398]">Authorized family members, staff credentials, and temporary visitor passes</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: 'Tejas Kumar', role: 'Master Administrator // L4_MAX', access: 'All Enclaves + Root' },
            { name: 'Priya Kumar', role: 'Co-Owner // L3_FAMILY', access: 'Full Estate Access' },
            { name: 'Kabir Kumar', role: 'Resident // L2_RESTRICTED', access: 'Bedroom, Media, HVAC' },
            { name: 'House Staff & Cleaning', role: 'Guest Access // PIN', access: 'Foyer, Kitchen, Utility (Tue/Thu 10-14)' },
          ].map((m, i) => (
            <div key={i} className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-space text-sm font-bold text-white">{m.name}</h4>
                <span className="font-telemetry text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300">
                  {m.role}
                </span>
              </div>
              <p className="text-xs text-[#859398]">{m.access}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Integrations View
  if (view === 'integrations') {
    return (
      <div className="space-y-6 pb-14 font-sans">
        <div>
          <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
            Ecosystem Integrations (19)
          </h1>
          <p className="text-xs text-[#859398]">Matter, Zigbee coordinator, Home Assistant bridge, and smart hubs</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Matter & Thread Fabric', status: 'Connected • IPv6', devices: '12 endpoints' },
            { name: 'Zigbee 3.0 Coordinator', status: 'Active (Channel 25)', devices: '10 endpoints' },
            { name: 'Apple HomeKit Bridge', status: 'HAP-NodeJS Pinned', devices: 'Synchronized' },
            { name: 'Google Home Assistant', status: 'OAuth 2.0 Linked', devices: '24 nodes mapped' },
            { name: 'Daikin Cloud HVAC', status: 'API Token Valid', devices: '4 Inverters' },
            { name: 'Philips Hue Bridge', status: 'Local Bridge 192.168.1.50', devices: '8 Fixtures' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08] space-y-1">
              <h4 className="font-space text-sm font-bold text-white">{item.name}</h4>
              <p className="text-xs text-[#00ff88] font-telemetry">{item.status}</p>
              <span className="text-[11px] text-[#859398] block">{item.devices}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Analytics View
  return (
    <div className="space-y-6 pb-14 font-sans">
      <div>
        <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">System Analytics & Uptime</h1>
        <p className="text-xs text-[#859398]">Hardware controller latency, packet loss, and sensory mesh health</p>
      </div>

      <div className="p-5 rounded-3xl bg-[#0b0e17] border border-white/[0.08] space-y-3">
        <h4 className="font-space text-sm font-bold text-white uppercase tracking-wider">MQTT Message Bus Metrics</h4>
        <div className="grid grid-cols-3 gap-3 text-center text-xs font-telemetry">
          <div className="p-3 rounded-xl bg-white/[0.03]">
            <span className="text-[#859398] block">MESSAGES / MIN</span>
            <span className="font-space text-xl font-bold text-white mt-1 block">1,840</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03]">
            <span className="text-[#859398] block">AVERAGE LATENCY</span>
            <span className="font-space text-xl font-bold text-[#00ff88] mt-1 block">0.8 ms</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03]">
            <span className="text-[#859398] block">PACKET LOSS</span>
            <span className="font-space text-xl font-bold text-white mt-1 block">0.00%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

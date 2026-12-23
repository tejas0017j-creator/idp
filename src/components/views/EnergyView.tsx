import { useState } from 'react';
import {
  Zap,
  Sun,
  BatteryCharging,
  TrendingDown,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  Clock,
  Download,
} from 'lucide-react';
import { AestheticTheme } from '../../types';

interface EnergyViewProps {
  theme: AestheticTheme;
}

export function EnergyView({ theme }: EnergyViewProps) {
  const [selectedRange, setSelectedRange] = useState<'day' | 'week' | 'month'>('day');

  return (
    <div className="space-y-6 pb-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white">
              Energy & Power Telemetry
            </h1>
            <span className="font-telemetry text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 text-[#3cd7ff] border border-cyan-500/30">
              Live Grid Phase Balanced
            </span>
          </div>
          <p className="text-xs text-[#859398]">
            Rooftop solar generation, bidirectional grid metering, and appliance telemetry
          </p>
        </div>

        {/* Range Selector */}
        <div className="flex items-center bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] gap-1">
          {(['day', 'week', 'month'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-3 py-1 rounded-lg text-xs font-space capitalize transition-colors ${
                selectedRange === range
                  ? 'bg-[#00d4ff] text-[#003642] font-semibold'
                  : 'text-[#859398] hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Hero 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Metric 1: Grid Load */}
        <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08] shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#859398] mb-2">
            <span className="font-space font-semibold text-white flex items-center gap-1.5">
              <Zap size={15} className="text-amber-400" /> Grid Consumption
            </span>
            <span className="text-[#00ff88] font-telemetry flex items-center gap-0.5">
              <TrendingDown size={13} /> 12%
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-space text-3xl font-bold text-white">8.4</span>
            <span className="font-telemetry text-xs text-[#859398]">kWh today</span>
          </div>
          <p className="font-telemetry text-xs text-[#bbc9cf] mt-1">₹134.20 total accrued</p>
        </div>

        {/* Metric 2: Solar Generation */}
        <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08] shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#859398] mb-2">
            <span className="font-space font-semibold text-white flex items-center gap-1.5">
              <Sun size={15} className="text-amber-300" /> Solar Generation
            </span>
            <span className="text-[#00d4ff] font-telemetry flex items-center gap-0.5">
              <ArrowUpRight size={13} /> +18%
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-space text-3xl font-bold text-white">14.2</span>
            <span className="font-telemetry text-xs text-[#859398]">kWh today</span>
          </div>
          <p className="font-telemetry text-xs text-[#00ff88] mt-1">4.1 kWh exported to grid</p>
        </div>

        {/* Metric 3: Battery Storage */}
        <div className="p-5 rounded-2xl bg-[#0b0e17] border border-white/[0.08] shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#859398] mb-2">
            <span className="font-space font-semibold text-white flex items-center gap-1.5">
              <BatteryCharging size={15} className="text-[#00ff88]" /> Powerwall Enclave
            </span>
            <span className="text-[#00ff88] font-telemetry text-[11px]">Charging (2.1 kW)</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-space text-3xl font-bold text-white">88%</span>
            <span className="font-telemetry text-xs text-[#859398]">11.8 kWh</span>
          </div>
          <p className="font-telemetry text-xs text-[#bbc9cf] mt-1">Est. 14h backup reserve</p>
        </div>
      </div>

      {/* Hourly Power Flow Area Chart */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-space text-base font-bold text-white">
              Hourly Power Flow (kW)
            </h3>
            <p className="text-xs text-[#859398]">
              Comparison of live estate demand vs rooftop photovoltaic output
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-telemetry">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span className="text-[#bbc9cf]">Consumption (kW)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="text-[#bbc9cf]">Solar Output (kW)</span>
            </div>
          </div>
        </div>

        {/* SVG Area Chart Graphic */}
        <div className="h-64 w-full pt-4">
          <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible">
            {/* Horizontal Grid lines */}
            <line x1="0" y1="40" x2="500" y2="40" stroke="#ffffff10" strokeDasharray="3 3" />
            <line x1="0" y1="80" x2="500" y2="80" stroke="#ffffff10" strokeDasharray="3 3" />
            <line x1="0" y1="120" x2="500" y2="120" stroke="#ffffff10" strokeDasharray="3 3" />

            {/* Solar curve (amber) */}
            <path
              d="M 0 150 C 100 150, 160 30, 250 20 C 340 10, 400 120, 500 150"
              fill="url(#solarArea)"
              opacity="0.25"
            />
            <path
              d="M 0 150 C 100 150, 160 30, 250 20 C 340 10, 400 120, 500 150"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Consumption curve (cyan) */}
            <path
              d="M 0 130 C 80 120, 150 90, 220 100 C 300 110, 380 60, 500 80"
              fill="url(#consumptionArea)"
              opacity="0.3"
            />
            <path
              d="M 0 130 C 80 120, 150 90, 220 100 C 300 110, 380 60, 500 80"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <defs>
              <linearGradient id="solarArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
              <linearGradient id="consumptionArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>

          {/* Time axis labels */}
          <div className="flex justify-between text-[11px] font-telemetry text-[#859398] pt-2">
            <span>00:00</span>
            <span>04:00</span>
            <span>08:00</span>
            <span>12:00 (Peak Solar)</span>
            <span>16:00</span>
            <span>20:00</span>
            <span>23:59</span>
          </div>
        </div>
      </div>

      {/* Appliance Breakdown Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 rounded-3xl bg-[#0b0e17] border border-white/[0.08] space-y-4">
          <h4 className="font-space text-sm font-bold text-white uppercase tracking-wider">
            Top Consumers Today
          </h4>

          <div className="space-y-3 font-telemetry text-xs">
            {[
              { name: 'Living Room AC', kwh: '3.2 kWh', cost: '₹51.20', pct: 38 },
              { name: 'Kitchen Induction & Oven', kwh: '1.8 kWh', cost: '₹28.80', pct: 21 },
              { name: 'Office Workstation Rig', kwh: '1.4 kWh', cost: '₹22.40', pct: 16 },
              { name: 'Heat Pump Water Heater', kwh: '1.1 kWh', cost: '₹17.60', pct: 13 },
              { name: 'Penthouse Cove Lighting', kwh: '0.9 kWh', cost: '₹14.20', pct: 12 },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{item.name}</span>
                  <span className="text-[#859398]">
                    {item.kwh} · {item.cost}
                  </span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid Tariff Window Schedule */}
        <div className="p-5 rounded-3xl bg-[#0b0e17] border border-white/[0.08] space-y-4">
          <h4 className="font-space text-sm font-bold text-white uppercase tracking-wider">
            Dynamic Tariff Structure (MSEB)
          </h4>

          <div className="space-y-3 font-telemetry text-xs">
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/25 flex items-center justify-between">
              <div>
                <span className="text-emerald-400 font-bold block">OFF-PEAK (Night Window)</span>
                <span className="text-[#859398] text-[11px]">10:00 PM – 06:00 AM</span>
              </div>
              <span className="text-emerald-300 font-bold text-sm">₹4.50 / kWh</span>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-between">
              <div>
                <span className="text-cyan-300 font-bold block">STANDARD (Day Window)</span>
                <span className="text-[#859398] text-[11px]">06:00 AM – 06:00 PM</span>
              </div>
              <span className="text-cyan-300 font-bold text-sm">₹6.80 / kWh</span>
            </div>

            <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 flex items-center justify-between">
              <div>
                <span className="text-red-400 font-bold block">PEAK SURGE (Evening)</span>
                <span className="text-[#859398] text-[11px]">06:00 PM – 10:00 PM</span>
              </div>
              <span className="text-red-300 font-bold text-sm">₹9.20 / kWh</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

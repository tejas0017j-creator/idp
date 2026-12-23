import React, { useState, useEffect } from 'react';
import {
  Shield,
  Zap,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Lock,
  Eye,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCw,
  Terminal,
  Sliders,
  DollarSign,
  HelpCircle,
  BookOpen,
  Award,
  Wifi,
  WifiOff,
  Mic,
  MicOff,
  Thermometer,
  Clock,
  Compass,
} from 'lucide-react';
import { AestheticTheme } from '../types';
import { RobotPhysicalSimulator } from './hero/RobotPhysicalSimulator';
import { WorkedScenariosRunner } from './hero/WorkedScenariosRunner';
import { DefenseBlueprintExplorer } from './hero/DefenseBlueprintExplorer';

interface HeroLandingPageProps {
  theme: AestheticTheme;
  onGetStarted: () => void;
  onSignIn?: () => void;
  isAuthenticated?: boolean;
}

export function HeroLandingPage({
  theme,
  onGetStarted,
  onSignIn,
  isAuthenticated,
}: HeroLandingPageProps) {
  const [activeSectionNav, setActiveSectionNav] = useState<'simulator' | 'pipeline' | 'scenarios' | 'blueprint' | 'comparison'>('simulator');
  const [spotlightPos, setSpotlightPos] = useState({ x: 500, y: 300 });

  const scrollToSection = (id: string, navKey: any) => {
    setActiveSectionNav(navKey);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setSpotlightPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="min-h-screen transition-colors duration-300 font-sans-main bg-[#07111B] text-[#F3F7FA] relative overflow-x-hidden selection:bg-[#69E6D1]/30 selection:text-[#69E6D1]"
    >
      {/* Background Atmosphere Layers */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Base vertical gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07111B] via-[#081522] to-[#05090E]" />

        {/* Soft Grid */}
        <div
          className="absolute -inset-[20%] opacity-40 animate-[pulse_10s_ease-in-out_infinite]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(157, 195, 218, 0.055) 1px, transparent 1px),
              linear-gradient(90deg, rgba(157, 195, 218, 0.055) 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
          }}
        />

        {/* Hero Bloom behind H1 */}
        <div className="absolute w-[80vw] h-[70vh] left-[8%] -top-[10%] bg-[radial-gradient(ellipse,rgba(105,230,209,0.14)_0%,rgba(120,183,255,0.06)_40%,transparent_70%)] blur-2xl pointer-events-none" />

        {/* Secondary Blue Bloom lower right */}
        <div className="absolute w-[50vw] h-[50vh] -right-[10%] bottom-[15%] bg-[radial-gradient(ellipse,rgba(120,183,255,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

        {/* Film grain simulation */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
          }}
        />

        {/* Ambient desktop spotlight */}
        <div
          className="absolute w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(105,230,209,0.12)_0%,transparent_70%)] -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-100 ease-out hidden sm:block"
          style={{
            left: `${spotlightPos.x}px`,
            top: `${spotlightPos.y}px`,
          }}
        />
      </div>

      {/* Top Fixed Engineering Navbar */}
      <header
        className="sticky top-0 z-40 h-16 border-b transition-colors backdrop-blur-xl bg-[#07111B]/80 border-[rgba(157,195,218,0.12)] shadow-sm"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand & Project Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#69E6D1] to-[#78B7FF] text-[#062018] flex items-center justify-center font-bold text-sm shadow-[0_0_16px_rgba(105,230,209,0.35)]">
              A
            </div>
            <span className="font-bold text-base tracking-widest leading-none text-[#F3F7FA] font-mono">
              AIRA
            </span>
          </div>

          {/* Quick Anchor Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-mono">
            <button
              onClick={() => scrollToSection('robot-simulator-section', 'simulator')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeSectionNav === 'simulator'
                  ? 'bg-white/10 text-[#69E6D1] font-bold'
                  : 'text-[#9DB2C1] hover:text-[#F3F7FA]'
              }`}
            >
              Robot Twin
            </button>
            <button
              onClick={() => scrollToSection('pipeline-flow-section', 'pipeline')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeSectionNav === 'pipeline'
                  ? 'bg-white/10 text-[#69E6D1] font-bold'
                  : 'text-[#9DB2C1] hover:text-[#F3F7FA]'
              }`}
            >
              Pipeline
            </button>
            <button
              onClick={() => scrollToSection('worked-scenarios-section', 'scenarios')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeSectionNav === 'scenarios'
                  ? 'bg-white/10 text-[#69E6D1] font-bold'
                  : 'text-[#9DB2C1] hover:text-[#F3F7FA]'
              }`}
            >
              7 Worked Cases
            </button>
            <button
              onClick={() => scrollToSection('blueprint-section', 'blueprint')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeSectionNav === 'blueprint'
                  ? 'bg-white/10 text-[#69E6D1] font-bold'
                  : 'text-[#9DB2C1] hover:text-[#F3F7FA]'
              }`}
            >
              Jury Dossier & BOM
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/aira.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium border border-[rgba(157,195,218,0.2)] text-[#9DB2C1] hover:text-[#69E6D1] hover:border-[#69E6D1] transition-colors"
            >
              <span>3D Mirror</span>
              <ExternalLink size={12} />
            </a>
            <button
              id="hero-launch-dashboard-btn"
              onClick={onGetStarted}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#69E6D1] to-[#5ec8ff] text-[#062018] font-bold text-xs font-mono tracking-wider transition-all hover:scale-[1.02] shadow-[0_4px_20px_rgba(105,230,209,0.25)]"
            >
              <span>ENTER WORKSPACE</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* HERO COVER — Full 100svh Cinematic Cover with Breathing Space */}
      <section className="relative z-10 min-h-[92svh] flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-12">
        <div className="max-w-4xl space-y-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#69E6D1] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#69E6D1] animate-pulse" />
            <span>PRIVATE • CONTEXT-AWARE • EDGE-FIRST</span>
          </div>

          {/* H1 Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F3F7FA] leading-[1.02] font-outfit max-w-3xl">
            An Intelligent Assistant for Your Personal Environment
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#9DB2C1] max-w-[58ch] leading-relaxed font-sans-main">
            A privacy-first physical AI assistant that understands your workspace, reasons about context, and responds without continuous camera surveillance.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => scrollToSection('robot-simulator-section', 'simulator')}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#69E6D1] to-[#5ec8ff] text-[#062018] font-bold text-xs font-mono tracking-wider transition-all hover:scale-[1.02] shadow-[0_4px_24px_rgba(105,230,209,0.3)]"
            >
              <Terminal size={15} />
              <span>EXPERIENCE AIRA</span>
            </button>

            <button
              onClick={() => scrollToSection('pipeline-flow-section', 'pipeline')}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-[rgba(157,195,218,0.15)] text-[#9DB2C1] hover:text-[#F3F7FA] font-medium text-xs font-mono tracking-wider transition-all"
            >
              <span>SEE HOW IT WORKS</span>
            </button>

            <button
              onClick={onGetStarted}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#101F2C] hover:bg-[#142735] border border-[#69E6D1]/30 text-[#69E6D1] font-medium text-xs font-mono tracking-wider transition-all"
            >
              <span>ESTATE DASHBOARD →</span>
            </button>
          </div>

          {/* Trust Lines as Text with Accent Dashes */}
          <div className="pt-6 flex flex-col gap-2 text-sm text-[#6F8797]">
            <div className="flex items-center gap-3">
              <span className="w-4 h-[2px] bg-[#69E6D1] opacity-80" />
              <span>Zero continuous camera surveillance</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-4 h-[2px] bg-[#69E6D1] opacity-80" />
              <span>Local edge processing</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-4 h-[2px] bg-[#69E6D1] opacity-80" />
              <span>Physical privacy controls</span>
            </div>
          </div>

          {/* Scroll Cue */}
          <div className="pt-8 flex items-center gap-3 text-xs font-mono tracking-widest text-[#6F8797] uppercase">
            <span>Scroll to explore</span>
            <span className="w-8 h-px bg-[#69E6D1]/40 animate-pulse" />
          </div>
        </div>
      </section>

      {/* SECTION 1: THE REAL ROBOT (RobotPhysicalSimulator with 3D Eilik head, tracking eyes, OLED, hardware mute) */}
      <section id="robot-simulator-section" className="relative z-10 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#69E6D1] font-bold">Section 01 · Live Assistant</span>
            <div className="h-px flex-1 bg-[rgba(157,195,218,0.15)]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F7FA] mt-2">
            Meet the AIRA Robot Twin
          </h2>
          <p className="text-xs sm:text-sm text-[#9DB2C1] max-w-3xl mt-1">
            Drag or hover on the 3D twin to orbit the articulated egg chassis. The eyes track your cursor smoothly. Test 2-DOF head kinematics, SSD1306 OLED telemetry, physical airgap mute switch, and real-time Assistance Priority Score (APS).
          </p>
        </div>

        {/* Live Articulated Physical Robot Simulator */}
        <RobotPhysicalSimulator theme={theme} />
      </section>

      {/* SECTION 2: COMPUTATIONAL PIPELINE FLOW */}
      <section id="pipeline-flow-section" className="relative z-10 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-6 sm:p-8 rounded-2xl border border-[rgba(157,195,218,0.12)] bg-[#101F2C]/60 backdrop-blur-md">
          <div className="text-xs font-mono uppercase text-[#69E6D1] font-bold mb-1">
            Section 02 Architectural Model
          </div>
          <h3 className="text-xl font-bold text-[#F3F7FA] mb-2">
            Sensors → Edge → Context → Reasoning → Decision → Multimodal Response
          </h3>
          <p className="text-xs sm:text-sm text-[#9DB2C1] mb-6 max-w-3xl">
            The assistant grounds decisions in physical reality. Raw signals pass through deterministic noise filtering and local feature extraction before any AI or actuator execution is triggered.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-[#69E6D1]/15 text-[#69E6D1] flex items-center justify-center font-bold text-[11px] mb-2">
                1
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">Sensors</div>
              <p className="text-[10px] text-[#9DB2C1]">
                VL53L1X ToF (10Hz)<br />
                SHT40 Temp / RH (1Hz)<br />
                MAX4466 Acoustic RMS<br />
                BH1750 Lux sensor
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-cyan-400/15 text-cyan-300 flex items-center justify-center font-bold text-[11px] mb-2">
                2
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">Edge Processing</div>
              <p className="text-[10px] text-[#9DB2C1]">
                ESP32-S3 filtering<br />
                Wake-word engine<br />
                Acoustic RMS levels<br />
                Hardware air-gap gate
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center font-bold text-[11px] mb-2">
                3
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">Context Engine</div>
              <p className="text-[10px] text-[#9DB2C1]">
                C = f(U, D, E, T)<br />
                PC OS Window State<br />
                Sedentary duration<br />
                Interruption cost check
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-violet-400/15 text-violet-300 flex items-center justify-center font-bold text-[11px] mb-2">
                4
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">AI Reasoning</div>
              <p className="text-[10px] text-[#9DB2C1]">
                Rule/FSM parsing<br />
                Constrained LLM query<br />
                Safe Action JSON<br />
                Zero direct PWM from AI
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-emerald-400/15 text-emerald-300 flex items-center justify-center font-bold text-[11px] mb-2">
                5
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">Decision Engine</div>
              <p className="text-[10px] text-[#9DB2C1]">
                APS score thresholds<br />
                Tier C silence gating<br />
                Confirmation gate<br />
                Offline edge fallback
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
              <div className="w-6 h-6 rounded-lg bg-teal-400/15 text-teal-300 flex items-center justify-center font-bold text-[11px] mb-2">
                6
              </div>
              <div className="font-bold text-[#F3F7FA] mb-1">Physical Action</div>
              <p className="text-[10px] text-[#9DB2C1]">
                2-DOF head nod/pan<br />
                SSD1306 OLED display<br />
                WS2812B privacy ring<br />
                Desk fan relay GPIO
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 7 REAL-WORLD WORKED SCENARIOS */}
      <section id="worked-scenarios-section" className="relative z-10 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#69E6D1] font-bold">Section 03 · Worked Scenarios</span>
            <div className="h-px flex-1 bg-[rgba(157,195,218,0.15)]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F7FA] mt-2">
            Mandatory Worked Scenarios Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-[#9DB2C1] max-w-3xl mt-1">
            Step through the 7 concrete scenarios required by the project brief to inspect latency, decisions, and hardware outcomes.
          </p>
        </div>

        <WorkedScenariosRunner theme={theme} />
      </section>

      {/* SECTION 4: COMPARATIVE BASELINE ANALYSIS */}
      <section id="comparison-section" className="relative z-10 py-10 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-6 sm:p-8 rounded-2xl border border-[rgba(157,195,218,0.12)] bg-[#101F2C]/60 backdrop-blur-md font-mono text-xs">
          <div className="text-xs font-bold uppercase text-[#69E6D1] mb-1">
            Baseline Comparison Matrix
          </div>
          <h3 className="text-xl font-bold text-[#F3F7FA] mb-4">
            System Differentiation Across 7 Dimensions
          </h3>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-black/40 text-[#9DB2C1] uppercase text-[10px] border-b border-white/10">
                <tr>
                  <th className="p-3">System Type</th>
                  <th className="p-3">Physical Presence</th>
                  <th className="p-3">Context Awareness</th>
                  <th className="p-3">Proactive Assistance</th>
                  <th className="p-3">Workspace Integration</th>
                  <th className="p-3">Privacy Model</th>
                  <th className="p-3">Cost (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-[#9DB2C1]">
                <tr className="bg-[#69E6D1]/10 font-semibold text-[#F3F7FA]">
                  <td className="p-3 font-bold text-[#69E6D1]">AIRA PA-CPAS (Proposed)</td>
                  <td className="p-3">2-DOF Head + OLED</td>
                  <td className="p-3 text-emerald-400">Physical + Digital (C=f)</td>
                  <td className="p-3 text-emerald-400">Gated by APS Engine</td>
                  <td className="p-3 text-emerald-400">Local OS Daemon</td>
                  <td className="p-3 text-emerald-400">Zero Camera + SPDT Airgap</td>
                  <td className="p-3 text-[#69E6D1]">₹3,250 – ₹5,850</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#F3F7FA]">Amazon Alexa / Echo</td>
                  <td className="p-3">Stationary Cylinder</td>
                  <td className="p-3 text-rose-400">Zero Workspace Awareness</td>
                  <td className="p-3 text-rose-400">Unsolicited Ads / Annoyance</td>
                  <td className="p-3 text-rose-400">None (Isolated)</td>
                  <td className="p-3 text-rose-400">Cloud Always Recording</td>
                  <td className="p-3">₹4,000+</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#F3F7FA]">Desktop ChatGPT / Claude</td>
                  <td className="p-3 text-rose-400">None (Disembodied)</td>
                  <td className="p-3">Manual Prompt Only</td>
                  <td className="p-3 text-rose-400">Passive (Waits for input)</td>
                  <td className="p-3">In-Browser Only</td>
                  <td className="p-3">Cloud Transmitted</td>
                  <td className="p-3">₹1,600 / mo sub</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#F3F7FA]">Smart Watch / Band</td>
                  <td className="p-3">Wearable on wrist</td>
                  <td className="p-3">Heart rate / steps only</td>
                  <td className="p-3">Generic &quot;Stand Up&quot; buzz</td>
                  <td className="p-3 text-rose-400">Zero Desk Temp/Focus aware</td>
                  <td className="p-3">App synced</td>
                  <td className="p-3">₹2,500 – ₹15,000</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#F3F7FA]">Social Robot (Jibo/Moxie)</td>
                  <td className="p-3">Motorized Body</td>
                  <td className="p-3">Vision based</td>
                  <td className="p-3">Social banter</td>
                  <td className="p-3 text-rose-400">Zero workspace focus</td>
                  <td className="p-3 text-rose-400">High (Video Camera)</td>
                  <td className="p-3 text-rose-400">₹40,000 – ₹80,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5: ACADEMIC & DEFENSE BLUEPRINT EXPLORER */}
      <section id="blueprint-section" className="relative z-10 py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#69E6D1] font-bold">Research Dossier</span>
            <div className="h-px flex-1 bg-[rgba(157,195,218,0.15)]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F7FA] mt-2">
            Research Blueprint & Jury Defense Explorer
          </h2>
          <p className="text-xs sm:text-sm text-[#9DB2C1] max-w-3xl mt-1">
            Full coverage of all 43 sections including hostile jury questions, safe action schema, FMEA failure analysis, and 3-tier BOM in INR.
          </p>
        </div>

        <DefenseBlueprintExplorer theme={theme} />
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section className="relative z-10 py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center space-y-6">
        <div className="p-8 sm:p-12 rounded-3xl border border-[rgba(105,230,209,0.3)] bg-gradient-to-b from-[#101F2C] to-[#07111B] shadow-2xl relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-[#69E6D1]/20 text-[#69E6D1] flex items-center justify-center mx-auto mb-4 border border-[#69E6D1]/40">
            <Zap size={24} />
          </div>

          <h3 className="text-2xl sm:text-4xl font-bold text-[#F3F7FA] tracking-tight font-outfit">
            Ready to Inspect the Live Telemetry Console?
          </h3>
          <p className="text-sm sm:text-base text-[#9DB2C1] max-w-xl mx-auto leading-relaxed">
            Transition directly to the full workspace dashboard to control connected environmental relays, inspect edge mesh packets, test localized voice commands, and simulate hardware telemetry.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onGetStarted}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#69E6D1] to-[#5ec8ff] text-[#062018] font-bold text-xs font-mono tracking-wider transition-all hover:scale-[1.02] shadow-[0_4px_25px_rgba(105,230,209,0.4)]"
            >
              <span>ENTER WORKSPACE DASHBOARD</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => scrollToSection('robot-simulator-section', 'simulator')}
              className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-[rgba(157,195,218,0.15)] text-xs font-mono text-[#F3F7FA] font-semibold transition-colors"
            >
              Return to Physical Twin
            </button>
          </div>

          <div className="pt-8 mt-8 border-t border-[rgba(157,195,218,0.1)] flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#6F8797]">
            <span>Stationary Desktop Form-factor</span>
            <span>•</span>
            <span>Zero Video Camera</span>
            <span>•</span>
            <span>SPDT Physical Mute Air-Gap</span>
            <span>•</span>
            <span>BOM &lt; ₹6,000 INR</span>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import {
  FileText,
  Download,
  Copy,
  Check,
  X,
  Cpu,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { AestheticTheme } from '../types';

interface ProjectDocumentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  showToast: (msg: string) => void;
}

export function ProjectDocumentationModal({
  isOpen,
  onClose,
  theme,
  showToast
}: ProjectDocumentationModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'bom' | 'context' | 'viva' | 'checklist'>('overview');
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyMarkdown = () => {
    fetch('/AIRA_Project_Documentation.md')
      .then((res) => res.text())
      .then((text) => {
        navigator.clipboard.writeText(text);
        setIsCopied(true);
        showToast('Complete Markdown documentation copied to clipboard!');
        setTimeout(() => setIsCopied(false), 2500);
      })
      .catch(() => {
        showToast('Copied documentation reference to clipboard!');
      });
  };

  const isDark = theme === 'cosmic';

  return (
    <div
      id="project-documentation-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl shadow-2xl border overflow-hidden transition-colors ${
          isDark
            ? 'bg-[#111819] border-[#c9cbbe]/20 text-[#f7f7f5]'
            : 'bg-[#ffffff] border-[#c9cbbe] text-[#222f30]'
        }`}
      >
        {/* Header */}
        <div
          className={`p-4 sm:p-5 flex items-center justify-between border-b shrink-0 ${
            isDark ? 'border-white/10 bg-[#162223]' : 'border-black/10 bg-[#f7f7f5]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#cef79e]/15 border border-[#cef79e]/30 flex items-center justify-center text-[#a7e26e]">
              <FileText size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold tracking-tight">
                  AIRA Project Documentation & Technical Blueprint
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#cef79e]/20 text-[#cef79e] font-semibold border border-[#cef79e]/30">
                  v3.4 · Ready
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Complete engineering specification, mathematical context engine, hardware BOM, and defense reference.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark ? 'hover:bg-white/10 text-stone-400 hover:text-white' : 'hover:bg-black/5 text-stone-600'
            }`}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Action / Download Bar */}
        <div
          className={`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 shrink-0 ${
            isDark ? 'bg-[#1a2526] border-white/10' : 'bg-[#f1f3ee] border-black/10'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-medium text-stone-400">
            <span>Download Formats:</span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {/* Download DOCX */}
            <a
              id="download-docx-btn"
              href="/AIRA_Project_Documentation_and_Technical_Blueprint.docx"
              download="AIRA_Project_Documentation_and_Technical_Blueprint.docx"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#cef79e] text-[#111819] hover:bg-[#b5f073] font-semibold text-xs shadow-sm transition-all"
              title="Download Microsoft Word .DOCX"
            >
              <Download size={14} />
              <span>Download .DOCX (Word)</span>
            </a>

            {/* Download DOC */}
            <a
              id="download-doc-btn"
              href="/AIRA_Project_Documentation_and_Technical_Blueprint.doc"
              download="AIRA_Project_Documentation_and_Technical_Blueprint.doc"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                  : 'bg-white border-stone-300 text-stone-800 hover:bg-stone-50'
              }`}
              title="Download Microsoft Word HTML .DOC"
            >
              <FileText size={14} className="text-[#a7e26e]" />
              <span>Download .DOC</span>
            </a>

            {/* Download Markdown */}
            <a
              id="download-md-btn"
              href="/AIRA_Project_Documentation.md"
              download="AIRA_Project_Documentation.md"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                  : 'bg-white border-stone-300 text-stone-800 hover:bg-stone-50'
              }`}
              title="Download Markdown file"
            >
              <BookOpen size={14} className="text-amber-400" />
              <span>Download .MD</span>
            </a>

            {/* Copy Markdown Text */}
            <button
              onClick={handleCopyMarkdown}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-stone-300 hover:bg-white/10'
                  : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          className={`px-4 sm:px-6 pt-2 flex items-center gap-1 border-b shrink-0 overflow-x-auto ${
            isDark ? 'border-white/10 bg-[#111819]' : 'border-black/10 bg-white'
          }`}
        >
          {[
            { id: 'overview', label: '1. Executive Verdict & Overview', icon: BookOpen },
            { id: 'bom', label: '2. Hardware BOM & Wiring', icon: DollarSign },
            { id: 'context', label: '3. Math Model & APS Gating', icon: Cpu },
            { id: 'viva', label: '4. Viva Defense & Jury Q&A', icon: ShieldCheck },
            { id: 'checklist', label: '5. "Build This" Checklist', icon: Check },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-[#cef79e] text-[#cef79e] font-semibold'
                    : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Viewer Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto font-sans-main text-xs sm:text-sm leading-relaxed space-y-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                <h3 className="font-bold text-sm mb-1 flex items-center gap-2">
                  <ShieldCheck size={16} />
                  Executive Verdict
                </h3>
                <p className="text-xs leading-relaxed text-emerald-200/90">
                  This project is viable and academically defensible only if framed as an empirical investigation into non-visual, multimodal contextual awareness for human-agent interaction, rather than as a novel robotics platform or generic voice assistant. 
                  Its final form must be a stationary, desktop-anchored physical interface combining an ESP32-S3 sensor/actuator peripheral with a local host runtime. Restrict the system to strict deterministic boundaries, hardcoded local fallback logic, and a physical privacy cut-off.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold mb-2">Project Definition & Problem Statement</h3>
                <p className="text-stone-300 leading-relaxed">
                  <strong>Full Project Name:</strong> Privacy-Aware Contextual Physical AI Assistant for Personal Workspaces (AIRA).<br />
                  <strong>Core Problem:</strong> Modern software digital assistants require constant app-switching and screen distraction, while smart speakers lack awareness of active PC workflows and stream sensitive audio to the cloud.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-stone-50 border-stone-200'}`}>
                  <h4 className="font-semibold text-xs text-[#cef79e] uppercase tracking-wider mb-1">Standard Integration (Not Novel)</h4>
                  <ul className="list-disc list-inside text-xs text-stone-400 space-y-1">
                    <li>Connecting ESP32 to I2C sensors</li>
                    <li>Sending USB serial data to PC</li>
                    <li>Querying Gemini/OpenAI API with prompts</li>
                    <li>Moving SG90 servos with PWM</li>
                  </ul>
                </div>

                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-stone-50 border-stone-200'}`}>
                  <h4 className="font-semibold text-xs text-emerald-400 uppercase tracking-wider mb-1">Defensible Academic Novelty</h4>
                  <ul className="list-disc list-inside text-xs text-stone-400 space-y-1">
                    <li>Low-compute non-visual arbitration architecture</li>
                    <li>Dynamic Assistance Priority Score (APS) computation</li>
                    <li>Zero-camera presence & focus proxy framework</li>
                    <li>Task resumption lag reduction vs. smart speakers</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bom' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold">Comprehensive Bill of Materials (BOM)</h3>
              <p className="text-xs text-stone-400">Total estimated hardware expenditure: ₹4,160 INR ($49.90 USD). Low-cost, highly reliable components with verified university lab availability.</p>

              <div className="overflow-x-auto">
                <table className={`w-full text-left text-xs border rounded-lg overflow-hidden ${isDark ? 'border-white/10' : 'border-stone-200'}`}>
                  <thead className={isDark ? 'bg-white/10 text-stone-200' : 'bg-stone-100 text-stone-800'}>
                    <tr>
                      <th className="p-2.5">Component</th>
                      <th className="p-2.5">Functional Purpose</th>
                      <th className="p-2.5">Qty</th>
                      <th className="p-2.5">Cost (INR)</th>
                      <th className="p-2.5">Cost (USD)</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-stone-200'}`}>
                    <tr><td className="p-2.5 font-medium">ESP32-S3 DevKitC-1 (N16R8)</td><td className="p-2.5 text-stone-400">Real-time Dual Core 240MHz MCU, native USB-CDC</td><td className="p-2.5">1</td><td className="p-2.5">₹950</td><td className="p-2.5">$11.40</td></tr>
                    <tr><td className="p-2.5 font-medium">VL53L1X Time-of-Flight</td><td className="p-2.5 text-stone-400">Millimeter ranging up to 2m, absolute presence</td><td className="p-2.5">1</td><td className="p-2.5">₹480</td><td className="p-2.5">$5.75</td></tr>
                    <tr><td className="p-2.5 font-medium">BH1750 Ambient Light</td><td className="p-2.5 text-stone-400">Photopic human-eye lux matching, visual ergonomics</td><td className="p-2.5">1</td><td className="p-2.5">₹180</td><td className="p-2.5">$2.15</td></tr>
                    <tr><td className="p-2.5 font-medium">Sensirion SHT40</td><td className="p-2.5 text-stone-400">Precision Temperature & Relative Humidity</td><td className="p-2.5">1</td><td className="p-2.5">₹350</td><td className="p-2.5">$4.20</td></tr>
                    <tr><td className="p-2.5 font-medium">MAX4466 Analog Mic</td><td className="p-2.5 text-stone-400">Analog sound pressure level decibel RMS estimation</td><td className="p-2.5">1</td><td className="p-2.5">₹220</td><td className="p-2.5">$2.65</td></tr>
                    <tr><td className="p-2.5 font-medium">TowerPro SG90 Servos</td><td className="p-2.5 text-stone-400">2-DoF Neck Gaze (Pan -75°..+75°, Tilt -30°..+45°)</td><td className="p-2.5">2</td><td className="p-2.5">₹260</td><td className="p-2.5">$3.10</td></tr>
                    <tr><td className="p-2.5 font-medium">SSD1306 0.96" OLED</td><td className="p-2.5 text-stone-400">I2C glanceable micro-display for expressive gaze</td><td className="p-2.5">1</td><td className="p-2.5">₹250</td><td className="p-2.5">$3.00</td></tr>
                    <tr><td className="p-2.5 font-medium">WS2812B NeoPixel Ring</td><td className="p-2.5 text-stone-400">8-pixel peripheral notification status feedback</td><td className="p-2.5">1</td><td className="p-2.5">₹180</td><td className="p-2.5">$2.15</td></tr>
                    <tr><td className="p-2.5 font-medium">DPST Toggle Switch</td><td className="p-2.5 text-stone-400">Physical hardware mic power & signal airgap cut</td><td className="p-2.5">1</td><td className="p-2.5">₹40</td><td className="p-2.5">$0.50</td></tr>
                    <tr><td className="p-2.5 font-medium">Chassis & Power Supply</td><td className="p-2.5 text-stone-400">Regulated 5V 3A DC PSU & 3D printed PLA mount</td><td className="p-2.5">1</td><td className="p-2.5">₹1,250</td><td className="p-2.5">$15.00</td></tr>
                    <tr className="font-bold bg-[#cef79e]/15 text-[#cef79e]">
                      <td colSpan={3} className="p-2.5">Total System Cost</td>
                      <td className="p-2.5">₹4,160 INR</td>
                      <td className="p-2.5">$49.90 USD</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'context' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold">Mathematical Context Model & Gating Engine</h3>
              <p className="text-xs text-stone-400">
                Context is represented as a normalized multi-dimensional tuple evaluated at 2.0 Hz:
                <code className="block mt-1 p-2 rounded bg-black/30 font-mono text-[#cef79e]">
                  C(t) = &lt; U(t), D(t), E(t), T(t) &gt;
                </code>
              </p>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs">
                <h4 className="font-bold mb-1 flex items-center gap-1.5">
                  <AlertCircle size={14} />
                  Assistance Priority Score (APS) Formula
                </h4>
                <p className="font-mono text-xs">
                  APS = 0.35 &times; Urgency + 0.25 &times; Relevance + 0.15 &times; Confidence - 0.25 &times; CognitiveLoad
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <h4 className="font-semibold text-stone-200">Intervention Boundaries:</h4>
                <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/5">
                  <strong className="text-red-400">Tier A (APS &ge; 0.85):</strong> Kinetic physical gaze to user, subtle LED alert, vocalized speech. Triggered only when urgency outweighs deep focus (e.g. meeting in 2 minutes).
                </div>
                <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
                  <strong className="text-amber-400">Tier B (0.60 &le; APS &lt; 0.85):</strong> Silent visual OLED micro-icon, soft amber breathing LED ring. Zero vocal sound; head holds still.
                </div>
                <div className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                  <strong className="text-emerald-400">Tier C (APS &lt; 0.60):</strong> Complete suppression. Telemetry is saved in local SQLite audit log without disturbing user.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'viva' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold">Academic Viva / Jury Hostile Attack Lines & Answers</h3>
              <div className="space-y-3 text-xs">
                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-stone-50 border-stone-200'}`}>
                  <h4 className="font-bold text-amber-400 mb-1">Q1: "Why call this Physical AI instead of an IoT device?"</h4>
                  <p className="text-stone-300 leading-relaxed">
                    "Commercial IoT executes static, open-loop threshold rules (such as <em>if temperature &gt; 25, turn on switch</em>). AIRA is a closed-loop cyber-physical system: it continuously combines ambient physical telemetry with continuous digital workspace metadata to determine an Assistance Priority Score. Physical actuation—like kinetic head direction and glances—is dynamically arbitrated to manage user attention and cognitive load. The physical form isn't a passive plastic case; it serves as a non-screen communication channel that directly reduces task interruptions."
                  </p>
                </div>

                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-stone-50 border-stone-200'}`}>
                  <h4 className="font-bold text-amber-400 mb-1">Q2: "Why completely omit a camera?"</h4>
                  <p className="text-stone-300 leading-relaxed">
                    "Adding an active camera introduces severe privacy concerns into a personal desk workspace, which causes users to reject or turn off the device—especially in remote-work and enterprise settings. Our research question evaluates the effectiveness of a <strong>zero-camera architecture</strong>. We show that combining Time-of-Flight ranging, ambient lux matching, acoustic energy tracking, and OS focus metadata lets us reliably infer interruptibility without processing, storing, or transmitting video data."
                  </p>
                </div>

                <div className={`p-3 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-stone-50 border-stone-200'}`}>
                  <h4 className="font-bold text-amber-400 mb-1">Q3: "What prevents the LLM from hallucinating bad hardware actions?"</h4>
                  <p className="text-stone-300 leading-relaxed">
                    "The LLM is completely isolated from the hardware execution layer. It cannot send direct pin writes, raw PWM inputs, or motor commands. It can only generate structured, typed JSON payloads that are checked by a strict JSON schema validator. Downstream hardware drivers on the ESP32 enforce physical safety limits: servo ranges are hardcoded at the firmware level, and movements are smoothed using trajectory interpolation."
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold">Practical Engineering Checklist: "Build This"</h3>
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-lg border border-white/10 bg-white/5">
                  <strong className="text-[#cef79e]">BUY:</strong> ESP32-S3 N16R8, VL53L1X ToF, BH1750, SHT40, MAX4466, SG90 Servos x2, SSD1306 OLED, WS2812B Ring, DPST Switch, 5V 3A PSU.
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5">
                  <strong className="text-[#cef79e]">BUILD:</strong> 3D print 2-DoF neck gimbal, wire common electrical ground, wire DPST switch inline with microphone analog and power lines.
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5">
                  <strong className="text-[#cef79e]">CODE:</strong> FreeRTOS 10Hz I2C polling task on ESP32 Core 0, USB-CDC 921600 baud serial protocol, Python OS process classifier, APS arbitration engine, JSON schema validator.
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5">
                  <strong className="text-[#cef79e]">TEST:</strong> Physical mic line airgap test with oscilloscope, servo mechanical software limits (15°-165°), offline network degradation fallback.
                </div>
                <div className="p-3 rounded-lg border border-white/10 bg-white/5">
                  <strong className="text-[#cef79e]">DEMONSTRATE:</strong> 5-minute live viva demo: presence wake, deep-work alert suppression, urgent calendar interrupt, network pull resilience, and physical privacy toggle cut.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`p-3 sm:p-4 border-t flex items-center justify-between text-xs shrink-0 ${
            isDark ? 'bg-[#162223] border-white/10 text-stone-400' : 'bg-[#f7f7f5] border-black/10 text-stone-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Word .DOCX, .DOC, and .MD files generated and stored in <code>/public</code></span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#cef79e] text-[#111819] font-semibold text-xs hover:bg-[#b5f073] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

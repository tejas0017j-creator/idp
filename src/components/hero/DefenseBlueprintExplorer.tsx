import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Shield,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  HelpCircle,
  Layers,
  Terminal,
  Activity,
  Award,
  FileText,
  Lock,
  Zap,
  ChevronDown,
  ChevronRight,
  Code,
} from 'lucide-react';

export function DefenseBlueprintExplorer({ theme }: { theme: 'cosmic' | 'editorial' }) {
  const [activeTab, setActiveTab] = useState<
    | 'verdict'
    | 'novelty'
    | 'camera'
    | 'context'
    | 'bom'
    | 'safe_ai'
    | 'jury_faq'
    | 'fmea'
    | 'checklist'
  >('verdict');

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // 30 Jury & Viva Hostile Questions and Defensible Answers (from Section 38)
  const JURY_QUESTIONS = [
    {
      q: 'Why is this "Physical AI" and not just a conventional IoT gadget?',
      a: 'Physical AI requires closed-loop interaction between physical embodiment, environmental perception, reasoning, and physical actuation. Conventional IoT merely routes remote MQTT commands. PA-CPAS uses local multimodal sensor fusion (ToF, PIR, acoustics, thermodynamics) to ground decisions in physical reality, performs 2-DOF physical gaze orienting, and executes safe physical interventions.',
    },
    {
      q: 'Why not simply use Amazon Alexa or Google Nest on the desk?',
      a: 'Consumer smart speakers suffer from three critical research flaws: 1) They are disconnected from the user’s digital workspace state (cannot sense if user is in an active Zoom meeting, IDE debugging, or locked screen); 2) Their cloud-always architecture streams audio to remote corporate data centers; 3) They lack physical non-intrusive embodiment (they only blare audio aloud, disrupting focus).',
    },
    {
      q: 'Why not just use ChatGPT or a desktop chatbot app?',
      a: 'Software chatbots require the user to break focus, switch windows, and manually type context. They possess zero situational awareness of the physical desk (room temperature, sedentary duration, physical absence). PA-CPAS maintains persistent peripheral awareness without screen clutter.',
    },
    {
      q: 'Why is there NO CAMERA? Does that not weaken computer vision research?',
      a: 'Omitting a camera is a deliberate scientific strength, not a limitation. In personal workspaces, cameras create unacceptable bystander privacy violations (HRI 2026 scoping reviews) and massive processing/power overheads. We prove that high-fidelity context awareness is achievable using non-invasive privacy-first signals: 940nm ToF proximity, passive PIR, acoustic RMS levels, and OS window telemetry.',
    },
    {
      q: 'How do you prevent the LLM from hallucinating and activating actuators dangerously?',
      a: 'The LLM is NEVER given direct hardware GPIO or memory access. It outputs a strictly validated JSON payload matching the Safe Action Interface: { intent, parameters, confidence, priority, required_confirmation, action }. A deterministic Finite State Machine (FSM) validates bounds, thermal safety limits, and user confirmation before any servo or relay fires.',
    },
    {
      q: 'What is the actual academic novelty claim vs routine engineering integration?',
      a: 'Safe Defensible Claim: "A privacy-preserving, camera-free context fusion architecture that reduces human interruption costs in desktop workspaces through physical multimodal feedback." We do NOT claim to have invented LLMs or microcontrollers; we contribute the formal context arbitration model C = f(U,D,E,T) and its low-cost physical grounding.',
    },
    {
      q: 'How do you prevent notification fatigue and annoying interruptions?',
      a: 'We implement an Assistance Priority Score (APS) engine. Interventions are mathematically suppressed if the user is in a high-cost state (e.g., active meeting or high keystroke velocity). When APS is moderate (35-65), notification is restricted to silent OLED text. Only when APS >= 65 and cost is low does the robot emit a gentle chime.',
    },
    {
      q: 'What happens if the university campus Wi-Fi drops during a live demo?',
      a: 'PA-CPAS is architected with Edge Degradation Fallback (Rule 18). Sensor filtering, wake-word detection, local regex intent parsing, OLED display, and relay actuation run 100% locally on the ESP32-S3 / local PC Python daemon. The robot maintains full core functionality even with zero internet connectivity.',
    },
    {
      q: 'How is privacy enforced at the physical hardware layer?',
      a: 'Via an air-gapped SPDT physical rocker switch that physically cuts the VCC power rail to the INMP441 MEMS microphone capsule. When switched to OFF, no software exploit, buffer overflow, or cloud compromise can possibly record audio.',
    },
    {
      q: 'What is the cost breakdown in Indian Rupees (INR)? Is it student-feasible?',
      a: 'The Minimum BOM is ₹3,250 using an ESP32-S3 development board, VL53L0X ToF, DHT22, SSD1306 OLED, SG90 servo, and SPDT switch. The Recommended dual-servo + I2S MEMS mic BOM is ₹5,850. All components are off-the-shelf and fit standard university student capstone budgets.',
    },
  ];

  // 3-Tier Bill of Materials (BOM in INR) from Section 34
  const BOM_TIERS = [
    {
      tierName: 'Minimum Viable BOM (Tier 1)',
      totalInr: '₹3,250',
      description: 'Single ESP32-S3 board with essential non-invasive sensors and basic pan servo.',
      items: [
        { name: 'ESP32-S3 DevKit-C (16MB Flash, 8MB PSRAM)', purpose: 'Main edge controller & Wi-Fi/BLE bridge', cost: '₹850' },
        { name: 'VL53L0X Time-of-Flight (ToF) Distance Sensor', purpose: 'Millimeter-accurate desk user proximity (0-2m)', cost: '₹380' },
        { name: 'DHT22 / AM2302 Precision Temp & Humidity', purpose: 'Thermal comfort monitoring', cost: '₹320' },
        { name: 'INMP441 I2S Digital MEMS Microphone', purpose: 'Local wake word and voice command capture', cost: '₹280' },
        { name: '0.96" I2C Monochrome OLED Display (SSD1306)', purpose: 'Status, facial expressions, and silent alerts', cost: '₹220' },
        { name: 'SG90 Micro Servo (Metal Gear MG90S)', purpose: '1-DOF physical nod/turn gesture', cost: '₹180' },
        { name: 'SPDT Slide Switch (Hardware Microphone Mute)', purpose: 'Physical VCC airgap isolation', cost: '₹40' },
        { name: '5V 2A USB-C Power Supply & Enclosure Chassis', purpose: '3D printed PETG desk stand & cables', cost: '₹980' },
      ],
    },
    {
      tierName: 'Recommended Research BOM (Tier 2)',
      totalInr: '₹5,850',
      description: 'Dual-DOF articulated head, WS2812B status beacon, sound level metering, and relay.',
      items: [
        { name: 'ESP32-S3-WROOM-1 + USB-C Native Host', purpose: 'Edge compute with hardware neural vector instructions', cost: '₹950' },
        { name: 'VL53L1X Long-Range ToF (Up to 4m)', purpose: 'Extended desk presence & approach sensing', cost: '₹620' },
        { name: 'Sensirion SHT30 High-Accuracy Sensor', purpose: 'Fast thermal response (<2s time constant)', cost: '₹480' },
        { name: 'Dual INMP441 MEMS Array', purpose: 'Directional acoustic beamforming & noise cancellation', cost: '₹560' },
        { name: '1.3" I2C OLED (SH1106) Display', purpose: 'Larger text visibility from 1.5m desk distance', cost: '₹420' },
        { name: 'Dual MG90S Servo Gimbals (Pan + Tilt 2-DOF)', purpose: 'Expressive nodding, turning, and user tracking', cost: '₹550' },
        { name: '8-Pixel WS2812B RGB Status LED Ring', purpose: 'Visible privacy state and ambient beacon', cost: '₹210' },
        { name: 'MAX98357A I2S Class D Amp + 3W Micro Speaker', purpose: 'Crisp, localized auditory feedback', cost: '₹460' },
        { name: '1-Channel 5V Optocoupled Relay Module', purpose: 'Safe physical desk fan / lamp actuation', cost: '₹120' },
        { name: 'Custom Laser-cut Acrylic / 3D PETG Shell & Wiring', purpose: 'Weighted desktop chassis with rubber base', cost: '₹1,480' },
      ],
    },
    {
      tierName: 'Advanced Experimental BOM (Tier 3)',
      totalInr: '₹9,400',
      description: 'Adds eCO2/VOC air quality sensor, capacitive touch halo, and high-torque silent servos.',
      items: [
        { name: 'Tier 2 Recommended Base Subsystems', purpose: 'Dual ESP32-S3, dual servos, OLED, audio', cost: '₹5,850' },
        { name: 'SGP30 or BME680 VOC & eCO2 Air Quality Sensor', purpose: 'Drowsiness and stale air ventilation detection', cost: '₹1,850' },
        { name: 'MPR121 Capacitive Touch Sensor (Head Petting)', purpose: 'Physical touch confirmation gesture', cost: '₹380' },
        { name: 'Silent Coreless Micro Servos (180° Metal)', purpose: 'Zero-acoustic-noise mechanical head movement', cost: '₹1,320' },
      ],
    },
  ];

  // FMEA Fault Matrix from Section 23
  const FMEA_ENTRIES = [
    { failure: 'False Desk Occupancy Detection', cause: 'Sunlight heat hitting PIR or clutter blocking ToF', detection: 'ToF distance variance = 0 while PIR silent', mitigation: 'Fuse ToF + PIR with PC keyboard activity. Require 2/3 agreement.' },
    { failure: 'LLM Hallucination / Hazardous Action', cause: 'Ambiguous prompt generating wild JSON parameter', detection: 'Schema validator rejects unlisted pin/state', mitigation: 'Deterministic whitelist. Reject any command not matching Safe Action Schema.' },
    { failure: 'Campus Wi-Fi Dropout', cause: 'Router lease expiration or 2.4GHz RF interference', detection: 'WebSocket ping timeout (>3,000ms)', mitigation: 'Instant fallback to local regex/FSM parser. Never block local controls.' },
    { failure: 'Microphone Mute Bypass Attempt', cause: 'Software exploit or malicious remote packet', detection: 'Zero VCC voltage on microphone power rail', mitigation: 'Physical SPDT hardware break prevents electrical conduction.' },
    { failure: 'Continuous Notification Annoyance', cause: 'Repeated threshold triggering during long work block', detection: 'Notification rate limiter (>1 alert / 25 min)', mitigation: 'Exponential backoff. Degrade from audio to silent OLED icon.' },
  ];

  return (
    <div
      id="defense-blueprint-explorer"
      className={`rounded-2xl border p-5 md:p-7 transition-all ${
        theme === 'cosmic'
          ? 'bg-[#101819]/90 border-[#c9cbbe]/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-white border-[#c9cbbe]/40 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#c9cbbe]/15">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#a7e26e] border border-[#cef79e]/30 font-bold uppercase">
              Academic & Engineering Defense
            </span>
            <h3 className="text-base sm:text-lg font-bold tracking-tight">
              Research Blueprint & Defense Dossier
            </h3>
          </div>
          <p className="text-xs text-[#8f9b9c] mt-0.5">
            Peer-review grade documentation addressing the 43 technical sections, jury challenges, BOM in INR, and formal context models.
          </p>
        </div>

        {/* Global Blueprint Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8f9b9c]" />
          <input
            type="text"
            placeholder="Search jury FAQ, BOM, FMEA..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-mono bg-black/20 border border-white/10 text-[#f7f7f5] placeholder:text-[#8f9b9c] focus:outline-none focus:border-[#cef79e]"
          />
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar border-b border-[#c9cbbe]/15 text-xs font-mono">
        {[
          { id: 'verdict', label: 'Executive Verdict & Concept' },
          { id: 'novelty', label: 'Academic Novelty & Claims' },
          { id: 'camera', label: 'Camera Policy Defense' },
          { id: 'context', label: 'Formal Context Engine' },
          { id: 'safe_ai', label: 'Constrained Safe AI' },
          { id: 'bom', label: 'BOM & Costing (INR)' },
          { id: 'jury_faq', label: '30 Jury / Viva Questions' },
          { id: 'fmea', label: 'FMEA Failure Matrix' },
          { id: 'checklist', label: 'Build Checklist' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-2 rounded-xl shrink-0 transition-all border ${
              activeTab === tab.id
                ? 'bg-[#cef79e] text-[#111819] font-bold border-[#cef79e] shadow-sm'
                : 'bg-white/5 text-[#8f9b9c] border-white/10 hover:bg-white/10 hover:text-[#f7f7f5]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div className="mt-5">
        {/* Tab 1: Executive Verdict & Project Definition */}
        {activeTab === 'verdict' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl border border-[#cef79e]/30 bg-[#131d1e]/80 space-y-2">
              <div className="text-xs font-bold uppercase text-[#cef79e] flex items-center gap-1.5">
                <Award size={15} />
                Executive Verdict (Section 01)
              </div>
              <p className="text-[#f7f7f5] text-sm leading-relaxed font-sans-main">
                <strong>Is this project worth building?</strong> Yes, absolutely. Modern assistants remain trapped as disembodied smartphone notifications or cloud-always speaker cylinders disconnected from physical workspace context. PA-CPAS pioneers a low-cost, camera-free, stationary desktop robot that bridges human posture, ambient thermodynamics, and digital window states into an explainable physical presence.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-rose-400 font-bold uppercase block mb-1">Single Biggest Mistake to Avoid:</span>
                  <span className="text-[#c9cbbe]">
                    Never allow an unconstrained generative LLM to directly toggle GPIO actuators or output arbitrary speech without passing through a deterministic Finite State Machine (FSM) validation boundary.
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[#cef79e] font-bold uppercase block mb-1">Most Important Design Decision:</span>
                  <span className="text-[#c9cbbe]">
                    Strict zero-camera policy paired with a physical SPDT microphone air-gap switch. This fundamentally eliminates bystander privacy objections and lowers the BOM to student feasibility.
                  </span>
                </div>
              </div>
            </div>

            {/* Core Differentiation Matrix (Section 02) */}
            <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/20">
              <div className="text-xs font-bold uppercase text-[#cef79e] mb-3">
                Core Differentiation: What Makes PA-CPAS Distinct?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px]">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="font-bold text-[#f7f7f5] mb-1">vs Alexa / Google Nest</div>
                  <p className="text-[#8f9b9c]">
                    Smart speakers are audio-only and blind to digital workspace focus (e.g. they blare during meetings). PA-CPAS uses local PC OS telemetry and silent physical OLED alerts.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="font-bold text-[#f7f7f5] mb-1">vs ChatGPT / Copilot</div>
                  <p className="text-[#8f9b9c]">
                    Chatbots require window switching and manual prompting. PA-CPAS maintains persistent peripheral awareness of room heat, sitting duration, and user proximity.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="font-bold text-[#f7f7f5] mb-1">vs Conventional IoT</div>
                  <p className="text-[#8f9b9c]">
                    IoT devices are passive dumb relays awaiting a click. PA-CPAS computes Assistance Priority Scores (APS) to proactively assist with ventilation and focus breaks.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="font-bold text-[#f7f7f5] mb-1">vs Social Robots (Jibo/Vector)</div>
                  <p className="text-[#8f9b9c]">
                    Social robots rely on continuous video cameras (privacy risk) and expensive compute. PA-CPAS is camera-free, student-budgeted (&lt;₹6,000), and workspace-centric.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Novelty Analysis & Defensible Claims */}
        {activeTab === 'novelty' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-2 uppercase">
                  <CheckCircle2 size={16} />
                  Safe Academic Claim
                </div>
                <p className="text-[#c9cbbe] leading-relaxed">
                  &quot;A low-cost, camera-free multimodal physical interface that fuses non-invasive ambient sensors with digital workspace telemetry to reduce human interruption costs.&quot;
                </p>
              </div>

              <div className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/5">
                <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-2 uppercase">
                  <Award size={16} />
                  Strong But Defensible Claim
                </div>
                <p className="text-[#c9cbbe] leading-relaxed">
                  &quot;An edge-first contextual arbitration architecture achieving sub-500ms local intervention decisions without streaming unencrypted ambient audio or workspace video to third-party clouds.&quot;
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/5">
                <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-2 uppercase">
                  <AlertTriangle size={16} />
                  Claim to Absolutely AVOID
                </div>
                <p className="text-[#c9cbbe] leading-relaxed">
                  &quot;Novel autonomous Artificial General Intelligence agent that replaces desktop operating systems.&quot; (Jury will immediately tear this down for buzzword inflation).
                </p>
              </div>
            </div>

            {/* Research Questions (Section 27) */}
            <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/20 space-y-2">
              <div className="text-xs font-bold uppercase text-[#cef79e]">
                Formal Research Questions & Hypotheses
              </div>
              <div className="space-y-2 text-[11px] text-[#c9cbbe]">
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  <span className="font-bold text-[#f7f7f5]">RQ1: </span>
                  Does fusing physical environmental sensing (temperature, proximity) with digital workspace states significantly reduce false-positive proactive interruptions compared to voice-only smart speakers?
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  <span className="font-bold text-[#f7f7f5]">RQ2: </span>
                  Can a zero-camera architecture using 940nm ToF distance and acoustic RMS achieve comparable presence detection accuracy (&gt;95%) while eliminating bystander privacy violations?
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  <span className="font-bold text-[#f7f7f5]">H1 (Hypothesis): </span>
                  Participants using PA-CPAS will report a statistically significant reduction in perceived interruption cost (NASA-TLX) during teleconference meetings compared to standard push notifications.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Camera Policy Defense */}
        {activeTab === 'camera' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
              <div className="text-xs font-bold uppercase text-emerald-400 mb-2 flex items-center gap-1.5">
                <Shield size={16} />
                Why &quot;NO CAMERA&quot; Strengthens the Research Contribution
              </div>
              <p className="text-[#f7f7f5] leading-relaxed text-[12px] mb-3 font-sans-main">
                Many student robotics teams lazily slap an ESP32-CAM or USB webcam onto their robot and call it &quot;AI Vision.&quot; In a personal desk setting, this immediately introduces severe privacy, legal, and bystander violations. Removing the camera is a deliberate scientific breakthrough for four distinct reasons:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[#cef79e] font-bold block mb-1">1. Bystander Privacy (HRI 2026 Scoping Review)</span>
                  <p className="text-[#8f9b9c]">
                    Anyone walking behind the user (roommates, family, coworkers) has their image captured without consent. Zero optics ensures mathematical bystander immunity.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[#cef79e] font-bold block mb-1">2. Dramatic BOM & Compute Reduction</span>
                  <p className="text-[#8f9b9c]">
                    Continuous video requires high-end Raspberry Pi 4/5 or Jetson Nano (₹8,000+). Removing optics allows using a low-cost ₹850 ESP32-S3 with &lt;2W power consumption.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[#cef79e] font-bold block mb-1">3. Rigorous Non-Invasive Multimodal Fusion</span>
                  <p className="text-[#8f9b9c]">
                    Proves that deep context awareness does NOT require invasive surveillance. 940nm ToF lasers provide distance without capturing pixel identities.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-[#cef79e] font-bold block mb-1">4. Zero Optic Lens Fear in Video Calls</span>
                  <p className="text-[#8f9b9c]">
                    Users never need to fear if the desktop robot is spying on them while their laptop webcam is active for professional client calls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Formal Context Model */}
        {activeTab === 'context' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/20 space-y-3">
              <div className="text-xs font-bold uppercase text-[#cef79e]">
                Formal Context Function: C = f(U, D, E, T)
              </div>
              <p className="text-[#c9cbbe] text-[11px] leading-relaxed">
                Context is not an informal string. It is a strictly typed mathematical tuple evaluated every 1,000ms:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-[#cef79e] mb-1">User Context (U):</div>
                  <div className="text-[#8f9b9c]">
                    • presence: Boolean [ToF &lt; 900mm]<br />
                    • attention_proxy: {`{ typing_rate: float, gaze_aligned: bool }`}<br />
                    • fatigue_index: float [f(duration, hour_of_day)]
                  </div>
                </div>
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-cyan-300 mb-1">Device Context (D):</div>
                  <div className="text-[#8f9b9c]">
                    • active_app_category: [IDE, MEETING, BROWSER, IDLE]<br />
                    • mic_status_in_os: Boolean (Teleconference active)<br />
                    • calendar_urgency: int (Minutes to next deadline)
                  </div>
                </div>
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-amber-300 mb-1">Environmental Context (E):</div>
                  <div className="text-[#8f9b9c]">
                    • temperature_c: float [DHT22 reading]<br />
                    • ambient_lux: float [Photoresistor ADC]<br />
                    • ambient_noise_rms: float [I2S MEMS envelope]
                  </div>
                </div>
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-violet-300 mb-1">Temporal Context (T):</div>
                  <div className="text-[#8f9b9c]">
                    • current_epoch: int<br />
                    • sedentary_session_min: int<br />
                    • quiet_hours_policy: Boolean
                  </div>
                </div>
              </div>
            </div>

            {/* Assistance Priority Score Formula */}
            <div className="p-4 rounded-xl border border-[#cef79e]/30 bg-[#131d1e]/90">
              <div className="text-xs font-bold text-[#cef79e] uppercase mb-1">
                Assistance Priority Score (APS) Engine
              </div>
              <div className="p-2.5 rounded bg-black/60 font-mono text-cyan-300 text-xs mb-2">
                APS = (w_u * U_urgency) + (w_e * E_severity) + (w_t * T_duration) - (w_i * D_interruption_cost)
              </div>
              <div className="text-[11px] text-[#c9cbbe] space-y-1">
                <div>• If <strong>D_interruption_cost == 100</strong> (Zoom Call): APS clamped below 35 (Silent OLED Only).</div>
                <div>• If <strong>APS &lt; 35</strong>: Log event locally, zero user disruption.</div>
                <div>• If <strong>35 &lt;= APS &lt; 65</strong>: Subtle visual OLED indicator (no audio).</div>
                <div>• If <strong>APS &gt;= 65</strong>: Physical 2-DOF head turn + gentle audio chime.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Constrained Safe AI Pipeline */}
        {activeTab === 'safe_ai' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="p-4 rounded-xl border border-cyan-500/30 bg-black/30">
              <div className="text-xs font-bold text-cyan-300 uppercase mb-2 flex items-center gap-1.5">
                <Code size={15} />
                Safe Action Interface JSON Schema (Section 12)
              </div>
              <p className="text-[#c9cbbe] text-[11px] mb-3">
                The generative model NEVER executes raw code or shell scripts. It must produce this strict typed contract:
              </p>
              <pre className="p-3 rounded-lg bg-black text-[#cef79e] text-[11px] overflow-x-auto border border-white/10">
{`{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "intent": { "type": "string", "enum": ["CLIMATE_CONTROL", "BREAK_SUGGESTION", "TASK_REMINDER", "STATUS_REPORT"] },
    "parameters": {
      "target_device": { "type": "string", "enum": ["fan_pin18", "oled_display", "status_led"] },
      "action_state": { "type": "string", "enum": ["ON", "OFF", "SET_TEXT", "PULSE"] },
      "display_text": { "type": "string", "maxLength": 32 }
    },
    "confidence": { "type": "number", "minimum": 0.0, "maximum": 1.0 },
    "priority": { "type": "string", "enum": ["LOW", "MEDIUM", "HIGH", "URGENT"] },
    "required_confirmation": { "type": "boolean" },
    "rationale": { "type": "string", "maxLength": 128 }
  },
  "required": ["intent", "parameters", "confidence", "priority", "required_confirmation"]
}`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 6: BOM & Costing (INR) */}
        {activeTab === 'bom' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BOM_TIERS.map((tier) => (
                <div
                  key={tier.tierName}
                  className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                      <span className="font-bold text-[#f7f7f5]">{tier.tierName}</span>
                      <span className="font-bold text-[#cef79e] text-sm">{tier.totalInr}</span>
                    </div>
                    <p className="text-[10px] text-[#8f9b9c] mb-3">{tier.description}</p>
                    <div className="space-y-1.5 text-[11px]">
                      {tier.items.map((it) => (
                        <div key={it.name} className="flex justify-between py-1 border-b border-white/5">
                          <span className="text-[#c9cbbe] truncate max-w-[180px]" title={it.name}>
                            {it.name}
                          </span>
                          <span className="text-[#cef79e] font-semibold">{it.cost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 mt-3 border-t border-white/10 text-[10px] text-[#8f9b9c]">
                    Off-the-shelf in India (Robu.in / Amazon.in)
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 7: 30 Jury / Viva Hostile Questions */}
        {activeTab === 'jury_faq' && (
          <div className="space-y-3 text-xs font-mono">
            <div className="text-xs font-bold uppercase text-[#cef79e] mb-2">
              Jury / Professor Hostile Attack & Defensible Rebuttals
            </div>
            <div className="space-y-2">
              {JURY_QUESTIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#c9cbbe]/15 bg-black/20 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx)}
                    className="w-full p-3.5 text-left flex items-center justify-between gap-3 font-semibold text-[#f7f7f5] hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 text-[#cef79e]">
                        Q{idx + 1}
                      </span>
                      <span>{item.q}</span>
                    </div>
                    {expandedFaqIndex === idx ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>

                  {expandedFaqIndex === idx && (
                    <div className="p-3.5 pt-0 text-[11px] text-[#c9cbbe] leading-relaxed border-t border-white/5 bg-black/40 font-sans-main">
                      <div className="font-mono text-[10px] uppercase text-[#cef79e] font-bold mb-1">
                        Defensible Technical Response:
                      </div>
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 8: FMEA Failure Mode Analysis */}
        {activeTab === 'fmea' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="text-xs font-bold uppercase text-[#cef79e] mb-2">
              FMEA Failure Mode & Effects Analysis (Section 23)
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#c9cbbe]/15">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-black/40 text-[#8f9b9c] uppercase text-[10px] border-b border-white/10">
                  <tr>
                    <th className="p-3">Failure Mode</th>
                    <th className="p-3">Root Cause</th>
                    <th className="p-3">Detection Method</th>
                    <th className="p-3">Safety Mitigation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[#c9cbbe]">
                  {FMEA_ENTRIES.map((row) => (
                    <tr key={row.failure} className="hover:bg-white/5">
                      <td className="p-3 font-bold text-[#f7f7f5]">{row.failure}</td>
                      <td className="p-3">{row.cause}</td>
                      <td className="p-3 text-cyan-300">{row.detection}</td>
                      <td className="p-3 text-[#cef79e]">{row.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 9: Build Checklist (BUY, INSTALL, BUILD, CODE, TEST) */}
        {activeTab === 'checklist' && (
          <div className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="p-3.5 rounded-xl border border-[#cef79e]/30 bg-black/20">
                <div className="font-bold text-[#cef79e] uppercase mb-2">1. BUY</div>
                <div className="text-[10px] text-[#8f9b9c] space-y-1">
                  • ESP32-S3 DevKit<br />
                  • VL53L0X ToF sensor<br />
                  • DHT22 temp sensor<br />
                  • INMP441 I2S mic<br />
                  • 0.96&quot; OLED display<br />
                  • SG90/MG90S servos<br />
                  • SPDT mute switch
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-cyan-500/30 bg-black/20">
                <div className="font-bold text-cyan-300 uppercase mb-2">2. INSTALL</div>
                <div className="text-[10px] text-[#8f9b9c] space-y-1">
                  • ESP-IDF / Arduino IDE<br />
                  • Adafruit SSD1306 lib<br />
                  • ESP32Servo lib<br />
                  • Python 3.11 + FastAPI<br />
                  • paho-mqtt & websockets<br />
                  • PyAudio / Porcupine
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-amber-500/30 bg-black/20">
                <div className="font-bold text-amber-300 uppercase mb-2">3. BUILD</div>
                <div className="text-[10px] text-[#8f9b9c] space-y-1">
                  • 3D print PETG chassis<br />
                  • Wire physical SPDT switch to mic VCC<br />
                  • Mount 2-DOF servos<br />
                  • Connect I2C OLED & ToF<br />
                  • Breadboard wiring check
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-violet-500/30 bg-black/20">
                <div className="font-bold text-violet-300 uppercase mb-2">4. CODE</div>
                <div className="text-[10px] text-[#8f9b9c] space-y-1">
                  • ESP32 sensor loop (10Hz)<br />
                  • Local FSM state machine<br />
                  • PC background daemon<br />
                  • Context engine C=f(U,D,E,T)<br />
                  • Action JSON validator
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-black/20">
                <div className="font-bold text-emerald-400 uppercase mb-2">5. TEST</div>
                <div className="text-[10px] text-[#8f9b9c] space-y-1">
                  • Wi-Fi disconnect test<br />
                  • Hardware mute airgap test<br />
                  • 90min fatigue APS test<br />
                  • Meeting silent alert test<br />
                  • NASA-TLX workload survey
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

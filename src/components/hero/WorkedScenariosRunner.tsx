import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Shield,
  Zap,
  Cpu,
  Clock,
  Mic,
  MicOff,
  Thermometer,
  Bell,
  Volume2,
  VolumeX,
  ArrowRight,
  Sparkles,
  WifiOff,
  Sliders,
} from 'lucide-react';

export interface ScenarioDefinition {
  id: string;
  number: number;
  title: string;
  category: 'Explicit' | 'Contextual' | 'Proactive' | 'Safety / Privacy' | 'Fault Recovery';
  promptUser: string;
  contextInput: {
    userPresence: string;
    temperature: string;
    pcState: string;
    hardwareMute: boolean;
    networkStatus: 'Online' | 'Offline';
    focusTime: string;
  };
  pipelineSteps: {
    stepName: string;
    module: string;
    detail: string;
    latencyMs: number;
    status: 'pass' | 'warning' | 'blocked';
  }[];
  decisionSummary: string;
  hardwareResponse: {
    oledDisplay: string;
    servoAction: string;
    ledStatus: string;
    audioOutput: string;
    relayAction: string;
  };
  whyItMatters: string;
}

export const WORKED_SCENARIOS: ScenarioDefinition[] = [
  {
    id: 'scen-1',
    number: 1,
    title: 'Explicit Direct Command: "Turn on the fan"',
    category: 'Explicit',
    promptUser: 'User speaks: "Turn on the fan"',
    contextInput: {
      userPresence: 'Sitting at desk (ToF 420mm)',
      temperature: '25.5°C',
      pcState: 'VS Code active',
      hardwareMute: false,
      networkStatus: 'Online',
      focusTime: '35 min',
    },
    pipelineSteps: [
      { stepName: 'Audio Ingest & Wake Word', module: 'I2S MEMS INMP441', detail: 'Porcupine/MicroWakeWord detected "Hey Assistant"', latencyMs: 180, status: 'pass' },
      { stepName: 'Speech-to-Text (STT)', module: 'Local Whisper-tiny / Edge STT', detail: 'Decoded: "Turn on the fan" (Confidence: 0.982)', latencyMs: 310, status: 'pass' },
      { stepName: 'Deterministic Rule Match', module: 'FSM Intent Parser', detail: 'Direct match on DEVICE_CONTROL[fan, state=ON]. Bypasses heavy LLM to avoid latency.', latencyMs: 12, status: 'pass' },
      { stepName: 'Safety Validation Engine', module: 'Action Validator', detail: 'Verified: Pin 18 allowable relay target. No high-voltage conflict.', latencyMs: 4, status: 'pass' },
      { stepName: 'Actuation Dispatch', module: 'ESP32 GPIO 18', detail: 'Relay closed. Desk fan powered ON.', latencyMs: 15, status: 'pass' },
    ],
    decisionSummary: 'Direct actuator command executed locally without unnecessary cloud LLM invocation.',
    hardwareResponse: {
      oledDisplay: 'FAN: ON (PIN 18)',
      servoAction: 'Head nods downward 15° (acknowledgement)',
      ledStatus: 'Solid Teal Pulse (Action executed)',
      audioOutput: 'Short affirmative chime (440Hz beep)',
      relayAction: 'GPIO 18 -> HIGH',
    },
    whyItMatters: 'Demonstrates rule-first prioritization: never waste 1,500ms and cloud tokens for a deterministic binary switch.',
  },
  {
    id: 'scen-2',
    number: 2,
    title: 'Context-Dependent Inference: "It\'s getting hot"',
    category: 'Contextual',
    promptUser: 'User speaks: "It\'s getting hot in here"',
    contextInput: {
      userPresence: 'Present (ToF 380mm, PIR active)',
      temperature: '29.2°C (DHT22 reading elevated)',
      pcState: 'Deep work (IDE)',
      hardwareMute: false,
      networkStatus: 'Online',
      focusTime: '55 min',
    },
    pipelineSteps: [
      { stepName: 'Acoustic Capture', module: 'INMP441 Microphone', detail: 'Wake word triggered. Audio buffer passed to edge STT.', latencyMs: 220, status: 'pass' },
      { stepName: 'Intent Disambiguation', module: 'Local SLM / Hybrid Parser', detail: 'Extracted intent: CLIMATE_DISCOMFORT. Entity: TEMPERATURE_HIGH.', latencyMs: 140, status: 'pass' },
      { stepName: 'Context Corroboration', module: 'Context Fusion Engine C=f(U,D,E,T)', detail: 'Cross-checked DHT22 (29.2°C > 26.0°C comfort threshold). Confirmed reality.', latencyMs: 18, status: 'pass' },
      { stepName: 'Decision & Verification', module: 'Decision Engine', detail: 'Fan is currently OFF. Assistant formulates safe proactive question or auto-enable based on comfort policy.', latencyMs: 35, status: 'pass' },
    ],
    decisionSummary: 'Combines vague human natural language with grounded physical environmental telemetry.',
    hardwareResponse: {
      oledDisplay: 'TEMP 29.2°C: FAN ON?',
      servoAction: 'Head turns to face user (+20° pan, +10° tilt)',
      ledStatus: 'Amber / Cyan Alternating',
      audioOutput: 'Speech: "It is 29.2 degrees. Should I turn on the desk fan?"',
      relayAction: 'Armed pending user nod/word',
    },
    whyItMatters: 'A dumb chatbot would just say "Sorry to hear that!" The Physical AI verifies reality with its own sensors.',
  },
  {
    id: 'scen-3',
    number: 3,
    title: 'Proactive Homeostasis: 90min Focus + High Temp + Fan Off',
    category: 'Proactive',
    promptUser: 'Autonomous triggering (Zero user verbal prompt)',
    contextInput: {
      userPresence: 'Present (Continuous ToF for 90 min)',
      temperature: '28.8°C (Risen 3.1°C over last hour)',
      pcState: 'Continuous keystrokes / Code editor',
      hardwareMute: false,
      networkStatus: 'Online',
      focusTime: '92 min (Prolonged sedentary)',
    },
    pipelineSteps: [
      { stepName: 'Background Telemetry Tick', module: 'Periodic Event Loop (1Hz)', detail: 'DHT22 reports 28.8°C. Session timer = 92m.', latencyMs: 5, status: 'pass' },
      { stepName: 'Assistance Priority Score (APS)', module: 'Context Engine', detail: 'APS = 0.4*(10.8) + 0.3*(32) + 0.3*(20) + 20 - 3 = 76.5 (Exceeds threshold 65).', latencyMs: 10, status: 'pass' },
      { stepName: 'Interruption Cost Check', module: 'PC Agent Telemetry', detail: 'PC State: Active coding (NOT in audio/video call). Interruption allowable.', latencyMs: 15, status: 'pass' },
      { stepName: 'Action Formulation', module: 'Decision Engine', detail: 'Schedule gentle multimodal alert: physical head orient + low-volume audio hint.', latencyMs: 25, status: 'pass' },
    ],
    decisionSummary: 'Autonomous proactive assistance without user asking, strictly gated by fatigue and thermal formulas.',
    hardwareResponse: {
      oledDisplay: '90m FOCUS · 28.8°C · BREAK?',
      servoAction: 'Gentle side-to-side orient toward user keyboard area',
      ledStatus: 'Soft Amber Breathing ring',
      audioOutput: 'Gentle chime + optional TTS: "You have been in deep focus for 90 minutes and the desk is 28.8 degrees."',
      relayAction: 'Auto-activates fan at low speed',
    },
    whyItMatters: 'Proves the system is an active assistant rather than a reactive smart speaker.',
  },
  {
    id: 'scen-4',
    number: 4,
    title: 'Interruption Policy: High-Priority Alert During Active Meeting',
    category: 'Safety / Privacy',
    promptUser: 'External Event: Calendar alert arrives while user speaks on Zoom',
    contextInput: {
      userPresence: 'Present (450mm)',
      temperature: '24.0°C',
      pcState: 'Meeting in progress (Zoom / mic active in OS)',
      hardwareMute: false,
      networkStatus: 'Online',
      focusTime: '15 min',
    },
    pipelineSteps: [
      { stepName: 'Event Received', module: 'Local PC Agent MQTT Bridge', detail: 'Calendar notification: "Design Review starting now"', latencyMs: 8, status: 'pass' },
      { stepName: 'Workspace Context Check', module: 'PC Agent Interruption Filter', detail: 'Detected active meeting app (Zoom) + microphone busy in OS.', latencyMs: 12, status: 'pass' },
      { stepName: 'Interruption Cost Gate', module: 'Interruption Policy Table', detail: 'Rule: Never play audio chimes during active teleconference! Cost penalty = 85.', latencyMs: 4, status: 'pass' },
      { stepName: 'Silent Multimodal Fallback', module: 'Visual Display Engine', detail: 'Route alert exclusively to 0.96" OLED screen and subtle LED flash.', latencyMs: 10, status: 'pass' },
    ],
    decisionSummary: 'Audio blare suppressed. Urgent notification displayed silently on physical OLED without disrupting conversation.',
    hardwareResponse: {
      oledDisplay: 'CALENDAR: DESIGN REVIEW NOW',
      servoAction: 'Static / Zero sudden mechanical motor movement',
      ledStatus: 'Subtle violet double-blink (silent)',
      audioOutput: 'MUTED / ZERO AUDIO (Strict interruption compliance)',
      relayAction: 'None',
    },
    whyItMatters: 'Prevents the universal failure of smart speakers blaring aloud while you are presenting to your boss.',
  },
  {
    id: 'scen-5',
    number: 5,
    title: 'Deferred Persistence: Task Due While User Is Away From Desk',
    category: 'Contextual',
    promptUser: 'Timer / Task deadline fires while desk chair is vacant',
    contextInput: {
      userPresence: 'Vacant (ToF > 1500mm, PIR silent for 8 min)',
      temperature: '23.5°C',
      pcState: 'Screen locked / Screensaver active',
      hardwareMute: false,
      networkStatus: 'Online',
      focusTime: '0 min',
    },
    pipelineSteps: [
      { stepName: 'Scheduled Event Fires', module: 'Cron Engine', detail: 'Scheduled reminder: "Submit project proposal"', latencyMs: 2, status: 'pass' },
      { stepName: 'Physical Presence Filter', module: 'ToF + PIR Fusion', detail: 'Confidence of user presence = 0.02 (User clearly absent).', latencyMs: 14, status: 'pass' },
      { stepName: 'Ephemeral vs Persistent Route', module: 'Decision Engine', detail: 'Do NOT shout into an empty room. Queue notification into physical persistent buffer.', latencyMs: 6, status: 'pass' },
      { stepName: 'Wake on Return Arming', module: 'Proximity Listener', detail: 'Arm interrupt: when user returns (ToF < 800mm), illuminate OLED alert.', latencyMs: 8, status: 'pass' },
    ],
    decisionSummary: 'Suppresses useless audio shouting; preserves battery/noise sanity; displays reminder upon user return.',
    hardwareResponse: {
      oledDisplay: 'QUEUED: SUBMIT PROPOSAL (1 NEW)',
      servoAction: 'Parked in sleep posture (tilt -10°)',
      ledStatus: 'Pulsing slow amber locator beacon',
      audioOutput: 'SILENT (Until presence restored)',
      relayAction: 'None',
    },
    whyItMatters: 'Physical presence persistence: the robot acts as a physical post-it note that greets you when you return.',
  },
  {
    id: 'scen-6',
    number: 6,
    title: 'Hardware Isolation: User Speaks While Mute Switch Is ON',
    category: 'Safety / Privacy',
    promptUser: 'User speaks wake word, but physical toggle is set to MUTED',
    contextInput: {
      userPresence: 'Present (400mm)',
      temperature: '24.5°C',
      pcState: 'Browsing private documents',
      hardwareMute: true,
      networkStatus: 'Online',
      focusTime: '20 min',
    },
    pipelineSteps: [
      { stepName: 'Hardware Line Check', module: 'Physical SPDT Switch', detail: 'VCC power trace to INMP441 microphone capsule is physically open-circuit.', latencyMs: 0, status: 'blocked' },
      { stepName: 'Acoustic Ingest Test', module: 'I2S Bus Monitor', detail: 'Zero clock / Zero data bits received. Hardware airgap confirmed.', latencyMs: 0, status: 'blocked' },
      { stepName: 'Software Tamper Resistance', module: 'Firmware Security Gate', detail: 'No software command, cloud exploit, or malicious payload can re-enable mic.', latencyMs: 1, status: 'pass' },
      { stepName: 'State Visibility Display', module: 'OLED / LED Beacon', detail: 'Display solid RED warning that microphone is electrically disconnected.', latencyMs: 4, status: 'pass' },
    ],
    decisionSummary: 'Complete hardware air-gap isolation. Zero acoustic information enters any ADC or buffer.',
    hardwareResponse: {
      oledDisplay: 'HARDWARE MUTED (AIR-GAP ACTIVE)',
      servoAction: 'Locked head position',
      ledStatus: 'Solid Bright Red (Privacy Assurance)',
      audioOutput: 'SILENT / ZERO PROCESSING',
      relayAction: 'None',
    },
    whyItMatters: 'Defeats the biggest fear in HRI: software mutes can be hacked or bugged; physical circuit cuts cannot.',
  },
  {
    id: 'scen-7',
    number: 7,
    title: 'Fault Recovery: Cloud AI Drops / Total Internet Disconnection',
    category: 'Fault Recovery',
    promptUser: 'Wi-Fi gateway drops packet link while user asks for status',
    contextInput: {
      userPresence: 'Present (450mm)',
      temperature: '26.8°C',
      pcState: 'Active',
      hardwareMute: false,
      networkStatus: 'Offline',
      focusTime: '40 min',
    },
    pipelineSteps: [
      { stepName: 'Network Heartbeat', module: 'Ping / WebSocket Keep-Alive', detail: 'Cloud endpoint unreachable (HTTP 504 / DNS fail).', latencyMs: 120, status: 'warning' },
      { stepName: 'Degraded Edge Fallback', module: 'Local ESP32-S3 State Machine', detail: 'Switch to local deterministic parser. Disable cloud LLM features.', latencyMs: 5, status: 'pass' },
      { stepName: 'Local Sensor Telemetry Query', module: 'I2C Bus Direct Read', detail: 'Locally parse "Status" keyword -> reads DHT22 + ToF directly from memory.', latencyMs: 8, status: 'pass' },
      { stepName: 'Local Multimodal Response', module: 'OLED + Local Buzzer', detail: 'Deliver on-device telemetry report on OLED with zero internet dependence.', latencyMs: 15, status: 'pass' },
    ],
    decisionSummary: 'System operates in localized degraded state. Core environmental controls and telemetry continue 100% reliably.',
    hardwareResponse: {
      oledDisplay: 'EDGE ONLY · T:26.8°C · NET:OFF',
      servoAction: 'Head nod (Local confirmation)',
      ledStatus: 'Solid Cyan (Local-only indicator)',
      audioOutput: 'Local chime sequence',
      relayAction: 'Local GPIO control preserved',
    },
    whyItMatters: 'Rule 18 / Jury mandate: A demo that dies when campus Wi-Fi drops fails. This system maintains local autonomy.',
  },
];

export function WorkedScenariosRunner({ theme }: { theme: 'cosmic' | 'editorial' }) {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioDefinition>(WORKED_SCENARIOS[0]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);

  const runSimulation = (scenario: ScenarioDefinition) => {
    setSelectedScenario(scenario);
    setIsRunning(true);
    setActiveStepIndex(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current >= scenario.pipelineSteps.length) {
        clearInterval(interval);
        setIsRunning(false);
        setActiveStepIndex(scenario.pipelineSteps.length - 1);
      } else {
        setActiveStepIndex(current);
      }
    }, 450);
  };

  return (
    <div
      id="worked-scenarios-runner"
      className={`rounded-2xl border p-5 md:p-7 transition-all ${
        theme === 'cosmic'
          ? 'bg-[#101819]/90 border-[#c9cbbe]/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-white border-[#c9cbbe]/40 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Title & Research Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#c9cbbe]/15">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#a7e26e] border border-[#cef79e]/30 font-bold uppercase">
              Section 13 Worked Pipeline
            </span>
            <h3 className="text-base sm:text-lg font-bold tracking-tight">
              Real-World Pipeline Execution Scenarios
            </h3>
          </div>
          <p className="text-xs text-[#8f9b9c] mt-0.5">
            Test the 7 mandatory pipeline edge cases from explicit commands to proactive fatigue intervention and hardware mute isolation.
          </p>
        </div>

        <button
          onClick={() => runSimulation(selectedScenario)}
          disabled={isRunning}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-mono tracking-wider transition-all hover:bg-[#bcf285] disabled:opacity-50 shadow-[0_0_15px_rgba(206,247,158,0.3)]"
        >
          {isRunning ? (
            <>
              <RotateCcw size={14} className="animate-spin" />
              <span>EXECUTING PIPELINE...</span>
            </>
          ) : (
            <>
              <Play size={14} />
              <span>RUN ACTIVE SCENARIO</span>
            </>
          )}
        </button>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar border-b border-[#c9cbbe]/15">
        {WORKED_SCENARIOS.map((scen) => (
          <button
            key={scen.id}
            onClick={() => {
              setSelectedScenario(scen);
              setActiveStepIndex(scen.pipelineSteps.length - 1);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-mono shrink-0 transition-all border text-left ${
              selectedScenario.id === scen.id
                ? 'bg-[#cef79e]/15 text-[#cef79e] border-[#cef79e]/50 font-bold shadow-sm'
                : 'bg-white/5 text-[#8f9b9c] border-white/10 hover:bg-white/10 hover:text-[#f7f7f5]'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/30">
                #{scen.number}
              </span>
              <span className="truncate max-w-[170px]">{scen.title.split(':')[0]}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Scenario Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
        {/* Left Column: Context Snapshot & User Prompt */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/15">
            <div className="text-[10px] font-mono uppercase text-[#8f9b9c] mb-1">
              Active Scenario Trigger
            </div>
            <div className="text-sm font-bold text-[#f7f7f5] mb-2">
              {selectedScenario.title}
            </div>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-[#cef79e]">
              {selectedScenario.promptUser}
            </div>
          </div>

          {/* Multimodal Context Inputs Card */}
          <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/15 space-y-2 text-xs font-mono">
            <div className="text-[10px] uppercase text-[#8f9b9c] font-bold mb-1">
              Context Ingestion Snapshot
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-[#8f9b9c]">User Presence:</span>
              <span className="text-[#f7f7f5] text-right font-semibold">{selectedScenario.contextInput.userPresence}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-[#8f9b9c]">Temperature:</span>
              <span className="text-[#cef79e] font-semibold">{selectedScenario.contextInput.temperature}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-[#8f9b9c]">Digital PC State:</span>
              <span className="text-[#f7f7f5] text-right">{selectedScenario.contextInput.pcState}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-[#8f9b9c]">Hardware Mute Switch:</span>
              <span className={`font-bold ${selectedScenario.contextInput.hardwareMute ? 'text-rose-400' : 'text-emerald-400'}`}>
                {selectedScenario.contextInput.hardwareMute ? 'ENGAGED (AIR-GAP)' : 'OFF (MIC ARMED)'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="text-[#8f9b9c]">Network Link:</span>
              <span className={selectedScenario.contextInput.networkStatus === 'Online' ? 'text-emerald-400' : 'text-rose-400 font-bold'}>
                {selectedScenario.contextInput.networkStatus}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#8f9b9c]">Focus Time:</span>
              <span className="text-[#f7f7f5]">{selectedScenario.contextInput.focusTime}</span>
            </div>
          </div>

          {/* Academic / Jury Rationale */}
          <div className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-amber-200/90 font-mono">
            <div className="font-bold uppercase text-[10px] text-amber-300 mb-1 flex items-center gap-1.5">
              <AlertCircle size={12} />
              Jury Defense Significance
            </div>
            <p className="leading-relaxed text-[11px]">
              {selectedScenario.whyItMatters}
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Pipeline Steps Execution */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-black/10">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="text-[#cef79e] font-bold uppercase tracking-wider">
                Full Pipeline Trace: Sensors → Reasoning → Action
              </span>
              <span className="text-[#8f9b9c]">
                {selectedScenario.pipelineSteps.length} Stages Verified
              </span>
            </div>

            {/* Step-by-Step Pipeline Execution Flow */}
            <div className="space-y-2.5">
              {selectedScenario.pipelineSteps.map((step, idx) => {
                const isCurrent = activeStepIndex === idx;
                const isPassed = activeStepIndex >= idx;

                return (
                  <div
                    key={step.stepName}
                    className={`p-3 rounded-lg border transition-all ${
                      isCurrent
                        ? 'bg-[#cef79e]/10 border-[#cef79e]/60 shadow-[0_0_15px_rgba(206,247,158,0.2)]'
                        : isPassed
                        ? 'bg-black/30 border-white/10'
                        : 'bg-black/10 border-white/5 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isPassed
                            ? step.status === 'blocked'
                              ? 'bg-rose-500 text-white'
                              : 'bg-[#cef79e] text-black'
                            : 'bg-white/10 text-[#8f9b9c]'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className="font-bold text-[#f7f7f5]">{step.stepName}</span>
                        <span className="text-[10px] text-[#8f9b9c] px-1.5 py-0.2 rounded bg-white/5 border border-white/10">
                          {step.module}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[#8f9b9c]">{step.latencyMs} ms</span>
                        {step.status === 'blocked' ? (
                          <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/30">
                            BLOCKED (SAFE)
                          </span>
                        ) : isPassed ? (
                          <CheckCircle2 size={14} className="text-[#cef79e]" />
                        ) : (
                          <Clock size={14} className="text-[#8f9b9c]" />
                        )}
                      </div>
                    </div>
                    <p className="text-[11px] text-[#c9cbbe] font-mono pl-7">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hardware Multimodal Action Output Card */}
          <div className="p-4 rounded-xl border border-[#cef79e]/30 bg-[#131d1e]/90 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#cef79e] font-bold uppercase">
              <span>Final Physical Multimodal Execution</span>
              <span className="text-[10px] text-[#8f9b9c]">Deterministic Actuation Output</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-[#8f9b9c] uppercase">OLED Face Output:</div>
                <div className="font-bold text-cyan-300 mt-0.5">{selectedScenario.hardwareResponse.oledDisplay}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-[#8f9b9c] uppercase">Servo Kinematics:</div>
                <div className="font-bold text-[#cef79e] mt-0.5">{selectedScenario.hardwareResponse.servoAction}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-[#8f9b9c] uppercase">LED Status Beacon:</div>
                <div className="font-bold text-[#f7f7f5] mt-0.5">{selectedScenario.hardwareResponse.ledStatus}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-[#8f9b9c] uppercase">Audio / TTS Mode:</div>
                <div className="font-bold text-amber-300 mt-0.5">{selectedScenario.hardwareResponse.audioOutput}</div>
              </div>
            </div>

            <div className="p-2 rounded bg-black/60 border border-[#cef79e]/20 text-[11px] font-mono text-[#c9cbbe]">
              <span className="text-[#cef79e] font-bold">Relay / Peripheral Action: </span>
              {selectedScenario.hardwareResponse.relayAction}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

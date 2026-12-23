import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Zap,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Cpu,
  Eye,
  Activity,
  Wifi,
  WifiOff,
  Clock,
  Thermometer,
  Compass,
  CheckCircle,
  AlertTriangle,
  RotateCw,
  Sliders,
  Sparkles,
  Layers,
  Lock,
  Terminal,
  ExternalLink,
} from 'lucide-react';

export type RobotState =
  | 'IDLE'
  | 'LISTENING'
  | 'LOCAL_PROCESSING'
  | 'CLOUD_PROCESSING'
  | 'ALERT'
  | 'HARDWARE_MUTED'
  | 'ACTION_EXECUTION';

interface RobotSimulatorProps {
  theme: 'cosmic' | 'editorial';
  onExecuteCommand?: (command: string) => void;
}

export function RobotPhysicalSimulator({ theme }: RobotSimulatorProps) {
  // Physical Hardware State
  const [hardwareMute, setHardwareMute] = useState<boolean>(false);
  const [servoPan, setServoPan] = useState<number>(0); // -45 to +45 deg
  const [servoTilt, setServoTilt] = useState<number>(5); // -15 to +30 deg
  const [robotState, setRobotState] = useState<RobotState>('IDLE');
  const [oledText, setOledText] = useState<string>('SYS READY');
  const [oledSubtext, setOledSubtext] = useState<string>('USER AT DESK · FOCUS');
  const [isNodding, setIsNodding] = useState<boolean>(false);

  // 3D Eilik Interactive States: Cursor Tracking & Drag Rotation
  const [mouseEyeOffset, setMouseEyeOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [rot3D, setRot3D] = useState<{ x: number; y: number }>({ x: -2, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [speechBubbleText, setSpeechBubbleText] = useState<string>('● AIRA ONLINE');
  const [debugLogIndex, setDebugLogIndex] = useState<number>(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const debugLogEntries = [
    '[I] VL53L1X: 0.52m | 23.8°C',
    '[I] USER AT DESK · FOCUS',
    '[I] ToF presence: CONFIRMED',
    '[I] SHT40: 23.8C / 54% RH',
    '[I] BH1750: 312 lx NOMINAL',
    '[I] APS: 0.38 · TIER-C SUPPRESSED',
    '[I] Privacy: ZERO-CAMERA POLICY',
    '[I] SPDT airgap: CLOSED (OK)',
  ];

  // Simulated Sensor & Workspace Context Sliders
  const [proximityMm, setProximityMm] = useState<number>(450); // 100 to 1800 mm
  const [deskOccupied, setDeskOccupied] = useState<boolean>(true);
  const [ambientTemp, setAmbientTemp] = useState<number>(25.2); // 18 to 36 C
  const [ambientNoiseDb, setAmbientNoiseDb] = useState<number>(42); // 30 to 90 dB
  const [focusDurationMin, setFocusDurationMin] = useState<number>(75); // 0 to 180 min
  const [pcApplication, setPcApplication] = useState<'IDE' | 'MEETING' | 'BROWSER' | 'LOCKED'>('IDE');
  const [fanState, setFanState] = useState<boolean>(false);
  const [networkOnline, setNetworkOnline] = useState<boolean>(true);

  // Assistance Priority Score (APS) Computation
  const tempSeverity = ambientTemp > 28 ? (ambientTemp - 28) * 12 : ambientTemp > 25 ? (ambientTemp - 25) * 6 : 0;
  const timeFatigue = focusDurationMin > 60 ? (focusDurationMin - 60) * 0.4 : 0;
  const noisePenalty = ambientNoiseDb > 70 ? 25 : 0;
  const meetingInterruptionCost = pcApplication === 'MEETING' ? 60 : pcApplication === 'LOCKED' ? 80 : 10;
  
  const rawAps = Math.round(
    Math.max(0, Math.min(100, (tempSeverity * 0.4) + (timeFatigue * 0.3) + (noisePenalty * 0.3) + 20 - (meetingInterruptionCost * 0.3)))
  );

  // Cycling OLED rolling debug logs & speech bubble
  useEffect(() => {
    const logInterval = setInterval(() => {
      setDebugLogIndex((prev) => (prev + 1) % debugLogEntries.length);
    }, 3800);
    return () => clearInterval(logInterval);
  }, []);

  // React to hardware mute
  useEffect(() => {
    if (hardwareMute) {
      setRobotState('HARDWARE_MUTED');
      setOledText('MIC: CUT');
      setOledSubtext('ANALOG GND ENFORCED');
      setSpeechBubbleText('🔒 MIC AIRGAPPED');
    } else {
      if (robotState === 'HARDWARE_MUTED') {
        setRobotState('IDLE');
        setOledText('SYS READY');
        setOledSubtext(deskOccupied ? 'USER PRESENT' : 'DESK VACANT');
        setSpeechBubbleText('👋 HI THERE!');
      }
    }
  }, [hardwareMute, deskOccupied]);

  // Interactive mouse tracking for eyes and 3D stage
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxShift = 7.5;
    const factor = dist > 0 ? Math.min(dist * 0.12, maxShift) / dist : 0;

    setMouseEyeOffset({ x: dx * factor, y: dy * factor });

    if (isDragging) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      setRot3D((prev) => ({
        x: Math.max(-35, Math.min(35, prev.x - deltaY * 0.25)),
        y: Math.max(-50, Math.min(50, prev.y + deltaX * 0.35)),
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
    } else {
      // Gentle tilt toward cursor
      const normX = (dx / (rect.width / 2));
      const normY = (dy / (rect.height / 2));
      setRot3D({
        x: -2 - normY * 8,
        y: servoPan * 0.6 + normX * 14,
      });
    }
  };

  const handleStageMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleStageMouseUp = () => {
    setIsDragging(false);
  };

  // Handle head nodding gesture
  const triggerNod = () => {
    setIsNodding(true);
    setSpeechBubbleText('↺ NODDING');
    setServoTilt(22);
    setTimeout(() => setServoTilt(-12), 230);
    setTimeout(() => setServoTilt(16), 440);
    setTimeout(() => setServoTilt(-5), 650);
    setTimeout(() => {
      setServoTilt(5);
      setIsNodding(false);
      setSpeechBubbleText('● AIRA ONLINE');
    }, 880);
  };

  // Quick Action triggers
  const handleSimulateVoiceCommand = (cmd: string) => {
    if (hardwareMute) {
      setOledText('BLOCKED: MIC MUTED');
      setOledSubtext('PHYSICAL AIRGAP ACTIVE');
      setSpeechBubbleText('🔒 MIC BLOCKED');
      return;
    }
    setRobotState('LISTENING');
    setSpeechBubbleText(`"${cmd}"`);
    setOledText('CAPTURING AUDIO');
    setOledSubtext('[I2S MEMS STREAM]');

    setTimeout(() => {
      if (networkOnline) {
        setRobotState('CLOUD_PROCESSING');
        setOledSubtext('HYBRID VALIDATION');
      } else {
        setRobotState('LOCAL_PROCESSING');
        setOledSubtext('LOCAL REGEX INTENT');
      }

      setTimeout(() => {
        setRobotState('ACTION_EXECUTION');
        triggerNod();
        if (cmd.toLowerCase().includes('fan')) {
          setFanState(true);
          setOledText('ACTION: FAN ON');
          setOledSubtext('RELAY GPIO PIN 18');
          setSpeechBubbleText('⚡ FAN ACTIVATED');
        } else {
          setOledText('CONFIRMED');
          setOledSubtext('ACTION DISPATCHED');
          setSpeechBubbleText('✨ EXECUTING');
        }

        setTimeout(() => {
          setRobotState('IDLE');
          setOledText('SYS READY');
          setOledSubtext(pcApplication === 'MEETING' ? 'IN MEETING · SILENT' : 'DEEP FOCUS SESSION');
          setSpeechBubbleText('● AIRA ONLINE');
        }, 2200);
      }, 700);
    }, 600);
  };

  const getLedRingColor = () => {
    if (hardwareMute) return 'bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.6)] border-rose-400';
    switch (robotState) {
      case 'LISTENING':
        return 'bg-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.8)] border-cyan-300 animate-pulse';
      case 'LOCAL_PROCESSING':
        return 'bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.7)] border-emerald-300';
      case 'CLOUD_PROCESSING':
        return 'bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.7)] border-violet-300 animate-pulse';
      case 'ALERT':
        return 'bg-amber-400 shadow-[0_0_22px_rgba(251,191,36,0.8)] border-amber-300 animate-ping';
      case 'ACTION_EXECUTION':
        return 'bg-teal-300 shadow-[0_0_24px_rgba(94,234,212,0.9)] border-teal-200';
      default:
        return 'bg-[#69E6D1] shadow-[0_0_14px_rgba(105,230,209,0.4)] border-[#69E6D1]';
    }
  };

  return (
    <div
      id="robot-physical-simulator"
      className={`rounded-2xl border p-5 md:p-7 transition-all ${
        theme === 'cosmic'
          ? 'bg-[#101F2C]/90 border-[rgba(157,195,218,0.15)] shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-white border-[#c9cbbe]/40 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* Top Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[rgba(157,195,218,0.12)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#69E6D1]/15 text-[#69E6D1] flex items-center justify-center font-bold text-base border border-[#69E6D1]/30">
            <Cpu size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold tracking-tight">
                Interactive Physical Assistant Simulator
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-[#69E6D1] border border-cyan-500/20 uppercase font-semibold">
                3D Articulated Twin · Live Edge
              </span>
            </div>
            <p className="text-xs text-[#9DB2C1]">
              Stationary desktop form-factor with articulated egg chassis, 2-DOF servo gaze, SSD1306 OLED face, hardware mute air-gap, and multimodal sensing.
            </p>
          </div>
        </div>

        {/* Global Hardware Mute & Standalone Mirror Link */}
        <div className="flex items-center gap-2">
          <a
            href="/aira.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold font-mono tracking-wider transition-all border border-[#00c8b4]/30 bg-[#00c8b4]/10 text-[#00ffee] hover:bg-[#00c8b4]/20"
            title="Open the standalone 3D Virtual Mirror dashboard in a new tab"
          >
            <span>STANDALONE MIRROR</span>
            <ExternalLink size={13} />
          </a>
          <button
            id="toggle-hardware-mute-btn"
            onClick={() => setHardwareMute(!hardwareMute)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold font-mono tracking-wider transition-all border shadow-sm ${
              hardwareMute
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.35)]'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
            title="Physical SPDT Switch breaks VCC to the microphone capsule"
          >
            {hardwareMute ? <MicOff size={15} /> : <Mic size={15} />}
            <span>AIR-GAP MUTE: {hardwareMute ? 'ENGAGED (SAFE)' : 'ARMED'}</span>
          </button>
        </div>
      </div>

      {/* Main Simulator Layout: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
        {/* Left Column: Authentic 3D Eilik-Style Robot Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseDown={handleStageMouseDown}
          onMouseUp={handleStageMouseUp}
          onMouseLeave={handleStageMouseUp}
          className="lg:col-span-6 flex flex-col items-center justify-center p-6 rounded-xl border border-[#c9cbbe]/15 bg-gradient-to-b from-[#131d1e]/80 to-[#0a1112]/90 relative overflow-hidden select-none cursor-grab active:cursor-grabbing"
          title="Drag or hover to rotate AIRA in 3D. Eyes follow cursor smoothly."
        >
          {/* Status Overlay HUD */}
          <div className="w-full flex items-center justify-between text-[11px] font-mono text-[#8f9b9c] mb-2 z-10 pointer-events-none">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${networkOnline ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'}`} />
              <span>LINK: {networkOnline ? 'ESP-NOW + WS' : 'OFFLINE (FALLBACK)'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>STATE:</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#00ffee] font-bold">
                {robotState}
              </span>
            </div>
          </div>

          {/* Dynamic Floating Speech Bubble (Requirement 4) */}
          <div className="relative z-10 my-2">
            <div className="px-4 py-1.5 rounded-full border border-[#00c8b4] bg-[#00c8b4]/10 text-xs font-mono font-bold text-[#00ffee] shadow-[0_0_15px_rgba(0,200,180,0.25)] flex items-center gap-2 animate-bounce">
              <span>{speechBubbleText}</span>
            </div>
          </div>

          {/* 3D Stage with Perspective (Requirement 1 & 2) */}
          <div
            className="relative w-72 h-80 flex flex-col items-center justify-center my-1"
            style={{ perspective: '1000px' }}
          >
            {/* Ambient Background Pulse */}
            <div className="absolute inset-0 bg-radial from-[#00c8b4]/15 to-transparent blur-2xl opacity-50 pointer-events-none" />

            {/* 3D Articulated Robot Root */}
            <div
              className="relative flex flex-col items-center transition-transform duration-75 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${rot3D.x + (isNodding ? servoTilt : 0)}deg) rotateY(${rot3D.y}deg)`,
              }}
            >
              {/* Eilik Round Egg Head */}
              <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
                {/* Left Teal Ear */}
                <div
                  className="absolute -left-3 top-16 w-6 h-11 rounded-full shadow-md z-10"
                  style={{
                    background: 'linear-gradient(135deg, #00d5c0 0%, #008477 100%)',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.4), inset 1px 1px 4px rgba(255,255,255,0.4)',
                  }}
                />

                {/* Right Teal Ear */}
                <div
                  className="absolute -right-3 top-16 w-6 h-11 rounded-full shadow-md z-10"
                  style={{
                    background: 'linear-gradient(135deg, #00d5c0 0%, #008477 100%)',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.4), inset 1px 1px 4px rgba(255,255,255,0.4)',
                  }}
                />

                {/* Egg-shaped Head Chassis */}
                <div
                  className="relative w-48 h-44 rounded-[50%_50%_46%_46%_/_54%_54%_46%_46%] shadow-2xl flex items-center justify-center p-3"
                  style={{
                    background: 'radial-gradient(ellipse at 32% 24%, #ffffff 0%, #edf7f5 32%, #cce9e4 62%, #9ecdc7 100%)',
                    boxShadow: '0 12px 28px rgba(0,0,0,0.55), inset -8px -10px 20px rgba(0,140,120,0.2), inset 5px 5px 14px rgba(255,255,255,0.4)',
                  }}
                >
                  {/* Teal/Turquoise Face Bezel */}
                  <div
                    className="w-40 h-34 rounded-[44%_44%_38%_38%_/_48%_48%_40%_40%] p-1 flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(145deg, #00d9c4 0%, #007d70 100%)',
                      boxShadow: '0 0 0 2px #00c8b4, 0 6px 18px rgba(0,150,130,0.5), inset 0 2px 6px rgba(0,0,0,0.4)',
                    }}
                  >
                    {/* Black OLED Screen with SSD1306 Aesthetics */}
                    <div
                      className="w-full h-full rounded-[36%_36%_30%_30%_/_40%_40%_32%_32%] bg-[#020906] relative overflow-hidden flex flex-col items-center justify-between p-2 font-mono"
                      style={{
                        border: '1px solid rgba(0,255,170,0.2)',
                        boxShadow: 'inset 0 0 24px rgba(0,220,150,0.08), inset 0 0 8px rgba(0,0,0,0.9)',
                      }}
                    >
                      {/* CRT Scanline Overlay */}
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.25)_2px,rgba(0,0,0,0.25)_3px)] pointer-events-none z-10 opacity-70" />

                      {/* Glowing Eyes that track cursor smoothly (Requirement 3) */}
                      <div className="w-full flex items-center justify-center gap-4 mt-1 z-10">
                        {/* Left Eye */}
                        <div className="w-11 h-9 rounded-full bg-[#00140c] border border-[#00ffaa]/25 flex items-center justify-center overflow-hidden shadow-inner">
                          <div
                            className="w-8 h-8 rounded-full relative transition-transform duration-75 ease-out"
                            style={{
                              background: 'radial-gradient(circle at 35% 32%, #00ffee 0%, #00cc99 30%, #009966 60%, #002d1f 85%)',
                              boxShadow: '0 0 10px rgba(0,255,180,0.85)',
                              transform: hardwareMute
                                ? 'scaleY(0.2) translateY(5px)'
                                : `translate(${mouseEyeOffset.x}px, ${mouseEyeOffset.y}px)`,
                            }}
                          >
                            <div className="absolute w-3.5 h-3.5 rounded-full bg-[#000a06] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute w-2 h-2 rounded-full bg-white top-1 left-1.5 shadow-[0_0_2px_#fff]" />
                            <div className="absolute w-1 h-1 rounded-full bg-white/70 bottom-1.5 right-1.5" />
                          </div>
                        </div>

                        {/* Right Eye */}
                        <div className="w-11 h-9 rounded-full bg-[#00140c] border border-[#00ffaa]/25 flex items-center justify-center overflow-hidden shadow-inner">
                          <div
                            className="w-8 h-8 rounded-full relative transition-transform duration-75 ease-out"
                            style={{
                              background: 'radial-gradient(circle at 35% 32%, #00ffee 0%, #00cc99 30%, #009966 60%, #002d1f 85%)',
                              boxShadow: '0 0 10px rgba(0,255,180,0.85)',
                              transform: hardwareMute
                                ? 'scaleY(0.2) translateY(5px)'
                                : `translate(${mouseEyeOffset.x}px, ${mouseEyeOffset.y}px)`,
                            }}
                          >
                            <div className="absolute w-3.5 h-3.5 rounded-full bg-[#000a06] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute w-2 h-2 rounded-full bg-white top-1 left-1.5 shadow-[0_0_2px_#fff]" />
                            <div className="absolute w-1 h-1 rounded-full bg-white/70 bottom-1.5 right-1.5" />
                          </div>
                        </div>
                      </div>

                      {/* SSD1306 Monospace Pixel Text + Blinking Cursor (Requirement 5) */}
                      <div className="w-full text-center z-10 pb-0.5">
                        <div className="text-[11px] font-black tracking-widest text-[#00ffee] drop-shadow-[0_0_6px_rgba(0,255,238,0.7)] uppercase flex items-center justify-center gap-1">
                          <span>{oledText}</span>
                          <span className="inline-block w-1.5 h-2.5 bg-[#00ff99] animate-pulse" />
                        </div>
                        <div className="text-[7.5px] text-[#00ff99]/70 leading-tight truncate px-1">
                          {debugLogEntries[debugLogIndex]}
                        </div>
                        <div className="text-[7px] text-[#8f9b9c] uppercase tracking-wider truncate">
                          {oledSubtext}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrow Teal Neck */}
              <div
                className="w-8 h-4 -mt-1 rounded-sm z-10 border-x border-[#00c8b4]/30"
                style={{
                  background: 'linear-gradient(to bottom, #00897b 0%, #005a4e 100%)',
                  boxShadow: '0 3px 6px rgba(0,0,0,0.5)',
                }}
              />

              {/* Wide Rounded Torso with Teal Lower Half */}
              <div
                className="relative w-52 h-34 -mt-1 rounded-[48%_48%_42%_42%_/_30%_30%_52%_52%] overflow-hidden shadow-2xl z-0"
                style={{
                  background: 'linear-gradient(155deg, #ffffff 0%, #e6f4f2 30%, #c4e4df 58%, #a0d0cb 100%)',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.6), inset -6px -8px 18px rgba(0,140,120,0.18), inset 4px 4px 12px rgba(255,255,255,0.4)',
                }}
              >
                {/* Arm bumps on sides */}
                <div className="absolute left-0 top-6 w-3 h-14 bg-gradient-to-b from-[#d2e7e5] to-[#9abfbc] rounded-r-lg" />
                <div className="absolute right-0 top-6 w-3 h-14 bg-gradient-to-b from-[#d2e7e5] to-[#9abfbc] rounded-l-lg" />

                {/* Teal lower half */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-16 rounded-[0_0_42%_42%_/_0_0_52%_52%] border-t border-[#4dd9cc]/40 flex flex-col items-center justify-center pt-2"
                  style={{
                    background: 'linear-gradient(to bottom, #00897b 0%, #006e5f 55%, #00443a 100%)',
                  }}
                >
                  {/* "AIRA" in italic on chest */}
                  <div className="text-white/90 italic font-bold tracking-[3px] text-xs drop-shadow">
                    AIRA
                  </div>
                  {/* Small dot below name */}
                  <div className="w-1.5 h-1.5 rounded-full bg-white/40 shadow-[0_0_6px_rgba(0,255,200,0.5)] mt-1" />
                </div>
              </div>

              {/* Base with 8-LED WS2812B Ring */}
              <div
                className="w-44 h-7 -mt-1 rounded-[0_0_50%_50%_/_0_0_80%_80%] flex items-center justify-center gap-2 shadow-2xl z-0"
                style={{
                  background: 'linear-gradient(to bottom, #005f52, #00362b)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.65)',
                }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${getLedRingColor()}`}
                  />
                ))}
              </div>

              {/* Ground Contact Shadow */}
              <div className="w-40 h-3 rounded-full bg-black/60 blur-[5px] mt-1" />
            </div>
          </div>

          <div className="text-[9px] font-mono text-[#00c8b4]/60 tracking-wider text-center mt-2 pointer-events-none">
            ⟵ DRAG IN 3D TO ROTATE · EYES TRACK CURSOR ⟶
          </div>

          {/* Direct Servo Controls & Nod Trigger */}
          <div className="w-full mt-3 pt-3 border-t border-[#c9cbbe]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#8f9b9c]">Pan:</span>
              <button
                onClick={() => setServoPan((p) => Math.max(-45, p - 15))}
                className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 font-mono text-xs border border-white/10"
              >
                ◀ -15°
              </button>
              <span className="font-mono text-[10px] w-7 text-center text-[#00ffee]">{servoPan}°</span>
              <button
                onClick={() => setServoPan((p) => Math.min(45, p + 15))}
                className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 font-mono text-xs border border-white/10"
              >
                +15° ▶
              </button>
              <button
                onClick={() => setServoPan(0)}
                className="px-1.5 py-0.5 rounded bg-white/5 hover:bg-white/10 font-mono text-[10px] border border-white/10"
              >
                CTR
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={triggerNod}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#00c8b4]/15 text-[#00ffee] border border-[#00c8b4]/30 hover:bg-[#00c8b4]/25 font-mono text-xs transition-colors"
              >
                <RotateCw size={12} className={isNodding ? 'animate-spin' : ''} />
                <span>↺ Nod Gesture</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Multimodal Physical Sliders & APS Grounding */}
        <div className="lg:col-span-6 space-y-4">
          {/* Quick Voice Command Triggers */}
          <div className="p-4 rounded-xl border border-[#c9cbbe]/15 bg-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00ffee] flex items-center gap-1.5">
                <Terminal size={14} />
                Test Multimodal Audio Commands
              </span>
              <span className="text-[10px] font-mono text-[#8f9b9c]">
                {hardwareMute ? 'Hardware Audio Gated' : 'I2S Stream Ready'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSimulateVoiceCommand('Turn on desk fan')}
                className="p-2.5 rounded-lg text-left bg-black/20 hover:bg-black/40 border border-white/10 text-xs transition-all hover:border-[#00c8b4]/50"
              >
                <div className="font-semibold text-[#f7f7f5]">&quot;Turn on the fan&quot;</div>
                <div className="text-[10px] text-[#8f9b9c]">Direct actuator command</div>
              </button>

              <button
                onClick={() => handleSimulateVoiceCommand("It's getting hot in here")}
                className="p-2.5 rounded-lg text-left bg-black/20 hover:bg-black/40 border border-white/10 text-xs transition-all hover:border-[#00c8b4]/50"
              >
                <div className="font-semibold text-[#f7f7f5]">&quot;It&apos;s getting hot&quot;</div>
                <div className="text-[10px] text-[#8f9b9c]">Context thermal query</div>
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[rgba(157,195,218,0.12)] bg-black/20 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Sliders size={16} className="text-[#69E6D1]" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#F3F7FA]">
                  Multimodal Workspace Perception
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#9DB2C1]">Sensors 1-6</span>
            </div>

            {/* VL53L0X Distance Slider */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#9DB2C1]">Proximity (VL53L1X ToF):</span>
                <span className="text-[#69E6D1] font-semibold">{proximityMm} mm ({(proximityMm / 1000).toFixed(2)} m)</span>
              </div>
              <input
                type="range"
                min="100"
                max="1800"
                step="50"
                value={proximityMm}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setProximityMm(val);
                  setDeskOccupied(val < 1200);
                }}
                className="w-full accent-[#69E6D1]"
              />
            </div>

            {/* Ambient Temperature (DHT22 / SHT40) Slider */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#9DB2C1]">Desk Temp (SHT40):</span>
                <span className={`font-semibold ${ambientTemp > 28 ? 'text-amber-400' : 'text-[#69E6D1]'}`}>
                  {ambientTemp.toFixed(1)} °C {ambientTemp > 28 ? '· Overheating Trigger' : ''}
                </span>
              </div>
              <input
                type="range"
                min="18"
                max="36"
                step="0.5"
                value={ambientTemp}
                onChange={(e) => setAmbientTemp(Number(e.target.value))}
                className="w-full accent-[#69E6D1]"
              />
            </div>

            {/* Focus Session Duration */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#9DB2C1]">Continuous Work Session:</span>
                <span className="text-[#69E6D1] font-semibold">{focusDurationMin} min {focusDurationMin >= 90 ? '· Fatigue Rule Triggered' : ''}</span>
              </div>
              <input
                type="range"
                min="10"
                max="180"
                step="10"
                value={focusDurationMin}
                onChange={(e) => setFocusDurationMin(Number(e.target.value))}
                className="w-full accent-[#69E6D1]"
              />
            </div>

            {/* Digital Workspace State (PC Agent bridge) */}
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-[#9DB2C1]">PC Workspace State:</span>
              <div className="flex items-center gap-1.5">
                {(['IDE', 'MEETING', 'BROWSER', 'LOCKED'] as const).map((app) => (
                  <button
                    key={app}
                    onClick={() => setPcApplication(app)}
                    className={`px-2 py-1 rounded text-[10px] font-mono transition-all border ${
                      pcApplication === app
                        ? 'bg-[#69E6D1] text-[#062018] font-bold border-[#69E6D1]'
                        : 'bg-white/5 text-[#9DB2C1] border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
            </div>

            {/* Cloud vs Offline Toggle */}
            <div className="flex items-center justify-between pt-2 text-xs font-mono border-t border-white/10">
              <span className="text-[#9DB2C1]">Cloud Link Status:</span>
              <button
                onClick={() => setNetworkOnline(!networkOnline)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-semibold ${
                  networkOnline
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                }`}
              >
                {networkOnline ? <Wifi size={13} /> : <WifiOff size={13} />}
                <span>{networkOnline ? 'ONLINE (HYBRID AI)' : 'OFFLINE (EDGE FALLBACK)'}</span>
              </button>
            </div>
          </div>

          {/* Real-time Assistance Priority Score (APS) Engine Meter */}
          <div className="p-4 rounded-xl border border-[rgba(157,195,218,0.12)] bg-gradient-to-r from-black/20 to-black/40">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Activity size={14} className="text-[#69E6D1]" />
                <span className="text-xs font-bold font-mono">Assistance Priority Score (APS)</span>
              </div>
              <span className="font-mono text-sm font-bold text-[#69E6D1]">{rawAps} / 100</span>
            </div>

            {/* Progress Bar with Threshold Markers */}
            <div className="relative w-full h-3 rounded-full bg-white/10 overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-500 ${
                  rawAps >= 70
                    ? 'bg-gradient-to-r from-amber-400 to-rose-400'
                    : rawAps >= 40
                    ? 'bg-gradient-to-r from-teal-400 to-cyan-400'
                    : 'bg-cyan-500/50'
                }`}
                style={{ width: `${rawAps}%` }}
              />
              {/* Threshold tick at 65 */}
              <div className="absolute top-0 bottom-0 left-[65%] w-0.5 bg-white/80" title="Intervention Threshold (65)" />
            </div>

            <div className="flex justify-between text-[10px] font-mono text-[#9DB2C1]">
              <span>0 (Silent Logging)</span>
              <span>35 (Subtle OLED)</span>
              <span className="text-amber-300 font-bold">65 (Proactive Chime)</span>
              <span>100 (Urgent Prompt)</span>
            </div>

            <div className="mt-2.5 p-2 rounded bg-white/5 text-[11px] font-mono text-[#F3F7FA] flex items-center justify-between">
              <span>Decision:</span>
              <span className="font-bold text-[#69E6D1]">
                {rawAps >= 65 && pcApplication !== 'MEETING'
                  ? 'PROACTIVE ASSIST: Suggest ventilation / posture break'
                  : pcApplication === 'MEETING'
                  ? 'SUPPRESSED: In active meeting. Silent OLED badge only.'
                  : rawAps >= 35
                  ? 'NON-INTRUSIVE: Update ambient display stats'
                  : 'IDLE: Normal continuous focus monitoring'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

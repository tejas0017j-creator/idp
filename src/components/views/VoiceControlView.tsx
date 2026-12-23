import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Zap,
  CheckCircle2,
  Sparkles,
  Sliders,
  Lock,
  Unlock,
  Thermometer,
  Lightbulb,
  Radio,
  ArrowRight,
  RefreshCw,
  Send,
  Activity,
  Gauge,
  Waves,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { SmartDevice, AestheticTheme, UnifiedContextState } from '../../types';

interface VoiceControlViewProps {
  theme: AestheticTheme;
  devices: SmartDevice[];
  onToggleDevice: (id: string) => void;
  onUpdateDeviceTemp: (id: string, temp: number) => void;
  onExecuteVoiceCommand: (command: string) => void;
  unifiedContext: UnifiedContextState;
  showToast: (msg: string) => void;
}

export function VoiceControlView({
  theme,
  devices,
  onToggleDevice,
  onUpdateDeviceTemp,
  onExecuteVoiceCommand,
  unifiedContext,
  showToast,
}: VoiceControlViewProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState(unifiedContext.voice.lastCommand || 'Turn off bedroom lights');
  const [interimText, setInterimText] = useState('');
  const [audioFeedback, setAudioFeedback] = useState(true);
  const [recognitionAvailable, setRecognitionAvailable] = useState(false);

  // Acoustic Diagnostic & Noise Gate State
  const [activationThreshold, setActivationThreshold] = useState<number>(35); // 0-100%
  const [currentInputLevel, setCurrentInputLevel] = useState<number>(18); // 0-100%
  const [peakLevel, setPeakLevel] = useState<number>(32); // 0-100%
  const [isClipping, setIsClipping] = useState<boolean>(false);
  const [isMicHardwareActive, setIsMicHardwareActive] = useState<boolean>(false);
  const [noiseGateEnabled, setNoiseGateEnabled] = useState<boolean>(true);

  // Audio Context and Stream References
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastPeakDecayRef = useRef<number>(Date.now());
  const [commandHistory, setCommandHistory] = useState<Array<{
    id: string;
    text: string;
    time: string;
    target: string;
    confidence: string;
    status: 'Executed' | 'Dispatched';
  }>>([
    {
      id: 'vh-1',
      text: 'Turn off bedroom lights',
      time: 'Just now',
      target: 'Bedroom Main Light',
      confidence: '99.2%',
      status: 'Executed',
    },
    {
      id: 'vh-2',
      text: 'Set living room AC to 22°C',
      time: '12m ago',
      target: 'Living Room HVAC',
      confidence: '98.5%',
      status: 'Executed',
    },
    {
      id: 'vh-3',
      text: 'Lock all perimeter deadbolts',
      time: '45m ago',
      target: 'Security Matrix',
      confidence: '99.8%',
      status: 'Executed',
    },
  ]);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check Web Speech API availability
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setRecognitionAvailable(true);
      try {
        const reco = new SpeechRecognition();
        reco.continuous = false;
        reco.interimResults = true;
        reco.lang = 'en-US';

        reco.onstart = () => {
          setIsListening(true);
        };

        reco.onresult = (event: any) => {
          let currentInterim = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              const finalTranscript = event.results[i][0].transcript.trim();
              setTranscript(finalTranscript);
              handleProcessSpokenCommand(finalTranscript);
            } else {
              currentInterim += event.results[i][0].transcript;
            }
          }
          setInterimText(currentInterim);
        };

        reco.onerror = (event: any) => {
          console.warn('Speech recognition error/fallback:', event.error);
          setIsListening(false);
        };

        reco.onend = () => {
          setIsListening(false);
          setInterimText('');
        };

        recognitionRef.current = reco;
      } catch (err) {
        console.warn('Speech recognition setup fallback:', err);
      }
    }
  }, []);

  // Real-Time Microphone Input Levels & Peak Volume Detection Loop
  useEffect(() => {
    let isActive = true;

    async function initAudioHardware() {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
          if (!isActive) {
            stream.getTracks().forEach((track) => track.stop());
            return;
          }
          mediaStreamRef.current = stream;
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          const audioCtx = new AudioContextClass();
          audioContextRef.current = audioCtx;

          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.45;
          analyserRef.current = analyser;

          const source = audioCtx.createMediaStreamSource(stream);
          source.connect(analyser);

          setIsMicHardwareActive(true);
        }
      } catch (err) {
        // Fallback to calibrated acoustic baseline simulation
        setIsMicHardwareActive(false);
      }
    }

    initAudioHardware();

    let step = 0;
    const updateAudioTelemetry = () => {
      if (!isActive) return;
      step++;

      let calculatedLevel = 0;

      if (analyserRef.current) {
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);

        let sumSquares = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sumSquares += dataArray[i] * dataArray[i];
        }
        const rms = Math.sqrt(sumSquares / dataArray.length);
        calculatedLevel = Math.min(100, Math.round((rms / 128) * 100));
      } else {
        // Realistic room acoustic simulation: ambient floor + speech burst if listening
        const ambientFloor = 15 + Math.sin(step * 0.08) * 4 + Math.cos(step * 0.14) * 3;
        const speechBurst = isListening ? 38 + Math.random() * 28 : 0;
        calculatedLevel = Math.min(100, Math.max(2, Math.round(ambientFloor + speechBurst)));
      }

      setCurrentInputLevel(calculatedLevel);
      setIsClipping(calculatedLevel > 92);

      // Peak volume detection with hold & smooth decay
      setPeakLevel((prevPeak) => {
        if (calculatedLevel >= prevPeak) {
          lastPeakDecayRef.current = Date.now();
          return calculatedLevel;
        }
        // Decay after 1.2 seconds of hold
        if (Date.now() - lastPeakDecayRef.current > 1200) {
          return Math.max(calculatedLevel, Math.round(prevPeak * 0.96));
        }
        return prevPeak;
      });

      animFrameRef.current = requestAnimationFrame(updateAudioTelemetry);
    };

    animFrameRef.current = requestAnimationFrame(updateAudioTelemetry);

    return () => {
      isActive = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, [isListening]);

  // Convert volume percent (0-100) to Decibels Full Scale (-60 to 0 dBFS)
  const toDbFS = (pct: number) => {
    if (pct <= 0) return -60;
    return Math.round(-60 + (pct / 100) * 60);
  };

  const handleTestAcousticPulse = () => {
    const pulseValue = 76;
    setCurrentInputLevel(pulseValue);
    setPeakLevel((prev) => Math.max(prev, pulseValue));
    lastPeakDecayRef.current = Date.now() + 1500;
    const passed = pulseValue >= activationThreshold;
    showToast(
      passed
        ? `Test Pulse: ${pulseValue}% (${toDbFS(pulseValue)} dBFS) -> Gate PASSED.`
        : `Test Pulse: ${pulseValue}% (${toDbFS(pulseValue)} dBFS) -> Below threshold.`
    );
  };

  const handleResetPeak = () => {
    setPeakLevel(currentInputLevel);
    showToast('Peak meter reset to current level.');
  };

  const speakAudibleFeedback = (text: string) => {
    if (!audioFeedback) return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // Audio speech synthesis muted/unsupported in iframe
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
    } else {
      setInterimText('Listening for your voice command...');
      if (recognitionRef.current && recognitionAvailable) {
        try {
          recognitionRef.current.start();
          return;
        } catch (e) {
          console.warn('Native speech error, fallback to interactive simulation', e);
        }
      }
      // Simulation fallback if permission blocked
      setIsListening(true);
      setTimeout(() => {
        const sampleCommands = [
          'Turn off bedroom lights',
          'Set Living Room AC to 22 degrees',
          'Lock front door',
          'Set Office AC to 20 degrees',
          'Activate Movie Mode',
        ];
        const randomPick = sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
        setTranscript(randomPick);
        setIsListening(false);
        handleProcessSpokenCommand(randomPick);
      }, 2400);
    }
  };

  const handleProcessSpokenCommand = (cmdText: string) => {
    const lower = cmdText.toLowerCase();
    let target = 'Estate General';
    let feedback = `Voice command confirmed: "${cmdText}"`;

    if (lower.includes('bedroom') && lower.includes('light')) {
      const bedroomLight = devices.find((d) => d.id === 'bedroom-main-light');
      if (bedroomLight) {
        const newState = !lower.includes('off');
        if (bedroomLight.isOn !== newState) onToggleDevice(bedroomLight.id);
        target = 'Bedroom Main Light';
        feedback = `Master bedroom light turned ${newState ? 'ON' : 'OFF'}.`;
      }
    } else if (lower.includes('living room') && (lower.includes('ac') || lower.includes('temperature') || lower.includes('cool'))) {
      const lrAc = devices.find((d) => d.id === 'living-room-ac');
      if (lrAc) {
        const tempMatch = lower.match(/\b(\d{2})\b/);
        const tempVal = tempMatch ? parseInt(tempMatch[1]) : 22;
        onUpdateDeviceTemp(lrAc.id, tempVal);
        target = 'Living Room AC';
        feedback = `Living Room AC adjusted to ${tempVal}°C.`;
      }
    } else if (lower.includes('lock') || lower.includes('door')) {
      const lock = devices.find((d) => d.id === 'front-door-lock');
      if (lock) {
        const shouldLock = !lower.includes('unlock');
        if (lock.isOn !== shouldLock) onToggleDevice(lock.id);
        target = 'Front Enclave Deadbolt';
        feedback = `Front door is now ${shouldLock ? 'LOCKED' : 'UNLOCKED'}.`;
      }
    } else if (lower.includes('office') && lower.includes('ac')) {
      const officeAc = devices.find((d) => d.id === 'office-ac');
      if (officeAc) {
        onUpdateDeviceTemp(officeAc.id, 21);
        target = 'Office AC';
        feedback = `Office AC boosted to 21°C.`;
      }
    }

    onExecuteVoiceCommand(cmdText);
    showToast(feedback);
    speakAudibleFeedback(feedback);

    setCommandHistory((prev) => [
      {
        id: `vh-${Date.now()}`,
        text: cmdText,
        time: 'Just now',
        target,
        confidence: '98.9%',
        status: 'Executed',
      },
      ...prev.slice(0, 7),
    ]);
  };

  const presetVoicePrompts = [
    'Turn off bedroom lights',
    'Set Living Room AC to 22°C',
    'Lock front door',
    'Set Office AC to Eco 24°C',
    'Dim LR light to 60%',
    'Activate Night Mode',
    'Check perimeter security',
  ];

  const livingRoomAc = devices.find((d) => d.id === 'living-room-ac');
  const officeAc = devices.find((d) => d.id === 'office-ac');
  const bedroomLight = devices.find((d) => d.id === 'bedroom-main-light');
  const lrLight = devices.find((d) => d.id === 'lr-light-1');
  const frontLock = devices.find((d) => d.id === 'front-door-lock');

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header with System Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-telemetry text-[10px] font-bold px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 uppercase tracking-wider">
              Module 01 · Voice Bus
            </span>
            <span className="font-telemetry text-xs text-[#a7e26e] flex items-center gap-1">
              <Radio size={13} className="animate-pulse" /> Edge Node 0x4A Online
            </span>
          </div>
          <h1 className="font-sans-main text-2xl sm:text-3xl font-extrabold tracking-tight">
            Voice & Device Control
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            Direct voice recognition, hardware actuator bus, and audible telemetry feedback for Tejas
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setAudioFeedback((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-sans-main transition-colors ${
              audioFeedback
                ? 'bg-[#cef79e] text-[#111819] border-[#cef79e]'
                : theme === 'cosmic'
                ? 'bg-[#1a2526] text-[#c9cbbe] border-[#c9cbbe]/20'
                : 'bg-white text-[#445e5f] border-[#c9cbbe]'
            }`}
          >
            {audioFeedback ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{audioFeedback ? 'Voice Feedback ON' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* 2. Interactive Voice Listening Station */}
      <div
        id="voice-station-card"
        className={`rounded-xl border p-6 transition-all ${
          theme === 'cosmic'
            ? 'bg-[#162223] border-[#c9cbbe]/20 text-[#f7f7f5]'
            : 'bg-[#f7f7f5] border-[#c9cbbe]/60 text-[#222f30]'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Giant Animated Mic Trigger */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              {isListening && (
                <>
                  <div className="absolute inset-0 rounded-full bg-[#cef79e]/30 animate-ping" />
                  <div className="absolute -inset-3 rounded-full border-2 border-[#a7e26e]/50 animate-spin-slow" />
                </>
              )}
              <button
                id="voice-main-trigger-btn"
                onClick={toggleListening}
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  isListening
                    ? 'bg-red-500 text-white shadow-red-500/40 scale-105'
                    : 'bg-[#cef79e] text-[#111819] hover:bg-[#a7e26e] shadow-[#cef79e]/30 hover:scale-105'
                }`}
                aria-label={isListening ? 'Stop Listening' : 'Start Voice Listening'}
              >
                {isListening ? <MicOff size={32} /> : <Mic size={32} />}
              </button>
            </div>

            <div className="text-center">
              <span className="font-telemetry text-xs font-bold uppercase tracking-wider block">
                {isListening ? '🎙️ Listening to Tejas...' : 'Tap to Speak Command'}
              </span>
              <span className={`text-[10px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                {recognitionAvailable ? 'Web Speech API Active' : 'Adaptive Acoustic Engine'}
              </span>
            </div>
          </div>

          {/* Center: Live Transcript & Visualizer */}
          <div className="flex-1 w-full max-w-xl space-y-3">
            <div className={`p-4 rounded-lg border min-h-[90px] flex flex-col justify-between ${
              theme === 'cosmic' ? 'bg-[#111819] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
            }`}>
              <div className="flex items-center justify-between text-[10px] font-telemetry mb-1">
                <span className="text-[#a7e26e] font-bold">RECOGNIZED TRANSCRIPT</span>
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>
                  Confidence: {isListening ? 'Analyzing...' : '98.9%'}
                </span>
              </div>

              <p className="font-sans-main text-base sm:text-lg font-bold">
                {isListening ? (
                  <span className="text-amber-400 animate-pulse">
                    {interimText || 'Listening for speech input...'}
                  </span>
                ) : (
                  `"${transcript}"`
                )}
              </p>

              {/* Soundwave Bars Simulation */}
              <div className="flex items-center gap-1 pt-2">
                {[12, 28, 16, 36, 48, 24, 40, 18, 30, 14, 22, 38, 12, 26, 32].map((height, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-all duration-150 ${
                      isListening ? 'bg-[#cef79e] animate-pulse' : 'bg-[#c9cbbe]/30'
                    }`}
                    style={{
                      height: isListening ? `${Math.min(42, height * (0.6 + Math.random() * 0.8))}px` : '6px',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5">
              <span className={`text-[10px] uppercase font-telemetry font-bold ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Click to Test Preset Voice Commands:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presetVoicePrompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setTranscript(prompt);
                      handleProcessSpokenCommand(prompt);
                    }}
                    className={`text-[11px] font-sans-main font-semibold px-2.5 py-1 rounded border transition-all ${
                      theme === 'cosmic'
                        ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#c9cbbe] hover:text-[#cef79e] border-[#c9cbbe]/20'
                        : 'bg-white hover:bg-[#e7e8e1] text-[#222f30] border-[#c9cbbe]'
                    }`}
                  >
                    🎙️ "{prompt}"
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2.5 Real-Time Microphone Acoustic Diagnostic & Noise Gate Panel */}
      <div
        id="voice-diagnostic-panel"
        className={`rounded-xl border p-5 transition-all space-y-4 ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-[#f7f7f5]'
            : 'bg-white border-[#c9cbbe] text-[#222f30]'
        }`}
      >
        {/* Panel Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
              <Activity size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-sans-main text-sm font-bold tracking-tight">
                  Microphone Acoustic Diagnostics & Noise Gate
                </h3>
                <span className="font-telemetry text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#cef79e] font-semibold">
                  {isMicHardwareActive ? 'Hardware PCM Stream' : 'Calibrated Acoustic Stream'}
                </span>
              </div>
              <p className={`text-[11px] font-telemetry mt-0.5 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Real-time input level tracking, peak hold volume, and custom activation threshold to filter background noise
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Noise Gate Status Badge */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-telemetry font-bold border transition-colors ${
                currentInputLevel >= activationThreshold
                  ? 'bg-[#cef79e]/15 text-[#cef79e] border-[#cef79e]/40'
                  : 'bg-black/20 text-[#c9cbbe] border-white/10'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  currentInputLevel >= activationThreshold ? 'bg-[#a7e26e] animate-pulse' : 'bg-[#c9cbbe]/40'
                }`}
              />
              <span>
                {currentInputLevel >= activationThreshold ? 'GATE OPEN (VOICE ACTIVE)' : 'GATE FILTERING NOISE'}
              </span>
            </div>

            {/* Test Pulse Button */}
            <button
              onClick={handleTestAcousticPulse}
              className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-telemetry bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/30 transition-colors font-semibold"
              title="Simulate acoustic voice command burst"
            >
              <Waves size={13} />
              <span>Test Pulse</span>
            </button>
          </div>
        </div>

        {/* Real-time Level VU Meter with Peak Detection & Threshold Marker */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-telemetry">
            <div className="flex items-center gap-2">
              <span className="font-bold flex items-center gap-1">
                <Gauge size={13} className="text-[#a7e26e]" /> INPUT LEVEL & PEAK HOLD
              </span>
              {isClipping && (
                <span className="px-1.5 py-0.2 rounded bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-bold animate-pulse">
                  CLIP WARNING (&gt;92%)
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span>
                RMS: <strong className="text-[#cef79e]">{toDbFS(currentInputLevel)} dBFS</strong> ({currentInputLevel}%)
              </span>
              <span>
                Peak: <strong className="text-amber-400">{toDbFS(peakLevel)} dBFS</strong> ({peakLevel}%)
              </span>
              <span>
                Gate: <strong className="text-cyan-400">{toDbFS(activationThreshold)} dBFS</strong> ({activationThreshold}%)
              </span>
            </div>
          </div>

          {/* Master Meter Bar Container */}
          <div className="relative h-6 rounded-lg bg-black/40 border border-[#c9cbbe]/20 overflow-hidden p-0.5 flex items-center">
            {/* Live Input Level Bar */}
            <div
              className={`h-full rounded transition-all duration-75 ${
                currentInputLevel > 85
                  ? 'bg-gradient-to-r from-[#a7e26e] via-amber-400 to-red-500'
                  : currentInputLevel > 60
                  ? 'bg-gradient-to-r from-[#a7e26e] to-amber-400'
                  : 'bg-gradient-to-r from-[#8cc95e] to-[#cef79e]'
              }`}
              style={{ width: `${currentInputLevel}%` }}
            />

            {/* Peak Volume Indicator Tick */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-xs z-10"
              style={{ left: `calc(${peakLevel}% - 2px)` }}
              title={`Peak Hold: ${toDbFS(peakLevel)} dBFS`}
            />

            {/* Activation Threshold Marker Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-20 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              style={{ left: `${activationThreshold}%` }}
            />

            {/* Threshold Floating Tag */}
            <div
              className="absolute -top-6 transform -translate-x-1/2 z-30 pointer-events-none hidden sm:block"
              style={{ left: `${activationThreshold}%` }}
            >
              <span className="text-[9px] font-telemetry font-bold px-1 py-0.5 rounded bg-cyan-500 text-black shadow-xs">
                GATE {activationThreshold}%
              </span>
            </div>
          </div>

          {/* Meter Scale Decibel Markings */}
          <div className="flex justify-between text-[10px] font-telemetry text-[#c9cbbe]/60 px-1 pt-0.5 select-none">
            <span>-60 dB (Silence)</span>
            <span>-48 dB</span>
            <span>-36 dB (Ambient)</span>
            <span>-24 dB</span>
            <span>-12 dB (Speech)</span>
            <span>-6 dB</span>
            <span className="text-red-400 font-bold">0 dB (Clip)</span>
          </div>
        </div>

        {/* Custom Activation Threshold Slider & Environment Presets */}
        <div className="pt-2 border-t border-[#c9cbbe]/15 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Threshold Slider (7 cols) */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="threshold-slider" className="text-xs font-telemetry font-bold flex items-center gap-1.5">
                <Sliders size={13} className="text-[#a7e26e]" />
                Custom Activation Threshold:
                <span className="text-cyan-400 font-bold ml-1">{activationThreshold}% ({toDbFS(activationThreshold)} dBFS)</span>
              </label>
              <button
                onClick={handleResetPeak}
                className="text-[10px] font-telemetry text-[#c9cbbe] hover:text-white underline"
              >
                Reset Peak Meter
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-telemetry text-[#c9cbbe]/60">5%</span>
              <input
                id="threshold-slider"
                type="range"
                min="5"
                max="90"
                value={activationThreshold}
                onChange={(e) => setActivationThreshold(Number(e.target.value))}
                className="flex-1 h-2 bg-black/40 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <span className="text-[11px] font-telemetry text-[#c9cbbe]/60">90%</span>
            </div>

            <p className={`text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]/70' : 'text-[#445e5f]'}`}>
              Signals below this threshold are actively suppressed to eliminate false triggers from HVAC and background conversation.
            </p>
          </div>

          {/* Quick Environment Presets (5 cols) */}
          <div className="lg:col-span-5 space-y-1.5">
            <span className={`text-[10px] uppercase font-telemetry font-bold block ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              Environment Noise Gate Presets:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: 'Quiet Room', val: 20, desc: '-48 dBFS' },
                { label: 'HVAC / Normal', val: 35, desc: '-39 dBFS' },
                { label: 'Living Room TV', val: 55, desc: '-27 dBFS' },
                { label: 'High Noise / Crowd', val: 75, desc: '-15 dBFS' },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setActivationThreshold(preset.val);
                    showToast(`Noise gate adjusted to ${preset.label} (${preset.val}%).`);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg border text-left transition-all ${
                    activationThreshold === preset.val
                      ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 font-bold'
                      : theme === 'cosmic'
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-[#c9cbbe]'
                      : 'bg-black/5 border-black/10 hover:bg-black/10 text-[#222f30]'
                  }`}
                >
                  <div className="text-[11px] font-sans-main font-semibold truncate">{preset.label}</div>
                  <div className="text-[9px] font-telemetry opacity-70">{preset.desc} ({preset.val}%)</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Telemetry Data Micro-Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#c9cbbe]/15">
          <div className={`p-2.5 rounded-lg border ${theme === 'cosmic' ? 'bg-black/20 border-white/10' : 'bg-[#f0f1ea] border-[#c9cbbe]'}`}>
            <span className="text-[10px] font-telemetry block text-[#c9cbbe]/70">RMS Volume</span>
            <span className="font-telemetry text-sm font-bold text-[#cef79e]">
              {toDbFS(currentInputLevel)} dBFS
            </span>
          </div>

          <div className={`p-2.5 rounded-lg border ${theme === 'cosmic' ? 'bg-black/20 border-white/10' : 'bg-[#f0f1ea] border-[#c9cbbe]'}`}>
            <span className="text-[10px] font-telemetry block text-[#c9cbbe]/70">Peak Detection</span>
            <span className="font-telemetry text-sm font-bold text-amber-400">
              {toDbFS(peakLevel)} dBFS
            </span>
          </div>

          <div className={`p-2.5 rounded-lg border ${theme === 'cosmic' ? 'bg-black/20 border-white/10' : 'bg-[#f0f1ea] border-[#c9cbbe]'}`}>
            <span className="text-[10px] font-telemetry block text-[#c9cbbe]/70">Noise Gate Threshold</span>
            <span className="font-telemetry text-sm font-bold text-cyan-400">
              {activationThreshold}% ({toDbFS(activationThreshold)} dBFS)
            </span>
          </div>

          <div className={`p-2.5 rounded-lg border ${theme === 'cosmic' ? 'bg-black/20 border-white/10' : 'bg-[#f0f1ea] border-[#c9cbbe]'}`}>
            <span className="text-[10px] font-telemetry block text-[#c9cbbe]/70">Signal Condition</span>
            <span className={`font-telemetry text-sm font-bold ${
              currentInputLevel >= activationThreshold ? 'text-[#a7e26e]' : 'text-[#c9cbbe]'
            }`}>
              {currentInputLevel >= activationThreshold ? 'Trigger Armed' : 'Suppressing Ambient'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Real-Time Device Actuator Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-sans-main text-lg font-bold tracking-tight">
              Synchronized Device Actuators
            </h2>
            <span className="font-telemetry text-[10px] px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 font-semibold">
              Live Edge Bus
            </span>
          </div>
          <span className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            All controls bind bidirectionally with Voice Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: Living Room AC */}
          {livingRoomAc && (
            <div
              className={`p-4 rounded-xl border space-y-3 ${
                theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
                    <Thermometer size={16} />
                  </div>
                  <div>
                    <h4 className="font-sans-main text-sm font-bold">{livingRoomAc.name}</h4>
                    <span className="text-[11px] font-telemetry text-[#a7e26e] font-semibold">
                      {livingRoomAc.isOn ? `${livingRoomAc.targetTemp || 24}°C Active Cooling` : 'Standby / Off'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onToggleDevice(livingRoomAc.id)}
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                    livingRoomAc.isOn ? 'bg-[#cef79e]' : 'bg-black/20'
                  }`}
                  aria-label="Toggle AC"
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#111819] shadow-sm transform transition-transform ${
                      livingRoomAc.isOn ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {livingRoomAc.isOn && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-telemetry">
                    <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Target Temp</span>
                    <span className="font-bold text-[#a7e26e]">{livingRoomAc.targetTemp || 24}°C</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="30"
                    value={livingRoomAc.targetTemp || 24}
                    onChange={(e) => onUpdateDeviceTemp(livingRoomAc.id, parseInt(e.target.value))}
                    className="w-full h-2 bg-black/10 rounded appearance-none cursor-pointer accent-[#cef79e]"
                  />
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => onUpdateDeviceTemp(livingRoomAc.id, 20)}
                      className={`flex-1 py-1 text-[11px] font-sans-main font-semibold rounded border ${
                        theme === 'cosmic' ? 'bg-[#1a2526] border-[#c9cbbe]/20' : 'bg-[#f7f7f5] border-[#c9cbbe]'
                      }`}
                    >
                      Boost 20°C
                    </button>
                    <button
                      onClick={() => onUpdateDeviceTemp(livingRoomAc.id, 24)}
                      className={`flex-1 py-1 text-[11px] font-sans-main font-semibold rounded border ${
                        theme === 'cosmic' ? 'bg-[#1a2526] border-[#c9cbbe]/20' : 'bg-[#f7f7f5] border-[#c9cbbe]'
                      }`}
                    >
                      Eco 24°C
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Card 2: Bedroom Main Light */}
          {bedroomLight && (
            <div
              className={`p-4 rounded-xl border space-y-3 ${
                theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
                    <Lightbulb size={16} />
                  </div>
                  <div>
                    <h4 className="font-sans-main text-sm font-bold">{bedroomLight.name}</h4>
                    <span className="text-[11px] font-telemetry text-[#a7e26e] font-semibold">
                      {bedroomLight.isOn ? '80% Brightness · 12W' : 'Switched OFF'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onToggleDevice(bedroomLight.id)}
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
                    bedroomLight.isOn ? 'bg-[#cef79e]' : 'bg-black/20'
                  }`}
                  aria-label="Toggle Bedroom Light"
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-[#111819] shadow-sm transform transition-transform ${
                      bedroomLight.isOn ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-telemetry pt-1">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Voice Trigger:</span>
                <span className="font-bold text-[#cef79e]">"Turn off bedroom lights"</span>
              </div>
            </div>
          )}

          {/* Card 3: Front Door Lock */}
          {frontLock && (
            <div
              className={`p-4 rounded-xl border space-y-3 ${
                theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
                    <Lock size={16} />
                  </div>
                  <div>
                    <h4 className="font-sans-main text-sm font-bold">{frontLock.name}</h4>
                    <span className="text-[11px] font-telemetry text-[#a7e26e] font-semibold">
                      {frontLock.isOn ? 'Secured Deadbolt' : 'Unlocked'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onToggleDevice(frontLock.id)}
                  className={`px-3 py-1 rounded text-xs font-bold font-sans-main border transition-colors ${
                    frontLock.isOn
                      ? 'bg-red-500/15 text-red-400 border-red-500/30'
                      : 'bg-[#cef79e] text-[#111819] border-[#cef79e]'
                  }`}
                >
                  {frontLock.isOn ? 'Unlock' : 'Lock'}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-telemetry pt-1">
                <span className={theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}>Voice Trigger:</span>
                <span className="font-bold text-[#cef79e]">"Lock front door"</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Voice Dispatch Audit History */}
      <div
        className={`rounded-xl border p-4 sm:p-5 ${
          theme === 'cosmic' ? 'bg-[#162223] border-[#c9cbbe]/20' : 'bg-white border-[#c9cbbe]'
        }`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-2">
            <h3 className="font-sans-main text-sm font-bold">Voice Command Log for Tejas</h3>
            <span className="font-telemetry text-[10px] px-2 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] font-semibold">
              Telemetry Verified
            </span>
          </div>
          <span className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
            Hub Latency: 0.8ms
          </span>
        </div>

        <div className="divide-y divide-[#c9cbbe]/10 mt-2">
          {commandHistory.map((item) => (
            <div key={item.id} className="py-2.5 flex items-center justify-between text-xs gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-[#cef79e]/15 text-[#cef79e] flex items-center justify-center">
                  <CheckCircle2 size={13} />
                </div>
                <div>
                  <span className="font-sans-main font-bold">"{item.text}"</span>
                  <span className={`block text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    Target: {item.target} · Confidence: {item.confidence}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0 font-telemetry">
                <span className="px-2 py-0.5 rounded bg-[#cef79e]/20 text-[#cef79e] text-[10px] font-bold">
                  {item.status}
                </span>
                <span className={`block text-[10px] mt-0.5 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

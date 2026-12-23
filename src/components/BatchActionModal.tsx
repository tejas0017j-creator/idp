import { useState } from 'react';
import {
  SlidersHorizontal,
  Lightbulb,
  Thermometer,
  Lock,
  Zap,
  Power,
  Check,
  X,
} from 'lucide-react';

interface BatchActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTurnOffAllLights: () => void;
  onLockAllDoors: () => void;
  onSetAllAcEco: () => void;
}

export function BatchActionModal({
  isOpen,
  onClose,
  onTurnOffAllLights,
  onLockAllDoors,
  onSetAllAcEco,
}: BatchActionModalProps) {
  const [executedAction, setExecutedAction] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExecute = (actionName: string, fn: () => void) => {
    fn();
    setExecutedAction(actionName);
    setTimeout(() => {
      setExecutedAction(null);
      onClose();
    }, 900);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-[#0b0e17] border border-white/20 p-6 space-y-5 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-cyan-400" />
            <h3 className="font-space text-lg font-bold text-white">Batch Estate Controls</h3>
          </div>
          <button onClick={onClose} className="text-[#859398] hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 font-sans">
          {/* Action 1: Turn off all lights */}
          <button
            onClick={() => handleExecute('lights', onTurnOffAllLights)}
            className="w-full p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between text-left transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center">
                <Lightbulb size={18} />
              </div>
              <div>
                <h4 className="font-space text-sm font-semibold text-white group-hover:text-amber-300">
                  Turn Off All Lights
                </h4>
                <p className="text-xs text-[#859398]">Extinguish all 8 lighting arrays</p>
              </div>
            </div>
            {executedAction === 'lights' ? (
              <span className="text-[#00ff88] text-xs font-telemetry flex items-center gap-1">
                <Check size={14} /> Done
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-space text-white">
                Execute
              </span>
            )}
          </button>

          {/* Action 2: Lock all perimeter doors */}
          <button
            onClick={() => handleExecute('lock', onLockAllDoors)}
            className="w-full p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between text-left transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-[#00ff88] flex items-center justify-center">
                <Lock size={18} />
              </div>
              <div>
                <h4 className="font-space text-sm font-semibold text-white group-hover:text-[#00ff88]">
                  Lock All Exterior Doors
                </h4>
                <p className="text-xs text-[#859398]">Front deadbolt, patio, and garage roller</p>
              </div>
            </div>
            {executedAction === 'lock' ? (
              <span className="text-[#00ff88] text-xs font-telemetry flex items-center gap-1">
                <Check size={14} /> Locked
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-space text-white">
                Execute
              </span>
            )}
          </button>

          {/* Action 3: Set all AC to 24°C Eco */}
          <button
            onClick={() => handleExecute('ac', onSetAllAcEco)}
            className="w-full p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between text-left transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center">
                <Thermometer size={18} />
              </div>
              <div>
                <h4 className="font-space text-sm font-semibold text-white group-hover:text-cyan-300">
                  Set Climate to Eco (24°C)
                </h4>
                <p className="text-xs text-[#859398]">Standardize across all 4 zones</p>
              </div>
            </div>
            {executedAction === 'ac' ? (
              <span className="text-[#00ff88] text-xs font-telemetry flex items-center gap-1">
                <Check size={14} /> Harmonized
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-space text-white">
                Execute
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

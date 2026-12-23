import { useState } from 'react';
import {
  Plus,
  Wifi,
  Radio,
  Bluetooth,
  QrCode,
  Check,
  X,
  Cpu,
  Loader2,
} from 'lucide-react';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeviceAdded: (device: any) => void;
}

export function AddDeviceModal({ isOpen, onClose, onDeviceAdded }: AddDeviceModalProps) {
  const [step, setStep] = useState<'select' | 'scanning' | 'details' | 'success'>('select');
  const [protocol, setProtocol] = useState<'matter' | 'zigbee' | 'wifi' | 'ble'>('matter');
  const [deviceName, setDeviceName] = useState('Smart Dimmer Module');
  const [room, setRoom] = useState('Living Room');

  if (!isOpen) return null;

  const handleStartPairing = (proto: 'matter' | 'zigbee' | 'wifi' | 'ble') => {
    setProtocol(proto);
    setStep('scanning');
    setTimeout(() => {
      setStep('details');
    }, 1500);
  };

  const handleSaveDevice = () => {
    onDeviceAdded({
      id: `dev-${Date.now()}`,
      name: deviceName,
      room,
      category: 'lights',
      protocol: `${protocol.toUpperCase()} • Direct`,
      isOn: true,
      powerWatts: 15,
      statusText: 'Connected & Calibrated',
      status: 'online',
    });
    setStep('success');
    setTimeout(() => {
      onClose();
      setStep('select');
    }, 1200);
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
            <Cpu size={18} className="text-cyan-400" />
            <h3 className="font-space text-lg font-bold text-white">Add Smart Endpoint</h3>
          </div>
          <button onClick={onClose} className="text-[#859398] hover:text-white">
            <X size={18} />
          </button>
        </div>

        {step === 'select' && (
          <div className="space-y-3">
            <p className="text-xs text-[#859398]">
              Select discovery protocol to commission new hardware node:
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => handleStartPairing('matter')}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400 text-left transition-all group"
              >
                <QrCode size={20} className="text-cyan-400 mb-2" />
                <h4 className="font-space text-xs font-bold text-white group-hover:text-cyan-300">
                  Matter / Thread
                </h4>
                <p className="text-[10px] text-[#859398]">Scan QR code or numeric code</p>
              </button>

              <button
                onClick={() => handleStartPairing('zigbee')}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400 text-left transition-all group"
              >
                <Radio size={20} className="text-amber-400 mb-2" />
                <h4 className="font-space text-xs font-bold text-white group-hover:text-cyan-300">
                  Zigbee 3.0
                </h4>
                <p className="text-[10px] text-[#859398]">Pair through coordinator hub</p>
              </button>

              <button
                onClick={() => handleStartPairing('wifi')}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400 text-left transition-all group"
              >
                <Wifi size={20} className="text-[#00ff88] mb-2" />
                <h4 className="font-space text-xs font-bold text-white group-hover:text-cyan-300">
                  WiFi 2.4/5GHz
                </h4>
                <p className="text-[10px] text-[#859398]">Local subnet broadcast</p>
              </button>

              <button
                onClick={() => handleStartPairing('ble')}
                className="p-4 rounded-2xl bg-white/[0.04] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400 text-left transition-all group"
              >
                <Bluetooth size={20} className="text-purple-400 mb-2" />
                <h4 className="font-space text-xs font-bold text-white group-hover:text-cyan-300">
                  BLE Mesh 5.3
                </h4>
                <p className="text-[10px] text-[#859398]">Proximity beacon sync</p>
              </button>
            </div>
          </div>
        )}

        {step === 'scanning' && (
          <div className="py-10 flex flex-col items-center justify-center text-center space-y-3">
            <Loader2 size={36} className="text-cyan-400 animate-spin" />
            <h4 className="font-space text-base font-bold text-white">
              Broadcasting {protocol.toUpperCase()} Discovery Beacon...
            </h4>
            <p className="text-xs text-[#859398]">
              Ensure your endpoint is powered on and in pairing mode.
            </p>
          </div>
        )}

        {step === 'details' && (
          <div className="space-y-4 text-xs font-sans">
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center gap-2 text-[#00ff88]">
              <Check size={16} />
              <span>Discovered 1 new {protocol.toUpperCase()} node!</span>
            </div>

            <div className="space-y-1">
              <label className="text-[#859398] font-space text-[11px] block">DEVICE NAME</label>
              <input
                type="text"
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[#859398] font-space text-[11px] block">ASSIGN ROOM</label>
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-white outline-none focus:border-cyan-400"
              >
                <option value="Living Room">Living Room</option>
                <option value="Master Suite">Master Suite</option>
                <option value="Study / Office">Study / Office</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Balcony">Balcony</option>
                <option value="Garage">Garage</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setStep('select')}
                className="px-4 py-2 rounded-xl bg-white/10 text-white font-space"
              >
                Back
              </button>
              <button
                onClick={handleSaveDevice}
                className="px-4 py-2 rounded-xl bg-[#00d4ff] hover:bg-[#3cd7ff] text-[#003642] font-space font-bold"
              >
                Pair & Save
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-[#00ff88] flex items-center justify-center mb-1">
              <Check size={24} />
            </div>
            <h4 className="font-space text-lg font-bold text-white">Endpoint Commissioned!</h4>
            <p className="text-xs text-[#859398]">Synchronized with local MQTT bus.</p>
          </div>
        )}
      </div>
    </div>
  );
}

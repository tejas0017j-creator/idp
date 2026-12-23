import { useState } from 'react';
import {
  ShieldAlert,
  Key,
  RefreshCw,
  Cpu,
  Lock,
  Smartphone,
  Laptop,
  Tv,
  Watch,
  CheckCircle2,
  AlertTriangle,
  Download,
  Terminal,
  Shield,
  Fingerprint,
} from 'lucide-react';
import {
  EdgeMeshProtocol,
  AuthenticatedSession,
  AestheticTheme,
} from '../../types';
import { HOTLINKED_ASSETS } from '../../data/initialData';

interface SettingsViewProps {
  theme: AestheticTheme;
  protocols: EdgeMeshProtocol[];
  sessions: AuthenticatedSession[];
  onToggleProtocol: (id: string) => void;
  onRevokeSession: (id: string) => void;
}

export function SettingsView({
  theme,
  protocols,
  sessions,
  onToggleProtocol,
  onRevokeSession,
}: SettingsViewProps) {
  const [tokenKey, setTokenKey] = useState('HEX_VAULT_77');
  const [isRefreshingKey, setIsRefreshingKey] = useState(false);
  const [committedSuccess, setCommittedSuccess] = useState(false);

  const handleForceKeyRefresh = () => {
    setIsRefreshingKey(true);
    setTimeout(() => {
      const hex = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase();
      setTokenKey(`HEX_VAULT_${hex.slice(0, 4)}`);
      setIsRefreshingKey(false);
    }, 600);
  };

  const handleCommitState = () => {
    setCommittedSuccess(true);
    setTimeout(() => setCommittedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-16 font-sans">
      {/* 1. TOP SYSTEM IDENTIFICATION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
            <h1 className="font-space text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Operator Identity & System Hub
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-telemetry text-[#859398]">
            <span className="text-cyan-400">ROLE: MASTER ADMINISTRATOR</span>
            <span>//</span>
            <span>SECURITY LEVEL: L4_MAX</span>
            <span>//</span>
            <span className="text-[#00ff88]">MESH VERIFIED 0.24ms RTT</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCommitState}
            className={`px-3.5 py-1.5 rounded-xl font-space text-xs font-bold transition-all ${
              committedSuccess
                ? 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/30'
                : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.08]'
            }`}
          >
            {committedSuccess ? 'State Committed' : 'Commit System State'}
          </button>
        </div>
      </div>

      {/* 2. OPERATOR DOSSIER & CRYPTOGRAPHIC TOKEN ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Tejas Kumar Dossier */}
        <div className="lg:col-span-7 rounded-3xl p-5 sm:p-6 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="relative">
              <img
                src={HOTLINKED_ASSETS.adminPhoto}
                alt="Tejas Kumar Master Administrator"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-2 ring-cyan-400/40 shadow-xl"
              />
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-telemetry text-[#00ff88] border border-[#00ff88]/30">
                ACTIVE
              </span>
            </div>

            <div className="flex-1 text-center sm:text-left space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="font-space text-xl font-bold text-white">Tejas Kumar</h2>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 font-telemetry text-[11px] font-bold border border-cyan-500/30">
                  L4_MAX
                </span>
              </div>
              <p className="text-xs font-telemetry text-[#859398]">
                ID: OPERATOR_CORE_TEJAS_007 // ENCLAVE_ALPHA
              </p>

              <div className="pt-2 grid grid-cols-2 gap-2 text-xs font-telemetry text-[#bbc9cf]">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-[10px] text-[#859398] block">HARDWARE 2FA</span>
                  <span className="text-white font-medium flex items-center gap-1 mt-0.5">
                    <Key size={12} className="text-amber-400" /> YubiKey 5C FIDO2
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-[10px] text-[#859398] block">BIOMETRIC VAULT</span>
                  <span className="text-[#00ff88] font-medium flex items-center gap-1 mt-0.5">
                    <Fingerprint size={12} /> Ultrasonic Validated
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] text-xs font-telemetry text-[#859398] flex items-center justify-between">
            <span>PUBLIC ED25519 HASH:</span>
            <span className="text-cyan-300 font-mono text-[11px] truncate max-w-[260px]">
              SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
            </span>
          </div>
        </div>

        {/* Right: Cryptographic Neural Key Box */}
        <div className="lg:col-span-5 rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#121927] to-[#0a0d16] border border-cyan-500/30 shadow-[0_0_24px_rgba(0,212,255,0.1)] flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-telemetry text-[11px] text-cyan-400 uppercase tracking-widest">
                Cryptographic Key Token
              </span>
              <span className="font-telemetry text-[11px] text-[#859398]">Cycle: 12m left</span>
            </div>

            <div className="flex items-center gap-3 my-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Key size={22} className={isRefreshingKey ? 'animate-spin' : ''} />
              </div>
              <div>
                <span className="font-mono text-2xl font-bold text-white tracking-wider">
                  {tokenKey}
                </span>
                <p className="text-[10px] font-telemetry text-[#859398]">AES-256-GCM Session Master</p>
              </div>
            </div>

            <p className="text-xs text-[#bbc9cf] leading-relaxed">
              Token regulates dynamic cryptographic sessions across 27 edge devices and local MQTT enclaves.
            </p>
          </div>

          <button
            onClick={handleForceKeyRefresh}
            disabled={isRefreshingKey}
            className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-space text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-cyan-500/30"
          >
            <RefreshCw size={14} className={isRefreshingKey ? 'animate-spin' : ''} />
            <span>{isRefreshingKey ? 'Rotating Tokens...' : 'Force Key Refresh'}</span>
          </button>
        </div>
      </div>

      {/* 3. FOUR TELEMETRY STATUS STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
          <span className="text-[11px] font-telemetry text-[#859398] block">AUTHORIZED NODES</span>
          <span className="font-space text-2xl font-bold text-white mt-1 block">08 Nodes</span>
          <span className="text-[10px] font-telemetry text-[#00ff88] mt-1 block">Zero unauthorized</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
          <span className="text-[11px] font-telemetry text-[#859398] block">SECURITY ENCLAVES</span>
          <span className="font-space text-2xl font-bold text-white mt-1 block">03 Active</span>
          <span className="text-[10px] font-telemetry text-cyan-400 mt-1 block">Hardware isolated</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
          <span className="text-[11px] font-telemetry text-[#859398] block">TELEMETRY UPTIME</span>
          <span className="font-space text-2xl font-bold text-white mt-1 block">99.98%</span>
          <span className="text-[10px] font-telemetry text-[#bbc9cf] mt-1 block">Last 90 days</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#0b0e17] border border-white/[0.08]">
          <span className="text-[11px] font-telemetry text-[#859398] block">ACTIVE SESSIONS</span>
          <span className="font-space text-2xl font-bold text-white mt-1 block">{sessions.length} Devices</span>
          <span className="text-[10px] font-telemetry text-[#00ff88] mt-1 block">All TLS 1.3 pinned</span>
        </div>
      </div>

      {/* 4. EDGE MESH SECURITY PROTOCOLS */}
      <div className="rounded-3xl p-5 sm:p-6 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-cyan-400" />
            <h3 className="font-space text-base font-bold text-white uppercase tracking-wider">
              Edge Mesh Security Protocols
            </h3>
          </div>
          <span className="font-telemetry text-xs text-[#859398]">Hardware Enforced</span>
        </div>

        <div className="divide-y divide-white/[0.05]">
          {protocols.map((proto) => (
            <div
              key={proto.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <h4 className="font-space text-xs font-bold text-white tracking-wide">
                    {proto.title}
                  </h4>
                </div>
                <p className="text-xs text-[#859398] leading-relaxed">
                  {proto.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {proto.meta.map((m, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-telemetry px-2 py-0.5 rounded bg-white/[0.04] text-[#bbc9cf]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Toggle switch */}
              <button
                onClick={() => onToggleProtocol(proto.id)}
                className={`shrink-0 w-11 h-6 rounded-full p-0.5 transition-colors self-start sm:self-auto ${
                  proto.enabled ? 'bg-[#00d4ff]' : 'bg-white/20'
                }`}
                aria-label={`Toggle ${proto.title}`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                    proto.enabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 5. AUTHENTICATED NODES & SESSION LEDGER */}
      <div className="rounded-3xl p-5 sm:p-6 bg-[#0b0e17] border border-white/[0.08] shadow-md space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Cpu size={18} className="text-cyan-400" />
            <h3 className="font-space text-base font-bold text-white uppercase tracking-wider">
              Authenticated Nodes & Session Ledger
            </h3>
          </div>
          <span className="font-telemetry text-xs text-[#859398]">{sessions.length} Authorized</span>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs font-telemetry">
            <thead>
              <tr className="border-b border-white/[0.06] text-[#859398] pb-2">
                <th className="py-2.5 font-medium">NODE / DEVICE</th>
                <th className="py-2.5 font-medium">NETWORK CARRIER</th>
                <th className="py-2.5 font-medium">ENCRYPTION SUITE</th>
                <th className="py-2.5 font-medium">LAST HANDSHAKE</th>
                <th className="py-2.5 font-medium text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {sessions.map((sess) => (
                <tr key={sess.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-3 text-white font-medium">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-cyan-400">
                        {sess.icon}
                      </span>
                      <span>{sess.deviceName}</span>
                      {sess.isCurrentNode && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">
                          THIS DEVICE
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 text-[#bbc9cf]">{sess.network}</td>
                  <td className="py-3 text-[#859398]">{sess.encryption}</td>
                  <td className="py-3 text-[#00ff88]">{sess.lastHandshake}</td>
                  <td className="py-3 text-right">
                    {!sess.isCurrentNode ? (
                      <button
                        onClick={() => onRevokeSession(sess.id)}
                        className="text-red-400 hover:text-red-300 text-[11px] underline"
                      >
                        Revoke
                      </button>
                    ) : (
                      <span className="text-[#859398] text-[11px]">Primary Master</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

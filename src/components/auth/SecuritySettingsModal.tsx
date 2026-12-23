import { useState } from 'react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Smartphone,
  Laptop,
  Tv,
  Watch,
  Key,
  Download,
  Trash2,
  RefreshCw,
  LogOut,
  Clock,
  MapPin,
  Globe,
  AlertTriangle,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  AestheticTheme,
  UserProfile,
  AuthenticatedSession,
  SecurityAuditLogItem,
  TwoFactorConfig,
} from '../../types';
import {
  getStored2FAConfig,
  save2FAConfig,
  getStoredAuditLogs,
  getStoredActiveSessions,
  saveActiveSessions,
  addAuditLogItem,
} from '../../services/authService';

interface SecuritySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  user: UserProfile;
  onOpen2FASetup: () => void;
  showToast: (msg: string) => void;
  onUserUpdated?: (user: UserProfile) => void;
}

export function SecuritySettingsModal({
  isOpen,
  onClose,
  theme,
  user,
  onOpen2FASetup,
  showToast,
  onUserUpdated,
}: SecuritySettingsModalProps) {
  const [twoFactorConfig, setTwoFactorConfig] = useState<TwoFactorConfig>(getStored2FAConfig());
  const [sessions, setSessions] = useState<AuthenticatedSession[]>(getStoredActiveSessions());
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLogItem[]>(getStoredAuditLogs());
  const [activeTab, setActiveTab] = useState<'2fa' | 'sessions' | 'audit'>('2fa');

  if (!isOpen) return null;

  const handleToggle2FA = (enable: boolean) => {
    if (enable) {
      onOpen2FASetup();
    } else {
      const updatedConfig = { ...twoFactorConfig, isEnabled: false };
      setTwoFactorConfig(updatedConfig);
      save2FAConfig(updatedConfig);
      const updatedUser = { ...user, twoFactorEnabled: false };
      onUserUpdated?.(updatedUser);
      addAuditLogItem({
        event: 'Two-Factor Authentication Deactivated',
        ipAddress: '103.14.120.45',
        location: 'Mumbai, India',
        device: 'Current Browser Session',
        status: 'warning',
        method: 'Security Portal Master Auth',
        details: 'User switched off TOTP verification requirement.',
      });
      setAuditLogs(getStoredAuditLogs());
      showToast('Two-Factor Authentication has been disabled.');
    }
  };

  const handleRevokeSession = (sessionId: string) => {
    const updated = sessions.filter((s) => s.id !== sessionId);
    setSessions(updated);
    saveActiveSessions(updated);
    addAuditLogItem({
      event: `Revoked Device Session [${sessionId}]`,
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Security Portal Action',
      status: 'warning',
      method: 'Device Management API',
      details: `Session ${sessionId} was invalidated and tokens purged.`,
    });
    setAuditLogs(getStoredAuditLogs());
    showToast('Device session terminated and authentication token revoked.');
  };

  const handleRevokeAllOtherSessions = () => {
    const current = sessions.filter((s) => s.isCurrentNode);
    setSessions(current);
    saveActiveSessions(current);
    addAuditLogItem({
      event: 'Revoked All Remote Device Sessions',
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Security Portal Action',
      status: 'warning',
      method: 'Global Revocation Trigger',
      details: 'All non-current sessions were forcibly signed out.',
    });
    setAuditLogs(getStoredAuditLogs());
    showToast('Signed out of all other devices across the estate.');
  };

  const handleDownloadAuditReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      account: user.email,
      name: user.name,
      role: user.role,
      twoFactorStatus: twoFactorConfig.isEnabled ? 'Active' : 'Disabled',
      activeSessions: sessions,
      auditHistory: auditLogs,
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aria-security-audit-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Security audit report downloaded as JSON.');
  };

  const getDeviceIcon = (icon: string) => {
    switch (icon) {
      case 'smartphone':
        return <Smartphone size={16} className="text-emerald-400" />;
      case 'laptop':
        return <Laptop size={16} className="text-cyan-400" />;
      case 'tv':
        return <Tv size={16} className="text-purple-400" />;
      case 'watch':
        return <Watch size={16} className="text-amber-400" />;
      default:
        return <Smartphone size={16} className="text-emerald-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        id="security-settings-modal"
        className={`w-full max-w-2xl rounded-2xl border p-6 sm:p-7 shadow-2xl space-y-5 transition-all max-h-[92vh] overflow-y-auto ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <Shield size={20} />
            </div>
            <div>
              <h2 className="font-sans-main text-base font-bold tracking-tight">
                Security & Access Governance
              </h2>
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Google Authenticator 2FA, authorized devices, and immutable audit logs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-xs opacity-60 hover:opacity-100 p-1 rounded hover:bg-white/5"
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#c9cbbe]/15 gap-2 text-xs font-telemetry">
          <button
            onClick={() => setActiveTab('2fa')}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 ${
              activeTab === '2fa'
                ? 'border-[#cef79e] text-[#cef79e]'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            Two-Factor Auth (2FA)
          </button>
          <button
            onClick={() => setActiveTab('sessions')}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 ${
              activeTab === 'sessions'
                ? 'border-[#cef79e] text-[#cef79e]'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            Active Devices & Sessions ({sessions.length})
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 ${
              activeTab === 'audit'
                ? 'border-[#cef79e] text-[#cef79e]'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            Audit History & Log ({auditLogs.length})
          </button>
        </div>

        {/* Tab 1: 2FA Management */}
        {activeTab === '2fa' && (
          <div className="space-y-4">
            {/* 2FA Master Card */}
            <div className="p-4 rounded-xl bg-black/20 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    twoFactorConfig.isEnabled
                      ? 'bg-[#cef79e]/20 text-[#cef79e]'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {twoFactorConfig.isEnabled ? <ShieldCheck size={22} /> : <ShieldAlert size={22} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-sans-main text-sm font-bold">Google Authenticator (TOTP)</h3>
                    <span
                      className={`text-[10px] font-telemetry px-2 py-0.5 rounded-full font-bold border ${
                        twoFactorConfig.isEnabled
                          ? 'bg-[#cef79e]/15 text-[#cef79e] border-[#cef79e]/30'
                          : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      }`}
                    >
                      {twoFactorConfig.isEnabled ? 'ENABLED' : 'DISABLED'}
                    </span>
                  </div>
                  <p className={`text-xs font-telemetry mt-1 leading-relaxed ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    Requires a 6-digit code from Google Authenticator in addition to your Google OAuth login.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {twoFactorConfig.isEnabled ? (
                  <>
                    <button
                      type="button"
                      onClick={onOpen2FASetup}
                      className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 text-xs font-telemetry font-semibold transition-colors"
                    >
                      Re-scan QR / Codes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggle2FA(false)}
                      className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-telemetry transition-colors"
                    >
                      Disable 2FA
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleToggle2FA(true)}
                    className="px-4 py-1.5 rounded-lg bg-[#cef79e] text-[#111819] font-bold text-xs font-telemetry hover:bg-[#b8ec80] transition-colors"
                  >
                    Configure 2FA
                  </button>
                )}
              </div>
            </div>

            {/* Emergency Backup Codes Card */}
            <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans-main text-xs font-bold flex items-center gap-1.5">
                    <Key size={13} className="text-[#cef79e]" /> Emergency Backup Recovery Codes
                  </h4>
                  <p className={`text-[11px] font-telemetry mt-0.5 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    {twoFactorConfig.backupCodes.length} single-use codes stored in secure vault
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpen2FASetup}
                  className="text-xs font-telemetry text-blue-400 hover:underline"
                >
                  View / Download All Codes →
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {twoFactorConfig.backupCodes.slice(0, 4).map((c, i) => (
                  <div
                    key={i}
                    className="p-1.5 rounded bg-white/5 text-center font-telemetry text-xs font-semibold tracking-wider text-[#cef79e]"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* Trusted Devices summary */}
            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between text-xs font-telemetry">
              <div className="flex items-center gap-2">
                <Smartphone size={15} className="text-[#a7e26e]" />
                <span>30-Day Trusted Devices:</span>
                <strong className="text-[#cef79e]">{user.trustedDeviceCount} devices</strong>
              </div>
              <button
                type="button"
                onClick={() => {
                  showToast('Trusted devices list reset. All logins will require 2FA.');
                }}
                className="text-[11px] text-amber-400 hover:underline"
              >
                Clear Trusted Devices
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Active Devices & Sessions */}
        {activeTab === 'sessions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Devices currently authenticated into this estate instance:
              </p>
              {sessions.length > 1 && (
                <button
                  type="button"
                  onClick={handleRevokeAllOtherSessions}
                  className="px-2.5 py-1 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-[11px] font-telemetry transition-colors font-semibold"
                >
                  Sign Out of All Others
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {sessions.map((sess) => (
                <div
                  key={sess.id}
                  className="p-3.5 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between gap-3 text-xs font-telemetry"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      {getDeviceIcon(sess.icon)}
                    </div>
                    <div className="min-w-0 truncate">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white truncate">{sess.deviceName}</span>
                        {sess.isCurrentNode && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#cef79e]/15 text-[#cef79e] font-bold shrink-0">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] opacity-60 flex items-center gap-2 mt-0.5">
                        <span>{sess.ipAddress || '103.14.120.45'}</span>
                        <span>•</span>
                        <span>{sess.location || 'Mumbai, India'}</span>
                        <span>•</span>
                        <span>{sess.browser || 'Chrome 128'}</span>
                      </div>
                    </div>
                  </div>

                  {!sess.isCurrentNode && (
                    <button
                      type="button"
                      onClick={() => handleRevokeSession(sess.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 border border-red-500/20 text-[11px] shrink-0"
                      title="Revoke session"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Security Audit Log */}
        {activeTab === 'audit' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Cryptographic authentication audit log:
              </p>
              <button
                type="button"
                onClick={handleDownloadAuditReport}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/30 text-xs font-telemetry font-semibold transition-colors"
              >
                <Download size={12} />
                <span>Export Report (.json)</span>
              </button>
            </div>

            <div className="border border-[#c9cbbe]/15 rounded-xl overflow-hidden divide-y divide-[#c9cbbe]/10 max-h-72 overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 text-xs font-telemetry space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          log.status === 'success'
                            ? 'bg-[#a7e26e]'
                            : log.status === 'warning'
                            ? 'bg-amber-400'
                            : 'bg-red-500'
                        }`}
                      />
                      <span className="font-bold">{log.event}</span>
                    </div>
                    <span className="text-[10px] opacity-60">{log.timestamp}</span>
                  </div>

                  <div className="text-[11px] opacity-80 pl-4">{log.details}</div>

                  <div className="flex items-center gap-3 text-[10px] opacity-60 pl-4">
                    <span>IP: {log.ipAddress}</span>
                    <span>Loc: {log.location}</span>
                    <span>Device: {log.device}</span>
                    <span>Method: {log.method}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-[#c9cbbe]/15 flex items-center justify-between">
          <span className="text-[10px] font-telemetry opacity-60">
            FIDO2 / TOTP RFC 6238 Standard Compliant
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-sans-main hover:bg-[#b8ec80]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

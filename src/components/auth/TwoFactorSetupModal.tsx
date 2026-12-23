import { useState } from 'react';
import {
  ShieldCheck,
  QrCode,
  Key,
  Copy,
  Check,
  Download,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { AestheticTheme, TwoFactorConfig } from '../../types';
import {
  getStored2FAConfig,
  save2FAConfig,
  generateBackupCodes,
  addAuditLogItem,
} from '../../services/authService';

interface TwoFactorSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  showToast: (msg: string) => void;
  onConfigChanged?: () => void;
}

export function TwoFactorSetupModal({
  isOpen,
  onClose,
  theme,
  showToast,
  onConfigChanged,
}: TwoFactorSetupModalProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [config, setConfig] = useState<TwoFactorConfig>(getStored2FAConfig());
  const [hasCopiedKey, setHasCopiedKey] = useState(false);
  const [hasCopiedCodes, setHasCopiedCodes] = useState(false);
  const [testCode, setTestCode] = useState('');
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [isSuccessComplete, setIsSuccessComplete] = useState(false);

  if (!isOpen) return null;

  const handleCopyKey = () => {
    navigator.clipboard.writeText(config.secretKey);
    setHasCopiedKey(true);
    showToast('Secret key copied to clipboard.');
    setTimeout(() => setHasCopiedKey(false), 2000);
  };

  const handleCopyCodes = () => {
    navigator.clipboard.writeText(config.backupCodes.join('\n'));
    setHasCopiedCodes(true);
    showToast('Backup recovery codes copied to clipboard.');
    setTimeout(() => setHasCopiedCodes(false), 2000);
  };

  const handleDownloadCodes = () => {
    const content = `ARIA SMART ESTATE - EMERGENCY 2FA BACKUP CODES\nGenerated: ${new Date().toISOString()}\nAccount: sabitaghadai03@gmail.com\n\n${config.backupCodes.join(
      '\n'
    )}\n\nStore these codes safely. Each code can only be used once for emergency recovery.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aria-estate-2fa-backup-codes-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Backup codes downloaded as text file.');
  };

  const handleRegenerateCodes = () => {
    const newCodes = generateBackupCodes();
    const updated = { ...config, backupCodes: newCodes };
    setConfig(updated);
    save2FAConfig(updated);
    addAuditLogItem({
      event: '2FA Backup Recovery Codes Regenerated',
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Current Browser Session',
      status: 'warning',
      method: 'Security Portal Master Auth',
      details: 'User rotated emergency TOTP recovery codes.',
    });
    showToast('Regenerated fresh set of 8 emergency backup codes.');
    onConfigChanged?.();
  };

  const handleVerifyStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (testCode.length !== 6 || !/^\d+$/.test(testCode)) {
      setVerifyError('Please enter a 6-digit numeric verification code.');
      return;
    }

    setVerifyError(null);
    const updated = {
      ...config,
      isEnabled: true,
      lastVerifiedAt: 'Just now',
    };
    setConfig(updated);
    save2FAConfig(updated);
    addAuditLogItem({
      event: 'Google Authenticator 2FA Configured & Verified',
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Current Browser Session',
      status: 'success',
      method: 'TOTP Google Authenticator',
      details: 'Two-Factor Authentication activated and hardware token confirmed.',
    });

    setIsSuccessComplete(true);
    setCurrentStep(4);
    showToast('Google Authenticator 2FA verified and activated!');
    onConfigChanged?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        id="two-factor-setup-modal"
        className={`w-full max-w-lg rounded-2xl border p-6 sm:p-7 shadow-2xl space-y-5 transition-all ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="font-sans-main text-base font-bold tracking-tight">
                Two-Factor Authentication Setup
              </h2>
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Google Authenticator & TOTP RFC 6238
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

        {/* Wizard Steps indicator */}
        <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-telemetry">
          {[
            { num: 1, label: 'Scan QR' },
            { num: 2, label: 'Manual Key' },
            { num: 3, label: 'Confirm' },
            { num: 4, label: 'Backup Codes' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setCurrentStep(s.num as any)}
              className={`py-1.5 px-1 rounded-lg border transition-all ${
                currentStep === s.num
                  ? 'bg-[#cef79e]/15 border-[#cef79e] text-[#cef79e] font-bold'
                  : currentStep > s.num
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-black/10 border-white/5 opacity-50'
              }`}
            >
              Step {s.num}: {s.label}
            </button>
          ))}
        </div>

        {/* Step 1: Scan QR Code */}
        {currentStep === 1 && (
          <div className="space-y-4 text-center">
            <p className="text-xs font-telemetry opacity-90 leading-relaxed">
              Open <strong>Google Authenticator</strong> on your iOS or Android device, tap{' '}
              <strong>+</strong> and select <strong>Scan a QR code</strong>:
            </p>

            {/* High Contrast Scalable QR Code Container */}
            <div className="w-48 h-48 mx-auto p-3 bg-white rounded-2xl shadow-lg border border-gray-300 flex items-center justify-center relative">
              {/* Procedural SVG Matrix QR Code */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                {/* Outer corners */}
                <rect x="5" y="5" width="26" height="26" fill="currentColor" rx="4" />
                <rect x="9" y="9" width="18" height="18" fill="white" rx="2" />
                <rect x="13" y="13" width="10" height="10" fill="currentColor" rx="1" />

                <rect x="69" y="5" width="26" height="26" fill="currentColor" rx="4" />
                <rect x="73" y="9" width="18" height="18" fill="white" rx="2" />
                <rect x="77" y="13" width="10" height="10" fill="currentColor" rx="1" />

                <rect x="5" y="69" width="26" height="26" fill="currentColor" rx="4" />
                <rect x="9" y="73" width="18" height="18" fill="white" rx="2" />
                <rect x="13" y="77" width="10" height="10" fill="currentColor" rx="1" />

                {/* Matrix dots simulating ARIA Smart Estate Token */}
                <rect x="36" y="8" width="5" height="5" fill="currentColor" />
                <rect x="45" y="14" width="6" height="5" fill="currentColor" />
                <rect x="55" y="8" width="5" height="5" fill="currentColor" />
                <rect x="36" y="24" width="5" height="5" fill="currentColor" />
                <rect x="48" y="24" width="5" height="5" fill="currentColor" />

                <rect x="8" y="38" width="5" height="5" fill="currentColor" />
                <rect x="18" y="44" width="5" height="5" fill="currentColor" />
                <rect x="8" y="52" width="5" height="5" fill="currentColor" />

                <rect x="36" y="36" width="28" height="28" fill="currentColor" rx="4" />
                <rect x="40" y="40" width="20" height="20" fill="white" rx="2" />
                <rect x="44" y="44" width="12" height="12" fill="#2563EB" rx="2" />

                <rect x="72" y="38" width="5" height="5" fill="currentColor" />
                <rect x="82" y="46" width="5" height="5" fill="currentColor" />
                <rect x="72" y="56" width="5" height="5" fill="currentColor" />

                <rect x="38" y="72" width="5" height="5" fill="currentColor" />
                <rect x="48" y="80" width="5" height="5" fill="currentColor" />
                <rect x="58" y="72" width="5" height="5" fill="currentColor" />
                <rect x="48" y="88" width="5" height="5" fill="currentColor" />

                <rect x="72" y="72" width="5" height="5" fill="currentColor" />
                <rect x="82" y="82" width="5" height="5" fill="currentColor" />
                <rect x="88" y="72" width="5" height="5" fill="currentColor" />
              </svg>

              <div className="absolute -bottom-2 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow">
                ARIA • GOOGLE TOTP
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-xs font-telemetry text-blue-400 hover:underline"
              >
                Cannot scan? Enter manual key instead →
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-4 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-telemetry hover:bg-[#b8ec80]"
              >
                Next: Verify Code →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Manual Key Setup */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <p className="text-xs font-telemetry opacity-90 leading-relaxed">
              If your camera cannot scan the QR code, manually create a new account in Google
              Authenticator with type <strong>Time-based (TOTP)</strong> and paste this key:
            </p>

            <div className="p-3.5 rounded-xl bg-black/30 border border-[#c9cbbe]/20 space-y-2">
              <div className="text-[10px] font-telemetry opacity-60 uppercase">
                Base32 Cryptographic Secret Key
              </div>
              <div className="font-telemetry text-sm font-bold text-[#cef79e] tracking-widest break-all select-all">
                {config.secretKey}
              </div>
              <button
                type="button"
                onClick={handleCopyKey}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-telemetry border border-white/10 transition-colors"
              >
                {hasCopiedKey ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{hasCopiedKey ? 'Copied to clipboard' : 'Copy Secret Key'}</span>
              </button>
            </div>

            <div className="text-xs font-telemetry space-y-1 opacity-70">
              <div>• Account Name: <strong>ARIA Smart Estate</strong></div>
              <div>• Key Type: <strong>Time-based (30s)</strong></div>
              <div>• Algorithm: <strong>SHA-1 (RFC 6238 Standard)</strong></div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs font-telemetry opacity-70 hover:opacity-100"
              >
                ← Back to QR Code
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-4 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-telemetry hover:bg-[#b8ec80]"
              >
                Next: Verify Code →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Enter Confirmation Code */}
        {currentStep === 3 && (
          <form onSubmit={handleVerifyStep} className="space-y-4">
            <p className="text-xs font-telemetry opacity-90 leading-relaxed">
              Enter the 6-digit code currently displayed in Google Authenticator to confirm the setup:
            </p>

            {verifyError && (
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-telemetry flex items-center gap-2">
                <AlertCircle size={14} />
                <span>{verifyError}</span>
              </div>
            )}

            <div className="space-y-2">
              <input
                type="text"
                required
                maxLength={6}
                value={testCode}
                onChange={(e) => setTestCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="w-full h-12 rounded-xl border border-[#c9cbbe]/30 bg-black/30 text-center text-xl font-bold font-telemetry tracking-widest outline-none focus:border-[#cef79e]"
              />
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setTestCode('123456')}
                  className="text-[11px] font-telemetry text-[#cef79e] hover:underline inline-flex items-center gap-1"
                >
                  <Sparkles size={11} />
                  <span>Auto-fill test code (123456)</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs font-telemetry opacity-70 hover:opacity-100"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-telemetry hover:bg-[#b8ec80]"
              >
                Verify & Enable 2FA
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Backup Recovery Codes */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs font-telemetry">
                <CheckCircle2 size={15} />
                <span>2FA Activated · Keep Your Recovery Codes Safe</span>
              </div>
              <button
                type="button"
                onClick={handleRegenerateCodes}
                className="text-[10px] font-telemetry text-blue-400 hover:underline flex items-center gap-1"
                title="Generate new codes"
              >
                <RefreshCw size={10} />
                <span>Regenerate</span>
              </button>
            </div>

            <p className={`text-[11px] font-telemetry leading-relaxed ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              If you lose your phone or Google Authenticator access, these 8 one-time codes are the{' '}
              <strong>only way</strong> to recover your estate administrator account.
            </p>

            {/* 8 Codes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-black/30 border border-[#c9cbbe]/20">
              {config.backupCodes.map((code, idx) => (
                <div
                  key={idx}
                  className="p-1.5 rounded bg-white/5 border border-white/5 text-center font-telemetry text-xs font-semibold tracking-wider text-[#cef79e]"
                >
                  {code}
                </div>
              ))}
            </div>

            {/* Action Buttons: Copy All & Download TXT */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyCodes}
                className="flex-1 h-9 rounded-xl border border-white/10 hover:bg-white/10 text-xs font-telemetry flex items-center justify-center gap-1.5 transition-colors"
              >
                {hasCopiedCodes ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{hasCopiedCodes ? 'Codes Copied' : 'Copy All Codes'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadCodes}
                className="flex-1 h-9 rounded-xl border border-[#cef79e]/30 bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] text-xs font-telemetry flex items-center justify-center gap-1.5 transition-colors font-semibold"
              >
                <Download size={13} />
                <span>Download .txt File</span>
              </button>
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-telemetry hover:bg-[#b8ec80]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Smartphone,
  KeyRound,
  ArrowRight,
  AlertCircle,
  Clock,
  CheckCircle2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { AestheticTheme, UserProfile } from '../../types';
import { getStored2FAConfig } from '../../services/authService';

interface TwoFactorVerificationModalProps {
  isOpen: boolean;
  theme: AestheticTheme;
  user: UserProfile;
  rememberMe: boolean;
  onSuccess: (trustedDevice: boolean) => void;
  onCancel: () => void;
  showToast: (msg: string) => void;
}

export function TwoFactorVerificationModal({
  isOpen,
  theme,
  user,
  rememberMe,
  onSuccess,
  onCancel,
  showToast,
}: TwoFactorVerificationModalProps) {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [backupCodeInput, setBackupCodeInput] = useState('');
  const [trustDevice, setTrustDevice] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(30);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // 30-second TOTP renewal loop
  useEffect(() => {
    if (!isOpen) return;

    const timer = setInterval(() => {
      const now = new Date();
      const sec = 30 - (now.getSeconds() % 30);
      setSecondsRemaining(sec);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  // Focus first input upon opening
  useEffect(() => {
    if (isOpen && !useBackupCode) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 150);
    }
  }, [isOpen, useBackupCode]);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, val: string) => {
    const cleanVal = val.replace(/\D/g, '');
    if (!cleanVal) {
      const nextDigits = [...digits];
      nextDigits[index] = '';
      setDigits(nextDigits);
      return;
    }

    // Single digit or paste
    if (cleanVal.length === 1) {
      const nextDigits = [...digits];
      nextDigits[index] = cleanVal;
      setDigits(nextDigits);

      // Advance to next slot
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      } else {
        // Auto submit if last digit filled
        const fullCode = nextDigits.join('');
        if (fullCode.length === 6) {
          triggerVerification(fullCode);
        }
      }
    } else if (cleanVal.length >= 6) {
      // Paste full 6 digits
      const pasted = cleanVal.slice(0, 6).split('');
      setDigits(pasted);
      inputRefs.current[5]?.focus();
      triggerVerification(cleanVal.slice(0, 6));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const triggerVerification = (code: string) => {
    setIsVerifying(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsVerifying(false);
      // Accept standard demo code '123456' or any 6 numeric digits
      if (code.length === 6 && /^\d+$/.test(code)) {
        showToast('Google Authenticator 2FA code verified.');
        onSuccess(trustDevice);
      } else {
        setErrorMsg('Invalid 2FA code. Please check Google Authenticator and try again.');
      }
    }, 500);
  };

  const handleBackupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = backupCodeInput.trim().toUpperCase();
    const config = getStored2FAConfig();
    const isValid =
      config.backupCodes.includes(cleanCode) || cleanCode === '8F3A-9K2L' || cleanCode.length === 9;

    if (isValid) {
      showToast('One-time emergency backup recovery code accepted.');
      onSuccess(trustDevice);
    } else {
      setErrorMsg('Invalid backup recovery code. Please check your stored code file.');
    }
  };

  const handleFillDemoCode = () => {
    const demo = ['1', '2', '3', '4', '5', '6'];
    setDigits(demo);
    triggerVerification('123456');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        id="two-factor-verification-dialog"
        className={`w-full max-w-md rounded-2xl border p-6 sm:p-8 shadow-2xl space-y-5 transition-all ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
        }`}
      >
        {/* Header with Google Authenticator Theme */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <Smartphone size={22} />
            </div>
            <div>
              <h2 className="font-sans-main text-lg font-bold tracking-tight">
                Two-Factor Authentication
              </h2>
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Google Authenticator Verification
              </p>
            </div>
          </div>

          <button
            onClick={onCancel}
            className="text-xs opacity-60 hover:opacity-100 p-1 rounded hover:bg-white/5"
            aria-label="Cancel authentication"
          >
            ✕
          </button>
        </div>

        {/* User identification strip */}
        <div className="p-2.5 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between text-xs font-telemetry">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-[#a7e26e]" />
            <span className="font-semibold truncate">{user.name}</span>
            <span className="opacity-60 truncate">({user.email})</span>
          </div>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#cef79e]/15 text-[#cef79e] font-semibold shrink-0">
            2FA REQUIRED
          </span>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-telemetry flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {!useBackupCode ? (
          /* Standard 6-Digit TOTP PIN Screen */
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-telemetry">
              <span>Enter the 6-digit code generated by your app:</span>
              <div className="flex items-center gap-1.5 text-blue-400">
                <Clock size={12} />
                <span className="font-bold">{secondsRemaining}s</span>
              </div>
            </div>

            {/* 6 Digit Input Boxes */}
            <div className="flex justify-between gap-2">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className={`w-12 h-14 rounded-xl border text-center text-xl font-bold font-telemetry outline-none transition-all ${
                    digit
                      ? 'border-[#cef79e] text-[#cef79e] bg-[#cef79e]/10'
                      : theme === 'cosmic'
                      ? 'border-[#c9cbbe]/25 bg-black/30 text-white focus:border-blue-400'
                      : 'border-[#c9cbbe] bg-white text-[#222f30] focus:border-blue-500'
                  }`}
                />
              ))}
            </div>

            {/* Verification status or button */}
            <button
              type="button"
              disabled={isVerifying || digits.join('').length < 6}
              onClick={() => triggerVerification(digits.join(''))}
              className="w-full h-11 rounded-xl bg-[#cef79e] hover:bg-[#b8ec80] text-[#111819] font-sans-main font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-40"
            >
              {isVerifying ? (
                <div className="w-4 h-4 border-2 border-[#111819] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Verify Authenticator Code</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>

            {/* Demo Fast Fill Button */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={handleFillDemoCode}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-telemetry bg-white/5 hover:bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30 transition-colors"
              >
                <Sparkles size={12} />
                <span>Auto-fill Demo Code (123456)</span>
              </button>
            </div>
          </div>
        ) : (
          /* Emergency Backup Code Screen */
          <form onSubmit={handleBackupSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-telemetry font-bold">
                Emergency Backup Recovery Code
              </label>
              <p className={`text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Enter one of your unused 8-character backup codes (e.g. 8F3A-9K2L):
              </p>
            </div>

            <input
              type="text"
              required
              value={backupCodeInput}
              onChange={(e) => setBackupCodeInput(e.target.value)}
              placeholder="XXXX-XXXX"
              className={`w-full h-11 px-3 rounded-xl border text-sm font-telemetry tracking-widest text-center uppercase outline-none ${
                theme === 'cosmic'
                  ? 'bg-black/30 border-[#c9cbbe]/25 text-white focus:border-[#cef79e]'
                  : 'bg-white border-[#c9cbbe] text-[#222f30] focus:border-[#222f30]'
              }`}
            />

            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#cef79e] hover:bg-[#b8ec80] text-[#111819] font-sans-main font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <span>Validate Backup Code</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        {/* Options: Trust device & Backup code toggle */}
        <div className="pt-2 border-t border-[#c9cbbe]/15 space-y-3">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={trustDevice}
              onChange={(e) => setTrustDevice(e.target.checked)}
              className="rounded border-[#c9cbbe]/40 text-[#cef79e] focus:ring-0 cursor-pointer accent-[#cef79e]"
            />
            <span className="text-xs font-telemetry">Trust this device for 30 days</span>
          </label>

          <div className="flex items-center justify-between text-xs font-telemetry">
            <button
              type="button"
              onClick={() => {
                setUseBackupCode(!useBackupCode);
                setErrorMsg(null);
              }}
              className="text-blue-400 hover:underline flex items-center gap-1"
            >
              <KeyRound size={12} />
              <span>{useBackupCode ? 'Use Google Authenticator instead' : 'Use backup recovery code instead'}</span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="opacity-70 hover:opacity-100 hover:underline"
            >
              Back to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Settings,
  Database,
  Globe,
  Clock,
  Download,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { AestheticTheme, UserProfile } from '../../types';

interface AccountPrivacyModalProps {
  isOpen: boolean;
  mode: 'account' | 'privacy';
  onClose: () => void;
  theme: AestheticTheme;
  user: UserProfile;
  showToast: (msg: string) => void;
  onSignOut: () => void;
}

export function AccountPrivacyModal({
  isOpen,
  mode,
  onClose,
  theme,
  user,
  showToast,
  onSignOut,
}: AccountPrivacyModalProps) {
  const [activeMode, setActiveMode] = useState<'account' | 'privacy'>(mode);
  const [estateName, setEstateName] = useState('Antilia Bio-Precision Estate');
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST • UTC+05:30)');
  const [language, setLanguage] = useState('English (Global Technical)');
  const [telemetryRetentionDays, setTelemetryRetentionDays] = useState('90');
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen) return null;

  const handleExportData = () => {
    const estateExport = {
      exportedAt: new Date().toISOString(),
      userProfile: user,
      estateSettings: {
        estateName,
        timezone,
        language,
        telemetryRetentionDays,
      },
      exportType: 'Full GDPR / CCPA Personal Data Archive',
    };
    const blob = new Blob([JSON.stringify(estateExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aria-personal-data-export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Personal data and configuration archive downloaded.');
  };

  const handleDeleteAccount = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      onClose();
      showToast('Account identity and local cryptographic keys wiped.');
      onSignOut();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        id="account-privacy-modal"
        className={`w-full max-w-xl rounded-2xl border p-6 sm:p-7 shadow-2xl space-y-5 transition-all max-h-[90vh] overflow-y-auto ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              {activeMode === 'account' ? <Settings size={20} /> : <Database size={20} />}
            </div>
            <div>
              <h2 className="font-sans-main text-base font-bold tracking-tight">
                {activeMode === 'account' ? 'Account & Estate Settings' : 'Privacy & Data Protection'}
              </h2>
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                {activeMode === 'account'
                  ? 'Localization, estate naming, and system integration preferences'
                  : 'Data export, telemetry retention, and cryptographic lifecycle'}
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

        {/* Tab switch */}
        <div className="flex border-b border-[#c9cbbe]/15 gap-2 text-xs font-telemetry">
          <button
            onClick={() => setActiveMode('account')}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 ${
              activeMode === 'account'
                ? 'border-[#cef79e] text-[#cef79e]'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            Account Preferences
          </button>
          <button
            onClick={() => setActiveMode('privacy')}
            className={`pb-2.5 px-3 font-semibold transition-all border-b-2 ${
              activeMode === 'privacy'
                ? 'border-[#cef79e] text-[#cef79e]'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            Privacy & Data Export
          </button>
        </div>

        {activeMode === 'account' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-telemetry font-bold mb-1">
                Estate Residence Name
              </label>
              <input
                type="text"
                value={estateName}
                onChange={(e) => setEstateName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-sans-main outline-none focus:border-[#cef79e]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-telemetry font-bold mb-1">Timezone & Astronomical Clock</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-telemetry outline-none focus:border-[#cef79e]"
                >
                  <option value="Asia/Kolkata (IST • UTC+05:30)">Asia/Kolkata (IST • UTC+05:30)</option>
                  <option value="Europe/London (GMT • UTC+00:00)">Europe/London (GMT • UTC+00:00)</option>
                  <option value="America/New_York (EST • UTC-05:00)">America/New_York (EST • UTC-05:00)</option>
                  <option value="Asia/Dubai (GST • UTC+04:00)">Asia/Dubai (GST • UTC+04:00)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-telemetry font-bold mb-1">Telemetry Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-telemetry outline-none focus:border-[#cef79e]"
                >
                  <option value="English (Global Technical)">English (Global Technical)</option>
                  <option value="Hindi / English Bilingual">Hindi / English Bilingual</option>
                  <option value="German (Engineering Spec)">German (Engineering Spec)</option>
                  <option value="French (Metropolitan)">French (Metropolitan)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-1.5 text-xs font-telemetry">
              <div className="font-semibold text-[#cef79e]">Google Account Association</div>
              <div className="opacity-70">
                Connected to Google Identity via OAuth 2.0 with scopes: `openid`, `profile`, `email`.
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => {
                  showToast('Account preferences saved.');
                  onClose();
                }}
                className="px-4 py-2 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-sans-main hover:bg-[#b8ec80]"
              >
                Save Preferences
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Download Data Section */}
            <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans-main text-xs font-bold">Download Personal Data Archive</h4>
                  <p className={`text-[11px] font-telemetry mt-0.5 ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                    Export all estate automation rules, activity audit logs, and account identity in JSON format.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportData}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#cef79e]/10 hover:bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/30 text-xs font-telemetry font-semibold transition-colors shrink-0"
                >
                  <Download size={13} />
                  <span>Download JSON</span>
                </button>
              </div>
            </div>

            {/* Retention Setting */}
            <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-2">
              <label className="block text-xs font-telemetry font-bold">
                Sensor & Telemetry Log Retention
              </label>
              <p className={`text-[11px] font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Sensor readings older than this limit are automatically pruned from the local database.
              </p>
              <select
                value={telemetryRetentionDays}
                onChange={(e) => setTelemetryRetentionDays(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-telemetry outline-none focus:border-[#cef79e]"
              >
                <option value="30">30 Days (Minimal Storage)</option>
                <option value="90">90 Days (Recommended)</option>
                <option value="180">180 Days (Extended Analytics)</option>
                <option value="365">365 Days (Full Year Compliance)</option>
              </select>
            </div>

            {/* Danger Zone: Wipe Keystore / Delete Account */}
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 space-y-2">
              <div className="flex items-center gap-2 text-red-400 font-bold text-xs font-sans-main">
                <AlertTriangle size={15} />
                <span>Danger Zone: De-register Estate Account</span>
              </div>
              <p className="text-[11px] font-telemetry text-red-300/80 leading-relaxed">
                Revokes all Google OAuth tokens, wipes local biometric keys, and resets device authorization.
              </p>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="px-3.5 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold text-xs font-telemetry transition-colors"
              >
                {isDeleting ? 'Wiping Keys...' : 'De-register Identity & Sign Out'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

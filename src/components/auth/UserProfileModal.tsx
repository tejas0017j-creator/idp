import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle2,
  Camera,
  Save,
  Bell,
  BadgeCheck,
} from 'lucide-react';
import { AestheticTheme, UserProfile } from '../../types';
import { HOTLINKED_ASSETS } from '../../data/initialData';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  user: UserProfile;
  onUpdateUser: (updated: UserProfile) => void;
  showToast: (msg: string) => void;
}

export function UserProfileModal({
  isOpen,
  onClose,
  theme,
  user,
  onUpdateUser,
  showToast,
}: UserProfileModalProps) {
  const [formData, setFormData] = useState<UserProfile>({ ...user });
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onUpdateUser(formData);
      showToast('Profile and notification preferences updated successfully.');
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        id="user-profile-modal"
        className={`w-full max-w-xl rounded-2xl border p-6 sm:p-7 shadow-2xl space-y-5 transition-all max-h-[90vh] overflow-y-auto ${
          theme === 'cosmic'
            ? 'bg-[#141f20] border-[#c9cbbe]/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#c9cbbe]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <h2 className="font-sans-main text-base font-bold tracking-tight">
                Estate Identity & Profile
              </h2>
              <p className={`text-xs font-telemetry ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
                Manage account credentials, role clearance, and notification routing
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

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Section */}
          <div className="flex items-center gap-4 p-3.5 rounded-xl bg-black/20 border border-white/5">
            <div className="relative">
              <img
                src={formData.avatar}
                alt={formData.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-[#cef79e]"
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#a7e26e] ring-2 ring-[#111819]" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-sans-main text-sm font-bold truncate">{formData.name}</span>
                <span className="flex items-center gap-1 text-[10px] font-telemetry font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30">
                  <BadgeCheck size={12} /> Google Verified
                </span>
              </div>
              <p className="text-xs font-telemetry opacity-70 truncate">{formData.email}</p>
              <div className="text-[10px] font-telemetry text-[#cef79e] mt-0.5">
                {formData.estateAccessLevel}
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-telemetry font-bold mb-1">Full Legal Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-sans-main outline-none focus:border-[#cef79e]"
              />
            </div>

            <div>
              <label className="block text-xs font-telemetry font-bold mb-1">Estate Role Title</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-sans-main outline-none focus:border-[#cef79e]"
              />
            </div>

            <div>
              <label className="block text-xs font-telemetry font-bold mb-1">Google Account Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-telemetry outline-none focus:border-[#cef79e]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-telemetry font-bold mb-1">Emergency Mobile / SMS</label>
              <input
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98200 00000"
                className="w-full h-10 px-3 rounded-xl border border-[#c9cbbe]/20 bg-black/20 text-xs font-telemetry outline-none focus:border-[#cef79e]"
              />
            </div>
          </div>

          {/* Notifications Routing */}
          <div className="pt-2 border-t border-[#c9cbbe]/15 space-y-2">
            <h4 className="text-xs font-telemetry font-bold flex items-center gap-1.5">
              <Bell size={13} className="text-[#cef79e]" /> Notification & Alert Routing
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-telemetry">
              {[
                {
                  key: 'securityAlerts',
                  label: 'Perimeter Intrusion Alerts',
                  desc: 'Instant push on camera tripwires',
                },
                {
                  key: 'deviceOffline',
                  label: 'Hardware Node Dropoffs',
                  desc: 'Alert when Zigbee/LR device drops',
                },
                {
                  key: 'energyThreshold',
                  label: 'Power Peak Tariff Warnings',
                  desc: 'Notify when HVAC exceeds threshold',
                },
                {
                  key: 'smsAlerts',
                  label: 'Emergency SMS Escalation',
                  desc: 'Send SMS on unacknowledged alarms',
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-black/10 border border-white/5 cursor-pointer hover:bg-black/20 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={(formData.notifications as any)[item.key]}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        notifications: {
                          ...formData.notifications,
                          [item.key]: e.target.checked,
                        },
                      })
                    }
                    className="mt-0.5 rounded border-[#c9cbbe]/40 text-[#cef79e] focus:ring-0 accent-[#cef79e]"
                  />
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className="text-[10px] opacity-60">{item.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-[#c9cbbe]/15 flex items-center justify-between">
            <span className="text-[10px] font-telemetry opacity-60">
              Account created: {formData.createdAt}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-xl border border-white/10 text-xs font-telemetry hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#cef79e] text-[#111819] font-bold text-xs font-sans-main hover:bg-[#b8ec80]"
              >
                <Save size={13} />
                <span>{isSaving ? 'Saving...' : 'Save Profile'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

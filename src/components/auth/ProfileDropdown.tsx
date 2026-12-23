import { useState, useRef, useEffect } from 'react';
import {
  User,
  Settings,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Database,
  LogOut,
  ChevronRight,
  Sparkles,
  Smartphone,
  Fingerprint,
} from 'lucide-react';
import { AestheticTheme, UserProfile } from '../../types';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AestheticTheme;
  user: UserProfile;
  onOpenProfile: () => void;
  onOpenAccountSettings: () => void;
  onOpenSecurity: () => void;
  onOpenPrivacy: () => void;
  onSignOut: () => void;
}

export function ProfileDropdown({
  isOpen,
  onClose,
  theme,
  user,
  onOpenProfile,
  onOpenAccountSettings,
  onOpenSecurity,
  onOpenPrivacy,
  onSignOut,
}: ProfileDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      id="user-profile-dropdown"
      className={`absolute right-4 top-14 mt-1.5 w-72 sm:w-80 rounded-2xl border shadow-2xl z-50 overflow-hidden transition-all animate-in fade-in slide-in-from-top-2 duration-150 font-sans ${
        theme === 'cosmic'
          ? 'bg-[#141f20] border-[#c9cbbe]/20 text-[#f7f7f5] shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
          : 'bg-white border-[#c9cbbe] text-[#222f30] shadow-xl'
      }`}
    >
      {/* User Header Preview */}
      <div className="p-4 border-b border-[#c9cbbe]/15 space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-[#cef79e]/60"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#a7e26e] ring-2 ring-[#111819]" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="font-sans-main text-sm font-bold truncate">{user.name}</h4>
            </div>
            <p className={`text-xs font-telemetry truncate ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>
              {user.email}
            </p>
            <span className="inline-block mt-0.5 text-[9px] font-telemetry font-bold px-1.5 py-0.2 rounded bg-[#cef79e]/15 text-[#cef79e] border border-[#cef79e]/30">
              {user.role}
            </span>
          </div>
        </div>

        {/* 2FA Security status pill */}
        <div className="flex items-center justify-between p-2 rounded-xl bg-black/20 border border-white/5 text-[11px] font-telemetry">
          <div className="flex items-center gap-1.5">
            {user.twoFactorEnabled ? (
              <ShieldCheck size={14} className="text-[#a7e26e]" />
            ) : (
              <ShieldAlert size={14} className="text-amber-400" />
            )}
            <span className="font-semibold">
              {user.twoFactorEnabled ? 'Google 2FA Active' : '2FA Recommended'}
            </span>
          </div>
          <span className={`text-[10px] ${user.twoFactorEnabled ? 'text-[#cef79e]' : 'text-amber-400'}`}>
            {user.twoFactorEnabled ? 'Protected' : 'Set Up'}
          </span>
        </div>
      </div>

      {/* Menu Navigation Items */}
      <div className="p-1.5 space-y-0.5 text-xs font-sans-main">
        {/* 1. My Profile */}
        <button
          onClick={() => {
            onClose();
            onOpenProfile();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${
            theme === 'cosmic' ? 'hover:bg-white/5 text-[#f7f7f5]' : 'hover:bg-black/5 text-[#222f30]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <User size={15} className="text-[#cef79e]" />
            <span>My Profile</span>
          </div>
          <ChevronRight size={13} className="opacity-40" />
        </button>

        {/* 2. Account Settings */}
        <button
          onClick={() => {
            onClose();
            onOpenAccountSettings();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${
            theme === 'cosmic' ? 'hover:bg-white/5 text-[#f7f7f5]' : 'hover:bg-black/5 text-[#222f30]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Settings size={15} className="text-cyan-400" />
            <span>Account Settings</span>
          </div>
          <ChevronRight size={13} className="opacity-40" />
        </button>

        {/* 3. Security & 2FA Settings */}
        <button
          onClick={() => {
            onClose();
            onOpenSecurity();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${
            theme === 'cosmic' ? 'hover:bg-white/5 text-[#f7f7f5]' : 'hover:bg-black/5 text-[#222f30]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Shield size={15} className="text-blue-400" />
            <div className="text-left">
              <div>Security & 2FA</div>
              <div className="text-[10px] font-telemetry opacity-60">Sessions, TOTP, Audit Log</div>
            </div>
          </div>
          <span className="text-[10px] font-telemetry px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 font-semibold">
            2FA
          </span>
        </button>

        {/* 4. Privacy & Data */}
        <button
          onClick={() => {
            onClose();
            onOpenPrivacy();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${
            theme === 'cosmic' ? 'hover:bg-white/5 text-[#f7f7f5]' : 'hover:bg-black/5 text-[#222f30]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Database size={15} className="text-purple-400" />
            <span>Privacy & Data Management</span>
          </div>
          <ChevronRight size={13} className="opacity-40" />
        </button>
      </div>

      {/* Sign Out Footer */}
      <div className="p-1.5 border-t border-[#c9cbbe]/15">
        <button
          onClick={() => {
            onClose();
            onSignOut();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut size={15} />
          <span>Sign Out of Estate Node</span>
        </button>
      </div>
    </div>
  );
}

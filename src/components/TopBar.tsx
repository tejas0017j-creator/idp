import { useState } from 'react';
import { Search, Bell, Sun, Sparkles, Menu, X, LayoutTemplate, Layers, ChevronDown } from 'lucide-react';
import { AestheticTheme, UserProfile } from '../types';
import { HOTLINKED_ASSETS } from '../data/initialData';
import { ProfileDropdown } from './auth/ProfileDropdown';

interface TopBarProps {
  theme: AestheticTheme;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  unreadAlertsCount: number;
  onToggleAlerts: () => void;
  onToggleAiChat: () => void;
  isRightDrawerOpen: boolean;
  onToggleMobileNav: () => void;
  isMobileNavOpen: boolean;
  activeDrawerTab: 'ai' | 'quick' | 'alerts';
  user: UserProfile;
  onOpenHeroPage?: () => void;
  onOpenDocumentation?: () => void;
  onOpenProfile: () => void;
  onOpenAccountSettings: () => void;
  onOpenSecurity: () => void;
  onOpenPrivacy: () => void;
  onSignOut: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  onOpenSearch,
  unreadAlertsCount,
  onToggleAlerts,
  onToggleAiChat,
  isRightDrawerOpen,
  onToggleMobileNav,
  isMobileNavOpen,
  user,
  onOpenHeroPage,
  onOpenProfile,
  onOpenAccountSettings,
  onOpenSecurity,
  onOpenPrivacy,
  onSignOut,
}: TopBarProps) {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 h-14 transition-colors duration-300 ${
        theme === 'cosmic'
          ? 'bg-[#111819]/90 backdrop-blur-xl border-b border-[#c9cbbe]/15 shadow-[0_4px_24px_rgba(0,0,0,0.40)]'
          : 'bg-[#f7f7f5]/95 backdrop-blur-md border-b border-[#c9cbbe]/40 text-[#222f30]'
      }`}
    >
      <div className="w-full h-14 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Mobile menu trigger & Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            id="mobile-menu-btn"
            onClick={onToggleMobileNav}
            className={`p-1.5 rounded-lg transition-colors lg:hidden ${
              theme === 'cosmic'
                ? 'text-[#c9cbbe] hover:text-white hover:bg-white/5'
                : 'text-[#445e5f] hover:text-[#222f30] hover:bg-black/5'
            }`}
            aria-label={isMobileNavOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div onClick={onOpenHeroPage} className="flex items-center gap-2.5 cursor-pointer select-none" title="Return to Hero Page & Research Defense">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm transition-colors ${
              theme === 'cosmic'
                ? 'bg-[#cef79e] text-[#111819] shadow-[0_0_12px_rgba(206,247,158,0.35)]'
                : 'bg-[#222f30] text-[#cef79e]'
            }`}>
              A
            </div>
            <span className={`font-sans-main text-base font-bold tracking-tight ${
              theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'
            }`}>
              AIRA
            </span>
          </div>

          {onOpenHeroPage && (
            <button
              onClick={onOpenHeroPage}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border transition-colors ${
                theme === 'cosmic'
                  ? 'bg-white/5 hover:bg-white/10 text-[#c9cbbe] hover:text-[#cef79e] border-[#c9cbbe]/15'
                  : 'bg-black/5 hover:bg-black/10 text-[#445e5f] hover:text-[#222f30] border-[#c9cbbe]/40'
              }`}
              title="Return to Hero Presentation & Research Dossier"
            >
              <span>← Hero Page</span>
            </button>
          )}
        </div>

        {/* Global Search Bar with ⌘K */}
        <div className="flex-1 max-w-[500px] mx-auto hidden md:block">
          <button
            id="search-trigger-btn"
            onClick={onOpenSearch}
            className={`w-full h-9 rounded-full px-3.5 flex items-center justify-between text-sm transition-all group border ${
              theme === 'cosmic'
                ? 'bg-[#1a2526]/70 hover:bg-[#222f30] border-[#c9cbbe]/15 text-[#c9cbbe]'
                : 'bg-[#e7e8e1]/70 hover:bg-[#e7e8e1] border-[#c9cbbe]/60 text-[#445e5f]'
            }`}
            aria-label="Search devices, rooms, automations"
          >
            <div className="flex items-center gap-2.5">
              <Search size={15} className={theme === 'cosmic' ? 'text-[#c9cbbe] group-hover:text-[#cef79e]' : 'text-[#445e5f] group-hover:text-[#222f30]'} />
              <span className="text-xs transition-colors">
                Search telemetry, commands, zones, automations...
              </span>
            </div>
            <kbd className={`font-telemetry text-[10px] px-2 py-0.5 rounded border shadow-sm ${
              theme === 'cosmic'
                ? 'bg-white/5 text-[#c9cbbe] border-white/10'
                : 'bg-white text-[#222f30] border-[#c9cbbe]'
            }`}>
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Tooling: Weather, Theme Switcher, AI Status, Alerts, Avatar */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Weather Pill */}
          <div className={`hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-telemetry ${
            theme === 'cosmic'
              ? 'bg-[#1a2526] border-[#c9cbbe]/15 text-[#c9cbbe]'
              : 'bg-[#e7e8e1] border-[#c9cbbe] text-[#222f30]'
          }`}>
            <Sun size={13} className="text-[#a7e26e]" />
            <span>28°C Mumbai</span>
          </div>

          <div className={`hidden xl:block w-[1px] h-4 ${theme === 'cosmic' ? 'bg-white/10' : 'bg-black/10'}`} />

          {/* Hero Landing Page Link */}
          {onOpenHeroPage && (
            <button
              id="topbar-hero-page-btn"
              onClick={onOpenHeroPage}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all border shadow-sm ${
                theme === 'cosmic'
                  ? 'bg-[#cef79e]/10 hover:bg-[#cef79e]/20 border-[#cef79e]/30 text-[#cef79e]'
                  : 'bg-[#222f30]/5 hover:bg-[#222f30]/10 border-[#222f30]/20 text-[#222f30]'
              }`}
              title="Return to ARIA Estate Hero Page"
              aria-label="View Hero Page"
            >
              <Sparkles size={13} className="text-[#a7e26e]" />
              <span className="font-telemetry text-[11px]">Hero Page</span>
            </button>
          )}

          {/* Aesthetic Mode Switcher */}
          <button
            id="aesthetic-toggle-btn"
            onClick={onToggleTheme}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all border shadow-sm ${
              theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] border-[#c9cbbe]/20 text-[#c9cbbe] hover:text-white'
                : 'bg-white hover:bg-[#f7f7f5] border-[#c9cbbe] text-[#222f30]'
            }`}
            title={`Current Style: ${theme === 'cosmic' ? 'Bio-Precision Dark' : 'Bio-Precision Light'}. Click to toggle.`}
            aria-label="Toggle design system style"
          >
            {theme === 'cosmic' ? (
              <>
                <Layers size={13} className="text-[#cef79e]" />
                <span className="hidden sm:inline font-telemetry text-[11px]">Bio Dark</span>
              </>
            ) : (
              <>
                <LayoutTemplate size={13} className="text-[#445e5f]" />
                <span className="hidden sm:inline font-telemetry text-[11px]">Bio Light</span>
              </>
            )}
          </button>

          {/* AI Ready Indicator & Toggle */}
          <button
            id="topbar-ai-ready-btn"
            onClick={onToggleAiChat}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all border ${
              isRightDrawerOpen
                ? 'bg-[#cef79e] text-[#111819] border-[#cef79e] shadow-[0_0_12px_rgba(206,247,158,0.4)] font-semibold'
                : theme === 'cosmic'
                ? 'bg-[#1a2526] hover:bg-[#222f30] text-[#cef79e] border-[#cef79e]/30'
                : 'bg-[#e7e8e1] hover:bg-[#d4d6cb] text-[#222f30] border-[#c9cbbe]'
            }`}
            aria-label="Open AI Assistant Panel"
          >
            <div className="relative flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#a7e26e] animate-ping absolute" />
              <span className="w-2 h-2 rounded-full bg-[#a7e26e]" />
            </div>
            <span className="text-[10px] font-semibold tracking-wider uppercase font-telemetry">
              AI Ready
            </span>
          </button>

          {/* Notifications / Alerts Button */}
          <button
            id="notifications-btn"
            onClick={onToggleAlerts}
            className={`relative p-2 rounded-full transition-colors ${
              theme === 'cosmic'
                ? 'text-[#c9cbbe] hover:bg-white/10 hover:text-white'
                : 'text-[#445e5f] hover:bg-black/5 hover:text-[#222f30]'
            }`}
            aria-label={`Notifications, ${unreadAlertsCount} alerts`}
          >
            <Bell size={17} />
            {unreadAlertsCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#a7e26e] ring-2 ring-[#111819] animate-pulse" />
            )}
          </button>

          <div className={`w-[1px] h-4 hidden sm:block ${theme === 'cosmic' ? 'bg-white/10' : 'bg-black/10'}`} />

          {/* Interactive User Profile Trigger */}
          <div className="relative">
            <button
              id="topbar-user-profile-btn"
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              className={`flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full transition-all border ${
                isProfileDropdownOpen
                  ? 'bg-[#cef79e]/15 border-[#cef79e]/50 ring-2 ring-[#cef79e]/20'
                  : theme === 'cosmic'
                  ? 'bg-[#1a2526] hover:bg-[#222f30] border-[#c9cbbe]/20'
                  : 'bg-white hover:bg-[#f0f1ea] border-[#c9cbbe]'
              }`}
              aria-label="User account menu"
            >
              <div className="relative shrink-0">
                <img
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover ring-1 ring-[#cef79e]/60"
                  src={user.avatar}
                />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#a7e26e] ring-1 ring-[#111819]" />
              </div>
              <span
                className={`text-xs font-semibold hidden sm:inline font-sans-main max-w-[90px] truncate ${
                  theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'
                }`}
              >
                {user.name.split(' ')[0]}
              </span>
              <ChevronDown
                size={12}
                className={`opacity-60 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Profile Dropdown Menu */}
            <ProfileDropdown
              isOpen={isProfileDropdownOpen}
              onClose={() => setIsProfileDropdownOpen(false)}
              theme={theme}
              user={user}
              onOpenProfile={onOpenProfile}
              onOpenAccountSettings={onOpenAccountSettings}
              onOpenSecurity={onOpenSecurity}
              onOpenPrivacy={onOpenPrivacy}
              onSignOut={onSignOut}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

import {
  LayoutDashboard,
  Map,
  Cpu,
  Bot,
  Zap,
  Thermometer,
  ShieldCheck,
  Leaf,
  RefreshCw,
  Users,
  BarChart3,
  Puzzle,
  Settings,
  Plus,
  Mic,
  Bug,
  MessageSquare,
  Network,
  FileText,
} from 'lucide-react';
import { NavigationTab, AestheticTheme } from '../types';

interface NavigationSidebarProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  theme: AestheticTheme;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenAddDevice: () => void;
}

export function NavigationSidebar({
  activeTab,
  onSelectTab,
  theme,
  isOpenMobile,
  onCloseMobile,
  onOpenAddDevice,
}: NavigationSidebarProps) {
  const navItems = [
    { id: 'dashboard' as NavigationTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'documentation' as NavigationTab, label: 'Project Docs', icon: FileText, badge: '.DOCX', badgeBg: 'bg-[#cef79e]/20 text-[#cef79e]' },
    { id: 'voice-control' as NavigationTab, label: 'Voice Control', icon: Mic, badge: 'Live', badgeColor: 'text-[#cef79e]' },
    { id: 'debugger' as NavigationTab, label: 'Code Debugger', icon: Bug, badge: 'v2.1' },
    { id: 'chat' as NavigationTab, label: 'Chat AI', icon: MessageSquare, isNew: true },
    { id: 'context' as NavigationTab, label: 'Unified Context', icon: Network, badge: '4-Way' },
    { id: 'floor-plan' as NavigationTab, label: 'Floor Plan', icon: Map },
    { id: 'devices' as NavigationTab, label: 'Devices', icon: Cpu, badge: '27' },
    { id: 'ai-assistant' as NavigationTab, label: 'AI Assistant', icon: Bot },
    { id: 'energy' as NavigationTab, label: 'Energy', icon: Zap },
    { id: 'climate' as NavigationTab, label: 'Climate', icon: Thermometer, badge: '24°C', badgeColor: 'text-[#cef79e]' },
    { id: 'security' as NavigationTab, label: 'Security', icon: ShieldCheck, isDot: true },
    { id: 'environment' as NavigationTab, label: 'Environment', icon: Leaf, badge: 'Optimal', badgeBg: 'bg-[#cef79e]/15 text-[#cef79e]' },
    { id: 'automations' as NavigationTab, label: 'Automations', icon: RefreshCw, badge: '12' },
    { id: 'members' as NavigationTab, label: 'Members', icon: Users, badge: '4' },
    { id: 'analytics' as NavigationTab, label: 'Analytics', icon: BarChart3 },
    { id: 'integrations' as NavigationTab, label: 'Integrations', icon: Puzzle, badge: '19' },
    { id: 'settings' as NavigationTab, label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          id="mobile-backdrop"
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        id="main-sidebar"
        className={`fixed left-0 top-14 bottom-0 w-60 z-40 flex flex-col justify-between py-3 transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${
          theme === 'cosmic'
            ? 'bg-[#111819]/95 backdrop-blur-xl border-r border-[#c9cbbe]/15'
            : 'bg-[#f7f7f5] border-r border-[#c9cbbe]/40 text-[#222f30]'
        }`}
      >
        {/* Navigation list */}
        <div className="overflow-y-auto px-2 space-y-0.5 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between h-10 px-3 rounded-lg text-sm transition-all group ${
                  isActive
                    ? theme === 'cosmic'
                      ? 'bg-[#222f30] text-[#cef79e] font-semibold border border-[#cef79e]/30 shadow-[0_2px_12px_rgba(0,0,0,0.3)]'
                      : 'bg-[#e7e8e1] text-[#222f30] border-l-3 border-[#222f30] pl-2.5 font-semibold'
                    : theme === 'cosmic'
                    ? 'text-[#c9cbbe]/80 hover:text-[#f7f7f5] hover:bg-white/[0.04]'
                    : 'text-[#445e5f] hover:text-[#222f30] hover:bg-black/[0.04]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    size={17}
                    className={`transition-colors ${
                      isActive
                        ? theme === 'cosmic' ? 'text-[#cef79e]' : 'text-[#222f30]'
                        : theme === 'cosmic' ? 'text-[#c9cbbe]/70 group-hover:text-[#f7f7f5]' : 'text-[#445e5f] group-hover:text-[#222f30]'
                    }`}
                  />
                  <span className="font-sans-main text-[13px]">{item.label}</span>
                </div>

                {/* Badges */}
                {item.badge && (
                  <span
                    className={`font-telemetry text-[10px] px-1.5 py-0.5 rounded ${
                      item.badgeBg ||
                      (theme === 'cosmic' ? 'bg-white/5 text-[#c9cbbe]' : 'bg-[#e7e8e1] text-[#445e5f]')
                    } ${item.badgeColor || ''}`}
                  >
                    {item.badge}
                  </span>
                )}

                {item.isNew && (
                  <span className="flex items-center gap-1 text-[9px] font-semibold font-telemetry px-1.5 py-0.5 rounded bg-[#cef79e]/20 text-[#cef79e] border border-[#cef79e]/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a7e26e] animate-ping" />
                    AI
                  </span>
                )}

                {item.isDot && (
                  <span className="w-2 h-2 rounded-full bg-[#a7e26e] shadow-[0_0_6px_rgba(167,226,110,0.8)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Area: Hub Online & Add Device */}
        <div className={`px-3 pt-2 space-y-2 border-t ${theme === 'cosmic' ? 'border-[#c9cbbe]/15' : 'border-[#c9cbbe]/30'}`}>
          <div className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${
            theme === 'cosmic'
              ? 'bg-[#1a2526] border-[#c9cbbe]/15'
              : 'bg-[#e7e8e1] border-[#c9cbbe]/40 text-[#222f30]'
          }`}>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#a7e26e] animate-pulse shadow-[0_0_6px_rgba(167,226,110,0.8)]" />
              <span className={`text-xs font-semibold font-sans-main ${theme === 'cosmic' ? 'text-[#f7f7f5]' : 'text-[#222f30]'}`}>
                Hub Synchronized
              </span>
            </div>
            <span className={`font-telemetry text-[10px] ${theme === 'cosmic' ? 'text-[#c9cbbe]' : 'text-[#445e5f]'}`}>0.8ms</span>
          </div>

          <button
            id="sidebar-add-device-btn"
            onClick={onOpenAddDevice}
            className={`w-full flex items-center justify-center gap-1.5 h-9 rounded-lg border border-dashed text-xs font-semibold font-sans-main transition-all ${
              theme === 'cosmic'
                ? 'border-[#c9cbbe]/30 hover:border-[#cef79e] text-[#c9cbbe] hover:text-[#cef79e] hover:bg-[#cef79e]/5'
                : 'border-[#445e5f]/40 hover:border-[#222f30] text-[#445e5f] hover:text-[#222f30] hover:bg-black/5'
            }`}
          >
            <Plus size={14} />
            <span>Add Hardware Device</span>
          </button>
        </div>
      </aside>
    </>
  );
}

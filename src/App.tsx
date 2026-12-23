import { useState, useEffect } from 'react';
import {
  NavigationTab,
  AestheticTheme,
  SmartDevice,
  RoomData,
  ScenePreset,
  ActivityLogItem,
  EdgeMeshProtocol,
  AuthenticatedSession,
  UnifiedContextState,
  AuthSessionState,
  UserProfile,
} from './types';
import {
  INITIAL_DEVICES,
  INITIAL_ROOMS,
  INITIAL_SCENES,
  INITIAL_ACTIVITIES,
  INITIAL_CHAT_MESSAGES,
  INITIAL_PREDICTIVE_SUGGESTIONS,
  INITIAL_EDGE_PROTOCOLS,
  INITIAL_SESSIONS,
} from './data/initialData';
import {
  getStoredAuthSession,
  saveAuthSession,
  getStoredUserProfile,
  saveUserProfile,
  addAuditLogItem,
  DEFAULT_USER_PROFILE,
} from './services/authService';
import { LoginPage } from './components/auth/LoginPage';
import { TwoFactorVerificationModal } from './components/auth/TwoFactorVerificationModal';
import { TwoFactorSetupModal } from './components/auth/TwoFactorSetupModal';
import { UserProfileModal } from './components/auth/UserProfileModal';
import { SecuritySettingsModal } from './components/auth/SecuritySettingsModal';
import { AccountPrivacyModal } from './components/auth/AccountPrivacyModal';
import { ProjectDocumentationModal } from './components/ProjectDocumentationModal';
import { TopBar } from './components/TopBar';
import { NavigationSidebar } from './components/NavigationSidebar';
import { RightUtilityDrawer } from './components/RightUtilityDrawer';
import { DashboardView } from './components/views/DashboardView';
import { HeroLandingPage } from './components/HeroLandingPage';
import { DevicesView } from './components/views/DevicesView';
import { AIAssistantView } from './components/views/AIAssistantView';
import { FloorPlanView } from './components/views/FloorPlanView';
import { EnergyView } from './components/views/EnergyView';
import { SettingsView } from './components/views/SettingsView';
import { AdditionalViews } from './components/views/AdditionalViews';
import { VoiceControlView } from './components/views/VoiceControlView';
import { CodeDebuggerView } from './components/views/CodeDebuggerView';
import { ChatAIView } from './components/views/ChatAIView';
import { UnifiedContextView } from './components/views/UnifiedContextView';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { AddDeviceModal } from './components/AddDeviceModal';
import { BatchActionModal } from './components/BatchActionModal';
import { Check, Sparkles, Shield, User, LogOut, Key } from 'lucide-react';

export default function App() {
  // Authentication & Security State
  const [authSession, setAuthSession] = useState<AuthSessionState>(() => getStoredAuthSession());
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => getStoredUserProfile());

  // Security & Account Modals
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [is2FASetupModalOpen, setIs2FASetupModalOpen] = useState(false);
  const [isAccountPrivacyModalOpen, setIsAccountPrivacyModalOpen] = useState(false);
  const [accountPrivacyMode, setAccountPrivacyMode] = useState<'account' | 'privacy'>('account');

  // Navigation & Theme State
  const [showHeroLanding, setShowHeroLanding] = useState<boolean>(true);
  const [isDocumentationModalOpen, setIsDocumentationModalOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [theme, setTheme] = useState<AestheticTheme>('cosmic');

  // Application Data State
  const [devices, setDevices] = useState<SmartDevice[]>(INITIAL_DEVICES);
  const [rooms, setRooms] = useState<RoomData[]>(INITIAL_ROOMS);
  const [scenes, setScenes] = useState<ScenePreset[]>(INITIAL_SCENES);
  const [activities, setActivities] = useState<ActivityLogItem[]>(INITIAL_ACTIVITIES);
  const [predictiveSuggestions, setPredictiveSuggestions] = useState(INITIAL_PREDICTIVE_SUGGESTIONS);
  const [protocols, setProtocols] = useState<EdgeMeshProtocol[]>(INITIAL_EDGE_PROTOCOLS);
  const [sessions, setSessions] = useState<AuthenticatedSession[]>(INITIAL_SESSIONS);

  // UI Modal & Drawer States
  const [isRightDrawerOpen, setIsRightDrawerOpen] = useState(false);
  const [rightDrawerTab, setRightDrawerTab] = useState<'ai' | 'quick' | 'alerts'>('ai');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAddDeviceModalOpen, setIsAddDeviceModalOpen] = useState(false);
  const [isBatchActionModalOpen, setIsBatchActionModalOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<string>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Unified 4-Way Context State (Voice, Debugger, Chat, Hardware)
  const [unifiedContext, setUnifiedContext] = useState<UnifiedContextState>({
    voice: {
      lastCommand: 'Turn off bedroom lights',
      confidence: 0.992,
      timestamp: 'Just now',
      status: 'success',
      targetDevice: 'Bedroom Main Light',
    },
    debugger: {
      fileName: 'hvac-pid-optimizer.ts',
      code: '',
      errorsCount: 2,
      isPatched: false,
      lastAnalysis: 'TargetTemp string vulnerability and unbounded integral accumulator.',
      status: 'has_errors',
    },
    chat: {
      messageCount: 3,
      lastQuery: 'What is our current energy draw and can we save more during peak tariff hours?',
      lastResponse: 'Current load is 1,240W. Pre-cooling before peak hours can save ~₹45 today.',
      activeTopic: 'HVAC Energy Optimization',
      model: 'Gemini 2.5 Flash',
    },
    hardware: {
      activeDevicesCount: 24,
      totalDevicesCount: 27,
      totalPowerWatts: 1240,
      activeMode: 'Home',
      hubLatencyMs: 0.8,
    },
  });

  const handleExecuteVoiceCommand = (command: string) => {
    setUnifiedContext((prev) => ({
      ...prev,
      voice: {
        lastCommand: command,
        confidence: 0.989,
        timestamp: 'Just now',
        status: 'success',
        targetDevice: 'Estate Actuator',
      },
      hardware: {
        ...prev.hardware,
        activeDevicesCount: devices.filter((d) => d.isOn).length,
      },
    }));
  };

  const handleUpdateDebuggerContext = (updates: Partial<UnifiedContextState['debugger']>) => {
    setUnifiedContext((prev) => ({
      ...prev,
      debugger: {
        ...prev.debugger,
        ...updates,
      },
    }));
  };

  const handleUpdateChatContext = (updates: Partial<UnifiedContextState['chat']>) => {
    setUnifiedContext((prev) => ({
      ...prev,
      chat: {
        ...prev.chat,
        ...updates,
      },
    }));
  };

  // Keyboard shortcut listener (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Device Toggle Handler
  const handleToggleDevice = (id: string) => {
    setDevices((prev) =>
      prev.map((dev) => {
        if (dev.id === id) {
          const nextIsOn = !dev.isOn;
          const nextWatts = nextIsOn
            ? dev.powerWatts > 0
              ? dev.powerWatts
              : 25
            : 0;
          return {
            ...dev,
            isOn: nextIsOn,
            powerWatts: nextWatts,
            statusText: nextIsOn ? 'ON • Synchronized' : 'OFF',
          };
        }
        return dev;
      })
    );
    const target = devices.find((d) => d.id === id);
    if (target) {
      showToast(`${target.name} turned ${target.isOn ? 'OFF' : 'ON'}`);
    }
  };

  // Device Temperature Update Handler
  const handleUpdateDeviceTemp = (id: string, newTemp: number) => {
    setDevices((prev) =>
      prev.map((dev) => {
        if (dev.id === id) {
          return {
            ...dev,
            targetTemp: newTemp,
            statusText: `${newTemp}°C Cooling`,
          };
        }
        return dev;
      })
    );
  };

  // Scene Selection Handler
  const handleSelectScene = (sceneId: string) => {
    setScenes((prev) =>
      prev.map((s) => ({
        ...s,
        isActive: s.id === sceneId,
      }))
    );

    const activeScene = scenes.find((s) => s.id === sceneId);
    if (activeScene) {
      showToast(`Activated preset "${activeScene.name}"`);

      // Add activity log
      const newAct: ActivityLogItem = {
        id: `act-${Date.now()}`,
        source: 'Preset',
        category: 'lights',
        description: `Executed scene "${activeScene.name}" (${activeScene.activeDevicesText})`,
        timeAgo: 'Just now',
        authorBadge: 'ARJUN',
        authorBadgeType: 'user',
        icon: 'tune',
        statusIcon: 'check_circle',
      };
      setActivities((prev) => [newAct, ...prev]);
    }
  };

  // Room Action Handler
  const handleRoomAction = (roomId: string) => {
    if (roomId === 'office') {
      // Cool Down action
      setRooms((prev) =>
        prev.map((r) =>
          r.id === 'office'
            ? { ...r, temperature: 22, warning: undefined, statusText: 'Optimal (Cooling)' }
            : r
        )
      );
      handleUpdateDeviceTemp('office-ac', 22);
      showToast('Office AC set to 22°C Boost. Warning resolved.');
    } else if (roomId === 'living-room') {
      // Toggle living room devices
      const isCurrentlyActive = rooms.find((r) => r.id === 'living-room')?.activeDevicesCount ?? 0;
      const turnOff = isCurrentlyActive > 0;

      setRooms((prev) =>
        prev.map((r) =>
          r.id === 'living-room'
            ? {
                ...r,
                activeDevicesCount: turnOff ? 0 : 4,
                statusText: turnOff ? 'All off' : '4 devices on',
                actionLabel: turnOff ? 'Turn On' : 'Turn Off',
              }
            : r
        )
      );
      setDevices((prev) =>
        prev.map((d) =>
          d.room === 'Living Room'
            ? { ...d, isOn: !turnOff, statusText: !turnOff ? 'ON' : 'OFF' }
            : d
        )
      );
      showToast(`Living Room devices turned ${turnOff ? 'OFF' : 'ON'}`);
    } else {
      showToast(`Synchronized settings for ${roomId}`);
    }
  };

  // Suggestion Execution Handler
  const handleExecuteSuggestion = (sugId: string) => {
    setPredictiveSuggestions((prev) =>
      prev.map((s) => (s.id === sugId ? { ...s, executed: true } : s))
    );
    showToast('Autonomous suggestion executed across edge mesh.');
  };

  // Protocol Toggle Handler
  const handleToggleProtocol = (protoId: string) => {
    setProtocols((prev) =>
      prev.map((p) => (p.id === protoId ? { ...p, enabled: !p.enabled } : p))
    );
    showToast('Edge mesh protocol updated.');
  };

  // Revoke Session Handler
  const handleRevokeSession = (sessId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessId));
    showToast('Node session revoked and cryptographic keys cycled.');
  };

  // Device Added Handler
  const handleDeviceAdded = (newDevice: SmartDevice) => {
    setDevices((prev) => [newDevice, ...prev]);
    showToast(`Device "${newDevice.name}" added successfully.`);
  };

  // Batch Actions
  const handleTurnOffAllLights = () => {
    setDevices((prev) =>
      prev.map((d) => (d.category === 'lights' ? { ...d, isOn: false, statusText: 'OFF' } : d))
    );
    showToast('All 8 lights turned OFF.');
  };

  const handleLockAllDoors = () => {
    setDevices((prev) =>
      prev.map((d) =>
        d.category === 'security'
          ? { ...d, isOn: true, statusText: 'Locked Securely' }
          : d
      )
    );
    showToast('All perimeter doors and deadbolts secured.');
  };

  const handleSetAllAcEco = () => {
    setDevices((prev) =>
      prev.map((d) =>
        d.category === 'climate'
          ? { ...d, targetTemp: 24, statusText: '24°C Eco Cooling' }
          : d
      )
    );
    showToast('All HVAC inverters set to 24°C Eco.');
  };

  // Auth & Security Handlers
  const handleLoginSuccess = (user: UserProfile, requires2FA: boolean, rememberMe: boolean) => {
    if (requires2FA) {
      const updated: AuthSessionState = {
        isAuthenticated: false,
        pendingTwoFactor: true,
        user: null,
        pendingUser: user,
        sessionToken: null,
        loginTimestamp: null,
        trustedDevice: false,
        rememberMe,
      };
      setAuthSession(updated);
      saveAuthSession(updated);
      showToast('Authentication cleared initial gate. Google Authenticator 2FA required.');
    } else {
      const updated: AuthSessionState = {
        isAuthenticated: true,
        pendingTwoFactor: false,
        user,
        pendingUser: null,
        sessionToken: `token-${Date.now()}`,
        loginTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        trustedDevice: true,
        rememberMe,
      };
      setCurrentUser(user);
      saveUserProfile(user);
      setAuthSession(updated);
      saveAuthSession(updated);
      addAuditLogItem({
        event: 'Successful Session Authentication',
        ipAddress: '103.14.120.45',
        location: 'Mumbai, India',
        device: 'Desktop Browser (Chrome / macOS)',
        status: 'success',
        method: 'Google OAuth 2.0 Client',
        details: `Signed in as ${user.email} with rememberMe=${rememberMe}.`,
      });
      showToast(`Welcome back, ${user.name}!`);
    }
  };

  const handleTwoFactorSuccess = (trustedDevice: boolean) => {
    const finalUser = authSession.pendingUser || currentUser || DEFAULT_USER_PROFILE;
    const updated: AuthSessionState = {
      isAuthenticated: true,
      pendingTwoFactor: false,
      user: finalUser,
      pendingUser: null,
      sessionToken: `token-2fa-${Date.now()}`,
      loginTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      trustedDevice,
      rememberMe: authSession.rememberMe,
    };
    setCurrentUser(finalUser);
    saveUserProfile(finalUser);
    setAuthSession(updated);
    saveAuthSession(updated);
    addAuditLogItem({
      event: 'Two-Factor Challenge Passed',
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Desktop Browser (Chrome / macOS)',
      status: 'success',
      method: 'Google Authenticator (TOTP RFC 6238)',
      details: `2FA PIN accepted with trustedDevice=${trustedDevice}.`,
    });
    showToast(`2FA Verified. Welcome, ${finalUser.name}!`);
  };

  const handleSignOut = () => {
    const updated: AuthSessionState = {
      isAuthenticated: false,
      pendingTwoFactor: false,
      user: null,
      pendingUser: null,
      sessionToken: null,
      loginTimestamp: null,
      trustedDevice: false,
      rememberMe: false,
    };
    setAuthSession(updated);
    saveAuthSession(updated);
    addAuditLogItem({
      event: 'User Explicit Sign Out',
      ipAddress: '103.14.120.45',
      location: 'Mumbai, India',
      device: 'Desktop Browser (Chrome / macOS)',
      status: 'warning',
      method: 'Session Termination API',
      details: 'Active estate session cleared from client keystore.',
    });
    showToast('Signed out of ARIA Smart Estate.');
  };

  const handleUpdateUserProfile = (updated: UserProfile) => {
    setCurrentUser(updated);
    saveUserProfile(updated);
    if (authSession.isAuthenticated) {
      setAuthSession((prev) => {
        const next = { ...prev, user: updated };
        saveAuthSession(next);
        return next;
      });
    }
  };

  // If on hero landing page, render Hero Landing Page with launch action
  if (showHeroLanding) {
    return (
      <div className="relative">
        <HeroLandingPage
          theme={theme}
          onGetStarted={() => setShowHeroLanding(false)}
          onSignIn={() => setShowHeroLanding(false)}
          isAuthenticated={authSession.isAuthenticated}
        />
        {/* Toast Feedback Notification */}
        {toastMessage && (
          <div
            id="toast-notification"
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#162223] border border-[#a7e26e]/50 text-[#f7f7f5] text-xs font-sans-main shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-3 duration-200"
          >
            <div className="w-5 h-5 rounded-full bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
              <Check size={12} />
            </div>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  // If user is not authenticated, render Login Page + 2FA Challenge Modal
  if (!authSession.isAuthenticated) {
    return (
      <div className="relative">
        <LoginPage
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'cosmic' ? 'editorial' : 'cosmic'))}
          onLoginSuccess={handleLoginSuccess}
          showToast={showToast}
        />

        {/* 2FA Verification Modal */}
        <TwoFactorVerificationModal
          isOpen={authSession.pendingTwoFactor}
          theme={theme}
          user={authSession.pendingUser || currentUser}
          rememberMe={authSession.rememberMe}
          onSuccess={handleTwoFactorSuccess}
          onCancel={() => {
            setAuthSession((prev) => ({ ...prev, pendingTwoFactor: false }));
            showToast('2FA verification cancelled.');
          }}
          showToast={showToast}
        />

        {/* Toast Feedback Notification */}
        {toastMessage && (
          <div
            id="toast-notification"
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#162223] border border-[#a7e26e]/50 text-[#f7f7f5] text-xs font-sans-main shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-3 duration-200"
          >
            <div className="w-5 h-5 rounded-full bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
              <Check size={12} />
            </div>
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans-main ${
        theme === 'cosmic' ? 'bg-[#0d1415] text-[#f7f7f5]' : 'bg-[#f7f7f5] text-[#222f30]'
      }`}
    >
      {/* Fixed Top Bar */}
      <TopBar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'cosmic' ? 'editorial' : 'cosmic'))}
        onOpenSearch={() => setIsCommandPaletteOpen(true)}
        unreadAlertsCount={3}
        onOpenDocumentation={() => setIsDocumentationModalOpen(true)}
        onToggleAlerts={() => {
          setRightDrawerTab('alerts');
          setIsRightDrawerOpen(true);
        }}
        onToggleAiChat={() => {
          setRightDrawerTab('ai');
          setIsRightDrawerOpen((prev) => !prev);
        }}
        isRightDrawerOpen={isRightDrawerOpen}
        onToggleMobileNav={() => setIsMobileNavOpen((prev) => !prev)}
        isMobileNavOpen={isMobileNavOpen}
        activeDrawerTab={rightDrawerTab}
        user={currentUser}
        onOpenHeroPage={() => setShowHeroLanding(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAccountSettings={() => {
          setAccountPrivacyMode('account');
          setIsAccountPrivacyModalOpen(true);
        }}
        onOpenSecurity={() => setIsSecurityModalOpen(true)}
        onOpenPrivacy={() => {
          setAccountPrivacyMode('privacy');
          setIsAccountPrivacyModalOpen(true);
        }}
        onSignOut={handleSignOut}
      />

      {/* Navigation Left Sidebar */}
      <NavigationSidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'documentation') {
            setIsDocumentationModalOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        theme={theme}
        isOpenMobile={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
        onOpenAddDevice={() => setIsAddDeviceModalOpen(true)}
      />

      {/* Main Content Area */}
      <main
        id="main-viewport"
        className={`pt-16 sm:pt-18 px-4 sm:px-6 lg:pl-66 transition-all duration-300 ${
          isRightDrawerOpen ? 'lg:pr-84' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto py-2">
          {activeTab === 'dashboard' && (
            <DashboardView
              theme={theme}
              rooms={rooms}
              scenes={scenes}
              activities={activities}
              onSelectScene={handleSelectScene}
              onRoomAction={handleRoomAction}
              onNavigate={(tab) => setActiveTab(tab)}
              activeMode={activeMode}
              onChangeMode={(mode) => {
                setActiveMode(mode);
                showToast(`Switched estate mode to ${mode.toUpperCase()}`);
              }}
              unifiedContext={unifiedContext}
            />
          )}

          {activeTab === 'voice-control' && (
            <VoiceControlView
              theme={theme}
              devices={devices}
              onToggleDevice={handleToggleDevice}
              onUpdateDeviceTemp={handleUpdateDeviceTemp}
              onExecuteVoiceCommand={handleExecuteVoiceCommand}
              unifiedContext={unifiedContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'debugger' && (
            <CodeDebuggerView
              theme={theme}
              unifiedContext={unifiedContext}
              onUpdateDebuggerContext={handleUpdateDebuggerContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'chat' && (
            <ChatAIView
              theme={theme}
              unifiedContext={unifiedContext}
              devices={devices}
              onToggleDevice={handleToggleDevice}
              onUpdateDeviceTemp={handleUpdateDeviceTemp}
              onUpdateChatContext={handleUpdateChatContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'context' && (
            <UnifiedContextView
              theme={theme}
              unifiedContext={unifiedContext}
              devices={devices}
              onNavigate={(tab) => setActiveTab(tab)}
              onExecuteVoiceCommand={handleExecuteVoiceCommand}
              onUpdateDebuggerContext={handleUpdateDebuggerContext}
              onUpdateChatContext={handleUpdateChatContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'devices' && (
            <DevicesView
              theme={theme}
              devices={devices}
              onToggleDevice={handleToggleDevice}
              onUpdateDeviceTemp={handleUpdateDeviceTemp}
              onOpenAddDevice={() => setIsAddDeviceModalOpen(true)}
              onOpenBatchAction={() => setIsBatchActionModalOpen(true)}
            />
          )}

          {activeTab === 'ai-assistant' && (
            <AIAssistantView
              theme={theme}
              initialMessages={INITIAL_CHAT_MESSAGES}
              predictiveSuggestions={predictiveSuggestions}
              onExecuteSuggestion={handleExecuteSuggestion}
            />
          )}

          {activeTab === 'floor-plan' && (
            <FloorPlanView
              theme={theme}
              rooms={rooms}
              devices={devices}
              onToggleDevice={handleToggleDevice}
            />
          )}

          {activeTab === 'energy' && <EnergyView theme={theme} />}

          {activeTab === 'settings' && (
            <SettingsView
              theme={theme}
              protocols={protocols}
              sessions={sessions}
              onToggleProtocol={handleToggleProtocol}
              onRevokeSession={handleRevokeSession}
            />
          )}

          {(activeTab === 'climate' ||
            activeTab === 'security' ||
            activeTab === 'environment' ||
            activeTab === 'automations' ||
            activeTab === 'members' ||
            activeTab === 'analytics' ||
            activeTab === 'integrations') && (
            <AdditionalViews
              view={activeTab}
              theme={theme}
              devices={devices}
              onToggleDevice={handleToggleDevice}
              onUpdateDeviceTemp={handleUpdateDeviceTemp}
            />
          )}
        </div>
      </main>

      {/* Collapsible Right Utility Drawer (AI Chat / Quick Controls / Alerts) */}
      <RightUtilityDrawer
        isOpen={isRightDrawerOpen}
        onClose={() => setIsRightDrawerOpen(false)}
        theme={theme}
        devices={devices}
        onToggleDevice={handleToggleDevice}
        onUpdateDeviceTemp={handleUpdateDeviceTemp}
        activeTab={rightDrawerTab}
        onTabChange={(tab) => setRightDrawerTab(tab)}
        unreadAlertsCount={3}
      />

      {/* Command Palette Modal (⌘K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(tab) => setActiveTab(tab)}
        devices={devices}
        rooms={rooms}
        scenes={scenes}
        onToggleDevice={handleToggleDevice}
        onSelectScene={handleSelectScene}
      />

      {/* Add Device Pairing Modal */}
      <AddDeviceModal
        isOpen={isAddDeviceModalOpen}
        onClose={() => setIsAddDeviceModalOpen(false)}
        onDeviceAdded={handleDeviceAdded}
      />

      {/* Batch Actions Modal */}
      <BatchActionModal
        isOpen={isBatchActionModalOpen}
        onClose={() => setIsBatchActionModalOpen(false)}
        onTurnOffAllLights={handleTurnOffAllLights}
        onLockAllDoors={handleLockAllDoors}
        onSetAllAcEco={handleSetAllAcEco}
      />

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        theme={theme}
        user={currentUser}
        onUpdateUser={handleUpdateUserProfile}
        showToast={showToast}
      />

      {/* Security & Access Governance Modal */}
      <SecuritySettingsModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
        theme={theme}
        user={currentUser}
        onOpen2FASetup={() => setIs2FASetupModalOpen(true)}
        showToast={showToast}
        onUserUpdated={handleUpdateUserProfile}
      />

      {/* 2FA Configuration Wizard Modal */}
      <TwoFactorSetupModal
        isOpen={is2FASetupModalOpen}
        onClose={() => setIs2FASetupModalOpen(false)}
        theme={theme}
        showToast={showToast}
        onConfigChanged={() => {
          handleUpdateUserProfile({ ...currentUser, twoFactorEnabled: true });
        }}
      />

      {/* Account Preferences & Privacy Data Modal */}
      <AccountPrivacyModal
        isOpen={isAccountPrivacyModalOpen}
        mode={accountPrivacyMode}
        onClose={() => setIsAccountPrivacyModalOpen(false)}
        theme={theme}
        user={currentUser}
        showToast={showToast}
        onSignOut={handleSignOut}
      />

      {/* Persistent Security & Active Session Quick Access Bar (Bottom Left) */}
      <aside
        aria-label="Security quick status"
        className={`fixed bottom-4 left-4 z-40 hidden md:flex items-center gap-2.5 px-3 py-2 rounded-2xl border shadow-xl backdrop-blur-md text-xs font-telemetry transition-all ${
          theme === 'cosmic'
            ? 'bg-[#141f20]/90 border-[#c9cbbe]/20 text-[#f7f7f5]'
            : 'bg-white/95 border-[#c9cbbe] text-[#222f30]'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#a7e26e] animate-pulse" />
          <Shield size={13} className="text-[#a7e26e]" />
          <span className="font-semibold">{currentUser.twoFactorEnabled ? '2FA Google Auth Active' : '2FA Available'}</span>
        </div>
        <div className="w-[1px] h-3 bg-[#c9cbbe]/30" />
        <button
          onClick={() => setIsSecurityModalOpen(true)}
          className="hover:text-[#cef79e] transition-colors"
        >
          Security
        </button>
        <button
          onClick={() => setIsProfileModalOpen(true)}
          className="hover:text-[#cef79e] transition-colors"
        >
          Profile
        </button>
        <button
          onClick={handleSignOut}
          className="text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
          title="Sign out of estate node"
        >
          <LogOut size={11} />
          <span>Exit</span>
        </button>
      </aside>

      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div
          id="toast-notification"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-[#162223] border border-[#a7e26e]/50 text-[#f7f7f5] text-xs font-sans-main shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-3 duration-200"
        >
          <div className="w-5 h-5 rounded-full bg-[#cef79e]/20 text-[#cef79e] flex items-center justify-center">
            <Check size={12} />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

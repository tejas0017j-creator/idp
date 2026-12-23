export type NavigationTab =
  | 'dashboard'
  | 'voice-control'
  | 'debugger'
  | 'chat'
  | 'context'
  | 'floor-plan'
  | 'devices'
  | 'ai-assistant'
  | 'energy'
  | 'climate'
  | 'security'
  | 'environment'
  | 'automations'
  | 'members'
  | 'analytics'
  | 'integrations'
  | 'settings'
  | 'documentation';

export type AestheticTheme = 'cosmic' | 'editorial';

export type DeviceCategory =
  | 'all'
  | 'lights'
  | 'climate'
  | 'security'
  | 'sensors'
  | 'entertainment'
  | 'appliances'
  | 'custom';

export type DeviceStatus = 'online' | 'offline' | 'warning' | 'standby';

export interface SmartDevice {
  id: string;
  name: string;
  room: string;
  category: DeviceCategory;
  protocol: string; // e.g. 'Zigbee • LR', 'WiFi • Active View'
  isOn: boolean;
  powerWatts: number;
  statusText: string;
  status: DeviceStatus;
  temperature?: number;
  targetTemp?: number;
  coolingMode?: 'cool' | 'heat' | 'fan' | 'auto';
  fanSpeed?: 'auto' | 'low' | 'med' | 'high';
  brightness?: number;
  batteryPct?: number;
  humidity?: number;
  aqi?: number;
  model?: string;
  connectionType?: string;
  runningTime?: string;
  costPerHour?: number;
  weeklyHistory?: number[]; // 7 days
  linkedAutomations?: Array<{ id: string; name: string; active: boolean }>;
}

export interface RoomData {
  id: string;
  name: string;
  icon: string;
  temperature: number;
  targetTemp?: number;
  activeDevicesCount: number;
  totalDevicesCount: number;
  statusText: string;
  warning?: string;
  actionLabel: string;
  deviceTypes: string[]; // icon names
  energyWatts: number;
  humidity: number;
  lux: number;
}

export interface ScenePreset {
  id: string;
  name: string;
  emoji: string;
  subtitle: string;
  activeDevicesText: string;
  isActive: boolean;
}

export interface ActivityLogItem {
  id: string;
  source: string;
  category: 'ai' | 'security' | 'lights' | 'energy' | 'climate' | 'system';
  description: string;
  timeAgo: string;
  authorBadge: string;
  authorBadgeType: 'ai' | 'user' | 'automation' | 'system' | 'auto';
  icon: string;
  statusIcon: string;
  isAlert?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'aria';
  time: string;
  text: string;
  pathBadge?: string;
  breakdown?: Array<{
    name: string;
    kwh: number;
    pct: number;
    color: string;
    icon: string;
  }>;
  savingsNote?: string;
  savingsAmount?: string;
  isRuleDraft?: boolean;
  ruleData?: {
    title: string;
    status: string;
    ifConditions: string[];
    thenActions: string[];
  };
}

export interface PredictiveSuggestion {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeType: 'tertiary' | 'primary' | 'secondary';
  actionLabel: string;
  executed?: boolean;
}

export interface EdgeMeshProtocol {
  id: string;
  title: string;
  description: string;
  meta: string[];
  enabled: boolean;
}

export interface AuthenticatedSession {
  id: string;
  deviceName: string;
  isCurrentNode?: boolean;
  network: string;
  encryption: string;
  lastHandshake: string;
  icon: string;
  status: 'active' | 'recent' | 'idle';
  ipAddress?: string;
  location?: string;
  browser?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  title: string;
  phone?: string;
  twoFactorEnabled: boolean;
  trustedDeviceCount: number;
  lastLogin: string;
  createdAt: string;
  estateAccessLevel: string;
  notifications: {
    securityAlerts: boolean;
    deviceOffline: boolean;
    energyThreshold: boolean;
    smsAlerts: boolean;
  };
}

export interface SecurityAuditLogItem {
  id: string;
  timestamp: string;
  event: string;
  ipAddress: string;
  location: string;
  device: string;
  status: 'success' | 'warning' | 'blocked';
  method: string;
  details: string;
}

export interface TwoFactorConfig {
  isEnabled: boolean;
  secretKey: string;
  qrCodeUrl: string;
  backupCodes: string[];
  lastVerifiedAt?: string;
}

export interface AuthSessionState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  token?: string | null;
  sessionToken?: string | null;
  loginTimestamp?: string | null;
  pendingTwoFactor: boolean;
  pendingUser?: UserProfile | null;
  rememberMe: boolean;
  trustedDevice: boolean;
  sessionExpiry?: number;
}

export interface UnifiedContextState {
  voice: {
    lastCommand: string;
    confidence: number;
    timestamp: string;
    status: 'success' | 'executing' | 'idle' | 'error';
    targetDevice?: string;
  };
  debugger: {
    fileName: string;
    code: string;
    errorsCount: number;
    isPatched: boolean;
    lastAnalysis: string;
    status: 'clean' | 'has_errors' | 'patched';
  };
  chat: {
    messageCount: number;
    lastQuery: string;
    lastResponse: string;
    activeTopic: string;
    model: string;
  };
  hardware: {
    activeDevicesCount: number;
    totalDevicesCount: number;
    totalPowerWatts: number;
    activeMode: string;
    hubLatencyMs: number;
  };
}

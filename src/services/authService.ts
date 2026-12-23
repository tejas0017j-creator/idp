import {
  UserProfile,
  AuthSessionState,
  SecurityAuditLogItem,
  TwoFactorConfig,
  AuthenticatedSession,
} from '../types';
import { HOTLINKED_ASSETS } from '../data/initialData';

const STORAGE_KEY_SESSION = 'aria_auth_session_v3';
const STORAGE_KEY_PROFILE = 'aria_user_profile_v3';
const STORAGE_KEY_LOGS = 'aria_security_logs_v3';
const STORAGE_KEY_2FA = 'aria_2fa_config_v3';
const STORAGE_KEY_SESSIONS = 'aria_active_sessions_v3';

export const DEFAULT_USER: UserProfile = {
  id: 'usr-estate-architect-01',
  name: 'Tejas Kumar',
  email: 'sabitaghadai03@gmail.com',
  avatar: HOTLINKED_ASSETS.avatar,
  role: 'Lead Estate Architect',
  title: 'Estate Super Administrator',
  phone: '+91 98200 48210',
  twoFactorEnabled: true,
  trustedDeviceCount: 3,
  lastLogin: 'Today at 07:15 AM',
  createdAt: 'Oct 14, 2025',
  estateAccessLevel: 'Tier 1 • Full Biometric Master Control',
  notifications: {
    securityAlerts: true,
    deviceOffline: true,
    energyThreshold: false,
    smsAlerts: true,
  },
};

export const DEFAULT_USER_PROFILE = DEFAULT_USER;

export const INITIAL_AUDIT_LOGS: SecurityAuditLogItem[] = [
  {
    id: 'log-001',
    timestamp: 'Today at 07:15:22 AM',
    event: 'Google OAuth 2.0 Login + TOTP 2FA',
    ipAddress: '103.14.120.45',
    location: 'Mumbai, India',
    device: 'MacBook Pro 16" (macOS 15.2)',
    status: 'success',
    method: 'OAuth 2.0 + Authenticator',
    details: 'Authenticated successfully with Google Identity and 6-digit TOTP token.',
  },
  {
    id: 'log-002',
    timestamp: 'Yesterday at 09:42:10 PM',
    event: 'Biometric Handshake Verified',
    ipAddress: '103.14.120.45',
    location: 'Mumbai, India',
    device: 'iPhone 15 Pro (iOS 18.2)',
    status: 'success',
    method: 'Face ID + Biometric Keystore',
    details: 'Sub-second zero-knowledge local key exchange completed.',
  },
  {
    id: 'log-003',
    timestamp: 'Yesterday at 03:18:04 PM',
    event: 'Untrusted IP Challenge',
    ipAddress: '185.220.101.5',
    location: 'Frankfurt, Germany (Tor Exit Node)',
    device: 'Unknown Linux Box',
    status: 'blocked',
    method: 'Automated Gateway Shield',
    details: 'Perimeter gateway blocked unauthorized probing attempt before reaching OAuth endpoint.',
  },
  {
    id: 'log-004',
    timestamp: '2 days ago at 11:20:00 AM',
    event: 'Google OAuth 2.0 Token Refresh',
    ipAddress: '103.14.120.45',
    location: 'Mumbai, India',
    device: 'iPad Air M2 (iPadOS 18)',
    status: 'success',
    method: 'OAuth 2.0 Refresh Token',
    details: 'Access token renewed silently via Google OAuth STS protocol.',
  },
  {
    id: 'log-005',
    timestamp: '3 days ago at 08:00:15 AM',
    event: '2FA Backup Recovery Codes Regenerated',
    ipAddress: '103.14.120.45',
    location: 'Mumbai, India',
    device: 'MacBook Pro 16" (macOS 15.2)',
    status: 'warning',
    method: 'Security Portal Master Auth',
    details: 'User rotated emergency TOTP recovery codes in security settings.',
  },
];

export const INITIAL_2FA_CONFIG: TwoFactorConfig = {
  isEnabled: true,
  secretKey: 'JBSW Y3DP EHPK 3PXP JBSW Y3DP EHPK 3PXP',
  qrCodeUrl: 'otpauth://totp/ARIA%20Smart%20Estate:sabitaghadai03%40gmail.com?secret=JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP&issuer=ARIA%20Smart%20Home',
  backupCodes: [
    '8F3A-9K2L',
    '4E7C-1M9P',
    '6D2B-8V4T',
    '9X1Z-3W5Q',
    '2T8R-7Y6U',
    '5H4J-9P1M',
    '3K7N-8Q2V',
    '7L9P-4X1B',
  ],
  lastVerifiedAt: 'Today at 07:15 AM',
};

export const INITIAL_DEVICE_SESSIONS: AuthenticatedSession[] = [
  {
    id: 'sess-01',
    deviceName: 'MacBook Pro 16" (Current Device)',
    isCurrentNode: true,
    network: 'ARIA-Mesh-5G • Signal 99%',
    encryption: 'TLS 1.3 • AES-256-GCM',
    lastHandshake: 'Active now',
    icon: 'laptop',
    status: 'active',
    ipAddress: '103.14.120.45',
    location: 'Mumbai, India',
    browser: 'Chrome 128 / macOS 15.2',
  },
  {
    id: 'sess-02',
    deviceName: 'iPhone 15 Pro Max',
    isCurrentNode: false,
    network: 'Cellular 5G NR • Ultra Wideband',
    encryption: 'TLS 1.3 • ChaCha20-Poly1305',
    lastHandshake: '18m ago',
    icon: 'smartphone',
    status: 'recent',
    ipAddress: '103.14.120.98',
    location: 'Mumbai, India',
    browser: 'Safari 18 / iOS 18.2',
  },
  {
    id: 'sess-03',
    deviceName: 'Master Bedroom OLED Telemetry Tablet',
    isCurrentNode: false,
    network: 'Ethernet PoE • 1.0 Gbps Direct',
    encryption: 'mTLS • Hardware Enclave RSA 4096',
    lastHandshake: '2m ago',
    icon: 'tv',
    status: 'active',
    ipAddress: '192.168.1.104 (Local LAN)',
    location: 'Estate Master Suite',
    browser: 'ARIA Dedicated Display OS',
  },
  {
    id: 'sess-04',
    deviceName: 'Apple Watch Ultra 2',
    isCurrentNode: false,
    network: 'Bluetooth LE 5.3 + ARIA Local Beacon',
    encryption: 'AES-CCM 128 • Session Scrambler',
    lastHandshake: '35s ago',
    icon: 'watch',
    status: 'active',
    ipAddress: 'Direct BLE P2P',
    location: 'Near Study Hub',
    browser: 'watchOS Companion 11',
  },
];

// Helper to get stored auth session
export function getStoredAuthSession(): AuthSessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SESSION);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed;
    }
  } catch (e) {
    console.error('Error reading auth session:', e);
  }

  // Default initial session: Authenticated as Tejas Kumar
  const defaultSession: AuthSessionState = {
    isAuthenticated: true,
    user: DEFAULT_USER,
    token: 'aria_jwt_oauth2_' + Math.random().toString(36).substring(2),
    pendingTwoFactor: false,
    rememberMe: true,
    trustedDevice: true,
    sessionExpiry: Date.now() + 30 * 24 * 60 * 60 * 1000,
  };
  saveAuthSession(defaultSession);
  return defaultSession;
}

export function saveAuthSession(session: AuthSessionState): void {
  try {
    localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(session));
  } catch (e) {
    console.error('Error saving auth session:', e);
  }
}

export function getStoredUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading profile:', e);
  }
  return DEFAULT_USER;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Error saving profile:', e);
  }
}

export function getStored2FAConfig(): TwoFactorConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_2FA);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading 2FA config:', e);
  }
  return INITIAL_2FA_CONFIG;
}

export function save2FAConfig(config: TwoFactorConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY_2FA, JSON.stringify(config));
  } catch (e) {
    console.error('Error saving 2FA config:', e);
  }
}

export function getStoredAuditLogs(): SecurityAuditLogItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LOGS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading audit logs:', e);
  }
  return INITIAL_AUDIT_LOGS;
}

export function addAuditLogItem(item: Omit<SecurityAuditLogItem, 'id' | 'timestamp'>): void {
  const logs = getStoredAuditLogs();
  const newLog: SecurityAuditLogItem = {
    id: `log-${Date.now()}`,
    timestamp: 'Just now',
    ...item,
  };
  const updated = [newLog, ...logs];
  try {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(updated.slice(0, 50)));
  } catch (e) {
    console.error('Error saving audit log:', e);
  }
}

export function getStoredActiveSessions(): AuthenticatedSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SESSIONS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading sessions:', e);
  }
  return INITIAL_DEVICE_SESSIONS;
}

export function saveActiveSessions(sessions: AuthenticatedSession[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(sessions));
  } catch (e) {
    console.error('Error saving sessions:', e);
  }
}

// Generate new random recovery backup codes
export function generateBackupCodes(): string[] {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const codes: string[] = [];
  for (let i = 0; i < 8; i++) {
    let part1 = '';
    let part2 = '';
    for (let j = 0; j < 4; j++) {
      part1 += characters.charAt(Math.floor(Math.random() * characters.length));
      part2 += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    codes.push(`${part1}-${part2}`);
  }
  return codes;
}

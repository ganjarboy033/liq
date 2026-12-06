import { ItemPresenceState, MotionLevel, NxItem, NxKind, NxSource, UiThemeId } from '../types/nexora';

export interface AccentPreset {
  hex: string;
  name: string;
  lightContainer: string;
  lightOnContainer: string;
  darkPrimary: string;
  darkContainer: string;
}

export const NEXORA_ACCENT_PRESETS: AccentPreset[] = [
  {
    hex: '#7C4DFF',
    name: 'Lavender Photos',
    lightContainer: '#EDE7FF',
    lightOnContainer: '#381E72',
    darkPrimary: '#9D7BFF',
    darkContainer: '#34255C',
  },
  {
    hex: '#2787C7',
    name: 'Telegram Blue',
    lightContainer: '#E4F3FB',
    lightOnContainer: '#0F4C75',
    darkPrimary: '#5EAEE0',
    darkContainer: '#1F445F',
  },
  {
    hex: '#059669',
    name: 'Emerald Cloud',
    lightContainer: '#D1FAE5',
    lightOnContainer: '#064E3B',
    darkPrimary: '#34D399',
    darkContainer: '#123A2E',
  },
  {
    hex: '#DB2777',
    name: 'Rose Magenta',
    lightContainer: '#FCE7F3',
    lightOnContainer: '#831843',
    darkPrimary: '#F472B6',
    darkContainer: '#4F1B35',
  },
  {
    hex: '#D97706',
    name: 'Amber Gold',
    lightContainer: '#FEF3C7',
    lightOnContainer: '#78350F',
    darkPrimary: '#FBBF24',
    darkContainer: '#483014',
  },
];


export interface UiThemePalette {
  bg: string;
  surface: string;
  variant: string;
  text: string;
  muted: string;
  mesh: [string, string, string];
}

export interface UiThemePack {
  id: UiThemeId;
  name: string;
  tagline: string;
  accent: string;
  radius: number;
  light: UiThemePalette;
  dark: UiThemePalette;
}

/** 8 paket tema: Liquid Glass, Google Photos, Material 3, dst. */
export const NEXORA_UI_THEMES: UiThemePack[] = [
  {
    id: 'liquid',
    name: 'Liquid Glass',
    tagline: 'Kaca perak berkilau',
    accent: '#4F6BED',
    radius: 28,
    light: { bg: '#cfd6e2', surface: '#f4f7fc', variant: '#e3e9f3', text: '#141a26', muted: '#566178', mesh: ['#ffffff', '#9fb2d4', '#d8c9e6'] },
    dark: { bg: '#0d1118', surface: '#1a2130', variant: '#232c3f', text: '#eef2fb', muted: '#9aa6bf', mesh: ['#3a4a7a', '#1d2a4a', '#5a3d78'] },
  },
  {
    id: 'photos',
    name: 'Google Foto',
    tagline: 'Bersih, putih, lavender',
    accent: '#7C4DFF',
    radius: 24,
    light: { bg: '#faf8fe', surface: '#ffffff', variant: '#f2eef9', text: '#181523', muted: '#655f78', mesh: ['#ede7ff', '#e0f0ff', '#fde7f3'] },
    dark: { bg: '#110f18', surface: '#1b1826', variant: '#252134', text: '#f5f3ff', muted: '#a9a1c2', mesh: ['#34255c', '#1a2a4a', '#4a1f3d'] },
  },
  {
    id: 'material3',
    name: 'Material 3',
    tagline: 'Dynamic color ala Android',
    accent: '#6750A4',
    radius: 28,
    light: { bg: '#fef7ff', surface: '#ffffff', variant: '#ece6f0', text: '#1d1b20', muted: '#625b71', mesh: ['#eaddff', '#ffd8e4', '#d0e8ff'] },
    dark: { bg: '#141218', surface: '#211f26', variant: '#2b2930', text: '#e6e0e9', muted: '#cac4d0', mesh: ['#4f378b', '#633b48', '#1f3a5c'] },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    tagline: 'Hijau-ungu langit utara',
    accent: '#0EA5A4',
    radius: 30,
    light: { bg: '#e8f6f6', surface: '#f7fdfd', variant: '#d8eeee', text: '#0c2222', muted: '#456767', mesh: ['#a7f3d0', '#c4b5fd', '#a5f3fc'] },
    dark: { bg: '#07141a', surface: '#0f2229', variant: '#163038', text: '#e6fbfb', muted: '#8fb7b9', mesh: ['#0f766e', '#5b21b6', '#155e75'] },
  },
  {
    id: 'sakura',
    name: 'Sakura',
    tagline: 'Pink lembut & hangat',
    accent: '#DB2777',
    radius: 30,
    light: { bg: '#fdeef4', surface: '#fff8fb', variant: '#fbdfeb', text: '#2a1019', muted: '#7a4a5c', mesh: ['#fbcfe8', '#fde68a', '#e9d5ff'] },
    dark: { bg: '#170b11', surface: '#26121b', variant: '#341a26', text: '#ffeef5', muted: '#c79bb0', mesh: ['#831843', '#7c2d12', '#581c87'] },
  },
  {
    id: 'midnight',
    name: 'Midnight OLED',
    tagline: 'Hitam pekat hemat baterai',
    accent: '#60A5FA',
    radius: 26,
    light: { bg: '#e9eef7', surface: '#f8faff', variant: '#dde5f3', text: '#0b1220', muted: '#4b5a75', mesh: ['#bfdbfe', '#c7d2fe', '#e0e7ff'] },
    dark: { bg: '#000000', surface: '#0b0d12', variant: '#14181f', text: '#f2f6ff', muted: '#8d98ad', mesh: ['#1e3a8a', '#0f172a', '#312e81'] },
  },
  {
    id: 'forest',
    name: 'Forest',
    tagline: 'Hijau zamrud tenang',
    accent: '#059669',
    radius: 26,
    light: { bg: '#eaf5ee', surface: '#f8fdf9', variant: '#d9ecdf', text: '#0f2218', muted: '#4a6a57', mesh: ['#bbf7d0', '#d9f99d', '#a7f3d0'] },
    dark: { bg: '#07130c', surface: '#102018', variant: '#182d22', text: '#e9fbef', muted: '#93b9a2', mesh: ['#14532d', '#365314', '#134e4a'] },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    tagline: 'Jingga senja menyala',
    accent: '#EA580C',
    radius: 30,
    light: { bg: '#fff1e6', surface: '#fffaf5', variant: '#ffe2cc', text: '#2a1508', muted: '#7f5a43', mesh: ['#fed7aa', '#fecdd3', '#fde68a'] },
    dark: { bg: '#170d07', surface: '#27150b', variant: '#361e10', text: '#fff1e6', muted: '#c9a58b', mesh: ['#9a3412', '#9f1239', '#854d0e'] },
  },
];

export function getUiThemePack(id: UiThemeId | undefined): UiThemePack {
  return NEXORA_UI_THEMES.find((t) => t.id === id) ?? NEXORA_UI_THEMES[0];
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export interface ExpressiveThemeOptions {
  cardRadius?: number;
  cardOpacity?: number;
  cardGap?: 'tight' | 'normal' | 'airy';
  uiScale?: 'compact' | 'normal' | 'large';
  hasWallpaper?: boolean;
  uiTheme?: UiThemeId;
  motionLevel?: MotionLevel;
  animatedBackground?: boolean;
}

export function applyNexoraTheme(
  isDark: boolean,
  accentHex: string,
  opts: ExpressiveThemeOptions = {}
): void {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  // ---- Paket tema (Liquid / Photos / Material 3 ...) ----
  const pack = getUiThemePack(opts.uiTheme);
  const pal = isDark ? pack.dark : pack.light;
  root.dataset.nxTheme = pack.id;
  root.dataset.nxMotion = opts.motionLevel ?? 'premium';
  root.dataset.nxAnimbg = opts.animatedBackground === false ? 'off' : 'on';
  root.style.setProperty('--nx-bg', pal.bg);
  root.style.setProperty('--nx-surface', pal.surface);
  root.style.setProperty('--nx-surface-variant', pal.variant);
  root.style.setProperty('--nx-text', pal.text);
  root.style.setProperty('--nx-muted', pal.muted);
  root.style.setProperty('--nx-mesh-1', pal.mesh[0]);
  root.style.setProperty('--nx-mesh-2', pal.mesh[1]);
  root.style.setProperty('--nx-mesh-3', pal.mesh[2]);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', pal.bg);

  const preset = NEXORA_ACCENT_PRESETS.find(
    (p) => p.hex.toLowerCase() === accentHex.toLowerCase()
  );
  const rgb = hexToRgb(accentHex) ?? { r: 124, g: 77, b: 255 };

  if (preset) {
    if (!isDark) {
      root.style.setProperty('--nx-primary', preset.hex);
      root.style.setProperty('--nx-primary-container', preset.lightContainer);
      root.style.setProperty('--nx-on-primary-container', preset.lightOnContainer);
    } else {
      root.style.setProperty('--nx-primary', preset.darkPrimary);
      root.style.setProperty('--nx-primary-container', preset.darkContainer);
      root.style.setProperty('--nx-on-primary-container', '#EDE7FF');
    }
  } else {
    const safeHex = `#${((1 << 24) + (rgb.r << 16) + (rgb.g << 8) + rgb.b).toString(16).slice(1)}`;
    if (!isDark) {
      root.style.setProperty('--nx-primary', safeHex);
      root.style.setProperty('--nx-primary-container', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`);
      root.style.setProperty('--nx-on-primary-container', safeHex);
    } else {
      const lr = Math.min(255, Math.round(rgb.r + (255 - rgb.r) * 0.28));
      const lg = Math.min(255, Math.round(rgb.g + (255 - rgb.g) * 0.28));
      const lb = Math.min(255, Math.round(rgb.b + (255 - rgb.b) * 0.28));
      root.style.setProperty('--nx-primary', `rgb(${lr}, ${lg}, ${lb})`);
      root.style.setProperty('--nx-primary-container', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.26)`);
      root.style.setProperty('--nx-on-primary-container', '#F5F3FF');
    }
  }

  root.style.setProperty('--nx-border', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isDark ? 0.22 : 0.15})`);

  // Dynamic Grouped Expressive Card Radius & Inner Stack Radius
  const radius = Math.max(10, Math.min(36, opts.cardRadius ?? pack.radius));
  const innerRadius = Math.max(4, Math.min(12, Math.round(radius * 0.28)));
  root.style.setProperty('--nx-card-radius', `${radius}px`);
  root.style.setProperty('--nx-card-inner-radius', `${innerRadius}px`);

  // Dynamic Card Surface Transparency (kaca) - warna diambil dari paket tema
  const alphaPct = Math.max(45, Math.min(100, opts.cardOpacity ?? 72));
  const alpha = (alphaPct / 100).toFixed(2);
  const sRgb = hexToRgb(pal.surface) ?? { r: 255, g: 255, b: 255 };
  const vRgb = hexToRgb(pal.variant) ?? { r: 240, g: 240, b: 250 };
  const vAlpha = Math.max(0.45, Number(alpha) - 0.06).toFixed(2);
  root.style.setProperty('--nx-surface-dynamic', `rgba(${sRgb.r}, ${sRgb.g}, ${sRgb.b}, ${alpha})`);
  root.style.setProperty('--nx-surface-variant-dynamic', `rgba(${vRgb.r}, ${vRgb.g}, ${vRgb.b}, ${vAlpha})`);
  root.style.setProperty('--nx-glass', `rgba(${sRgb.r}, ${sRgb.g}, ${sRgb.b}, ${isDark ? 0.62 : 0.58})`);

  const gapPx = opts.cardGap === 'tight' ? '2px' : opts.cardGap === 'airy' ? '6px' : '3px';
  root.style.setProperty('--nx-stack-gap', gapPx);

  const fontSize = opts.uiScale === 'compact' ? '14.5px' : opts.uiScale === 'large' ? '16.5px' : '15.5px';
  root.style.setProperty('--nx-base-font-size', fontSize);
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val >= 10 || idx === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}

export function formatDateTime(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function formatTimeHMS(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function formatDateDMY(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export function formatDurationHMS(seconds?: number): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return '00:00:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatDayKey(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function formatDayGroupLabel(ms: number): string {
  const target = new Date(ms);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const targetStart = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  ).getTime();
  const diffDays = Math.round((todayStart - targetStart) / 86400000);
  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return 'Kemarin';
  return `${target.getDate()} ${MONTHS_ID[target.getMonth()]} ${target.getFullYear()}`;
}

export function formatFullIndonesianTimestamp(ms: number): string {
  const d = new Date(ms);
  const offsetMin = -d.getTimezoneOffset();
  const tzLabel =
    offsetMin === 420
      ? 'WIB'
      : offsetMin === 480
        ? 'WITA'
        : offsetMin === 540
          ? 'WIT'
          : 'Lokal';
  return `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}, ${formatTimeHMS(ms)} ${tzLabel}`;
}

export function inferMimeFromName(name: string): string {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  const map: Record<string, string> = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    gif: 'image/gif',
    svg: 'image/svg+xml',
    avif: 'image/avif',
    mp4: 'video/mp4',
    webm: 'video/webm',
    mov: 'video/quicktime',
    mkv: 'video/x-matroska',
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    ogg: 'audio/ogg',
    m4a: 'audio/mp4',
    pdf: 'application/pdf',
    zip: 'application/zip',
    rar: 'application/vnd.rar',
    '7z': 'application/x-7z-compressed',
    apk: 'application/vnd.android.package-archive',
    json: 'application/json',
    txt: 'text/plain',
    md: 'text/markdown',
    csv: 'text/csv',
    ts: 'text/typescript',
    tsx: 'text/typescript',
    js: 'text/javascript',
    kt: 'text/x-kotlin',
    html: 'text/html',
    css: 'text/css',
    xml: 'application/xml',
    yml: 'text/yaml',
    yaml: 'text/yaml',
  };
  return map[ext] ?? 'application/octet-stream';
}

export function inferKind(mime: string, name: string): NxKind {
  const m = mime.toLowerCase();
  const lower = name.toLowerCase();
  const ext = lower.split('.').pop() ?? '';
  if (/\.(zip|rar|7z|tar|gz|apk)\.(mp4|mov|mkv|avi|jpg|png)$/i.test(lower)) {
    return 'zip';
  }
  if (m.startsWith('image/') || ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'bmp', 'avif'].includes(ext)) {
    return 'photo';
  }
  if (m.startsWith('video/') || ['mp4', 'webm', 'mov', 'mkv', 'avi'].includes(ext)) {
    return 'video';
  }
  if (m.startsWith('audio/') || ['mp3', 'wav', 'ogg', 'flac', 'm4a'].includes(ext)) {
    return 'audio';
  }
  if (m === 'application/pdf' || ext === 'pdf') {
    return 'pdf';
  }
  if (m.includes('zip') || ['zip', 'rar', '7z', 'tar', 'gz', 'apk'].includes(ext)) {
    return 'zip';
  }
  if (
    ['ts', 'tsx', 'js', 'jsx', 'json', 'kt', 'java', 'py', 'html', 'css', 'xml', 'yml', 'yaml', 'sh', 'sql'].includes(ext)
  ) {
    return 'code';
  }
  if (m.startsWith('text/') || ['txt', 'md', 'csv', 'doc', 'docx', 'rtf', 'log'].includes(ext)) {
    return 'doc';
  }
  return 'other';
}

export function sourceLabel(source: NxSource | 'device'): string {
  switch (source) {
    case 'tdlib':
      return 'Telegram';
    case 'gdrive':
      return 'Google Drive';
    case 'gphotos':
      return 'Google Photos';
    case 'github':
      return 'GitHub';
    case 'lokal':
      return 'Lokal';
    case 'device':
      return 'Perangkat';
    case 'mixed':
      return 'Multi-Cloud';
  }
}

export function shortSourceBadgeLabel(source: NxSource): string {
  switch (source) {
    case 'tdlib':
      return 'Telegram';
    case 'gdrive':
      return 'G-Drive';
    case 'gphotos':
      return 'G-Photos';
    case 'github':
      return 'GitHub';
    case 'lokal':
      return 'Lokal';
    case 'mixed':
      return 'Multi-Cloud';
  }
}

export function deriveUploadedTargets(item: NxItem): NxSource[] {
  if (item.uploadedTargets && item.uploadedTargets.length > 0) {
    return item.uploadedTargets;
  }
  if (item.source !== 'lokal' && item.source !== 'mixed') {
    return [item.source];
  }
  if (item.backedUpAtMs) {
    return ['tdlib'];
  }
  return [];
}

export function derivePresenceState(item: NxItem): ItemPresenceState {
  if (item.presenceState) return item.presenceState;
  const targets = deriveUploadedTargets(item);
  const hasLocal = Boolean(item.localPath) || item.source === 'lokal';
  const hasCloud = targets.length > 0 || (item.source !== 'lokal' && Boolean(item.remoteId));
  if (hasLocal && hasCloud) return 'both';
  if (hasCloud) return 'cloud_only';
  return 'local_only';
}

export function buildArchiveFolder(pattern: string, now = Date.now()): string {
  const d = new Date(now);
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  switch (pattern) {
    case 'year/month/day/hour':
      return `${yyyy}/${mm}/${dd}/${hh}`;
    case 'year/month/day':
      return `${yyyy}/${mm}/${dd}`;
    case 'year/month':
      return `${yyyy}/${mm}`;
    case 'year':
      return yyyy;
    default:
      return '';
  }
}

export function getUniqueMediaKey(
  item: Pick<
    NxItem,
    'id' | 'source' | 'channelId' | 'tdMessageId' | 'tdFileId' | 'contentUri' | 'remoteId'
  >
): string {
  const parts: string[] = [item.source || 'lokal'];
  if (item.channelId !== undefined && item.channelId !== null) {
    parts.push(`ch:${item.channelId}`);
  }
  if (item.tdMessageId) {
    parts.push(`msg:${item.tdMessageId}`);
  }
  if (item.tdFileId) {
    parts.push(`file:${item.tdFileId}`);
  }
  if (item.contentUri) {
    parts.push(`uri:${item.contentUri}`);
  } else if (item.remoteId) {
    parts.push(`rem:${item.remoteId}`);
  }
  parts.push(`id:${item.id}`);
  return parts.join('|');
}


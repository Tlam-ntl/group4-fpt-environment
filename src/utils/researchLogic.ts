export interface VideoEmbedResult {
  kind: 'iframe' | 'video' | 'invalid';
  embedUrl: string;
  provider: string;
  error?: string;
}

export interface ContributionEntry {
  id: string;
  name: string;
  role: string;
  tasks: string;
  deliverable: string;
  status: 'Planned' | 'In Progress' | 'Completed';
}

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function smoothstep(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return clamped * clamped * (3 - 2 * clamped);
}

export function shortestChapterDelta(currentTarget: number, targetChapter: number, count = 6): number {
  const currentIndex = mod(Math.round(currentTarget), count);
  return mod(targetChapter - currentIndex + Math.floor(count / 2), count) - Math.floor(count / 2);
}

export function parseVideoEmbedUrl(rawInput: string): VideoEmbedResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { kind: 'invalid', embedUrl: '', provider: 'None', error: 'Please enter a video link.' };
  }

  if (/^(\.\/|\/)[^\s]+\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'video', embedUrl: trimmed, provider: 'Folder Video' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      kind: 'invalid',
      embedUrl: '',
      provider: 'Invalid',
      error: 'Enter a valid https:// YouTube, Vimeo, Google Drive, or MP4 URL.',
    };
  }

  if (parsed.protocol === 'blob:') {
    return { kind: 'video', embedUrl: trimmed, provider: 'Local File' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      kind: 'invalid',
      embedUrl: '',
      provider: 'Unsupported',
      error: 'Only http:// and https:// links are supported.',
    };
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (parsed.pathname.startsWith('/embed/')) {
      return { kind: 'iframe', embedUrl: trimmed, provider: 'YouTube' };
    }
    const videoId = parsed.searchParams.get('v');
    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
        provider: 'YouTube',
      };
    }
    const shortsMatch = parsed.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{6,20})/);
    if (shortsMatch) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube.com/embed/${shortsMatch[1]}`,
        provider: 'YouTube',
      };
    }
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.replace(/^\//, '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube.com/embed/${id}`,
        provider: 'YouTube',
      };
    }
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = parsed.pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (match) {
      return {
        kind: 'iframe',
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
        provider: 'Vimeo',
      };
    }
  }

  if (host === 'drive.google.com' || host === 'docs.google.com') {
    const fileId = extractGoogleDriveFileId(trimmed);
    if (fileId) {
      return {
        kind: 'iframe',
        embedUrl: toGoogleDriveEmbedUrl(fileId),
        provider: 'Google Drive',
      };
    }
  }

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'video', embedUrl: trimmed, provider: 'Direct Video' };
  }

  return {
    kind: 'iframe',
    embedUrl: trimmed,
    provider: 'External Embed',
  };
}

export interface DriveVideoItem {
  id: string;
  fileId: string;
  title: string;
  embedUrl: string;
  addedAt: number;
}

const DRIVE_URL_FILE_ID_PATTERN = /^[a-zA-Z0-9_-]{10,80}$/;
const DRIVE_RAW_FILE_ID_PATTERN = /^[a-zA-Z0-9_-]{20,80}$/;

export function extractGoogleDriveFileId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Allow pasting a raw Google Drive FILE_ID directly (Google Drive IDs are 20+ chars)
  if (DRIVE_RAW_FILE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    // Also support scheme-less drive links like drive.google.com/file/d/ID/view
    if (/^(?:drive|docs)\.google\.com\//i.test(trimmed)) {
      try {
        parsed = new URL(`https://${trimmed}`);
      } catch {
        return null;
      }
    } else {
      return null;
    }
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const isGoogleDriveHost =
    host === 'drive.google.com' ||
    host === 'docs.google.com' ||
    host === 'drive.usercontent.google.com';

  if (!isGoogleDriveHost) {
    return null;
  }

  // Pattern 1: /file/d/FILE_ID/... or /u/0/file/d/FILE_ID/...
  const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]{10,80})/);
  if (pathMatch) {
    return pathMatch[1];
  }

  // Pattern 2: open?id=FILE_ID, uc?id=FILE_ID, uc?export=download&id=FILE_ID, thumbnail?id=FILE_ID
  const idParam = parsed.searchParams.get('id');
  if (idParam && DRIVE_URL_FILE_ID_PATTERN.test(idParam.trim())) {
    return idParam.trim();
  }

  return null;
}

export function toGoogleDriveEmbedUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId.trim()}/preview`;
}

export function nextDriveVideoTitle(
  existingItems: Pick<DriveVideoItem, 'title'>[],
  defaultPrefix = 'Video'
): string {
  const escaped = defaultPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`^${escaped}\\s+(\\d+)$`, 'i');
  let maxNumber = existingItems.length;
  for (const item of existingItems) {
    const match = item.title.trim().match(pattern);
    if (match) {
      const n = Number.parseInt(match[1], 10);
      if (Number.isFinite(n) && n > maxNumber) {
        maxNumber = n;
      }
    }
  }
  return `${defaultPrefix} ${maxNumber + 1}`;
}

export function createDriveVideoItem(
  rawLinkOrId: string,
  customTitle: string,
  existingItems: DriveVideoItem[],
  defaultPrefix = 'Video'
): { item?: DriveVideoItem; error?: string } {
  const fileId = extractGoogleDriveFileId(rawLinkOrId);
  if (!fileId) {
    return {
      error:
        'Link hoặc FILE_ID Google Drive không hợp lệ. Hỗ trợ /file/d/ID/view, open?id=ID, uc?id=ID hoặc dán thẳng ID.',
    };
  }

  const title = customTitle.trim() || nextDriveVideoTitle(existingItems, defaultPrefix);
  return {
    item: {
      id: `${fileId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fileId,
      title,
      embedUrl: toGoogleDriveEmbedUrl(fileId),
      addedAt: Date.now(),
    },
  };
}

export function removeDriveVideoItem(items: DriveVideoItem[], id: string): DriveVideoItem[] {
  return items.filter((item) => item.id !== id);
}

export interface ParsedDriveVideoEntry {
  fileId: string;
  embedUrl: string;
}

export function parseDriveLinksFile(rawContent: string): ParsedDriveVideoEntry[] {
  const entries: ParsedDriveVideoEntry[] = [];
  const seen = new Set<string>();

  for (const rawLine of rawContent.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    // Support optional "Title | https://drive.google.com/..." or just link / FILE_ID
    const candidate = line.includes('|') ? line.slice(line.indexOf('|') + 1).trim() : line;
    const fileId = extractGoogleDriveFileId(candidate);
    if (!fileId || seen.has(fileId)) continue;

    seen.add(fileId);
    entries.push({
      fileId,
      embedUrl: toGoogleDriveEmbedUrl(fileId),
    });
  }

  return entries;
}

export function clampNumber(min: number, max: number, val: number): number {
  return Math.min(max, Math.max(min, val));
}

export function easeOutCubic(t: number): number {
  const x = clampNumber(0, 1, t);
  return 1 - Math.pow(1 - x, 3);
}

export function cubicBezierSlowOpen(t: number): number {
  const x = clampNumber(0, 1, t);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const p1x = 0.32;
  const p1y = 0.04;
  const p2x = 0.16;
  const p2y = 1.0;

  const sampleX = (u: number) =>
    3 * (1 - u) * (1 - u) * u * p1x + 3 * (1 - u) * u * u * p2x + u * u * u;
  const sampleY = (u: number) =>
    3 * (1 - u) * (1 - u) * u * p1y + 3 * (1 - u) * u * u * p2y + u * u * u;

  let lo = 0;
  let hi = 1;
  let u = x;
  for (let i = 0; i < 14; i += 1) {
    u = 0.5 * (lo + hi);
    if (sampleX(u) < x) lo = u;
    else hi = u;
  }
  return clampNumber(0, 1, sampleY(u));
}

export function computeIntroMotion(zip: number, openProgress: number) {
  const z = clampNumber(0, 1, zip);
  const o = clampNumber(0, 1, openProgress);

  let tear = 0;
  if (o === 0) {
    tear = z * 0.45;
  } else if (o < 0.28) {
    tear = 0.45 + 0.55 * easeOutCubic(o / 0.28);
  } else if (o < 0.68) {
    const settle = (o - 0.28) / 0.4;
    tear = 1 - settle * settle * (3 - 2 * settle);
  }

  let titleScale = 1;
  if (o >= 0.05 && o <= 0.48) {
    const phase = (o - 0.05) / 0.43;
    titleScale = 1 + 0.035 * Math.sin(clampNumber(0, 1, phase) * Math.PI);
  }

  return {
    zip: z,
    tear: clampNumber(0, 1, tear),
    open: cubicBezierSlowOpen(o),
    titleScale,
  };
}

export interface ChartSegment {
  label: string;
  value: number;
  color: string;
}

export interface ComputedSlice extends ChartSegment {
  pathData: string;
  percentLabel: string;
}

export function computePieSlices(
  segments: ChartSegment[],
  cx = 90,
  cy = 90,
  outerR = 76,
  innerR = 38
): ComputedSlice[] {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  if (total <= 0) return [];

  let currentAngle = -Math.PI / 2;
  return segments.map((seg) => {
    const fraction = Math.max(0, seg.value) / total;
    const sweep = fraction * Math.PI * 2;
    const endAngle = currentAngle + sweep;

    // Clamp near-full circle so SVG arc renders cleanly
    const safeSweep = Math.min(sweep, Math.PI * 1.9999);
    const safeEnd = currentAngle + safeSweep;
    const largeArc = safeSweep > Math.PI ? 1 : 0;

    const x1 = cx + outerR * Math.cos(currentAngle);
    const y1 = cy + outerR * Math.sin(currentAngle);
    const x2 = cx + outerR * Math.cos(safeEnd);
    const y2 = cy + outerR * Math.sin(safeEnd);

    const x3 = cx + innerR * Math.cos(safeEnd);
    const y3 = cy + innerR * Math.sin(safeEnd);
    const x4 = cx + innerR * Math.cos(currentAngle);
    const y4 = cy + innerR * Math.sin(currentAngle);

    const pathData = [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
      'Z',
    ].join(' ');

    currentAngle = endAngle;
    return {
      ...seg,
      pathData,
      percentLabel: `${seg.value.toFixed(1)}%`,
    };
  });
}

export function updateContributionEntry(
  entries: ContributionEntry[],
  id: string,
  patch: Partial<Pick<ContributionEntry, 'tasks' | 'deliverable' | 'status'>>
): ContributionEntry[] {
  return entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry));
}

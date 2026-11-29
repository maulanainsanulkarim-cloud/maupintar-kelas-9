import { CheatingStats, ExamMode, StudentSession, SubjectId } from '../types';
import { SUBJECTS } from '../data/questions';

const ATTEMPTS_STORAGE_KEY = 'maupintar_attempts_v1';
const MAUPINTAR_LOGO_PATH = '/assets/logo_maupintar_transparent.png';

let cachedLogoImage: HTMLImageElement | null = null;
let logoLoadPromise: Promise<HTMLImageElement | null> | null = null;

export function preloadMauPintarLogo(): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return Promise.resolve(null);
  }
  if (cachedLogoImage && cachedLogoImage.complete && cachedLogoImage.naturalWidth > 0) {
    return Promise.resolve(cachedLogoImage);
  }
  if (logoLoadPromise) {
    return logoLoadPromise;
  }

  logoLoadPromise = new Promise<HTMLImageElement | null>(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cachedLogoImage = img;
      resolve(img);
    };
    img.onerror = () => {
      resolve(null);
    };
    img.src = MAUPINTAR_LOGO_PATH;
  });

  return logoLoadPromise;
}

export function getCachedMauPintarLogo(): HTMLImageElement | null {
  if (cachedLogoImage && cachedLogoImage.complete && cachedLogoImage.naturalWidth > 0) {
    return cachedLogoImage;
  }
  return null;
}

interface AttemptStore {
  bySession: Record<string, number>;
  counts: Record<string, number>;
}

export function getOrAssignAttemptNumber(
  sessionId: string,
  studentName: string,
  subjectId: SubjectId
): number {
  try {
    const raw = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
    const store: AttemptStore = raw
      ? JSON.parse(raw)
      : { bySession: {}, counts: {} };
    if (!store.bySession) store.bySession = {};
    if (!store.counts) store.counts = {};

    if (typeof store.bySession[sessionId] === 'number' && store.bySession[sessionId] > 0) {
      return store.bySession[sessionId];
    }

    const key = `${studentName.trim().toLowerCase()}::${subjectId}`;
    const nextAttempt = (store.counts[key] || 0) + 1;
    store.counts[key] = nextAttempt;
    store.bySession[sessionId] = nextAttempt;
    localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(store));
    return nextAttempt;
  } catch {
    return 1;
  }
}

export function computeReadinessInfo(
  finalScore: number,
  totalCheating: number
): {
  shortLabel: string;
  detailText: string;
  tone: 'ready' | 'caution' | 'study';
} {
  if (finalScore >= 75 && totalCheating === 0) {
    return {
      shortLabel: 'Sudah Siap Ujian Besok',
      detailText: 'Sudah Siap Ujian Besok! Nilai melampaui KKM 75 dan dikerjakan dengan Jujur Penuh.',
      tone: 'ready'
    };
  }
  if (finalScore >= 75 && totalCheating > 0) {
    return {
      shortLabel: 'Nilai Cukup, Jaga Kejujuran Besok',
      detailText:
        'Nilai sudah mencapai KKM 75, tetapi masih ada catatan pelanggaran fokus. Tetap fokus & jujur saat ujian besok!',
      tone: 'caution'
    };
  }
  return {
    shortLabel: 'Harus Belajar Lagi',
    detailText:
      'Harus Belajar Lagi! Nilai belum mencapai KKM 75. Pelajari kembali Materi Inti dan ulangi latihan sebelum ujian besok.',
    tone: 'study'
  };
}

export function computeResultSealCode(params: {
  sessionId: string;
  studentName: string;
  subjectName: string;
  finalScore: number;
  correctCount: number;
  totalQuestions: number;
  totalCheating: number;
  attemptNumber: number;
  submittedAtIso: string;
}): string {
  const payload = [
    'MAUPINTAR-SAS9-ANTI-AI-SEAL',
    params.sessionId.trim(),
    params.studentName.trim().toUpperCase(),
    params.subjectName.trim().toUpperCase(),
    String(params.finalScore),
    `${params.correctCount}/${params.totalQuestions}`,
    String(params.totalCheating),
    String(params.attemptNumber),
    params.submittedAtIso.trim()
  ].join('|');

  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + ((i + 1) * 31);
    h2 = Math.imul(h2, 0x85ebca6b);
    h2 ^= h2 >>> 13;
  }
  const part1 = (h1 >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 4);
  const part2 = (h2 >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 4);
  const checksumByte = (((h1 ^ h2) >>> 0) % 97).toString().padStart(2, '0');
  return `MP9-${part1}-${part2}-${checksumByte}`;
}

export interface ResultCardPayload {
  sessionId: string;
  studentName: string;
  subjectName: string;
  mode: ExamMode;
  attemptNumber: number;
  finalScore: number;
  passedKKM: boolean;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  cheatingStats: CheatingStats;
  readinessLabel: string;
  readinessDetail: string;
  readinessTone: 'ready' | 'caution' | 'study';
  submittedAtIso: string;
  logoImage?: HTMLImageElement | null;
}

export interface GeneratedResultCard {
  dataUrl: string;
  jpgDataUrl: string;
  filename: string;
  jpgFilename: string;
  sealCode: string;
  submittedAtIso: string;
  autoDownloaded?: boolean;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawCurvedArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  inward: boolean
) {
  const chars = text.split('');
  if (chars.length === 0) return;
  const totalSpan = endAngle - startAngle;
  const step = chars.length > 1 ? totalSpan / (chars.length - 1) : 0;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < chars.length; i++) {
    const angle = startAngle + step * i;
    ctx.save();
    ctx.translate(
      centerX + Math.cos(angle) * radius,
      centerY + Math.sin(angle) * radius
    );
    ctx.rotate(angle + (inward ? -Math.PI / 2 : Math.PI / 2));
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawGuillocheWaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seedStr: string,
  strokeColor: string
) {
  let seed = 17;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 33 + seedStr.charCodeAt(i)) % 10000;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;

  for (let wave = 0; wave < 9; wave++) {
    ctx.beginPath();
    const baseY = y + ((wave + 0.6) / 9.5) * h;
    const freq1 = 0.018 + (seed % 7) * 0.002 + wave * 0.0012;
    const freq2 = 0.043 + (seed % 5) * 0.003;
    const phase = (seed + wave * 47) * 0.1;

    for (let px = x; px <= x + w; px += 8) {
      const py =
        baseY +
        Math.sin(px * freq1 + phase) * 11 +
        Math.cos(px * freq2 - phase * 0.7) * 5;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawSecurityPixelMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  sealCode: string
) {
  const grid = 9;
  const cell = Math.floor(size / grid);
  const boxSize = cell * grid;

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 6, y - 6, boxSize + 12, boxSize + 12);
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 6, y - 6, boxSize + 12, boxSize + 12);

  let bits = 0x5a5a5a5a;
  for (let i = 0; i < sealCode.length; i++) {
    bits ^= sealCode.charCodeAt(i) << ((i % 4) * 8);
    bits = Math.imul(bits, 0x45d9f3b);
  }

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      // Finder corners (3x3) for visual stamp anchor
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c >= grid - 3;
      const inBottomLeft = r >= grid - 3 && c < 3;

      let filled = false;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r < 3 ? r : r - (grid - 3);
        const lc = c < 3 ? c : c - (grid - 3);
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        const idx = r * grid + c;
        const hashBit = ((bits ^ Math.imul(idx + 13, 2654435761)) >>> 28) & 1;
        filled = hashBit === 1;
      }

      if (filled) {
        ctx.fillStyle = (r + c) % 5 === 0 ? '#15803d' : '#1e3a8a';
        ctx.fillRect(x + c * cell, y + r * cell, cell - 0.5, cell - 0.5);
      }
    }
  }
  ctx.restore();
}

function drawMauPintarSecurityStamp(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  data: ResultCardPayload,
  sealCode: string,
  logoImg: HTMLImageElement | null
) {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((-11 * Math.PI) / 180);

  const outerR = 136;
  const midR = 124;
  const innerR = 90;

  // Soft translucent white halo underneath stamp so ink stays readable over borderlines
  ctx.beginPath();
  ctx.arc(0, 0, outerR + 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.fill();

  // Outer star-notched seal ring (characteristic Mau Pintar crest gear)
  const teeth = 36;
  ctx.beginPath();
  for (let i = 0; i <= teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerR + 3 : outerR - 3;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = 'rgba(29, 78, 216, 0.92)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Double inner official stamp circles
  ctx.beginPath();
  ctx.arc(0, 0, midR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(30, 58, 138, 0.88)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, innerR, 0, Math.PI * 2);
  ctx.setLineDash([6, 4]);
  ctx.strokeStyle = 'rgba(29, 78, 216, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.setLineDash([]);

  // Curved top & bottom official stamp text
  ctx.fillStyle = 'rgba(30, 58, 138, 0.96)';
  ctx.font = 'bold 16px Inter, system-ui, sans-serif';
  drawCurvedArcText(
    ctx,
    '★ STEMPEL RESMI MAU PINTAR ★',
    0,
    0,
    107,
    -Math.PI * 0.88,
    -Math.PI * 0.12,
    false
  );

  ctx.font = 'bold 14px Inter, system-ui, sans-serif';
  drawCurvedArcText(
    ctx,
    'ANTI-EDIT AI • TERVERIFIKASI',
    0,
    0,
    107,
    Math.PI * 0.84,
    Math.PI * 0.16,
    true
  );

  // Draw crisp Mau Pintar logo inside the center of the stamp
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -10, 54, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = 0.94;
    ctx.drawImage(logoImg, -54, -64, 108, 108);
    ctx.restore();
  } else {
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 20px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAU PINTAR', 0, -10);
  }

  // Dynamic Verification Ribbon across stamp lower-middle (tamper-evident numbers!)
  const ribbonW = 248;
  const ribbonH = 44;
  ctx.fillStyle = 'rgba(239, 246, 255, 0.95)';
  ctx.fillRect(-ribbonW / 2, 24, ribbonW, ribbonH);
  ctx.strokeStyle = 'rgba(30, 58, 138, 0.95)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-ribbonW / 2, 24, ribbonW, ribbonH);

  ctx.fillStyle = '#1e3a8a';
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(
    `NILAI:${data.finalScore} | CURANG:${data.cheatingStats.totalCheating}X`,
    0,
    43
  );
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 13px monospace';
  ctx.fillText(sealCode, 0, 61);

  ctx.restore();
}

export function generateResultCardImage(data: ResultCardPayload): GeneratedResultCard {
  const width = 1080;
  const height = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const safeSlug = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'siswa';

  const baseSlug = `ujian-maupintar-${safeSlug(data.studentName)}-${safeSlug(data.subjectName)}-percobaan-${data.attemptNumber}`;
  const filename = `${baseSlug}.png`;
  const jpgFilename = `${baseSlug}.jpg`;

  const sealCode = computeResultSealCode({
    sessionId: data.sessionId,
    studentName: data.studentName,
    subjectName: data.subjectName,
    finalScore: data.finalScore,
    correctCount: data.correctCount,
    totalQuestions: data.totalQuestions,
    totalCheating: data.cheatingStats.totalCheating,
    attemptNumber: data.attemptNumber,
    submittedAtIso: data.submittedAtIso
  });

  if (!ctx) {
    return {
      dataUrl: '',
      jpgDataUrl: '',
      filename,
      jpgFilename,
      sealCode,
      submittedAtIso: data.submittedAtIso
    };
  }

  const logoImg = data.logoImage !== undefined ? data.logoImage : getCachedMauPintarLogo();

  // Outer pixel background
  ctx.fillStyle = '#2c313a';
  ctx.fillRect(0, 0, width, height);

  // Subtle checkerboard border pattern
  ctx.fillStyle = '#23272e';
  for (let gx = 0; gx < width; gx += 36) {
    for (let gy = 0; gy < height; gy += 36) {
      if ((gx / 36 + gy / 36) % 2 === 0) {
        ctx.fillRect(gx, gy, 36, 36);
      }
    }
  }

  // Main Parchment Panel
  const pad = 42;
  const panelW = width - pad * 2;
  const panelH = height - pad * 2;
  ctx.fillStyle = '#14161a';
  ctx.fillRect(pad + 8, pad + 8, panelW, panelH);
  ctx.fillStyle = '#f3efe4';
  ctx.fillRect(pad, pad, panelW, panelH);
  ctx.strokeStyle = '#1f2329';
  ctx.lineWidth = 8;
  ctx.strokeRect(pad, pad, panelW, panelH);

  // Repeating Diagonal Security Watermark clipped inside main panel
  ctx.save();
  ctx.beginPath();
  ctx.rect(pad + 6, pad + 6, panelW - 12, panelH - 12);
  ctx.clip();

  // Faint large central Mau Pintar logo watermark
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.075;
    ctx.drawImage(logoImg, width / 2 - 270, height / 2 - 240, 540, 540);
    ctx.restore();
  }

  // Diagonal micro-text watermark grid across entire card (prevents AI inpainting)
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate((-26 * Math.PI) / 180);
  ctx.fillStyle = 'rgba(30, 58, 138, 0.065)';
  ctx.font = 'bold 19px monospace';
  ctx.textAlign = 'center';
  const wmLine = `MAU PINTAR OFFICIAL  •  ${data.studentName.toUpperCase()}  •  SKOR ${data.finalScore}  •  CURANG ${data.cheatingStats.totalCheating}X  •  ${sealCode}  •  `;
  for (let wy = -900; wy <= 900; wy += 95) {
    ctx.fillText(wmLine.repeat(3), (wy % 190) - 80, wy);
  }
  ctx.restore();
  ctx.restore();

  // Header Banner with Official Mau Pintar Logo Crest
  const headerH = 168;
  ctx.fillStyle = '#1e2228';
  ctx.fillRect(pad + 4, pad + 4, panelW - 8, headerH);
  ctx.fillStyle = '#3b8526';
  ctx.fillRect(pad + 4, pad + 4 + headerH - 12, panelW - 8, 12);

  if (logoImg) {
    ctx.drawImage(logoImg, pad + 28, pad + 24, 114, 114);
  }

  const textStartX = logoImg ? pad + 162 : width / 2;
  ctx.textAlign = logoImg ? 'left' : 'center';
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "Press Start 2P", monospace, sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', textStartX, pad + 78);

  ctx.fillStyle = '#e5e7eb';
  ctx.font = 'bold 22px Inter, system-ui, sans-serif';
  ctx.fillText('BIMBINGAN BELAJAR · KARTU NILAI RESMI SAS KELAS 9', textStartX, pad + 118);

  ctx.fillStyle = '#93c5fd';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`TERPROTEKSI STEMPEL & SEGEL ANTI-EDIT: ${sealCode}`, textStartX, pad + 144);

  // Identity Card Box
  const innerX = pad + 42;
  const innerW = panelW - 84;
  let curY = pad + headerH + 30;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(innerX, curY, innerW, 196);
  ctx.strokeStyle = '#c5bfb0';
  ctx.lineWidth = 4;
  ctx.strokeRect(innerX, curY, innerW, 196);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b7280';
  ctx.font = 'bold 19px Inter, system-ui, sans-serif';
  ctx.fillText('NAMA SISWA', innerX + 26, curY + 40);
  ctx.fillText('MATA PELAJARAN', innerX + 26, curY + 118);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 31px Inter, system-ui, sans-serif';
  ctx.fillText(`${data.studentName} (Kelas 9)`, innerX + 26, curY + 78);

  ctx.font = 'bold 27px Inter, system-ui, sans-serif';
  const modeLabel = data.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)';
  ctx.fillText(`${data.subjectName} · ${modeLabel}`, innerX + 26, curY + 158);

  // Attempt Number Badge on top-right of Identity Box
  const badgeW = 248;
  const badgeH = 66;
  const badgeX = innerX + innerW - badgeW - 22;
  const badgeY = curY + 20;
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
  ctx.fillStyle = '#92400e';
  ctx.textAlign = 'center';
  ctx.font = 'bold 23px Inter, system-ui, sans-serif';
  ctx.fillText(`PERCOBAAN KE-${data.attemptNumber}`, badgeX + badgeW / 2, badgeY + 42);

  // Score Section with Guilloche Anti-Edit Waves
  curY += 220;
  const scoreBoxH = 236;
  ctx.fillStyle = data.passedKKM ? 'rgba(236, 253, 245, 0.90)' : 'rgba(254, 242, 242, 0.90)';
  ctx.fillRect(innerX, curY, innerW, scoreBoxH);
  drawGuillocheWaves(
    ctx,
    innerX,
    curY,
    innerW,
    scoreBoxH,
    sealCode,
    data.passedKKM ? 'rgba(21, 128, 61, 0.14)' : 'rgba(185, 28, 28, 0.14)'
  );
  ctx.strokeStyle = data.passedKKM ? '#255917' : '#b91c1c';
  ctx.lineWidth = 5;
  ctx.strokeRect(innerX, curY, innerW, scoreBoxH);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#4b5563';
  ctx.font = 'bold 21px Inter, system-ui, sans-serif';
  ctx.fillText('NILAI AKHIR UJIAN', innerX + 30, curY + 46);

  ctx.fillStyle = data.passedKKM ? '#15803d' : '#b91c1c';
  ctx.font = 'bold 116px Inter, system-ui, sans-serif';
  ctx.fillText(String(data.finalScore), innerX + 30, curY + 174);

  // Middle stats inside Score Box (left of overlapping stamp)
  const statsX = innerX + 285;
  ctx.fillStyle = data.passedKKM ? '#14532d' : '#7f1d1d';
  ctx.font = 'bold 28px Inter, system-ui, sans-serif';
  ctx.fillText(
    data.passedKKM ? 'STATUS: LULUS KKM 75' : 'STATUS: BELUM KKM 75',
    statsX,
    curY + 84
  );

  ctx.fillStyle = '#1f2937';
  ctx.font = 'bold 24px Inter, system-ui, sans-serif';
  ctx.fillText(
    `Benar: ${data.correctCount} dari ${data.totalQuestions} soal`,
    statsX,
    curY + 132
  );
  ctx.fillText(
    `Salah: ${data.wrongCount} soal`,
    statsX,
    curY + 172
  );

  const scoreBoxBottomY = curY + scoreBoxH;

  // Anti-Cheat Section with Guilloche Waves
  curY += scoreBoxH + 24;
  const cheatBoxH = 204;
  const isClean = data.cheatingStats.totalCheating === 0;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
  ctx.fillRect(innerX, curY, innerW, cheatBoxH);
  drawGuillocheWaves(
    ctx,
    innerX,
    curY,
    innerW,
    cheatBoxH,
    `${sealCode}-CHEAT`,
    isClean ? 'rgba(37, 89, 23, 0.11)' : 'rgba(180, 83, 9, 0.13)'
  );
  ctx.strokeStyle = isClean ? '#255917' : '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(innerX, curY, innerW, cheatBoxH);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 23px Inter, system-ui, sans-serif';
  ctx.fillText('CATATAN KECURANGAN & KEJUJURAN', innerX + 26, curY + 44);

  ctx.fillStyle = isClean ? '#15803d' : '#b91c1c';
  ctx.font = 'bold 28px Inter, system-ui, sans-serif';
  ctx.fillText(
    `${data.cheatingStats.honestyStatus} (Total: ${data.cheatingStats.totalCheating}x)`,
    innerX + 26,
    curY + 92
  );

  ctx.fillStyle = '#374151';
  ctx.font = 'bold 21px Inter, system-ui, sans-serif';
  ctx.fillText(
    `• Keluar Tab / App: ${data.cheatingStats.tabExitCount}x    • Split / Fullscreen: ${data.cheatingStats.splitFullscreenCount}x`,
    innerX + 26,
    curY + 138
  );
  ctx.fillText(
    `• Salin / Tempel / Pintasan: ${data.cheatingStats.copyShortcutCount}x`,
    innerX + 26,
    curY + 174
  );

  // Readiness Banner ("Sudah Siap Ujian Besok" / "Harus Belajar Lagi")
  curY += cheatBoxH + 24;
  const readyBoxH = 190;
  const readyBg =
    data.readinessTone === 'ready'
      ? '#dcfce7'
      : data.readinessTone === 'caution'
      ? '#fef3c7'
      : '#fee2e2';
  const readyBorder =
    data.readinessTone === 'ready'
      ? '#15803d'
      : data.readinessTone === 'caution'
      ? '#b45309'
      : '#b91c1c';
  const readyText =
    data.readinessTone === 'ready'
      ? '#14532d'
      : data.readinessTone === 'caution'
      ? '#78350f'
      : '#7f1d1d';

  ctx.fillStyle = readyBg;
  ctx.fillRect(innerX, curY, innerW, readyBoxH);
  ctx.strokeStyle = readyBorder;
  ctx.lineWidth = 5;
  ctx.strokeRect(innerX, curY, innerW, readyBoxH);

  ctx.fillStyle = readyText;
  ctx.font = 'bold 21px Inter, system-ui, sans-serif';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK:', innerX + 26, curY + 40);

  ctx.font = 'bold 32px Inter, system-ui, sans-serif';
  ctx.fillText(data.readinessLabel.toUpperCase(), innerX + 26, curY + 88);

  ctx.font = '600 21px Inter, system-ui, sans-serif';
  wrapCanvasText(ctx, data.readinessDetail, innerX + 26, curY + 128, innerW - 52, 28);

  // Draw Official Mau Pintar Security Stamp bridging Score Box & Anti-Cheat Box border!
  drawMauPintarSecurityStamp(
    ctx,
    innerX + innerW - 148,
    scoreBoxBottomY + 14,
    data,
    sealCode,
    logoImg
  );

  // Footer with Security Pixel Matrix + Verification Code + Timestamp
  const footerY = height - pad - 122;
  drawSecurityPixelMatrix(ctx, innerX + innerW - 92, footerY - 4, 86, sealCode);

  const timeStr = new Date(data.submittedAtIso).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta'
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`KODE SEGEL KEASLIAN: ${sealCode}`, innerX, footerY + 18);

  ctx.fillStyle = '#374151';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(`Waktu: ${timeStr} WIB`, innerX, footerY + 48);
  ctx.fillText(
    `ID Sesi: ${data.sessionId} · Cocokkan Kode Segel dengan Panel Guru`,
    innerX,
    footerY + 76
  );

  // Subtle bottom microprint security strip
  ctx.fillStyle = 'rgba(30, 58, 138, 0.55)';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(
    `VERIFIED-BY-MAUPINTAR | ${data.studentName.toUpperCase()} | SKOR:${data.finalScore} | CURANG:${data.cheatingStats.totalCheating}X | ${sealCode}`,
    innerX,
    height - pad - 14
  );

  // Generate PNG (lossless crisp) and JPG (universal gallery compatibility)
  const pngDataUrl = canvas.toDataURL('image/png');
  const jpgDataUrl = canvas.toDataURL('image/jpeg', 0.94);

  return {
    dataUrl: pngDataUrl,
    jpgDataUrl,
    filename,
    jpgFilename,
    sealCode,
    submittedAtIso: data.submittedAtIso
  };
}

// Legacy alias kept for compatibility
export function generateResultCardPng(data: ResultCardPayload) {
  return generateResultCardImage(data);
}

export function dataUrlToBlob(dataUrl: string): Blob | null {
  try {
    const parts = dataUrl.split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const bstr = atob(parts[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  } catch {
    return null;
  }
}

/**
 * Triggers an immediate file download using Blob + ObjectURL (far more reliable on
 * Android Chrome, Samsung Internet, and mobile browsers than raw base64 data URLs).
 */
export function triggerPngDownload(dataUrl: string, filename: string): boolean {
  if (!dataUrl || typeof document === 'undefined') return false;
  try {
    const blob = dataUrlToBlob(dataUrl);
    if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // Delay revoke so Android/iOS download manager finishes reading the blob stream
      setTimeout(() => {
        try {
          URL.revokeObjectURL(objectUrl);
        } catch {
          // ignore
        }
      }, 60000);
      return true;
    }

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export function canShareImageFiles(): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return false;
  }
  return typeof navigator.canShare === 'function';
}

export async function shareResultImageMobile(
  dataUrl: string,
  filename: string,
  studentName: string,
  subjectName: string,
  finalScore: number
): Promise<'shared' | 'downloaded' | 'failed'> {
  const blob = dataUrlToBlob(dataUrl);
  if (blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], filename, { type: blob.type || 'image/png' });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Kartu Nilai MauPintar - ${studentName}`,
          text: `Hasil Ujian ${subjectName} (${studentName}): Nilai ${finalScore}`,
          files: [file]
        });
        return 'shared';
      }
    } catch (err) {
      // User cancelled share dialog or share unsupported -> fallback to download
      if (err instanceof Error && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }
  const ok = triggerPngDownload(dataUrl, filename);
  return ok ? 'downloaded' : 'failed';
}

export function evaluateAndGenerateCardForSession(
  session: StudentSession,
  submittedAtIso?: string
): GeneratedResultCard {
  const subject = SUBJECTS[session.subjectId];
  const totalQuestions = session.questions.length || 1;
  let correctCount = 0;
  for (const q of session.questions) {
    if (session.answers[q.id] === q.correctAnswer) {
      correctCount++;
    }
  }
  const wrongCount = totalQuestions - correctCount;
  const finalScore = Math.round((correctCount / totalQuestions) * 100);
  const passedKKM = finalScore >= 75;
  const attemptNumber = getOrAssignAttemptNumber(
    session.sessionId,
    session.studentName,
    session.subjectId
  );
  const readiness = computeReadinessInfo(finalScore, session.cheatingStats.totalCheating);
  const timestamp = submittedAtIso || new Date().toISOString();

  return generateResultCardImage({
    sessionId: session.sessionId,
    studentName: session.studentName,
    subjectName: subject.name,
    mode: session.mode,
    attemptNumber,
    finalScore,
    passedKKM,
    correctCount,
    wrongCount,
    totalQuestions,
    cheatingStats: session.cheatingStats,
    readinessLabel: readiness.shortLabel,
    readinessDetail: readiness.detailText,
    readinessTone: readiness.tone,
    submittedAtIso: timestamp,
    logoImage: getCachedMauPintarLogo()
  });
}

import { CheatingStats, ExamMode, SubjectId } from '../types';

const ATTEMPTS_STORAGE_KEY = 'maupintar_attempts_v1';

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

export function generateResultCardPng(data: ResultCardPayload): {
  dataUrl: string;
  filename: string;
} {
  const width = 1080;
  const height = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const safeSlug = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'siswa';

  const filename = `ujian-maupintar-${safeSlug(data.studentName)}-${safeSlug(data.subjectName)}-percobaan-${data.attemptNumber}.png`;

  if (!ctx) {
    return { dataUrl: '', filename };
  }

  // Outer pixel background
  ctx.fillStyle = '#2c313a';
  ctx.fillRect(0, 0, width, height);

  // Subtle checkerboard border pattern
  ctx.fillStyle = '#23272e';
  for (let gx = 0; gx < width; gx += 36) {
    for (let gy = 0; gy < height; gy += 36) {
      if (((gx / 36) + (gy / 36)) % 2 === 0) {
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

  // Header Banner
  const headerH = 164;
  ctx.fillStyle = '#1e2228';
  ctx.fillRect(pad + 4, pad + 4, panelW - 8, headerH);
  ctx.fillStyle = '#3b8526';
  ctx.fillRect(pad + 4, pad + 4 + headerH - 12, panelW - 8, 12);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 46px "Press Start 2P", monospace, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('UJIAN MAU PINTAR', width / 2, pad + 82);

  ctx.fillStyle = '#e5e7eb';
  ctx.font = 'bold 24px Inter, system-ui, sans-serif';
  ctx.fillText('BUKTI KARTU NILAI & KESIAPAN SAS KELAS 9', width / 2, pad + 128);

  // Identity Card Box
  const innerX = pad + 42;
  const innerW = panelW - 84;
  let curY = pad + headerH + 34;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(innerX, curY, innerW, 200);
  ctx.strokeStyle = '#c5bfb0';
  ctx.lineWidth = 4;
  ctx.strokeRect(innerX, curY, innerW, 200);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b7280';
  ctx.font = 'bold 20px Inter, system-ui, sans-serif';
  ctx.fillText('NAMA SISWA', innerX + 26, curY + 42);
  ctx.fillText('MATA PELAJARAN', innerX + 26, curY + 122);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 32px Inter, system-ui, sans-serif';
  ctx.fillText(`${data.studentName} (Kelas 9)`, innerX + 26, curY + 80);

  ctx.font = 'bold 28px Inter, system-ui, sans-serif';
  const modeLabel = data.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)';
  ctx.fillText(`${data.subjectName} · ${modeLabel}`, innerX + 26, curY + 162);

  // Attempt Number Badge on top-right of Identity Box
  const badgeW = 246;
  const badgeH = 68;
  const badgeX = innerX + innerW - badgeW - 22;
  const badgeY = curY + 22;
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
  ctx.fillStyle = '#92400e';
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Inter, system-ui, sans-serif';
  ctx.fillText(`PERCOBAAN KE-${data.attemptNumber}`, badgeX + badgeW / 2, badgeY + 43);

  // Score Section
  curY += 226;
  const scoreBoxH = 240;
  ctx.fillStyle = data.passedKKM ? '#ecfdf5' : '#fef2f2';
  ctx.fillRect(innerX, curY, innerW, scoreBoxH);
  ctx.strokeStyle = data.passedKKM ? '#255917' : '#b91c1c';
  ctx.lineWidth = 5;
  ctx.strokeRect(innerX, curY, innerW, scoreBoxH);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#4b5563';
  ctx.font = 'bold 22px Inter, system-ui, sans-serif';
  ctx.fillText('NILAI AKHIR UJIAN', innerX + 30, curY + 48);

  ctx.fillStyle = data.passedKKM ? '#15803d' : '#b91c1c';
  ctx.font = 'bold 118px Inter, system-ui, sans-serif';
  ctx.fillText(String(data.finalScore), innerX + 30, curY + 178);

  // Right side stats inside Score Box
  const statsX = innerX + 340;
  ctx.fillStyle = data.passedKKM ? '#14532d' : '#7f1d1d';
  ctx.font = 'bold 30px Inter, system-ui, sans-serif';
  ctx.fillText(
    data.passedKKM ? 'STATUS: LULUS KKM 75' : 'STATUS: BELUM KKM 75',
    statsX,
    curY + 86
  );

  ctx.fillStyle = '#1f2937';
  ctx.font = 'bold 26px Inter, system-ui, sans-serif';
  ctx.fillText(
    `Jawaban Benar: ${data.correctCount} dari ${data.totalQuestions} soal`,
    statsX,
    curY + 136
  );
  ctx.fillText(
    `Jawaban Salah: ${data.wrongCount} soal`,
    statsX,
    curY + 176
  );

  // Anti-Cheat Section
  curY += scoreBoxH + 26;
  const cheatBoxH = 210;
  const isClean = data.cheatingStats.totalCheating === 0;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(innerX, curY, innerW, cheatBoxH);
  ctx.strokeStyle = isClean ? '#255917' : '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(innerX, curY, innerW, cheatBoxH);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 24px Inter, system-ui, sans-serif';
  ctx.fillText('CATATAN KECURANGAN & KEJUJURAN', innerX + 26, curY + 46);

  ctx.fillStyle = isClean ? '#15803d' : '#b91c1c';
  ctx.font = 'bold 30px Inter, system-ui, sans-serif';
  ctx.fillText(
    `${data.cheatingStats.honestyStatus} (Total Pelanggaran: ${data.cheatingStats.totalCheating}x)`,
    innerX + 26,
    curY + 96
  );

  ctx.fillStyle = '#374151';
  ctx.font = 'bold 23px Inter, system-ui, sans-serif';
  ctx.fillText(
    `• Keluar Tab / Aplikasi: ${data.cheatingStats.tabExitCount}x    • Split-Screen / Fullscreen: ${data.cheatingStats.splitFullscreenCount}x`,
    innerX + 26,
    curY + 144
  );
  ctx.fillText(
    `• Salin / Tempel / Pintasan: ${data.cheatingStats.copyShortcutCount}x`,
    innerX + 26,
    curY + 182
  );

  // Readiness Banner ("Sudah Siap Ujian Besok" / "Harus Belajar Lagi")
  curY += cheatBoxH + 26;
  const readyBoxH = 195;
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
  ctx.font = 'bold 22px Inter, system-ui, sans-serif';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK:', innerX + 26, curY + 42);

  ctx.font = 'bold 34px Inter, system-ui, sans-serif';
  ctx.fillText(data.readinessLabel.toUpperCase(), innerX + 26, curY + 92);

  ctx.font = '600 22px Inter, system-ui, sans-serif';
  wrapCanvasText(ctx, data.readinessDetail, innerX + 26, curY + 132, innerW - 52, 30);

  // Footer timestamp + session ID
  const timeStr = new Date(data.submittedAtIso).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta'
  });
  ctx.fillStyle = '#4b5563';
  ctx.font = 'bold 19px monospace';
  ctx.fillText(`Waktu: ${timeStr} WIB`, innerX, height - pad - 68);
  ctx.fillText(`ID Sesi: ${data.sessionId}  |  Simpan foto ini sebagai bukti nilai siswa`, innerX, height - pad - 36);

  return {
    dataUrl: canvas.toDataURL('image/png'),
    filename
  };
}

export function triggerPngDownload(dataUrl: string, filename: string): boolean {
  if (!dataUrl || typeof document === 'undefined') return false;
  try {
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

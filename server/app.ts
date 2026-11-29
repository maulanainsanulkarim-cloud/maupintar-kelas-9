import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const DEFAULT_PASSCODE_SHA256 =
  'b824f2318dda04d18fccb6bd96764bbb962f851bc92e06bbfa4cc199098cbead';

function verifyTeacherPasscode(input: unknown): boolean {
  if (typeof input !== 'string' || !input) return false;
  const envPass = process.env.TEACHER_PASSCODE;
  if (envPass && envPass.trim().length > 0) {
    const a = crypto.createHash('sha256').update(input).digest();
    const b = crypto.createHash('sha256').update(envPass.trim()).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const inputHash = crypto.createHash('sha256').update(input).digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(inputHash, 'hex'),
    Buffer.from(DEFAULT_PASSCODE_SHA256, 'hex')
  );
}

const app = express();
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, x-teacher-passcode');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});
app.use(express.json({ limit: '2mb' }));

// Resolve bundled data/submissions.json across dev, Node prod, and Vercel (/var/task)
function resolveBundledDataPath(filename: string): string {
  const candidates = [
    path.resolve(process.cwd(), 'data', filename),
    path.resolve(PROJECT_ROOT, 'data', filename),
    path.resolve(__dirname, 'data', filename)
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return candidates[0];
}

// Determine writable data directory with safe fallback for read-only serverless filesystems (Vercel)
function resolveWritableDataDir(): string {
  const localDir = path.resolve(PROJECT_ROOT, 'data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    const probe = path.join(localDir, '.write_probe');
    fs.writeFileSync(probe, 'ok', 'utf8');
    fs.unlinkSync(probe);
    return localDir;
  } catch {
    const tmpDir = '/tmp/maupintar_data';
    try {
      if (!fs.existsSync(tmpDir)) {
        fs.mkdirSync(tmpDir, { recursive: true });
      }
    } catch {
      // Pure in-memory fallback
    }
    return tmpDir;
  }
}

const writableDir = resolveWritableDataDir();
const bundledSubmissionsPath = resolveBundledDataPath('submissions.json');
const submissionsFilePath = path.resolve(writableDir, 'submissions.json');
const progressFilePath = path.resolve(writableDir, 'progress.json');
const settingsFilePath = path.resolve(writableDir, 'settings.json');

// In-memory cache fallback if filesystem is completely locked or ephemeral
let memorySubmissions: any[] | null = null;
let memoryProgress: Record<string, any> = {};
let memoryAppsScriptUrl: string = process.env.APPS_SCRIPT_URL || '';

function loadSettings(): { appsScriptUrl: string } {
  try {
    if (fs.existsSync(settingsFilePath)) {
      const parsed = JSON.parse(fs.readFileSync(settingsFilePath, 'utf8'));
      if (typeof parsed.appsScriptUrl === 'string' && parsed.appsScriptUrl.trim()) {
        memoryAppsScriptUrl = parsed.appsScriptUrl.trim();
      }
    }
  } catch {
    // fallback to env / memory
  }
  return { appsScriptUrl: (memoryAppsScriptUrl || process.env.APPS_SCRIPT_URL || '').trim() };
}

function saveSettings(appsScriptUrl: string) {
  memoryAppsScriptUrl = appsScriptUrl;
  try {
    fs.writeFileSync(settingsFilePath, JSON.stringify({ appsScriptUrl }, null, 2), 'utf8');
  } catch {
    // keep in-memory fallback
  }
}

function getSubmissions(): any[] {
  if (memorySubmissions !== null) return memorySubmissions;
  try {
    if (fs.existsSync(submissionsFilePath)) {
      const data = JSON.parse(fs.readFileSync(submissionsFilePath, 'utf8'));
      memorySubmissions = Array.isArray(data) ? data : [];
      return memorySubmissions;
    }
    if (fs.existsSync(bundledSubmissionsPath)) {
      const data = JSON.parse(fs.readFileSync(bundledSubmissionsPath, 'utf8'));
      memorySubmissions = Array.isArray(data) ? data : [];
      return memorySubmissions;
    }
  } catch (err) {
    console.error('Error reading submissions:', err);
  }
  memorySubmissions = [];
  return memorySubmissions;
}

function saveSubmissions(subs: any[]) {
  memorySubmissions = subs;
  try {
    fs.writeFileSync(submissionsFilePath, JSON.stringify(subs, null, 2), 'utf8');
  } catch (err) {
    console.warn('Filesystem write skipped (read-only), kept in memory:', err);
  }
}

function getProgressStore(): Record<string, any> {
  try {
    if (fs.existsSync(progressFilePath)) {
      const data = JSON.parse(fs.readFileSync(progressFilePath, 'utf8'));
      memoryProgress = { ...data, ...memoryProgress };
    }
  } catch {
    // ignore
  }
  return memoryProgress;
}

function saveProgressStore(store: Record<string, any>) {
  memoryProgress = store;
  try {
    fs.writeFileSync(progressFilePath, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // ignore in read-only env
  }
}

// Helper to push a single submission to Google Apps Script
async function postToAppsScript(targetUrl: string, submission: any): Promise<{ ok: boolean; status: string }> {
  if (!targetUrl) {
    return { ok: false, status: 'URL Apps Script belum dikonfigurasi' };
  }
  try {
    const payload = {
      action: 'submit',
      sessionId: submission.sessionId,
      submittedAt: submission.submittedAt,
      waktuKirim: new Date(submission.submittedAt || Date.now()).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
      studentName: submission.studentName,
      studentClass: submission.studentClass,
      subjectId: submission.subjectId,
      subjectName: submission.subjectName || submission.subjectId,
      mode: submission.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)',
      finalScore: submission.finalScore,
      passedKKM: submission.passedKKM,
      kkmStatus: submission.passedKKM ? 'Lulus KKM 75' : 'Belum KKM (<75)',
      correctQuestions: submission.correctQuestions || [],
      wrongQuestions: submission.wrongQuestions || [],
      correctListText: (submission.correctQuestions || []).join(', '),
      wrongListText: (submission.wrongQuestions || []).join(', '),
      cheatingStats: submission.cheatingStats || {
        tabExitCount: 0,
        splitFullscreenCount: 0,
        copyShortcutCount: 0,
        totalCheating: 0,
        honestyStatus: 'Jujur Penuh',
        details: []
      }
    };

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow',
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    if (!response.ok) {
      return { ok: false, status: `HTTP ${response.status}` };
    }

    try {
      const json = JSON.parse(text);
      if (json && json.success === false) {
        return { ok: false, status: json.error || 'Apps Script error' };
      }
      return {
        ok: true,
        status: json.duplicate ? 'Tersinkron (anti-duplikat aktif)' : 'Tersinkron ke Google Spreadsheet'
      };
    } catch {
      if (text.toLowerCase().includes('accounts.google.com') || text.toLowerCase().includes('servicelogin')) {
        return { ok: false, status: 'Gagal: URL mengarah ke halaman login Google' };
      }
      return { ok: true, status: 'Tersinkron ke Google Spreadsheet' };
    }
  } catch (err: any) {
    return { ok: false, status: `Gagal jaringan: ${err.message}` };
  }
}

// Fetch existing rows from Google Apps Script (used on Vercel / stateless restarts to recover history)
async function fetchSubmissionsFromAppsScript(targetUrl: string): Promise<any[] | null> {
  if (!targetUrl) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow',
      signal: controller.signal,
      body: JSON.stringify({ action: 'list' })
    });
    clearTimeout(timer);

    if (!response.ok) return null;
    const text = await response.text();
    const json = JSON.parse(text);
    if (json && json.success && Array.isArray(json.submissions)) {
      return json.submissions;
    }
    return null;
  } catch {
    return null;
  }
}

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    runtime: process.env.VERCEL ? 'vercel' : 'node',
    appsScriptConfigured: Boolean(loadSettings().appsScriptUrl),
    time: new Date().toISOString()
  });
});

// Auto-save ongoing exam progress
app.post('/api/progress', (req: Request, res: Response) => {
  const { sessionId, studentName, studentClass, subjectId, mode, answers, remainingSeconds, cheatingStats } =
    req.body || {};
  if (!sessionId) {
    return res.status(400).json({ success: false, message: 'Missing sessionId' });
  }
  const store = getProgressStore();
  store[sessionId] = {
    sessionId,
    studentName,
    studentClass,
    subjectId,
    mode,
    answers: answers || {},
    remainingSeconds,
    cheatingStats,
    updatedAt: new Date().toISOString()
  };
  saveProgressStore(store);
  res.json({ success: true, savedAt: store[sessionId].updatedAt });
});

app.get('/api/progress/:sessionId', (req: Request, res: Response) => {
  const store = getProgressStore();
  const data = store[req.params.sessionId];
  if (!data) {
    return res.status(404).json({ success: false, message: 'Progress not found' });
  }
  res.json({ success: true, progress: data });
});

// Submit final exam result (anti-duplicate by sessionId + auto-forward to Google Sheets)
app.post('/api/submit-exam', async (req: Request, res: Response) => {
  try {
    const submission = req.body;
    if (!submission || !submission.sessionId || !submission.studentName) {
      return res.status(400).json({ success: false, message: 'Invalid submission payload' });
    }

    const subs = getSubmissions();
    const existingIndex = subs.findIndex(s => s.sessionId === submission.sessionId);

    const { appsScriptUrl } = loadSettings();
    let syncResult = { ok: false, status: 'Menunggu sinkronisasi (URL Apps Script belum diatur)' };

    // Prevent double-sending to Google Sheets if already synced
    if (existingIndex >= 0 && subs[existingIndex].googleSheetsSynced) {
      return res.json({
        success: true,
        message: 'Sesi sudah tersimpan dan tersinkron (anti-duplikat)',
        googleSheetsSynced: true,
        googleSheetsStatus: subs[existingIndex].googleSheetsStatus
      });
    }

    if (appsScriptUrl) {
      syncResult = await postToAppsScript(appsScriptUrl, submission);
    }

    const finalRecord = {
      ...submission,
      submittedAt: submission.submittedAt || new Date().toISOString(),
      googleSheetsSynced: syncResult.ok,
      googleSheetsStatus: syncResult.status
    };

    if (existingIndex >= 0) {
      subs[existingIndex] = finalRecord;
    } else {
      subs.push(finalRecord);
    }

    saveSubmissions(subs);

    res.json({
      success: true,
      message: 'Hasil ujian berhasil disimpan',
      googleSheetsSynced: syncResult.ok,
      googleSheetsStatus: syncResult.status
    });
  } catch (err: any) {
    console.error('Error in /api/submit-exam:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Teacher Login
app.post('/api/teacher/login', (req: Request, res: Response) => {
  const { passcode } = req.body || {};
  if (verifyTeacherPasscode(passcode)) {
    res.json({ success: true, message: 'Berhasil masuk Panel Guru' });
  } else {
    res.status(401).json({ success: false, message: 'Sandi guru tidak sesuai' });
  }
});

// Get all submissions for teacher analytics (merges local + Google Sheets remote rows if configured)
app.get('/api/submissions', async (req: Request, res: Response) => {
  const passcode = req.headers['x-teacher-passcode'] || req.query.passcode;
  if (!verifyTeacherPasscode(passcode)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const localSubs = getSubmissions();
  const { appsScriptUrl } = loadSettings();

  if (!appsScriptUrl) {
    return res.json({ success: true, submissions: localSubs, isVercel: Boolean(process.env.VERCEL) });
  }

  const remoteSubs = await fetchSubmissionsFromAppsScript(appsScriptUrl);
  if (!remoteSubs) {
    return res.json({ success: true, submissions: localSubs, isVercel: Boolean(process.env.VERCEL) });
  }

  // Merge by sessionId without dropping local/test records
  const mergedMap = new Map<string, any>();
  for (const r of remoteSubs) {
    if (r && r.sessionId) {
      mergedMap.set(r.sessionId, { ...r, googleSheetsSynced: true });
    }
  }
  for (const l of localSubs) {
    if (l && l.sessionId) {
      const existing = mergedMap.get(l.sessionId);
      if (existing) {
        mergedMap.set(l.sessionId, {
          ...l,
          googleSheetsSynced: true,
          googleSheetsStatus: 'Tersinkron ke Google Spreadsheet'
        });
      } else {
        mergedMap.set(l.sessionId, l);
      }
    }
  }

  res.json({
    success: true,
    submissions: Array.from(mergedMap.values()),
    isVercel: Boolean(process.env.VERCEL)
  });
});

// Get teacher settings
app.get('/api/teacher/settings', (req: Request, res: Response) => {
  const passcode = req.headers['x-teacher-passcode'] || req.query.passcode;
  if (!verifyTeacherPasscode(passcode)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  res.json({
    success: true,
    ...loadSettings(),
    isVercel: Boolean(process.env.VERCEL),
    hasEnvAppsScriptUrl: Boolean(process.env.APPS_SCRIPT_URL)
  });
});

// Update teacher settings
app.post('/api/teacher/settings', (req: Request, res: Response) => {
  const passcode = req.headers['x-teacher-passcode'];
  if (!verifyTeacherPasscode(passcode)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  const { appsScriptUrl } = req.body || {};
  if (typeof appsScriptUrl === 'string') {
    saveSettings(appsScriptUrl.trim());
    res.json({
      success: true,
      message: process.env.VERCEL
        ? 'URL disimpan sementara di sesi serverless. Untuk permanen di Vercel, tambahkan juga APPS_SCRIPT_URL di Vercel Environment Variables.'
        : 'URL Apps Script berhasil disimpan',
      appsScriptUrl: appsScriptUrl.trim()
    });
  } else {
    res.status(400).json({ success: false, message: 'Format URL tidak valid' });
  }
});

// Test Apps Script connection (strict JSON check to ensure not a Google Login HTML page)
app.post('/api/teacher/test-connection', async (req: Request, res: Response) => {
  const passcode = req.headers['x-teacher-passcode'];
  if (!verifyTeacherPasscode(passcode)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  const { url } = req.body || {};
  const targetUrl = (url || loadSettings().appsScriptUrl || '').trim();
  if (!targetUrl) {
    return res.status(400).json({ success: false, message: 'URL Apps Script belum diisi' });
  }

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow',
      body: JSON.stringify({ action: 'ping', test: true })
    });

    const text = await response.text();
    let json: any = null;
    try {
      json = JSON.parse(text);
    } catch {
      return res.status(400).json({
        success: false,
        message:
          'Koneksi ditolak: Respons bukan JSON (kemungkinan halaman login Google). Pastikan deployment Web App diset "Who has access: Anyone".'
      });
    }

    res.json({
      success: true,
      message: 'Koneksi valid! Google Apps Script merespons dengan JSON resmi.',
      response: json
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: `Gagal menghubungi URL: ${err.message}` });
  }
});

// Sync pending submissions to Google Sheets
app.post('/api/teacher/sync-pending', async (req: Request, res: Response) => {
  const passcode = req.headers['x-teacher-passcode'];
  if (!verifyTeacherPasscode(passcode)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const { appsScriptUrl } = loadSettings();
  if (!appsScriptUrl) {
    return res
      .status(400)
      .json({ success: false, message: 'Simpan APPS_SCRIPT_URL terlebih dahulu sebelum sinkronisasi.' });
  }

  const subs = getSubmissions();
  let syncedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < subs.length; i++) {
    if (!subs[i].googleSheetsSynced) {
      const result = await postToAppsScript(appsScriptUrl, subs[i]);
      subs[i].googleSheetsSynced = result.ok;
      subs[i].googleSheetsStatus = result.status;
      if (result.ok) syncedCount += 1;
      else failedCount += 1;
    }
  }

  saveSubmissions(subs);
  res.json({
    success: true,
    syncedCount,
    failedCount,
    message:
      syncedCount > 0
        ? `Berhasil menyinkronkan ${syncedCount} data tertunda ke Google Spreadsheet (tanpa menghapus data lama).`
        : failedCount > 0
        ? `Gagal menyinkronkan ${failedCount} data. Periksa URL Apps Script.`
        : 'Semua data sudah tersinkron dengan Google Spreadsheet.'
  });
});

export default app;

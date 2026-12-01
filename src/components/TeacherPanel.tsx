import React, { useState, useMemo, useEffect } from 'react';
import { SubmissionRecord, SubjectId, Question } from '../types';
import { SUBJECTS, ALL_QUESTIONS } from '../data/questions';
import { soundEngine } from '../utils/sound';
import { QuestionTableIllustration } from './QuestionTableIllustration';
import {
  initDriveAuth,
  googleDriveSignIn,
  googleDriveSignOut,
  getDriveAccessToken
} from '../utils/googleDriveAuth';
import {
  syncSubmissionsToDriveFolder,
  readSubmissionsFromDriveFolder,
  extractDriveFolderId
} from '../utils/driveSync';
import { getLocalSubmissions, markLocalSubmissionsSynced } from '../utils/localSubmissions';
import { computeResultSealCode } from '../utils/resultCardImage';
import {
  Lock,
  ArrowLeft,
  BarChart3,
  Settings,
  Download,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Copy,
  CloudUpload,
  FolderOpen,
  ExternalLink,
  LogOut,
  AlertTriangle,
  BookOpenCheck,
  Sparkles,
  Check,
  Table as TableIcon,
  HelpCircle
} from 'lucide-react';

interface TeacherPanelProps {
  onClose: () => void;
}

const CLASS_4_MASTER_PROMPT = `Buatkan web aplikasi simulasi ujian SAS (Sumatif Akhir Semester) untuk Siswa SD Kelas 4 berbasis Kurikulum Merdeka dengan tema visual Minecraft pixel-block yang seru, edukatif, dan ramah anak.

Kriteria dan arsitektur wajib:
1. Alur Masuk Sederhana:
   - Sambutan ramah anak "Selamat Datang di MauPintar SD Kelas 4".
   - Input hanya Nama Siswa (Kelas otomatis "Kelas 4 SD").
   - Pilihan Mata Pelajaran (misal: IPAS, Bahasa Indonesia, Matematika, Pendidikan Pancasila, Seni Budaya, Bahasa Inggris, PJOK, Agama).
   - Modal Pakta Kejujuran & Instruksi yang menyenangkan sebelum mulai.

2. Bank Soal & Materi Lengkap:
   - 30 soal per mapel, terpetakan per bab & tingkat kesulitan (Mudah, Sedang, HOTS).
   - Opsi pilihan ganda A, B, C, D diacak urutannya per sesi anak (anti-contek).
   - Dilengkapi tabel visual/ilustrasi untuk soal perbandingan data/tabel.
   - Materi inti per bab dilengkapi tombol audio pembacaan suara (Text-to-Speech) untuk anak SD.

3. Fitur Anti-Curang Terpadu:
   - Deteksi keluar tab/aplikasi, keluar fullscreen, split-screen, dan proteksi klik kanan/shortcut copy-paste.

4. Download Gambar Kartu Hasil Otomatis (PNG):
   - Begitu anak klik Selesai Ujian, kartu hasil (PNG 1200x675) langsung otomatis terunduh berisi: Skor, KKM 75, Status Kesiapan ("Sudah Siap Ujian Besok" / "Ayo Belajar Lagi"), jumlah kecurangan, dan percobaan ke berapa.

5. Sinkronisasi Google Drive 1 Folder:
   - Data otomatis tersimpan ke 1 Folder Drive yang terbagi per spreadsheet mapel dan diurutkan alfabetis nama anak.

6. Panel Guru:
   - Dilindungi sandi guru.
   - Menyediakan Analitik Nilai & Kejujuran Siswa.
   - Peta Soal & Pembahasan Lengkap (360 soal) dengan filter bab, tingkat kesulitan, tabel ilustrasi, dan akurasi jawaban anak.`;

const APPS_SCRIPT_TEMPLATE = `// Google Apps Script Web App 24 Jam - MauPintar SAS Kelas 9
// Otomatis membuat 1 Folder di Google Drive -> 12 Spreadsheet per Mapel -> Diurutkan A-Z per Nama Anak!
// Cara pasang:
// 1. Buka https://script.google.com -> New project -> Tempel kode ini
// 2. (Opsional) Isi FOLDER_ID_DEFAULT jika ingin memakai folder Drive yang sudah Anda buat
// 3. Klik Deploy -> New deployment -> Web app
// 4. Execute as: Me | Who has access: Anyone -> Deploy -> Salin URL (/exec)
// 5. Simpan URL di Environment Variables (APPS_SCRIPT_URL) agar otomatis aktif di semua HP 24 jam!

var DEFAULT_FOLDER_NAME = 'MauPintar SAS Kelas 9 - Hasil Siswa';
var FOLDER_ID_DEFAULT = '';

var MAPEL_FILES = {
  indonesia: '01 - Bahasa Indonesia',
  english: '02 - Bahasa Inggris',
  jawa: '03 - Bahasa Jawa',
  informatics: '04 - Informatika',
  ips: '05 - IPS',
  pai: '06 - PAI',
  pjok: '07 - PJOK',
  prakarya: '08 - Prakarya',
  matematika: '09 - Matematika',
  pkn: '10 - Pendidikan Pancasila (PKN)',
  ipa: '11 - IPA (Ilmu Pengetahuan Alam)',
  seni: '12 - Seni Budaya'
};

var HEADERS = [
  'Nama Siswa',
  'Kelas',
  'Percobaan Ke',
  'Nilai Akhir',
  'Status KKM 75',
  'Keterangan Kesiapan',
  'Mode',
  'Waktu Kirim',
  'Benar / Total',
  'Total Jumlah Kecurangan',
  'Keluar Tab/Aplikasi',
  'Split-Screen/Keluar Fullscreen',
  'Salin/Tempel/Pintasan',
  'Status Kejujuran',
  'Log Detail Kecurangan',
  'ID Sesi'
];

function getOrCreateTargetFolder(explicitId) {
  var fid = (explicitId || FOLDER_ID_DEFAULT || '').trim();
  if (fid) {
    try { return DriveApp.getFolderById(fid); } catch (e) {}
  }
  var it = DriveApp.getFoldersByName(DEFAULT_FOLDER_NAME);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(DEFAULT_FOLDER_NAME);
}

function getOrCreateSubjectSpreadsheet(folder, subjectId, subjectName) {
  var title = MAPEL_FILES[subjectId] || subjectName || subjectId || '01 - Bahasa Indonesia';
  var files = folder.getFilesByName(title);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(title);
    var file = DriveApp.getFileById(ss.getId());
    file.moveTo(folder);
  }
  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function inferSubjectIdFromFileName(name) {
  var lower = String(name || '').toLowerCase();
  if (lower.indexOf('inggris') >= 0) return 'english';
  if (lower.indexOf('jawa') >= 0) return 'jawa';
  if (lower.indexOf('informatika') >= 0) return 'informatics';
  if (lower.indexOf('ips') >= 0) return 'ips';
  if (lower.indexOf('pai') >= 0 || lower.indexOf('agama') >= 0) return 'pai';
  if (lower.indexOf('pjok') >= 0 || lower.indexOf('jasmani') >= 0) return 'pjok';
  if (lower.indexOf('prakarya') >= 0) return 'prakarya';
  if (lower.indexOf('matematika') >= 0 || lower.indexOf('mtk') >= 0) return 'matematika';
  if (lower.indexOf('pancasila') >= 0 || lower.indexOf('pkn') >= 0 || lower.indexOf('ppkn') >= 0) return 'pkn';
  if (lower.indexOf('ipa') >= 0 || lower.indexOf('alam') >= 0) return 'ipa';
  if (lower.indexOf('seni') >= 0 || lower.indexOf('rupa') >= 0 || lower.indexOf('musik') >= 0) return 'seni';
  return 'indonesia';
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, status: 'MauPintar SAS Kelas 9 Web App Aktif (Gunakan POST dari server)' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, error: 'Payload kosong' }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    var data = JSON.parse(e.postData.contents);

    if (data.action === 'ping') {
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, ping: 'ok', app: 'MauPintar SAS Kelas 9' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var folder = getOrCreateTargetFolder(data.driveFolderId);

    // Ambil seluruh data dari semua spreadsheet per mapel di folder Drive
    if (data.action === 'list') {
      var items = [];
      var files = folder.getFilesByType(MimeType.GOOGLE_SHEETS);
      while (files.hasNext()) {
        var f = files.next();
        var subId = inferSubjectIdFromFileName(f.getName());
        var sheet = SpreadsheetApp.open(f).getSheets()[0];
        var last = sheet.getLastRow();
        if (last > 1) {
          var colsCount = Math.max(sheet.getLastColumn(), HEADERS.length);
          var rows = sheet.getRange(2, 1, last - 1, colsCount).getValues();
          for (var r = 0; r < rows.length; r++) {
            var row = rows[r];
            if (!row[0] && !row[15] && !row[16]) continue;
            var isLegacy17 = Boolean(row[16]);
            var scoreVal = Number((isLegacy17 ? row[2] : row[3]) || 0);
            var totalCheatVal = Number((isLegacy17 ? row[10] : row[9]) || 0);
            var ratioParts = String((isLegacy17 ? row[6] : row[8]) || '').split('/');
            var cCount = Number(ratioParts[0] || 0);
            var tCount = Number(ratioParts[1] || 30);
            var detailsCell = String((isLegacy17 ? row[15] : row[14]) || '');
            var timeCell = isLegacy17 ? row[5] : row[7];
            items.push({
              sessionId: String((isLegacy17 ? row[16] : row[15]) || ('drive_' + f.getId() + '_' + r)),
              studentName: String(row[0] || ''),
              studentClass: String(row[1] || 'Kelas 9'),
              subjectId: subId,
              subjectName: f.getName(),
              mode: String((isLegacy17 ? row[4] : row[6]) || '').indexOf('10') >= 0 ? 'quick' : 'full',
              attemptNumber: isLegacy17 ? 1 : Number(row[2] || 1),
              readinessStatus: isLegacy17
                ? (scoreVal >= 75 ? (totalCheatVal === 0 ? 'Sudah Siap Ujian Besok' : 'Nilai Cukup, Jaga Kejujuran Besok') : 'Harus Belajar Lagi')
                : String(row[5] || 'Harus Belajar Lagi'),
              finalScore: scoreVal,
              passedKKM: scoreVal >= 75,
              submittedAt: timeCell instanceof Date ? timeCell.toISOString() : String(timeCell || new Date().toISOString()),
              correctCount: cCount,
              wrongCount: Math.max(0, tCount - cCount),
              totalQuestions: tCount,
              correctQuestions: [],
              wrongQuestions: [],
              cheatingStats: {
                totalCheating: totalCheatVal,
                tabExitCount: Number((isLegacy17 ? row[11] : row[10]) || 0),
                splitFullscreenCount: Number((isLegacy17 ? row[12] : row[11]) || 0),
                copyShortcutCount: Number((isLegacy17 ? row[13] : row[12]) || 0),
                honestyStatus: String((isLegacy17 ? row[14] : row[13]) || 'Jujur Penuh'),
                details: detailsCell !== '-' && detailsCell !== '' ? detailsCell.split(' | ') : []
              },
              googleSheetsSynced: true,
              googleSheetsStatus: 'Tersinkron ke Folder Drive (' + folder.getName() + ')'
            });
          }
        }
      }
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, folderId: folder.getId(), submissions: items }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = getOrCreateSubjectSpreadsheet(folder, data.subjectId, data.subjectName);

    // Anti-duplikat berdasarkan ID Sesi (kolom terakhir)
    var lastRow = sheet.getLastRow();
    var idCol = Math.max(sheet.getLastColumn(), HEADERS.length);
    if (lastRow > 1 && data.sessionId) {
      var existingIds = sheet.getRange(2, idCol, lastRow - 1, 1).getValues();
      for (var i = 0; i < existingIds.length; i++) {
        if (String(existingIds[i][0]) === String(data.sessionId)) {
          return ContentService
            .createTextOutput(JSON.stringify({ success: true, duplicate: true, folderId: folder.getId() }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    var cheat = data.cheatingStats || {};
    var totalQ = Number(data.totalQuestions || 30);
    var correctCount = Number(data.correctCount || (data.correctQuestions || []).length);
    var scoreNum = Number(data.finalScore || 0);
    var readinessTxt = data.readinessStatus || (scoreNum >= 75 ? (Number(cheat.totalCheating || 0) === 0 ? 'Sudah Siap Ujian Besok' : 'Nilai Cukup, Jaga Kejujuran Besok') : 'Harus Belajar Lagi');
    sheet.appendRow([
      data.studentName || '',
      data.studentClass || 'Kelas 9',
      Number(data.attemptNumber || 1),
      scoreNum,
      data.kkmStatus || (scoreNum >= 75 ? 'Lulus KKM 75' : 'Belum KKM (<75)'),
      readinessTxt,
      data.mode || '',
      data.waktuKirim || new Date().toLocaleString('id-ID'),
      correctCount + '/' + totalQ,
      Number(cheat.totalCheating || 0),
      Number(cheat.tabExitCount || 0),
      Number(cheat.splitFullscreenCount || 0),
      Number(cheat.copyShortcutCount || 0),
      cheat.honestyStatus || 'Jujur Penuh',
      (cheat.details && cheat.details.length > 0) ? cheat.details.join(' | ') : '-',
      data.sessionId || ''
    ]);

    // Urutkan otomatis A-Z berdasarkan Kolom 1 (Nama Siswa)
    var newLastRow = sheet.getLastRow();
    if (newLastRow > 2) {
      sheet.getRange(2, 1, newLastRow - 1, HEADERS.length).sort({ column: 1, ascending: true });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, duplicate: false, folderId: folder.getId() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;

export const TeacherPanel: React.FC<TeacherPanelProps> = ({ onClose }) => {
  const [passcode, setPasscode] = useState('');
  const [authenticatedPasscode, setAuthenticatedPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<'analytics' | 'questions' | 'settings'>('analytics');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  // Question Mapper States (Panel Guru 360 Soal & Pembahasan)
  const [questionSubject, setQuestionSubject] = useState<SubjectId>('indonesia');
  const [questionBabFilter, setQuestionBabFilter] = useState<string>('all');
  const [questionDifficultyFilter, setQuestionDifficultyFilter] = useState<string>('all');
  const [questionSearchQuery, setQuestionSearchQuery] = useState('');
  const [selectedQuestionId, setSelectedQuestionId] = useState<number | null>(null);
  const [showClass4Modal, setShowClass4Modal] = useState(false);
  const [copiedClass4Prompt, setCopiedClass4Prompt] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<'all' | 'today' | '7d' | '30d'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Settings & Sync
  const [appsScriptUrl, setAppsScriptUrl] = useState('');
  const [driveFolderInput, setDriveFolderInput] = useState('');
  const [serviceAccountEmail, setServiceAccountEmail] = useState('');
  const [serviceAccountConfigured, setServiceAccountConfigured] = useState(false);
  const [hasEnvAppsScriptUrl, setHasEnvAppsScriptUrl] = useState(false);
  const [hasEnvDriveFolderId, setHasEnvDriveFolderId] = useState(false);
  const [isServerlessRuntime, setIsServerlessRuntime] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [testingConn, setTestingConn] = useState(false);
  const [testingDriveWrite, setTestingDriveWrite] = useState(false);
  const [syncingPending, setSyncingPending] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Google Workspace OAuth Drive Connection (in-memory token only)
  const [driveUserEmail, setDriveUserEmail] = useState<string | null>(null);
  const [driveTokenReady, setDriveTokenReady] = useState(false);
  const [driveBusy, setDriveBusy] = useState(false);
  const [activeFolderUrl, setActiveFolderUrl] = useState('');
  const [showDriveConfirmModal, setShowDriveConfirmModal] = useState(false);

  useEffect(() => {
    return initDriveAuth(
      user => {
        setDriveUserEmail(user.email || user.displayName || 'Akun Google Terhubung');
        setDriveTokenReady(Boolean(getDriveAccessToken()));
      },
      () => {
        setDriveTokenReady(Boolean(getDriveAccessToken()));
      }
    );
  }, []);

  const fetchTeacherData = async (code: string) => {
    setLoadingSubs(true);
    try {
      const [subsRes, settingsRes] = await Promise.all([
        fetch('/api/submissions', { headers: { 'x-teacher-passcode': code } }),
        fetch('/api/teacher/settings', { headers: { 'x-teacher-passcode': code } })
      ]);
      const subsJson = await subsRes.json();
      const settingsJson = await settingsRes.json();
      const localList = getLocalSubmissions();
      if (subsJson.success) {
        const merged = new Map<string, SubmissionRecord>();
        for (const item of subsJson.submissions || []) {
          if (item && item.sessionId) merged.set(item.sessionId, item);
        }
        for (const localItem of localList) {
          if (localItem && localItem.sessionId && !merged.has(localItem.sessionId)) {
            merged.set(localItem.sessionId, localItem);
          }
        }
        setSubmissions(Array.from(merged.values()));
      }
      if (settingsJson.success) {
        setAppsScriptUrl(settingsJson.appsScriptUrl || '');
        setDriveFolderInput(settingsJson.driveFolderId || '');
        if (settingsJson.driveFolderId) {
          setActiveFolderUrl(`https://drive.google.com/drive/folders/${settingsJson.driveFolderId}`);
        }
        setServiceAccountConfigured(Boolean(settingsJson.serviceAccountConfigured));
        setServiceAccountEmail(settingsJson.serviceAccountEmail || '');
        setHasEnvAppsScriptUrl(Boolean(settingsJson.hasEnvAppsScriptUrl));
        setHasEnvDriveFolderId(Boolean(settingsJson.hasEnvDriveFolderId));
        setIsServerlessRuntime(Boolean(settingsJson.isServerless));
      }
    } catch {
      setStatusMessage({ ok: false, text: 'Gagal memuat data guru dari server.' });
    } finally {
      setLoadingSubs(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    setLoadingAuth(true);
    setAuthError('');

    try {
      const res = await fetch('/api/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        soundEngine.playLevelUp();
        setAuthenticatedPasscode(passcode);
        await fetchTeacherData(passcode);
      } else {
        soundEngine.playWarningBeep();
        setAuthError(json.message || 'Sandi guru salah');
      }
    } catch {
      setAuthError('Gagal terhubung ke server');
    } finally {
      setLoadingAuth(false);
    }
  };

  useEffect(() => {
    if (!statusMessage) return;
    const t = setTimeout(() => setStatusMessage(null), 6000);
    return () => clearTimeout(t);
  }, [statusMessage]);

  const parseSubmissionDate = (val: string): Date => {
    const direct = new Date(val);
    if (!Number.isNaN(direct.getTime())) return direct;
    // Handle Indonesian locale string e.g. "29/11/2026, 09.45.00"
    const m = String(val || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[,\s]+(\d{1,2})[.:](\d{1,2})(?:[.:](\d{1,2}))?)?/);
    if (m) {
      return new Date(
        Number(m[3]),
        Number(m[2]) - 1,
        Number(m[1]),
        Number(m[4] || 0),
        Number(m[5] || 0),
        Number(m[6] || 0)
      );
    }
    return new Date(0);
  };

  const filteredSubmissions = useMemo(() => {
    const now = Date.now();
    return [...submissions]
      .filter(s => {
        if (subjectFilter !== 'all' && s.subjectId !== subjectFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            (s.studentName || '').toLowerCase().includes(q) ||
            (s.studentClass || '').toLowerCase().includes(q);
          if (!match) return false;
        }
        if (dateRangeFilter !== 'all') {
          const ts = parseSubmissionDate(s.submittedAt).getTime();
          if (Number.isNaN(ts) || ts === 0) return false;
          if (dateRangeFilter === 'today') {
            const todayStr = new Date().toDateString();
            if (new Date(ts).toDateString() !== todayStr) return false;
          } else if (dateRangeFilter === '7d') {
            if (now - ts > 7 * 86400 * 1000) return false;
          } else if (dateRangeFilter === '30d') {
            if (now - ts > 30 * 86400 * 1000) return false;
          }
        }
        return true;
      })
      .sort((a, b) => parseSubmissionDate(b.submittedAt).getTime() - parseSubmissionDate(a.submittedAt).getTime());
  }, [submissions, subjectFilter, searchQuery, dateRangeFilter]);

  const kpis = useMemo(() => {
    const total = filteredSubmissions.length;
    if (total === 0) {
      return { total: 0, avgScore: 0, passRate: 0, honestRate: 0 };
    }
    const sumScore = filteredSubmissions.reduce((acc, s) => acc + Number(s.finalScore || 0), 0);
    const passed = filteredSubmissions.filter(s => Number(s.finalScore || 0) >= 75).length;
    const honest = filteredSubmissions.filter(
      s => !s.cheatingStats || s.cheatingStats.totalCheating === 0
    ).length;

    return {
      total,
      avgScore: Math.round(sumScore / total),
      passRate: Math.round((passed / total) * 100),
      honestRate: Math.round((honest / total) * 100)
    };
  }, [filteredSubmissions]);

  const subjectBars = useMemo(() => {
    return (Object.keys(SUBJECTS) as SubjectId[]).map(subId => {
      const rows = filteredSubmissions.filter(s => s.subjectId === subId);
      const avg =
        rows.length > 0
          ? Math.round(rows.reduce((acc, r) => acc + Number(r.finalScore || 0), 0) / rows.length)
          : 0;
      return {
        id: subId,
        shortName: SUBJECTS[subId].shortName,
        accentHex: SUBJECTS[subId].accentHex,
        count: rows.length,
        avg
      };
    });
  }, [filteredSubmissions]);

  // Question Bank Mappings & Analytics
  const subjectQuestions = useMemo(
    () => ALL_QUESTIONS.filter(q => q.subjectId === questionSubject),
    [questionSubject]
  );

  const availableBabs = useMemo(() => {
    return Array.from(new Set(subjectQuestions.map(q => q.bab).filter(Boolean))) as string[];
  }, [subjectQuestions]);

  const filteredQuestions = useMemo(() => {
    return subjectQuestions.filter(q => {
      if (questionBabFilter !== 'all' && q.bab !== questionBabFilter) return false;
      if (questionDifficultyFilter !== 'all' && q.difficulty !== questionDifficultyFilter) return false;
      if (questionSearchQuery.trim()) {
        const query = questionSearchQuery.toLowerCase();
        const matchText = q.text.toLowerCase().includes(query);
        const matchExpl = q.explanation.toLowerCase().includes(query);
        const matchTopic = (q.topic || '').toLowerCase().includes(query);
        if (!matchText && !matchExpl && !matchTopic) return false;
      }
      return true;
    });
  }, [subjectQuestions, questionBabFilter, questionDifficultyFilter, questionSearchQuery]);

  const subjectSubmissions = useMemo(
    () => submissions.filter(s => s.subjectId === questionSubject),
    [submissions, questionSubject]
  );

  const trendPoints = useMemo(() => {
    return [...filteredSubmissions].reverse().slice(-15);
  }, [filteredSubmissions]);

  const unsyncedCount = useMemo(
    () => submissions.filter(s => !s.googleSheetsSynced).length,
    [submissions]
  );

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    try {
      const cleanFolderId = extractDriveFolderId(driveFolderInput);
      const res = await fetch('/api/teacher/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        },
        body: JSON.stringify({ appsScriptUrl, driveFolderId: cleanFolderId })
      });
      const json = await res.json();
      if (json.success && json.driveFolderId) {
        setDriveFolderInput(json.driveFolderId);
        setActiveFolderUrl(`https://drive.google.com/drive/folders/${json.driveFolderId}`);
      }
      setStatusMessage({
        ok: Boolean(json.success),
        text: json.message || 'Pengaturan disimpan'
      });
    } catch {
      setStatusMessage({ ok: false, text: 'Gagal menyimpan pengaturan.' });
    }
  };

  const handleGoogleDriveSignIn = async () => {
    soundEngine.playClick();
    setDriveBusy(true);
    try {
      const { user } = await googleDriveSignIn();
      setDriveUserEmail(user.email || user.displayName || 'Akun Google');
      setDriveTokenReady(true);
      soundEngine.playLevelUp();
      setStatusMessage({
        ok: true,
        text: `Terhubung ke Google Drive (${user.email || 'Akun Google'}). Anda dapat langsung membuat/menyinkronkan Folder 12 Mapel.`
      });
    } catch (err: any) {
      soundEngine.playWarningBeep();
      setStatusMessage({
        ok: false,
        text: err?.message || 'Gagal masuk ke akun Google Drive.'
      });
    } finally {
      setDriveBusy(false);
    }
  };

  const handleGoogleDriveSignOut = async () => {
    soundEngine.playClick();
    await googleDriveSignOut();
    setDriveUserEmail(null);
    setDriveTokenReady(false);
    setStatusMessage({ ok: true, text: 'Sesi Google Drive ditutup.' });
  };

  const executeConfirmedDriveSync = async () => {
    setShowDriveConfirmModal(false);
    const token = getDriveAccessToken();
    if (!token) {
      setStatusMessage({ ok: false, text: 'Silakan klik Sign in with Google terlebih dahulu.' });
      return;
    }
    setDriveBusy(true);
    try {
      const res = await syncSubmissionsToDriveFolder(token, submissions, driveFolderInput);
      setDriveFolderInput(res.folderId);
      setActiveFolderUrl(res.folderUrl);

      await fetch('/api/teacher/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        },
        body: JSON.stringify({ driveFolderId: res.folderId })
      });

      const syncedIds = submissions.map(s => s.sessionId);
      markLocalSubmissionsSynced(syncedIds, `Tersinkron ke folder ${res.folderName}`);
      setSubmissions(prev =>
        prev.map(s => ({
          ...s,
          googleSheetsSynced: true,
          googleSheetsStatus: `Tersinkron ke folder ${res.folderName}`
        }))
      );

      soundEngine.playLevelUp();
      setStatusMessage({
        ok: true,
        text: `Berhasil menyiapkan folder "${res.folderName}" (${res.subjectFilesCreated} file mapel) dan menulis ${res.writtenCount} data baru (urut A-Z per nama siswa)!`
      });
    } catch (err: any) {
      soundEngine.playWarningBeep();
      setStatusMessage({ ok: false, text: `Gagal menyinkronkan ke Google Drive: ${err.message}` });
    } finally {
      setDriveBusy(false);
    }
  };

  const handleLoadFromDriveFolder = async () => {
    soundEngine.playClick();
    const token = getDriveAccessToken();
    if (!token) {
      setStatusMessage({ ok: false, text: 'Silakan klik Sign in with Google terlebih dahulu.' });
      return;
    }
    setDriveBusy(true);
    try {
      const result = await readSubmissionsFromDriveFolder(token, driveFolderInput);
      setDriveFolderInput(result.folderId);
      setActiveFolderUrl(result.folderUrl);

      const merged = new Map<string, SubmissionRecord>();
      for (const r of result.submissions) merged.set(r.sessionId, r);
      for (const l of submissions) {
        if (!merged.has(l.sessionId)) merged.set(l.sessionId, l);
      }
      setSubmissions(Array.from(merged.values()));
      soundEngine.playXpOrb();
      setStatusMessage({
        ok: true,
        text: `Berhasil mengambil ${result.submissions.length} data siswa dari folder "${result.folderName}".`
      });
    } catch (err: any) {
      soundEngine.playWarningBeep();
      setStatusMessage({ ok: false, text: `Gagal membaca folder Drive: ${err.message}` });
    } finally {
      setDriveBusy(false);
    }
  };

  const handleTestConnection = async () => {
    soundEngine.playClick();
    setTestingConn(true);
    try {
      const res = await fetch('/api/teacher/test-connection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        },
        body: JSON.stringify({ url: appsScriptUrl })
      });
      const json = await res.json();
      if (json.success) soundEngine.playXpOrb();
      else soundEngine.playWarningBeep();
      setStatusMessage({
        ok: Boolean(json.success),
        text: json.message || 'Selesai uji koneksi'
      });
    } catch {
      setStatusMessage({ ok: false, text: 'Error jaringan saat menguji Apps Script.' });
    } finally {
      setTestingConn(false);
    }
  };

  const handleTestDriveWrite = async () => {
    soundEngine.playClick();
    setTestingDriveWrite(true);
    try {
      const res = await fetch('/api/teacher/test-drive-write', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        }
      });
      const json = await res.json();
      if (json.success) soundEngine.playLevelUp();
      else soundEngine.playWarningBeep();
      setStatusMessage({
        ok: Boolean(json.success),
        text: json.message || 'Selesai uji tulis Drive'
      });
    } catch {
      setStatusMessage({ ok: false, text: 'Error jaringan saat menguji tulis ke Google Drive.' });
    } finally {
      setTestingDriveWrite(false);
    }
  };

  const handleSyncPending = async () => {
    soundEngine.playClick();
    setSyncingPending(true);
    try {
      // Also push any local device-only pending submissions to server
      const localPending = getLocalSubmissions().filter(s => !s.googleSheetsSynced);
      for (const item of localPending) {
        const subRes = await fetch('/api/submit-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item)
        });
        const subJson = await subRes.json().catch(() => ({}));
        if (subJson.googleSheetsSynced) {
          markLocalSubmissionsSynced([item.sessionId], subJson.googleSheetsStatus || 'Tersinkron ke Drive');
        }
      }

      const res = await fetch('/api/teacher/sync-pending', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        }
      });
      const json = await res.json();
      setStatusMessage({
        ok: Boolean(json.success),
        text: json.message || 'Sinkronisasi selesai'
      });
      await fetchTeacherData(authenticatedPasscode);
    } catch {
      setStatusMessage({ ok: false, text: 'Gagal menyinkronkan data tertunda.' });
    } finally {
      setSyncingPending(false);
    }
  };

  const handleExportCSV = () => {
    soundEngine.playClick();
    const esc = (v: string | number | boolean) => `"${String(v ?? '').replace(/"/g, '""')}"`;

    const headers = [
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Percobaan Ke',
      'Mode',
      'Waktu Kirim',
      'Nilai Akhir',
      'Status KKM 75',
      'Keterangan Kesiapan',
      'Total Jumlah Kecurangan',
      'Keluar Tab/Aplikasi',
      'Split-Screen/Keluar Fullscreen',
      'Salin/Tempel/Pintasan',
      'Status Kejujuran',
      'Log Detail Kecurangan',
      'Status Google Drive/Sheets',
      'ID Sesi'
    ];

    const rows = [...filteredSubmissions]
      .sort((a, b) => (a.studentName || '').localeCompare(b.studentName || '', 'id'))
      .map(s => {
        const c = s.cheatingStats || {
          totalCheating: 0,
          tabExitCount: 0,
          splitFullscreenCount: 0,
          copyShortcutCount: 0,
          honestyStatus: 'Jujur Penuh',
          details: []
        };
        const readiness =
          s.readinessStatus ||
          (s.finalScore >= 75
            ? c.totalCheating === 0
              ? 'Sudah Siap Ujian Besok'
              : 'Nilai Cukup, Jaga Kejujuran Besok'
            : 'Harus Belajar Lagi');
        return [
          esc(s.studentName),
          esc(s.studentClass || 'Kelas 9'),
          esc(s.subjectName || SUBJECTS[s.subjectId]?.name || s.subjectId),
          esc(`Ke-${s.attemptNumber || 1}`),
          esc(s.mode === 'full' ? 'Simulasi Penuh (30)' : 'Latihan Cepat (10)'),
          esc(parseSubmissionDate(s.submittedAt).toLocaleString('id-ID')),
          esc(s.finalScore),
          esc(s.passedKKM ? 'Lulus KKM 75' : 'Belum KKM (<75)'),
          esc(readiness),
          esc(c.totalCheating),
          esc(c.tabExitCount),
          esc(c.splitFullscreenCount),
          esc(c.copyShortcutCount),
          esc(c.honestyStatus),
          esc((c.details || []).join(' | ') || '-'),
          esc(s.googleSheetsSynced ? 'Tersinkron' : 'Belum'),
          esc(s.sessionId)
        ].join(',');
      });

    const csv = [headers.map(esc).join(','), ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-sas-maupintar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticatedPasscode) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="mc-panel p-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#0e7490] border-2 border-[#083344] text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-pixel text-lg text-[#111827]">Panel Guru MauPintar</h1>
              <p className="text-xs text-gray-600">Akses Khusus Guru &amp; Pengelola</p>
            </div>
          </div>

          {authError && (
            <div className="bg-[#fee2e2] border-2 border-[#b91c1c] text-[#7f1d1d] p-3 text-xs font-bold">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="teacherPass" className="block font-pixel text-xs text-gray-700 mb-2">
                Masukkan Sandi Guru
              </label>
              <input
                id="teacherPass"
                type="password"
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                placeholder="Sandi guru..."
                className="mc-input w-full px-4 py-3 text-sm font-semibold"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => { soundEngine.playClick(); onClose(); }}
                className="mc-btn-stone px-4 py-3 text-xs font-bold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              <button
                type="submit"
                disabled={loadingAuth}
                className="mc-btn-diamond px-5 py-3 font-pixel text-xs flex-1"
              >
                {loadingAuth ? 'Memeriksa...' : 'Buka Panel Guru'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Header Bar */}
      <div className="mc-panel-dark p-5 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/src/assets/images/minecraft_teacher_avatar_1795919907486.jpg"
            alt="Avatar Guru"
            className="w-12 h-12 object-cover border-2 border-[#ffd84d]"
          />
          <div>
            <h1 className="font-pixel text-lg sm:text-xl text-[#ffd84d]">
              Panel Guru & Analitik SAS
            </h1>
            <p className="text-xs text-gray-300">
              Pantau nilai KKM 75, kejujuran ujian, dan sinkronisasi 24 jam ke Google Spreadsheet
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('analytics'); }}
            className={`px-4 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'analytics' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analitik Nilai</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('questions'); }}
            className={`px-4 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'questions' ? 'mc-btn-gold' : 'mc-btn-stone'
            }`}
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>Peta Soal &amp; Pembahasan ({ALL_QUESTIONS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('settings'); }}
            className={`px-4 py-2 text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'mc-btn-diamond' : 'mc-btn-stone'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Google Sheets ({unsyncedCount} Pending)</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setShowClass4Modal(true); }}
            className="mc-btn-oak px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 text-[#fef08a]"
            title="Buka Template Perintah AI untuk Membangun Web Kelas 4 SD Serupa"
          >
            <Sparkles className="w-4 h-4 text-[#ffd84d]" />
            <span>Prompt Kelas 4 SD</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); onClose(); }}
            className="mc-btn-stone px-4 py-2 text-xs font-bold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Keluar Panel</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`border-3 p-4 flex items-center gap-3 text-sm font-bold ${
            statusMessage.ok
              ? 'bg-[#dcfce7] border-[#255917] text-[#14532d]'
              : 'bg-[#fee2e2] border-[#b91c1c] text-[#7f1d1d]'
          }`}
        >
          {statusMessage.ok ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <XCircle className="w-5 h-5 shrink-0" />}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {activeTab === 'analytics' ? (
        <div className="space-y-6">
          {/* Filter Controls */}
          <div className="mc-panel p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Cari Nama / Kelas</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Contoh: Rina atau 9A..."
                  className="mc-input w-full pl-9 pr-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mata Pelajaran</label>
              <select
                value={subjectFilter}
                onChange={e => setSubjectFilter(e.target.value)}
                className="mc-input w-full px-3 py-2 text-sm font-semibold"
              >
                <option value="all">Semua Mata Pelajaran</option>
                {(Object.keys(SUBJECTS) as SubjectId[]).map(id => (
                  <option key={id} value={id}>{SUBJECTS[id].name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Rentang Waktu</label>
              <select
                value={dateRangeFilter}
                onChange={e => setDateRangeFilter(e.target.value as 'all' | 'today' | '7d' | '30d')}
                className="mc-input w-full px-3 py-2 text-sm font-semibold"
              >
                <option value="all">Semua Waktu</option>
                <option value="today">Hari Ini</option>
                <option value="7d">7 Hari Terakhir</option>
                <option value="30d">30 Hari Terakhir</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fetchTeacherData(authenticatedPasscode)}
                className="mc-btn-stone px-3 py-2.5 text-xs font-bold flex items-center gap-1"
                title="Segarkan Data"
              >
                <RefreshCw className={`w-4 h-4 ${loadingSubs ? 'animate-spin' : ''}`} />
              </button>
              <button
                type="button"
                onClick={handleExportCSV}
                className="mc-btn-emerald px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 flex-1 justify-center"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="mc-panel p-4">
              <div className="text-xs font-bold text-gray-500">Total Pengerjaan</div>
              <div className="font-pixel text-2xl sm:text-3xl text-[#111827] mt-1 font-mono-num">
                {kpis.total}
              </div>
              <div className="text-[11px] text-gray-600 mt-1">Sesi terekam</div>
            </div>

            <div className="mc-panel p-4">
              <div className="text-xs font-bold text-gray-500">Rata-Rata Nilai</div>
              <div
                className={`font-pixel text-2xl sm:text-3xl mt-1 font-mono-num ${
                  kpis.avgScore >= 75 ? 'text-[#255917]' : 'text-[#b45309]'
                }`}
              >
                {kpis.avgScore}
              </div>
              <div className="text-[11px] text-gray-600 mt-1">Target KKM 75</div>
            </div>

            <div className="mc-panel p-4">
              <div className="text-xs font-bold text-gray-500">Lulus KKM 75</div>
              <div className="font-pixel text-2xl sm:text-3xl text-[#0e7490] mt-1 font-mono-num">
                {kpis.passRate}%
              </div>
              <div className="text-[11px] text-gray-600 mt-1">Siswa mencapai 75+</div>
            </div>

            <div className="mc-panel p-4">
              <div className="text-xs font-bold text-gray-500">Jujur Penuh</div>
              <div className="font-pixel text-2xl sm:text-3xl text-[#3b8526] mt-1 font-mono-num">
                {kpis.honestRate}%
              </div>
              <div className="text-[11px] text-gray-600 mt-1">0 indikasi kecurangan</div>
            </div>
          </div>

          {/* Charts Grid: Trend KKM 75 + Bar Per Mapel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trend Chart Target KKM 75 */}
            <div className="mc-panel p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-pixel text-sm text-[#111827]">
                  Grafik Tren Nilai vs Target KKM 75
                </h2>
                <span className="text-[11px] font-bold text-[#c52828]">Garis Putus = KKM 75</span>
              </div>

              {trendPoints.length === 0 ? (
                <div className="h-48 flex items-center justify-center text-xs text-gray-500 bg-white border-2 border-[#d5cfc0]">
                  Belum ada data untuk grafik tren.
                </div>
              ) : (
                <div className="bg-white border-2 border-[#d5cfc0] p-3">
                  <svg viewBox="0 0 420 170" className="w-full h-44 overflow-visible">
                    {/* Horizontal grid & KKM 75 line */}
                    {[0, 25, 50, 75, 100].map(val => {
                      const y = 145 - (val / 100) * 125;
                      const isKKM = val === 75;
                      return (
                        <g key={val}>
                          <line
                            x1="30"
                            x2="405"
                            y1={y}
                            y2={y}
                            stroke={isKKM ? '#c52828' : '#e5e7eb'}
                            strokeWidth={isKKM ? '2' : '1'}
                            strokeDasharray={isKKM ? '5,4' : undefined}
                          />
                          <text
                            x="24"
                            y={y + 4}
                            textAnchor="end"
                            fontSize="10"
                            fill={isKKM ? '#c52828' : '#6b7280'}
                            fontWeight={isKKM ? 'bold' : 'normal'}
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {/* Trend polyline */}
                    {trendPoints.length > 1 && (
                      <polyline
                        fill="none"
                        stroke="#255917"
                        strokeWidth="3"
                        points={trendPoints
                          .map((pt, i) => {
                            const x = 40 + (i / (trendPoints.length - 1)) * 355;
                            const y = 145 - (Math.min(100, Math.max(0, pt.finalScore)) / 100) * 125;
                            return `${x},${y}`;
                          })
                          .join(' ')}
                      />
                    )}

                    {/* Nodes */}
                    {trendPoints.map((pt, i) => {
                      const x =
                        trendPoints.length === 1
                          ? 215
                          : 40 + (i / (trendPoints.length - 1)) * 355;
                      const y = 145 - (Math.min(100, Math.max(0, pt.finalScore)) / 100) * 125;
                      const ok = pt.finalScore >= 75;
                      return (
                        <g key={pt.sessionId}>
                          <circle
                            cx={x}
                            cy={y}
                            r="5"
                            fill={ok ? '#3b8526' : '#c52828'}
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                          <text x={x} y={y - 9} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#111827">
                            {pt.finalScore}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>

            {/* Per-Subject Bar Chart */}
            <div className="mc-panel p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-pixel text-sm text-[#111827]">
                  Grafik Batang Rata-Rata per Mapel
                </h2>
                <span className="text-[11px] font-bold text-gray-600">Skala 0–100</span>
              </div>

              <div className="bg-white border-2 border-[#d5cfc0] p-4 space-y-2.5">
                {subjectBars.map(bar => (
                  <div key={bar.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-gray-700">
                      <span>{bar.shortName}</span>
                      <span className="font-mono-num">
                        {bar.count > 0 ? `${bar.avg} (${bar.count} sesi)` : 'Belum ada data'}
                      </span>
                    </div>
                    <div className="h-4 bg-gray-200 border border-gray-400 relative overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${bar.avg}%`,
                          backgroundColor: bar.accentHex
                        }}
                      />
                      {/* KKM 75 marker */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-[#c52828]"
                        style={{ left: '75%' }}
                        title="KKM 75"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expandable History Table */}
          <div className="mc-panel p-5 space-y-4">
            <h2 className="font-pixel text-base text-[#111827]">
              Riwayat Pengerjaan Siswa ({filteredSubmissions.length} Data)
            </h2>

            {filteredSubmissions.length === 0 ? (
              <div className="text-center py-8 text-sm text-gray-500 bg-white border-2 border-[#d5cfc0]">
                Tidak ada data pengerjaan sesuai filter yang dipilih.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#22252a] text-[#ffd84d] font-pixel text-[11px]">
                      <th className="p-3 border border-[#121417]">Waktu</th>
                      <th className="p-3 border border-[#121417]">Siswa</th>
                      <th className="p-3 border border-[#121417]">Mapel &amp; Percobaan</th>
                      <th className="p-3 border border-[#121417]">Nilai</th>
                      <th className="p-3 border border-[#121417]">Keterangan Kesiapan</th>
                      <th className="p-3 border border-[#121417]">Kecurangan</th>
                      <th className="p-3 border border-[#121417]">Drive</th>
                      <th className="p-3 border border-[#121417]">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.map(sub => {
                      const isExpanded = expandedId === sub.sessionId;
                      const cheat = sub.cheatingStats || {
                        totalCheating: 0,
                        tabExitCount: 0,
                        splitFullscreenCount: 0,
                        copyShortcutCount: 0,
                        honestyStatus: 'Jujur Penuh',
                        details: []
                      };
                      const readinessLabel =
                        sub.readinessStatus ||
                        (sub.finalScore >= 75
                          ? cheat.totalCheating === 0
                            ? 'Sudah Siap Ujian Besok'
                            : 'Nilai Cukup, Jaga Kejujuran Besok'
                          : 'Harus Belajar Lagi');
                      const resolvedSubjectName =
                        sub.subjectName || SUBJECTS[sub.subjectId]?.name || sub.subjectId;
                      const sealCode = computeResultSealCode({
                        sessionId: sub.sessionId,
                        studentName: sub.studentName,
                        subjectName: resolvedSubjectName,
                        finalScore: Number(sub.finalScore || 0),
                        correctCount: Number(sub.correctCount ?? 0),
                        totalQuestions: Number(sub.totalQuestions ?? 30),
                        totalCheating: Number(cheat.totalCheating || 0),
                        attemptNumber: Number(sub.attemptNumber || 1),
                        submittedAtIso: sub.submittedAt
                      });
                      return (
                        <React.Fragment key={sub.sessionId}>
                          <tr
                            onClick={() => {
                              soundEngine.playClick();
                              setExpandedId(isExpanded ? null : sub.sessionId);
                            }}
                            className="bg-white hover:bg-[#f9fafb] cursor-pointer border-b border-gray-300"
                          >
                            <td className="p-3 font-mono-num text-xs text-gray-600 whitespace-nowrap">
                              {parseSubmissionDate(sub.submittedAt).toLocaleString('id-ID', {
                                day: '2-digit',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </td>
                            <td className="p-3 font-bold text-gray-900">
                              {sub.studentName} <span className="text-xs text-gray-500">({sub.studentClass})</span>
                            </td>
                            <td className="p-3">
                              <div className="font-semibold text-gray-800">
                                {sub.subjectName || SUBJECTS[sub.subjectId]?.name || sub.subjectId}
                              </div>
                              <div className="text-[11px] text-gray-500">
                                Percobaan ke-{sub.attemptNumber || 1} · {sub.mode === 'full' ? '30 Soal' : '10 Soal'}
                              </div>
                            </td>
                            <td className="p-3 font-mono-num">
                              <span
                                className={`px-2 py-0.5 font-bold border ${
                                  sub.finalScore >= 75
                                    ? 'bg-[#dcfce7] border-[#255917] text-[#14532d]'
                                    : 'bg-[#fee2e2] border-[#b91c1c] text-[#7f1d1d]'
                                }`}
                              >
                                {sub.finalScore}
                              </span>
                            </td>
                            <td className="p-3 text-xs font-bold">
                              <span
                                className={
                                  sub.finalScore >= 75 && cheat.totalCheating === 0
                                    ? 'text-[#255917]'
                                    : sub.finalScore >= 75
                                    ? 'text-[#b45309]'
                                    : 'text-[#b91c1c]'
                                }
                              >
                                {readinessLabel}
                              </span>
                            </td>
                            <td className="p-3 text-xs font-bold">
                              <span
                                className={
                                  cheat.totalCheating === 0
                                    ? 'text-[#255917]'
                                    : cheat.totalCheating <= 2
                                    ? 'text-[#b45309]'
                                    : 'text-[#b91c1c]'
                                }
                              >
                                {cheat.honestyStatus} ({cheat.totalCheating})
                              </span>
                            </td>
                            <td className="p-3 text-xs">
                              {sub.googleSheetsSynced ? (
                                <span className="text-[#255917] font-bold">Tersinkron</span>
                              ) : (
                                <span className="text-[#b45309] font-bold">Pending</span>
                              )}
                            </td>
                            <td className="p-3 text-center">
                              {isExpanded ? <ChevronUp className="w-4 h-4 inline" /> : <ChevronDown className="w-4 h-4 inline" />}
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr className="bg-[#f8f6ef] border-b-2 border-gray-400">
                              <td colSpan={8} className="p-4 text-xs space-y-2">
                                <div className="flex flex-wrap gap-4 font-mono-num text-gray-800">
                                  <span>Benar/Total: <strong>{sub.correctCount ?? 0}/{sub.totalQuestions ?? 30}</strong></span>
                                  <span>Percobaan Ke: <strong>{sub.attemptNumber || 1}</strong></span>
                                  <span>Keterangan: <strong>{readinessLabel}</strong></span>
                                </div>
                                <div className="flex flex-wrap gap-4 font-mono-num text-gray-700 pt-1">
                                  <span>Keluar Tab/App: <strong>{cheat.tabExitCount}</strong></span>
                                  <span>Split/Fullscreen: <strong>{cheat.splitFullscreenCount}</strong></span>
                                  <span>Salin/Pintasan: <strong>{cheat.copyShortcutCount}</strong></span>
                                  <span>Status Drive: <strong>{sub.googleSheetsStatus || '-'}</strong></span>
                                  <span>ID Sesi: <strong>{sub.sessionId}</strong></span>
                                  <span className="text-[#1e3a8a]">Segel Anti-Edit Foto: <strong>{sealCode}</strong></span>
                                </div>
                                {cheat.details && cheat.details.length > 0 && (
                                  <div className="bg-white border border-gray-300 p-2 font-mono-num text-[#991b1b]">
                                    {cheat.details.join(' | ')}
                                  </div>
                                )}
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : activeTab === 'questions' ? (
        /* Peta Soal & Pembahasan (360 Soal Kelas 9 Kurikulum Merdeka) */
        <div className="space-y-6">
          {/* Top Subject Selector Bar */}
          <div className="mc-panel p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c9c3b4] pb-2">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-[#255917]" />
                <h2 className="font-pixel text-sm sm:text-base text-[#111827]">
                  Peta Bank Soal &amp; Pembahasan Lengkap ({ALL_QUESTIONS.length} Soal)
                </h2>
              </div>
              <span className="text-xs text-gray-600 font-semibold">
                {Object.keys(SUBJECTS).length} Mata Pelajaran &times; 30 Soal = {ALL_QUESTIONS.length} Soal Terpetakan
              </span>
            </div>

            {/* Subject Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 pt-1">
              {(Object.keys(SUBJECTS) as SubjectId[]).map(id => {
                const sub = SUBJECTS[id];
                const active = id === questionSubject;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      soundEngine.playBlockPlace();
                      setQuestionSubject(id);
                      setQuestionBabFilter('all');
                      setQuestionDifficultyFilter('all');
                      setQuestionSearchQuery('');
                      setSelectedQuestionId(null);
                    }}
                    className={`p-2.5 text-left transition-all border-2 flex flex-col justify-between ${
                      active
                        ? 'bg-[#1e293b] text-white border-[#ffd84d] shadow-[0_3px_0_#0f172a]'
                        : 'bg-white text-gray-800 border-[#94a3b8] hover:bg-[#f1f5f9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="w-2.5 h-2.5 rounded-none shrink-0"
                        style={{ backgroundColor: sub.accentHex }}
                      />
                      <span className="text-[10px] font-mono-num font-bold opacity-80">
                        30 Soal
                      </span>
                    </div>
                    <div className="font-pixel text-xs line-clamp-1">
                      {sub.shortName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Header & Filter Toolbar */}
          <div className="mc-panel p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#c9c3b4] pb-3">
              <div>
                <h3 className="font-pixel text-base text-[#111827] flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 inline-block border border-black/30"
                    style={{ backgroundColor: SUBJECTS[questionSubject].accentHex }}
                  />
                  <span>{SUBJECTS[questionSubject].name}</span>
                  <span className="text-xs font-sans font-bold bg-[#e2e8f0] text-gray-700 px-2 py-0.5 border border-gray-400">
                    {filteredQuestions.length} Soal Ditampilkan
                  </span>
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {SUBJECTS[questionSubject].description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="bg-[#dcfce7] border border-[#255917] text-[#14532d] px-2.5 py-1 flex items-center gap-1.5">
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>
                    {ALL_QUESTIONS.filter(q => q.subjectId === questionSubject && q.table).length} Soal Ber-Tabel Ilustrasi
                  </span>
                </span>
                <span className="bg-[#fef9c3] border border-[#ca8a04] text-[#713f12] px-2.5 py-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Opsi A-B-C-D Acak per Siswa</span>
                </span>
              </div>
            </div>

            {/* Filter Bar: Bab, Difficulty, Search */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Filter Bab / Wulangan / Unit:
                </label>
                <select
                  value={questionBabFilter}
                  onChange={e => {
                    soundEngine.playClick();
                    setQuestionBabFilter(e.target.value);
                  }}
                  className="mc-input w-full px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">Semua Bab ({subjectQuestions.length} Soal)</option>
                  {availableBabs.map(b => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Tingkat Kesulitan:
                </label>
                <select
                  value={questionDifficultyFilter}
                  onChange={e => {
                    soundEngine.playClick();
                    setQuestionDifficultyFilter(e.target.value);
                  }}
                  className="mc-input w-full px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">Semua Tingkat Kesulitan</option>
                  <option value="Mudah">Mudah (Pemahaman Dasar)</option>
                  <option value="Sedang">Sedang (Aplikasi Konsep)</option>
                  <option value="HOTS">HOTS (Analisis Tinggi)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Cari Soal / Topik / Pembahasan:
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={questionSearchQuery}
                    onChange={e => setQuestionSearchQuery(e.target.value)}
                    placeholder="Ketik kata kunci..."
                    className="mc-input w-full pl-8 pr-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Quick 1..30 Number Jump Grid */}
            <div className="bg-[#f1f5f9] border-2 border-[#cbd5e1] p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between text-[11px] text-gray-700 font-bold">
                <span>Peta Nomor 1 - 30 (Klik nomor untuk lompat langsung ke kartu soal &amp; pembahasan):</span>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#22c55e] inline-block" /> Mudah
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#f59e0b] inline-block" /> Sedang
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#ef4444] inline-block" /> HOTS
                  </span>
                  <span className="flex items-center gap-1">
                    <TableIcon className="w-3 h-3 text-[#0284c7]" /> Tabel
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-15 gap-1.5">
                {subjectQuestions.map((q, idx) => {
                  const qNum = idx + 1;
                  const isMatch = filteredQuestions.some(fq => fq.id === q.id);
                  const isSelected = selectedQuestionId === q.id;

                  // Student accuracy rate for this question
                  const correctSubs = subjectSubmissions.filter(s => s.correctQuestions?.includes(q.id)).length;
                  const wrongSubs = subjectSubmissions.filter(s => s.wrongQuestions?.includes(q.id)).length;
                  const attempts = correctSubs + wrongSubs;
                  const accuracy = attempts > 0 ? Math.round((correctSubs / attempts) * 100) : null;

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedQuestionId(q.id);
                        const el = document.getElementById(`question-card-${q.id}`);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className={`p-1.5 text-center border transition-all text-xs flex flex-col items-center justify-between min-h-[46px] ${
                        isSelected
                          ? 'bg-[#1e293b] text-[#ffd84d] border-[#ffd84d] shadow-[0_2px_0_#0f172a]'
                          : isMatch
                          ? 'bg-white hover:bg-[#e2e8f0] text-gray-900 border-gray-400'
                          : 'bg-gray-100 opacity-40 text-gray-500 border-dashed border-gray-300'
                      }`}
                      title={`Soal #${qNum}: ${q.bab || ''} - ${q.difficulty || ''}`}
                    >
                      <div className="flex items-center justify-between w-full px-0.5">
                        <span
                          className={`w-1.5 h-1.5 ${
                            q.difficulty === 'HOTS'
                              ? 'bg-[#ef4444]'
                              : q.difficulty === 'Sedang'
                              ? 'bg-[#f59e0b]'
                              : 'bg-[#22c55e]'
                          }`}
                        />
                        {q.table && <TableIcon className="w-2.5 h-2.5 text-[#0284c7]" />}
                      </div>
                      <span className="font-bold font-mono-num">{qNum}</span>
                      {accuracy !== null ? (
                        <span
                          className={`text-[9px] font-mono-num font-bold ${
                            accuracy >= 75 ? 'text-[#15803d]' : 'text-[#b91c1c]'
                          }`}
                        >
                          {accuracy}%
                        </span>
                      ) : (
                        <span className="text-[9px] text-gray-400 font-mono-num">-</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Question Cards List */}
          <div className="space-y-5">
            {filteredQuestions.length === 0 ? (
              <div className="mc-panel p-8 text-center text-gray-600 space-y-2">
                <BookOpenCheck className="w-10 h-10 mx-auto text-gray-400" />
                <p className="font-bold">Tidak ada soal yang cocok dengan filter yang dipilih.</p>
                <p className="text-xs">Coba ubah filter Bab atau bersihkan kata kunci pencarian.</p>
              </div>
            ) : (
              filteredQuestions.map(q => {
                const qNum = ((q.id - 1) % 30) + 1;
                const isSelected = selectedQuestionId === q.id;

                // Accuracy calculation
                const correctSubs = subjectSubmissions.filter(s => s.correctQuestions?.includes(q.id)).length;
                const wrongSubs = subjectSubmissions.filter(s => s.wrongQuestions?.includes(q.id)).length;
                const attempts = correctSubs + wrongSubs;
                const accuracy = attempts > 0 ? Math.round((correctSubs / attempts) * 100) : null;

                return (
                  <div
                    key={q.id}
                    id={`question-card-${q.id}`}
                    className={`mc-panel p-5 sm:p-6 space-y-4 transition-all duration-300 ${
                      isSelected ? 'ring-4 ring-[#ffd84d] border-[#1e293b]' : ''
                    }`}
                  >
                    {/* Question Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c9c3b4] pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-pixel text-sm sm:text-base text-[#111827] bg-[#f8fafc] px-3 py-1 border-2 border-gray-400">
                          Nomor #{qNum}
                        </span>
                        <span className="text-xs text-gray-500 font-mono-num font-semibold">
                          (Bank ID #{q.id})
                        </span>
                        {q.bab && (
                          <span className="text-xs font-bold bg-[#e0e7ff] text-[#3730a3] border border-[#a5b4fc] px-2.5 py-0.5">
                            {q.bab}
                          </span>
                        )}
                        {q.topic && (
                          <span className="text-xs text-gray-700 bg-white border border-gray-300 px-2 py-0.5">
                            {q.topic}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {q.difficulty && (
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 border ${
                              q.difficulty === 'HOTS'
                                ? 'bg-[#fee2e2] text-[#991b1b] border-[#f87171]'
                                : q.difficulty === 'Sedang'
                                ? 'bg-[#fef3c7] text-[#92400e] border-[#fcd34d]'
                                : 'bg-[#dcfce7] text-[#166534] border-[#86efac]'
                            }`}
                          >
                            Tingkat: {q.difficulty}
                          </span>
                        )}

                        {q.table && (
                          <span className="text-xs font-bold bg-[#e0f2fe] text-[#0369a1] border border-[#7dd3fc] px-2.5 py-0.5 flex items-center gap-1">
                            <TableIcon className="w-3.5 h-3.5" />
                            <span>Tabel Ilustrasi</span>
                          </span>
                        )}

                        {accuracy !== null && (
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 border font-mono-num ${
                              accuracy >= 75
                                ? 'bg-[#dcfce7] text-[#166534] border-[#86efac]'
                                : 'bg-[#fee2e2] text-[#991b1b] border-[#f87171]'
                            }`}
                          >
                            Akurasi Siswa: {accuracy}% ({correctSubs}/{attempts})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Question Body */}
                    <div className="text-sm sm:text-base text-gray-900 leading-relaxed font-serif">
                      {q.text}
                    </div>

                    {/* Illustrated Table if present */}
                    {q.table && (
                      <div className="my-3">
                        <QuestionTableIllustration table={q.table} />
                      </div>
                    )}

                    {/* Options Grid (A, B, C, D) with highlighted correct answer */}
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">
                        Pilihan Jawaban (Kunci Jawaban Ditandai Warna Hijau):
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {(['A', 'B', 'C', 'D'] as const).map(key => {
                          const isCorrect = key === q.correctAnswer;
                          return (
                            <div
                              key={key}
                              className={`p-3 text-xs sm:text-sm flex items-start gap-3 border-2 transition-all ${
                                isCorrect
                                  ? 'bg-[#dcfce7] border-[#16a34a] text-[#14532d] shadow-[0_2px_0_#15803d]'
                                  : 'bg-[#fafafa] border-gray-300 text-gray-700'
                              }`}
                            >
                              <div
                                className={`w-7 h-7 flex items-center justify-center font-bold text-xs shrink-0 border ${
                                  isCorrect
                                    ? 'bg-[#16a34a] text-white border-[#14532d]'
                                    : 'bg-white text-gray-800 border-gray-400'
                                }`}
                              >
                                {key}
                              </div>
                              <div className="flex-1 pt-0.5">
                                <span className={isCorrect ? 'font-bold' : ''}>
                                  {q.options[key]}
                                </span>
                              </div>
                              {isCorrect && (
                                <span className="bg-[#15803d] text-white text-[11px] font-pixel px-2 py-0.5 flex items-center gap-1 shrink-0">
                                  <Check className="w-3 h-3" />
                                  <span>KUNCI BENAR</span>
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Explanation Box */}
                    <div className="bg-[#fefce8] border-2 border-[#ca8a04] p-4 text-xs sm:text-sm text-[#713f12] space-y-2">
                      <div className="flex items-center gap-2 font-bold font-pixel text-[#854d0e]">
                        <HelpCircle className="w-4 h-4 text-[#ca8a04]" />
                        <span>Pembahasan Lengkap &amp; Rasional Kunci Jawaban:</span>
                      </div>
                      <p className="leading-relaxed pl-6 text-gray-800">
                        {q.explanation}
                      </p>
                      <div className="text-[11px] text-gray-500 pl-6 pt-1 border-t border-[#fde047] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#ca8a04] shrink-0" />
                        <span>
                          Sistem anti-contek MauPintar mengacak urutan opsi A-B-C-D pada layar ujian setiap siswa secara independen menggunakan entropi acak kriptografi.
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        /* Settings: 1-Folder Google Drive per Mapel & 24/7 Unattended Sync */
        <div className="space-y-6">
          {/* Card 1: Direct Google Drive 1-Folder Manager (OAuth) */}
          <div className="mc-panel p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#c9c3b4] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0e7490] border-2 border-[#083344] text-white flex items-center justify-center shrink-0">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-pixel text-base sm:text-lg text-[#111827]">
                    1 Folder Google Drive (Per Mapel &amp; Urut Nama Anak)
                  </h2>
                  <p className="text-xs text-gray-600">
                    Otomatis membuat 1 folder berisi 10 file spreadsheet mapel yang terurut alfabet berdasarkan Nama Siswa.
                  </p>
                </div>
              </div>

              {driveTokenReady ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#255917] bg-[#dcfce7] border border-[#255917] px-3 py-1.5">
                    Terhubung: {driveUserEmail}
                  </span>
                  <button
                    type="button"
                    onClick={handleGoogleDriveSignOut}
                    className="mc-btn-stone px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={driveBusy}
                  onClick={handleGoogleDriveSignIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-state"></div>
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                        <path fill="none" d="M0 0h48v48H0z" />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">Sign in with Google</span>
                  </div>
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="driveFolderInput" className="block font-pixel text-xs text-gray-700 mb-1.5">
                  Link atau ID Folder Google Drive (Opsional)
                </label>
                <input
                  id="driveFolderInput"
                  type="text"
                  value={driveFolderInput}
                  onChange={e => setDriveFolderInput(e.target.value)}
                  placeholder="Kosongkan untuk otomatis buat folder 'MauPintar SAS Kelas 9 - Hasil Siswa' atau tempel link folder Drive..."
                  className="mc-input w-full px-4 py-3 text-sm font-mono-num"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={!driveTokenReady || driveBusy}
                  onClick={() => {
                    soundEngine.playClick();
                    setShowDriveConfirmModal(true);
                  }}
                  className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold disabled:opacity-50"
                >
                  {driveBusy ? 'Memproses Drive...' : 'Siapkan Folder 12 Mapel & Sinkronkan'}
                </button>

                <button
                  type="button"
                  disabled={!driveTokenReady || driveBusy}
                  onClick={handleLoadFromDriveFolder}
                  className="mc-btn-diamond px-5 py-2.5 text-xs sm:text-sm font-bold disabled:opacity-50"
                >
                  Ambil Data dari Folder Drive
                </button>

                {activeFolderUrl && (
                  <a
                    href={activeFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mc-btn-oak px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Buka Folder Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: 24-Hour Unattended Sync Across All Phones */}
          <div className="mc-panel p-6 space-y-5">
            <h2 className="font-pixel text-base sm:text-lg text-[#111827]">
              Mode Otomatis 24 Jam Tanpa Login (Semua HP Siswa &amp; Guru)
            </h2>

            {/* Live Server Diagnostic Status */}
            <div
              className={`border-2 p-4 text-xs leading-relaxed space-y-1.5 ${
                hasEnvAppsScriptUrl || serviceAccountConfigured
                  ? 'bg-[#dcfce7] border-[#255917] text-[#14532d]'
                  : appsScriptUrl
                  ? 'bg-[#fef3c7] border-[#b45309] text-[#78350f]'
                  : 'bg-[#fee2e2] border-[#b91c1c] text-[#7f1d1d]'
              }`}
            >
              <div className="font-pixel text-xs">
                {hasEnvAppsScriptUrl || serviceAccountConfigured
                  ? 'STATUS: AKTIF PERMANEN 24 JAM (Environment Variables Terpasang)'
                  : appsScriptUrl
                  ? 'STATUS: TERSIMPAN SEMENTARA (Belum Permanen di Vercel/Netlify)'
                  : 'STATUS: BELUM TERHUBUNG KE DRIVE 24 JAM'}
              </div>
              {!hasEnvAppsScriptUrl && !serviceAccountConfigured && (
                <div>
                  {isServerlessRuntime ? (
                    <>
                      Di server Vercel/Netlify, pengaturan yang diketik di kotak form hanya bertahan sementara di container aktif dan <strong>akan hilang saat HP lain mengakses / server sleep</strong>. Agar jawaban siswa dari web Vercel otomatis masuk ke Drive Anda 24 jam, pasang <code>APPS_SCRIPT_URL</code> (dan opsional <code>GOOGLE_DRIVE_FOLDER_ID</code>) di <strong>Vercel Project &rarr; Settings &rarr; Environment Variables</strong> lalu klik <strong>Redeploy</strong>.
                    </>
                  ) : (
                    <>
                      Belum ada <code>APPS_SCRIPT_URL</code> atau Service Account yang aktif. Tempel URL Web App Apps Script (<code>/exec</code>) di bawah lalu simpan, dan untuk publish Vercel pasang variabel yang sama di <strong>Environment Variables</strong>.
                    </>
                  )}
                </div>
              )}
              {(hasEnvAppsScriptUrl || serviceAccountConfigured) && (
                <div>
                  Server sudah membaca konfigurasi permanen dari Environment Variables ({hasEnvDriveFolderId ? 'Folder ID permanen aktif' : 'Folder default aktif'}). Semua HP siswa akan langsung menulis ke Google Drive 24 jam penuh.
                </div>
              )}
              {serviceAccountConfigured && (
                <div className="font-bold pt-1">
                  Service Account aktif ({serviceAccountEmail}) — pastikan 1 Folder Drive Anda sudah di-Share (Editor) ke email tersebut.
                </div>
              )}
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label htmlFor="appsUrl" className="block font-pixel text-xs text-gray-700 mb-2">
                  APPS_SCRIPT_URL (Web App /exec)
                </label>
                <input
                  id="appsUrl"
                  type="url"
                  value={appsScriptUrl}
                  onChange={e => setAppsScriptUrl(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="mc-input w-full px-4 py-3 text-sm font-mono-num"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold"
                >
                  Simpan Pengaturan Drive &amp; URL
                </button>

                <button
                  type="button"
                  disabled={testingConn}
                  onClick={handleTestConnection}
                  className="mc-btn-diamond px-5 py-2.5 text-xs sm:text-sm font-bold"
                >
                  {testingConn ? 'Menguji Koneksi...' : 'Uji Koneksi (Cek JSON)'}
                </button>

                <button
                  type="button"
                  disabled={testingDriveWrite}
                  onClick={handleTestDriveWrite}
                  className="mc-btn-stone px-5 py-2.5 text-xs sm:text-sm font-bold"
                >
                  {testingDriveWrite ? 'Mengirim Uji Coba...' : 'Kirim Tes Tulis ke Drive'}
                </button>

                <button
                  type="button"
                  disabled={syncingPending}
                  onClick={handleSyncPending}
                  className="mc-btn-oak px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2"
                >
                  <CloudUpload className="w-4 h-4" />
                  <span>
                    {syncingPending
                      ? 'Menyinkronkan...'
                      : `Sinkronkan Data Tertunda (${unsyncedCount})`}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Ready-to-copy Google Apps Script code */}
          <div className="mc-panel p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-pixel text-sm text-[#111827]">
                Template Google Apps Script (1 Folder &rarr; 12 Mapel &rarr; Urut Nama Siswa)
              </h3>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  navigator.clipboard?.writeText(APPS_SCRIPT_TEMPLATE);
                  setCopiedScript(true);
                  setTimeout(() => setCopiedScript(false), 3000);
                }}
                className="mc-btn-stone px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedScript ? 'Tersalin!' : 'Salin Kode Apps Script'}</span>
              </button>
            </div>
            <pre className="bg-[#181a1f] text-[#d1fae5] p-4 border-3 border-[#121417] text-xs font-mono-num overflow-x-auto max-h-96 leading-relaxed">
              {APPS_SCRIPT_TEMPLATE}
            </pre>
          </div>
        </div>
      )}

      {/* Explicit Confirmation Modal before modifying/creating files in user's Google Drive */}
      {showDriveConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="mc-panel max-w-md w-full p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#b45309] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-pixel text-base text-[#111827]">
                  Konfirmasi Pembuatan &amp; Penulisan Folder Drive
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 mt-1.5 leading-relaxed">
                  Aplikasi akan membuat atau memperbarui <strong>1 folder</strong> di Google Drive Anda (<code>{driveFolderInput.trim() || 'MauPintar SAS Kelas 9 - Hasil Siswa'}</code>), membuat <strong>12 spreadsheet per mata pelajaran</strong>, menulis <strong>{submissions.length} data siswa</strong> tanpa duplikat, dan mengurutkan baris A&ndash;Z berdasarkan nama siswa.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowDriveConfirmModal(false);
                }}
                className="mc-btn-stone px-4 py-2 text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={executeConfirmedDriveSync}
                className="mc-btn-emerald px-5 py-2 text-xs font-bold"
              >
                Ya, Buat &amp; Sinkronkan Drive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Template Perintah AI untuk Membangun Web Kelas 4 SD Serupa */}
      {showClass4Modal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="mc-panel max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b-2 border-[#c9c3b4] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-[#1e293b] border-2 border-[#ffd84d] text-[#ffd84d] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-pixel text-base text-[#111827]">
                    Perintah AI (Prompt) Pembuatan Web Kelas 4 SD
                  </h3>
                  <p className="text-xs text-gray-600">
                    Instruksi komprehensif untuk membangun aplikasi ujian serupa khusus Kelas 4 SD
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowClass4Modal(false)}
                className="mc-btn-stone px-2.5 py-1 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed">
              Semua sistem (alur masuk nama anak saja, modal pakta kejujuran, acak opsi A-B-C-D, deteksi kecurangan, auto-download gambar PNG hasil ujian, sinkronisasi Google Drive 1 folder per mapel A-Z, dan panel guru pemetaan soal) telah teruji dan siap diduplikasi untuk Kelas 4 SD menggunakan perintah siap pakai berikut:
            </p>

            <div className="relative">
              <pre className="bg-[#1e293b] text-[#f8fafc] p-4 text-xs font-mono whitespace-pre-wrap rounded border-2 border-gray-700 max-h-80 overflow-y-auto leading-relaxed">
                {CLASS_4_MASTER_PROMPT}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-[#c9c3b4]">
              <span className="text-xs text-gray-600 font-semibold">
                {copiedClass4Prompt ? '✓ Perintah berhasil disalin ke clipboard!' : 'Klik tombol di kanan untuk menyalin perintah.'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    navigator.clipboard?.writeText(CLASS_4_MASTER_PROMPT);
                    setCopiedClass4Prompt(true);
                    setTimeout(() => setCopiedClass4Prompt(false), 3000);
                  }}
                  className="mc-btn-emerald px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copiedClass4Prompt ? 'Tersalin!' : 'Salin Perintah'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowClass4Modal(false)}
                  className="mc-btn-stone px-4 py-2 text-xs font-bold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo, useEffect } from 'react';
import { SubmissionRecord, SubjectId } from '../types';
import { SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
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
  CloudUpload
} from 'lucide-react';

interface TeacherPanelProps {
  onClose: () => void;
}

const APPS_SCRIPT_TEMPLATE = `// Kode Google Apps Script Web App (doPost) - MauPintar SAS
// 1. Buka Google Spreadsheet Anda -> Ekstensi -> Apps Script
// 2. Tempel kode ini, lalu Deploy -> New deployment -> Web app
// 3. Execute as: Me | Who has access: Anyone
// 4. Salin Web App URL dan simpan di Panel Guru MauPintar

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var data = JSON.parse(e.postData.contents);

    // Endpoint Uji Koneksi dari Panel Guru
    if (data.action === 'ping') {
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, ping: 'ok', app: 'MauPintar SAS' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Rekap Nilai SAS') || ss.getSheets()[0];

    // Endpoint Ambil Riwayat untuk Analitik Panel Guru (agar sinkron di Vercel)
    if (data.action === 'list') {
      var last = sheet.getLastRow();
      var items = [];
      if (last > 1) {
        var rows = sheet.getRange(2, 1, last - 1, 15).getValues();
        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          if (!row[1] && !row[14]) continue;
          var scoreVal = Number(row[5] || 0);
          var cList = String(row[7] || '').split(',').map(function(s) { return Number(s.trim()); }).filter(function(n) { return !isNaN(n) && n > 0; });
          var wList = String(row[8] || '').split(',').map(function(s) { return Number(s.trim()); }).filter(function(n) { return !isNaN(n) && n > 0; });
          items.push({
            sessionId: String(row[14] || ('sheet_' + r)),
            submittedAt: row[0] instanceof Date ? row[0].toISOString() : String(row[0] || new Date().toISOString()),
            studentName: String(row[1] || ''),
            studentClass: String(row[2] || ''),
            subjectId: String(row[3] || '').toLowerCase().indexOf('inggris') >= 0 ? 'english' :
              String(row[3] || '').toLowerCase().indexOf('jawa') >= 0 ? 'jawa' :
              String(row[3] || '').toLowerCase().indexOf('informatika') >= 0 ? 'informatics' :
              String(row[3] || '').toLowerCase().indexOf('ips') >= 0 ? 'ips' :
              String(row[3] || '').toLowerCase().indexOf('pai') >= 0 || String(row[3] || '').toLowerCase().indexOf('agama') >= 0 ? 'pai' :
              String(row[3] || '').toLowerCase().indexOf('pjok') >= 0 || String(row[3] || '').toLowerCase().indexOf('jasmani') >= 0 ? 'pjok' :
              String(row[3] || '').toLowerCase().indexOf('prakarya') >= 0 ? 'prakarya' : 'indonesia',
            subjectName: String(row[3] || ''),
            mode: String(row[4] || '').indexOf('10') >= 0 ? 'quick' : 'full',
            finalScore: scoreVal,
            passedKKM: scoreVal >= 75,
            correctCount: cList.length,
            wrongCount: wList.length,
            totalQuestions: cList.length + wList.length || 30,
            correctQuestions: cList,
            wrongQuestions: wList,
            cheatingStats: {
              totalCheating: Number(row[9] || 0),
              tabExitCount: Number(row[10] || 0),
              splitFullscreenCount: Number(row[11] || 0),
              copyShortcutCount: Number(row[12] || 0),
              honestyStatus: String(row[13] || 'Jujur Penuh'),
              details: []
            },
            googleSheetsSynced: true,
            googleSheetsStatus: 'Tersinkron ke Google Spreadsheet'
          });
        }
      }
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, submissions: items }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var headers = [
      'Waktu Kirim',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai Akhir',
      'Status KKM 75',
      'Daftar Nomor Soal Benar',
      'Daftar Nomor Soal Salah',
      'Total Jumlah Kecurangan',
      'Keluar Tab/Aplikasi',
      'Split-Screen/Keluar Fullscreen',
      'Salin/Tempel/Pintasan',
      'Status Kejujuran',
      'ID Sesi'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    // Lock anti-duplikat berdasarkan kolom terakhir (ID Sesi)
    var lastRow = sheet.getLastRow();
    if (lastRow > 1 && data.sessionId) {
      var existingIds = sheet.getRange(2, headers.length, lastRow - 1, 1).getValues();
      for (var i = 0; i < existingIds.length; i++) {
        if (String(existingIds[i][0]) === String(data.sessionId)) {
          return ContentService
            .createTextOutput(JSON.stringify({ success: true, duplicate: true }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    var cheat = data.cheatingStats || {};
    sheet.appendRow([
      data.waktuKirim || new Date().toLocaleString('id-ID'),
      data.studentName || '',
      data.studentClass || '',
      data.subjectName || data.subjectId || '',
      data.mode || '',
      Number(data.finalScore || 0),
      data.kkmStatus || (Number(data.finalScore || 0) >= 75 ? 'Lulus KKM 75' : 'Belum KKM (<75)'),
      data.correctListText || (data.correctQuestions || []).join(', '),
      data.wrongListText || (data.wrongQuestions || []).join(', '),
      Number(cheat.totalCheating || 0),
      Number(cheat.tabExitCount || 0),
      Number(cheat.splitFullscreenCount || 0),
      Number(cheat.copyShortcutCount || 0),
      cheat.honestyStatus || 'Jujur Penuh',
      data.sessionId || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, duplicate: false }))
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

  const [activeTab, setActiveTab] = useState<'analytics' | 'settings'>('analytics');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [dateRangeFilter, setDateRangeFilter] = useState<'all' | 'today' | '7d' | '30d'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Settings & Sync
  const [appsScriptUrl, setAppsScriptUrl] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [testingConn, setTestingConn] = useState(false);
  const [syncingPending, setSyncingPending] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  const fetchTeacherData = async (code: string) => {
    setLoadingSubs(true);
    try {
      const [subsRes, settingsRes] = await Promise.all([
        fetch('/api/submissions', { headers: { 'x-teacher-passcode': code } }),
        fetch('/api/teacher/settings', { headers: { 'x-teacher-passcode': code } })
      ]);
      const subsJson = await subsRes.json();
      const settingsJson = await settingsRes.json();
      if (subsJson.success) {
        setSubmissions(subsJson.submissions || []);
      }
      if (settingsJson.success) {
        setAppsScriptUrl(settingsJson.appsScriptUrl || '');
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
      const res = await fetch('/api/teacher/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-teacher-passcode': authenticatedPasscode
        },
        body: JSON.stringify({ appsScriptUrl })
      });
      const json = await res.json();
      setStatusMessage({
        ok: Boolean(json.success),
        text: json.message || 'Pengaturan disimpan'
      });
    } catch {
      setStatusMessage({ ok: false, text: 'Gagal menyimpan pengaturan.' });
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

  const handleSyncPending = async () => {
    soundEngine.playClick();
    setSyncingPending(true);
    try {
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
      'Waktu Kirim',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai Akhir',
      'Status KKM 75',
      'Daftar Nomor Soal Benar',
      'Daftar Nomor Soal Salah',
      'Total Jumlah Kecurangan',
      'Keluar Tab/Aplikasi',
      'Split-Screen/Keluar Fullscreen',
      'Salin/Tempel/Pintasan',
      'Status Kejujuran',
      'Status Google Sheets',
      'ID Sesi'
    ];

    const rows = filteredSubmissions.map(s => {
      const c = s.cheatingStats || {
        totalCheating: 0,
        tabExitCount: 0,
        splitFullscreenCount: 0,
        copyShortcutCount: 0,
        honestyStatus: 'Jujur Penuh'
      };
      return [
        esc(parseSubmissionDate(s.submittedAt).toLocaleString('id-ID')),
        esc(s.studentName),
        esc(s.studentClass),
        esc(s.subjectName || SUBJECTS[s.subjectId]?.name || s.subjectId),
        esc(s.mode === 'full' ? 'Simulasi Penuh (30)' : 'Latihan Cepat (10)'),
        esc(s.finalScore),
        esc(s.passedKKM ? 'Lulus KKM 75' : 'Belum KKM (<75)'),
        esc((s.correctQuestions || []).join(', ')),
        esc((s.wrongQuestions || []).join(', ')),
        esc(c.totalCheating),
        esc(c.tabExitCount),
        esc(c.splitFullscreenCount),
        esc(c.copyShortcutCount),
        esc(c.honestyStatus),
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
            onClick={() => { soundEngine.playClick(); onClose(); }}
            className="mc-btn-oak px-4 py-2 text-xs font-bold flex items-center gap-1.5"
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
                      <th className="p-3 border border-[#121417]">Mapel & Mode</th>
                      <th className="p-3 border border-[#121417]">Nilai</th>
                      <th className="p-3 border border-[#121417]">Kejujuran</th>
                      <th className="p-3 border border-[#121417]">Sheets</th>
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
                                {sub.mode === 'full' ? 'Simulasi 30' : 'Cepat 10'}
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
                              <td colSpan={7} className="p-4 text-xs space-y-2">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  <div>
                                    <span className="font-bold text-[#255917]">Nomor Benar ({(sub.correctQuestions || []).length}): </span>
                                    <span className="font-mono-num">
                                      {(sub.correctQuestions || []).join(', ') || '-'}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#b91c1c]">Nomor Salah ({(sub.wrongQuestions || []).length}): </span>
                                    <span className="font-mono-num">
                                      {(sub.wrongQuestions || []).join(', ') || '-'}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-4 font-mono-num text-gray-700 pt-1">
                                  <span>Keluar Tab/App: <strong>{cheat.tabExitCount}</strong></span>
                                  <span>Split/Fullscreen: <strong>{cheat.splitFullscreenCount}</strong></span>
                                  <span>Salin/Pintasan: <strong>{cheat.copyShortcutCount}</strong></span>
                                  <span>Status Sheets: <strong>{sub.googleSheetsStatus || '-'}</strong></span>
                                  <span>ID Sesi: <strong>{sub.sessionId}</strong></span>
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
      ) : (
        /* Settings & Google Sheets Auto-Sync Tab */
        <div className="space-y-6">
          <div className="mc-panel p-6 space-y-5">
            <h2 className="font-pixel text-base sm:text-lg text-[#111827]">
              Integrasi Google Spreadsheet 24 Jam (Apps Script Web App)
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Setiap siswa menekan <strong>Kumpulkan</strong>, server MauPintar akan meneruskan hasil nilai beserta rincian kejujuran otomatis ke Google Spreadsheet Anda (24 jam tanpa guru harus online).
            </p>
            <div className="bg-[#eff6ff] border-2 border-[#1d4ed8] p-3 text-xs text-[#1e3a8a] leading-relaxed">
              <strong>Penting untuk Publish ke Vercel / Netlify:</strong> Karena filesystem serverless bersifat sementara, wajib tambahkan variabel <code>APPS_SCRIPT_URL</code> dan <code>TEACHER_PASSCODE</code> pada menu <em>Project Settings &rarr; Environment Variables</em> di Vercel atau Netlify agar pengaturan tetap permanen saat server tidur/restart.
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
                  Simpan URL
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
                Template Google Apps Script (doPost + LockService Anti-Duplikat)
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
    </div>
  );
};

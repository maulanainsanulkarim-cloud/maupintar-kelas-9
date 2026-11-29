import React, { useEffect, useRef, useState } from 'react';
import { CheatingStats } from '../types';
import { soundEngine } from '../utils/sound';
import { ShieldAlert, ShieldCheck, AlertTriangle, Maximize } from 'lucide-react';

interface AntiCheatMonitorProps {
  active: boolean;
  stats: CheatingStats;
  onViolation: (updated: CheatingStats, lastReason: string) => void;
  fullscreenEnabled: boolean;
  onRequestFullscreen?: () => void;
}

export function computeHonestyStatus(total: number): CheatingStats['honestyStatus'] {
  if (total === 0) return 'Jujur Penuh';
  if (total <= 2) return 'Perlu Perhatian';
  return 'Pelanggaran Fokus';
}

export const AntiCheatMonitor: React.FC<AntiCheatMonitorProps> = ({
  active,
  stats,
  onViolation,
  fullscreenEnabled,
  onRequestFullscreen
}) => {
  const statsRef = useRef<CheatingStats>(stats);
  statsRef.current = stats;

  const lastViolationAtRef = useRef<number>(0);
  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800
  });
  const [alertBanner, setAlertBanner] = useState<string | null>(null);
  const [isOutOfFullscreen, setIsOutOfFullscreen] = useState<boolean>(false);

  const recordViolation = (
    category: 'tab' | 'split' | 'copy',
    label: string,
    voiceWarning: string
  ) => {
    if (!active) return;
    const now = Date.now();
    // 1.5s debounce so dual events (blur + visibilitychange, etc.) do not double count
    if (now - lastViolationAtRef.current < 1500) {
      return;
    }
    lastViolationAtRef.current = now;

    const current = statsRef.current;
    const nextTab = current.tabExitCount + (category === 'tab' ? 1 : 0);
    const nextSplit = current.splitFullscreenCount + (category === 'split' ? 1 : 0);
    const nextCopy = current.copyShortcutCount + (category === 'copy' ? 1 : 0);
    const total = nextTab + nextSplit + nextCopy;

    const timestamp = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const updated: CheatingStats = {
      tabExitCount: nextTab,
      splitFullscreenCount: nextSplit,
      copyShortcutCount: nextCopy,
      totalCheating: total,
      honestyStatus: computeHonestyStatus(total),
      details: [`[${timestamp}] ${label}`, ...current.details].slice(0, 50)
    };

    soundEngine.playWarningBeep();
    soundEngine.speak(voiceWarning, 'id-ID', true);

    setAlertBanner(`${label} (${timestamp})`);
    onViolation(updated, label);
  };

  useEffect(() => {
    if (!active) return;

    // Reset baseline viewport on exam start/resume
    baselineSizeRef.current = {
      w: Math.max(window.innerWidth, 320),
      h: Math.max(window.innerHeight, 320)
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        recordViolation(
          'tab',
          'Keluar dari tab atau aplikasi ujian',
          'Peringatan kejujuran! Jangan meninggalkan tab atau halaman ujian.'
        );
      }
    };

    const handleWindowBlur = () => {
      // Short timeout so fullscreen transition doesn't trigger false blur
      setTimeout(() => {
        if (active && !document.hasFocus()) {
          recordViolation(
            'tab',
            'Jendela ujian kehilangan fokus',
            'Peringatan! Tetap fokus pada layar ujian MauPintar.'
          );
        }
      }, 120);
    };

    const handleFullscreenChange = () => {
      const inFs = Boolean(document.fullscreenElement);
      setIsOutOfFullscreen(fullscreenEnabled && !inFs);
      if (fullscreenEnabled && !inFs) {
        recordViolation(
          'split',
          'Keluar dari Mode Layar Penuh (Fullscreen)',
          'Peringatan! Anda keluar dari mode layar penuh. Silakan masuk kembali ke layar penuh.'
        );
      } else if (inFs) {
        baselineSizeRef.current = {
          w: Math.max(window.innerWidth, 320),
          h: Math.max(window.innerHeight, 320)
        };
      }
    };

    const handleResize = () => {
      const base = baselineSizeRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Update baseline upward if user expanded or maximized window
      if (w > base.w || h > base.h) {
        baselineSizeRef.current = {
          w: Math.max(w, base.w),
          h: Math.max(h, base.h)
        };
        return;
      }

      // Detect sudden shrink > 18% indicative of split-screen or floating window
      const widthDrop = (base.w - w) / base.w;
      const heightDrop = (base.h - h) / base.h;
      if (widthDrop > 0.18 || heightDrop > 0.18) {
        recordViolation(
          'split',
          'Terdeteksi Split-Screen atau perubahan ukuran layar mendadak',
          'Peringatan! Dilarang mengecilkan layar atau menggunakan split-screen saat ujian.'
        );
        baselineSizeRef.current = { w, h };
      }
    };

    const handleBlockedClipboardOrDrag = (e: Event, reason: string) => {
      e.preventDefault();
      recordViolation(
        'copy',
        reason,
        'Peringatan! Tindakan menyalin, menempel, atau klik kanan diblokir selama ujian.'
      );
    };

    const onCopy = (e: ClipboardEvent) => handleBlockedClipboardOrDrag(e, 'Upaya menyalin teks (Copy) diblokir');
    const onCut = (e: ClipboardEvent) => handleBlockedClipboardOrDrag(e, 'Upaya memotong teks (Cut) diblokir');
    const onPaste = (e: ClipboardEvent) => handleBlockedClipboardOrDrag(e, 'Upaya menempel teks (Paste) diblokir');
    const onDragStart = (e: DragEvent) => handleBlockedClipboardOrDrag(e, 'Upaya menyeret teks (Drag) diblokir');
    const onContextMenu = (e: MouseEvent) => handleBlockedClipboardOrDrag(e, 'Klik kanan diblokir selama ujian');

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (e.key === 'PrintScreen') {
        e.preventDefault();
        recordViolation(
          'copy',
          'Tombol PrintScreen / Tangkapan Layar diblokir',
          'Peringatan! Pengambilan tangkapan layar dilarang saat ujian.'
        );
        return;
      }

      if (e.key === 'F12') {
        e.preventDefault();
        recordViolation(
          'copy',
          'Akses DevTools (F12) diblokir',
          'Peringatan! Membuka DevTools dilarang selama ujian.'
        );
        return;
      }

      if (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
        e.preventDefault();
        recordViolation(
          'copy',
          `Pintasan DevTools (Ctrl+Shift+${key.toUpperCase()}) diblokir`,
          'Peringatan! Membuka konsol pengembang dilarang selama ujian.'
        );
        return;
      }

      if (ctrlOrMeta && ['c', 'x', 'v', 'a', 'p', 's', 'u'].includes(key)) {
        e.preventDefault();
        const actionNames: Record<string, string> = {
          c: 'Salin (Ctrl+C)',
          x: 'Potong (Ctrl+X)',
          v: 'Tempel (Ctrl+V)',
          a: 'Pilih Semua (Ctrl+A)',
          p: 'Cetak (Ctrl+P)',
          s: 'Simpan Halaman (Ctrl+S)',
          u: 'Lihat Sumber Halaman (Ctrl+U)'
        };
        recordViolation(
          'copy',
          `Pintasan ${actionNames[key] || key.toUpperCase()} diblokir`,
          'Peringatan! Pintasan keyboard dilarang selama ujian berlangsung.'
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('resize', handleResize);
    document.addEventListener('copy', onCopy);
    document.addEventListener('cut', onCut);
    document.addEventListener('paste', onPaste);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('cut', onCut);
      document.removeEventListener('paste', onPaste);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [active, fullscreenEnabled]);

  useEffect(() => {
    if (!alertBanner) return;
    const timer = setTimeout(() => setAlertBanner(null), 5000);
    return () => clearTimeout(timer);
  }, [alertBanner]);

  const statusColor =
    stats.honestyStatus === 'Jujur Penuh'
      ? 'bg-[#255917] text-[#a7f3d0] border-[#62b849]'
      : stats.honestyStatus === 'Perlu Perhatian'
      ? 'bg-[#78350f] text-[#fde68a] border-[#f59e0b]'
      : 'bg-[#7f1d1d] text-[#fecaca] border-[#ef4444]';

  return (
    <div className="space-y-2.5">
      {/* Live Anti-Cheat Telemetry Strip */}
      <div className="mc-panel-dark px-4 py-2.5 text-white flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          {stats.totalCheating === 0 ? (
            <ShieldCheck className="w-5 h-5 text-[#62b849] shrink-0" />
          ) : (
            <ShieldAlert className="w-5 h-5 text-[#ef4444] shrink-0" />
          )}
          <span className="font-pixel text-[11px] text-[#ffd84d]">
            Pengawas Kejujuran Aktif
          </span>
          <span className={`px-2 py-0.5 border font-bold text-[11px] ${statusColor}`}>
            {stats.honestyStatus}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5 font-mono-num text-[11px]">
          <span className="text-gray-300">
            Keluar Tab/App: <strong className="text-white">{stats.tabExitCount}</strong>
          </span>
          <span className="text-gray-300">
            Split/Fullscreen: <strong className="text-white">{stats.splitFullscreenCount}</strong>
          </span>
          <span className="text-gray-300">
            Salin/Pintasan: <strong className="text-white">{stats.copyShortcutCount}</strong>
          </span>
          <span className="text-[#ffd84d] font-bold">
            Total: {stats.totalCheating}
          </span>

          {fullscreenEnabled && isOutOfFullscreen && onRequestFullscreen && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRequestFullscreen();
              }}
              className="mc-btn-oak px-2.5 py-1 text-[11px] font-bold flex items-center gap-1"
            >
              <Maximize className="w-3 h-3" />
              <span>Masuk Layar Penuh</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Redstone Violation Warning Toast */}
      {alertBanner && (
        <div className="bg-[#991b1b] border-3 border-[#450a0a] text-white px-4 py-2.5 flex items-center gap-3 shadow-[0_4px_0_#2b0505]">
          <AlertTriangle className="w-5 h-5 text-[#fde047] shrink-0" />
          <div className="text-xs sm:text-sm font-bold">
            PELANGGARAN TERCATAT: {alertBanner}
          </div>
        </div>
      )}
    </div>
  );
};

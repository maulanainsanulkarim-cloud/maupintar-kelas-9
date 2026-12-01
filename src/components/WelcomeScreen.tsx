import React, { useState, useEffect, useRef } from 'react';
import { SubjectId, ExamMode, StudentSession } from '../types';
import { SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
import { downloadAllMateriPdf } from '../utils/materiPdfExport';
import {
  Play,
  BookOpen,
  ShieldCheck,
  CheckSquare,
  Square,
  User,
  Maximize,
  Clock,
  Award,
  RotateCcw,
  AlertTriangle,
  X,
  Printer
} from 'lucide-react';

const STUDENT_NAME_STORAGE_KEY = 'maupintar_student_name_v1';

interface WelcomeScreenProps {
  initialSubject: SubjectId;
  savedSession: StudentSession | null;
  onStartExam: (
    studentName: string,
    studentClass: string,
    subjectId: SubjectId,
    mode: ExamMode,
    fullscreen: boolean
  ) => void;
  onResumeExam: (session: StudentSession) => void;
  onDiscardSaved: () => void;
  onOpenMateri: (subjectId: SubjectId) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialSubject,
  savedSession,
  onStartExam,
  onResumeExam,
  onDiscardSaved,
  onOpenMateri
}) => {
  const [studentName, setStudentName] = useState(() => {
    try {
      return localStorage.getItem(STUDENT_NAME_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject);
  const [examMode, setExamMode] = useState<ExamMode>('full');
  const [fullscreen, setFullscreen] = useState(true);

  // Honesty notice modal triggered when student clicks a subject
  const [showHonestyModal, setShowHonestyModal] = useState(false);

  // 3 Honesty Pledges — MUST reset every time selectedSubject changes or modal opens
  const [pledge1, setPledge1] = useState(false);
  const [pledge2, setPledge2] = useState(false);
  const [pledge3, setPledge3] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [modalError, setModalError] = useState('');
  const [printingPdf, setPrintingPdf] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedSubject(initialSubject);
  }, [initialSubject]);

  useEffect(() => {
    try {
      if (studentName.trim()) {
        localStorage.setItem(STUDENT_NAME_STORAGE_KEY, studentName);
      } else {
        localStorage.removeItem(STUDENT_NAME_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [studentName]);

  // Reset 3 pledges whenever subject changes
  useEffect(() => {
    setPledge1(false);
    setPledge2(false);
    setPledge3(false);
    setModalError('');
  }, [selectedSubject]);

  const allPledgesChecked = pledge1 && pledge2 && pledge3;

  const handleSubjectClick = (subId: SubjectId) => {
    soundEngine.unlockAudio();
    soundEngine.playBlockPlace();
    setSelectedSubject(subId);
    setPledge1(false);
    setPledge2(false);
    setPledge3(false);
    setModalError('');

    if (!studentName.trim()) {
      setErrorMsg('Silakan isi Nama Lengkap kamu terlebih dahulu sebelum memilih mata pelajaran.');
      soundEngine.playWarningBeep();
      nameInputRef.current?.focus();
      return;
    }

    setErrorMsg('');
    setShowHonestyModal(true);

    if (soundEngine.isAutoDubbing()) {
      soundEngine.speak(
        `Kamu memilih ${SUBJECTS[subId].name}. Selama ujian dilarang keluar tab, split screen, atau menyalin teks soal. Centang ketiga ikrar kejujuran lalu klik tombol Siap Mulai Ujian.`,
        'id-ID',
        false
      );
    }
  };

  const handleConfirmReadyStart = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();

    if (!studentName.trim()) {
      setShowHonestyModal(false);
      setErrorMsg('Isi Nama Lengkap siswa terlebih dahulu.');
      soundEngine.playWarningBeep();
      nameInputRef.current?.focus();
      return;
    }

    if (!allPledgesChecked) {
      setModalError('Centang ketiga Ikrar Kejujuran di atas sebelum menekan tombol Siap.');
      soundEngine.playWarningBeep();
      return;
    }

    setModalError('');
    setShowHonestyModal(false);
    soundEngine.playLevelUp();
    onStartExam(studentName.trim(), 'Kelas 9', selectedSubject, examMode, fullscreen);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      {/* Resume Saved Session Banner if interrupted by refresh */}
      {savedSession && (
        <div className="mc-panel-oak p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white">
          <div>
            <h2 className="font-pixel text-sm sm:text-base text-[#fff8dc] drop-shadow-[1px_1px_0px_#2b1a0c]">
              Sesi Ujian Sebelumnya Ditemukan
            </h2>
            <p className="text-xs sm:text-sm text-[#fef3c7] mt-1">
              {savedSession.studentName} · {SUBJECTS[savedSession.subjectId]?.name} · Terjawab{' '}
              {Object.keys(savedSession.answers).length}/{savedSession.questions.length} soal
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onDiscardSaved();
              }}
              className="mc-btn-stone px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Hapus Sesi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playLevelUp();
                onResumeExam(savedSession);
              }}
              className="mc-btn-emerald px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Lanjutkan Ujian</span>
            </button>
          </div>
        </div>
      )}

      {/* Minecraft Hero Welcome Banner */}
      <div className="mc-panel-dark relative overflow-hidden">
        <div className="relative h-64 sm:h-72 w-full">
          <img
            src="/src/assets/images/minecraft_hero_banner_1795919906829.jpg"
            alt="Kampus Minecraft MauPintar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181a1f] via-[#181a1f]/75 to-[#181a1f]/40" />
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <img
                src="/assets/logo_maupintar_transparent.png"
                alt="Logo Resmi MauPintar"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)] shrink-0"
              />
              <div>
                <p className="text-xs font-pixel text-[#62b849] tracking-wide mb-2">
                  Selamat Datang · SAS Ganjil Kelas 9 · Kurikulum Merdeka · KKM 75
                </p>
                <h1 className="font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#ffd84d] drop-shadow-[3px_3px_0px_#000] leading-tight">
                  Persiapan Ujian SAS Kelas 9 MauPintar
                </h1>
                <p className="text-sm sm:text-base text-gray-200 mt-2 max-w-xl font-medium">
                  Tak Perlu Ragu, Prestasi Menunggu! Isi nama lengkap kamu di bawah lalu langsung pilih mata pelajaran yang ingin dikerjakan.
                </p>
              </div>
            </div>

            {/* Minecraft Teacher Avatar Guide Card */}
            <div className="hidden lg:flex items-center gap-3 bg-[#1f2228]/90 border-3 border-[#4b5563] p-3 shrink-0 max-w-xs">
              <img
                src="/src/assets/images/minecraft_teacher_avatar_1795919907486.jpg"
                alt="Avatar Guru MauPintar"
                className="w-16 h-16 object-cover border-2 border-[#ffd84d]"
              />
              <div className="text-left">
                <div className="font-pixel text-xs text-[#ffd84d]">Guru Pemandu</div>
                <p className="text-xs text-gray-200 mt-0.5 leading-snug">
                  Tulis namamu, lalu klik langsung kartu mapel untuk mulai ujian dengan jujur!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Name Input + 8 Subjects Grid */}
      <div className="mc-panel p-6 sm:p-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#c9c3b4] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3b8526] border-2 border-[#1b3d12] flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-pixel text-lg sm:text-xl text-[#1f2937]">
                Isi Nama & Pilih Mata Pelajaran Kelas 9
              </h2>
              <p className="text-xs text-gray-600">
                Tanpa login Google atau isi kelas · Klik kartu mapel untuk konfirmasi kejujuran &amp; mulai soal
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              disabled={printingPdf}
              onClick={() => {
                soundEngine.playXpOrb();
                setPrintingPdf(true);
                void downloadAllMateriPdf().finally(() => setPrintingPdf(false));
              }}
              className="mc-btn-diamond px-3.5 py-2 font-pixel text-xs flex items-center gap-2 disabled:opacity-60"
            >
              <Printer className="w-4 h-4" />
              <span>{printingPdf ? 'Menyiapkan PDF...' : 'Print Out Materi (PDF)'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenMateri(selectedSubject);
              }}
              className="mc-btn-oak px-4 py-2 font-pixel text-xs flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Materi Inti {SUBJECTS[selectedSubject].shortName}</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-[#fee2e2] border-3 border-[#b91c1c] text-[#7f1d1d] px-4 py-3 font-bold text-sm">
            Peringatan: {errorMsg}
          </div>
        )}

        {/* Single Student Name Input (No Class field — fixed Kelas 9) */}
        <div className="max-w-xl">
          <label htmlFor="studentName" className="block font-pixel text-xs text-[#374151] mb-2">
            Nama Lengkap Siswa (Kelas 9)
          </label>
          <input
            ref={nameInputRef}
            id="studentName"
            type="text"
            value={studentName}
            onChange={e => {
              setStudentName(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Ketik nama lengkap kamu di sini (contoh: Rina Amalia Putri)"
            className="mc-input w-full px-4 py-3.5 text-base font-semibold"
            required
          />
        </div>

        {/* 12 Subjects Grid — Clicking any card opens Honesty & Readiness Modal */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-pixel text-xs text-[#374151]">
              Klik Mata Pelajaran untuk Mulai Mengerjakan (12 Mapel Kelas 9)
            </span>
            <span className="text-xs text-gray-600">
              Nilai otomatis tersimpan ke folder Drive guru per mapel
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(SUBJECTS) as SubjectId[]).map(subId => {
              const info = SUBJECTS[subId];
              const isSelected = selectedSubject === subId;
              return (
                <div
                  key={subId}
                  onClick={() => handleSubjectClick(subId)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') handleSubjectClick(subId);
                  }}
                  className={`cursor-pointer border-3 p-4 transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#e6f4ea] border-[#255917] shadow-[inset_2px_2px_0px_#ffffff,0_4px_0px_#255917] -translate-y-0.5'
                      : 'bg-white border-[#8c8577] hover:border-[#3b8526] hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="inline-block w-4 h-4 border-2 border-black/40 shrink-0"
                        style={{ backgroundColor: info.accentHex }}
                      />
                      <span className="text-[11px] font-mono-num font-bold text-gray-600">
                        30 Soal · SAS IX
                      </span>
                    </div>
                    <h3 className="font-pixel text-sm text-[#111827] leading-snug">
                      {info.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed line-clamp-2">
                      {info.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#255917] flex items-center gap-1">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Kerjakan</span>
                    </span>
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        soundEngine.playClick();
                        onOpenMateri(subId);
                      }}
                      className="text-xs font-bold text-[#9a5b13] hover:underline flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Materi Inti</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Honesty Notice & Readiness Confirmation Modal when clicking a Mapel */}
      {showHonestyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
          <div className="mc-panel max-w-2xl w-full p-6 sm:p-7 space-y-5 my-8">
            <div className="flex items-start justify-between gap-3 border-b-2 border-[#c9c3b4] pb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#b45309] border-2 border-[#78350f] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-pixel text-[#255917]">
                    Pemberitahuan Kejujuran &amp; Persiapan Ujian
                  </span>
                  <h3 className="font-pixel text-lg sm:text-xl text-[#111827]">
                    {SUBJECTS[selectedSubject].name} (Kelas 9)
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Peserta: <strong className="text-gray-900">{studentName.trim()}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHonestyModal(false);
                }}
                className="mc-btn-stone p-2"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Anti-cheat warning box */}
            <div className="bg-[#fef2f2] border-3 border-[#b91c1c] p-4 space-y-1.5 text-xs sm:text-sm text-[#7f1d1d]">
              <div className="font-pixel text-xs flex items-center gap-2 text-[#991b1b]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Peringatan Pengawas Kejujuran Otomatis:</span>
              </div>
              <p className="leading-relaxed">
                Selama ujian berlangsung, sistem otomatis mencatat jika kamu keluar tab/aplikasi, memakai split-screen atau keluar layar penuh, melakukan copy/paste/screenshot, atau membuka DevTools. Kerjakan dengan jujur sesuai kemampuanmu!
              </p>
            </div>

            {/* Mode & Fullscreen selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block font-pixel text-xs text-[#374151] mb-2">
                  Pilih Mode Ujian
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => { soundEngine.playClick(); setExamMode('full'); }}
                    className={`p-3 text-left border-3 transition-all ${
                      examMode === 'full'
                        ? 'bg-[#e6f4ea] border-[#255917] shadow-[0_2px_0_#255917]'
                        : 'bg-white border-[#8c8577]'
                    }`}
                  >
                    <div className="font-pixel text-[11px] text-[#1f2937] flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#3b8526]" />
                      <span>Simulasi</span>
                    </div>
                    <div className="text-[11px] font-mono-num text-gray-700 mt-0.5">
                      30 Soal · 45m
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => { soundEngine.playClick(); setExamMode('quick'); }}
                    className={`p-3 text-left border-3 transition-all ${
                      examMode === 'quick'
                        ? 'bg-[#e6f4ea] border-[#255917] shadow-[0_2px_0_#255917]'
                        : 'bg-white border-[#8c8577]'
                    }`}
                  >
                    <div className="font-pixel text-[11px] text-[#1f2937] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#b45309]" />
                      <span>Cepat</span>
                    </div>
                    <div className="text-[11px] font-mono-num text-gray-700 mt-0.5">
                      10 Soal · 15m
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <span className="block font-pixel text-xs text-[#374151] mb-2">
                  Mode Layar
                </span>
                <button
                  type="button"
                  onClick={() => { soundEngine.playClick(); setFullscreen(!fullscreen); }}
                  className="w-full p-3 bg-white border-3 border-[#8c8577] hover:border-[#3b8526] flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <Maximize className="w-4 h-4 text-[#3b8526] shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-[#111827]">Layar Penuh (Fullscreen)</div>
                      <div className="text-[11px] text-gray-600">Disarankan saat ujian</div>
                    </div>
                  </div>
                  {fullscreen
                    ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0" />
                    : <Square className="w-5 h-5 text-gray-400 shrink-0" />}
                </button>
              </div>
            </div>

            {/* 3 Honesty Pledges inside Modal */}
            <div className="bg-[#fffbeb] border-3 border-[#b45309] p-4 space-y-2.5">
              <div className="font-pixel text-xs text-[#92400e]">
                Centang 3 Ikrar Kejujuran Sebelum Mulai:
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-[#1f2937]">
                <button
                  type="button"
                  onClick={() => { soundEngine.playXpOrb(); setPledge1(!pledge1); setModalError(''); }}
                  className="w-full flex items-start gap-2.5 text-left hover:text-black"
                >
                  {pledge1 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
                  <span>1. Saya berjanji mengerjakan soal secara mandiri dan jujur tanpa membuka catatan atau bantuan AI.</span>
                </button>

                <button
                  type="button"
                  onClick={() => { soundEngine.playXpOrb(); setPledge2(!pledge2); setModalError(''); }}
                  className="w-full flex items-start gap-2.5 text-left hover:text-black"
                >
                  {pledge2 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
                  <span>2. Saya tidak akan keluar tab, memakai split-screen, atau menyalin teks soal selama ujian.</span>
                </button>

                <button
                  type="button"
                  onClick={() => { soundEngine.playXpOrb(); setPledge3(!pledge3); setModalError(''); }}
                  className="w-full flex items-start gap-2.5 text-left hover:text-black"
                >
                  {pledge3 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
                  <span>3. Saya siap menerima hasil nilai sesuai kemampuan asli saya demi prestasi terbaik di MauPintar.</span>
                </button>
              </div>
            </div>

            {modalError && (
              <div className="bg-[#fee2e2] border-2 border-[#b91c1c] text-[#7f1d1d] p-3 text-xs font-bold">
                {modalError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.stopSpeech();
                  soundEngine.playClick();
                  setShowHonestyModal(false);
                  onOpenMateri(selectedSubject);
                }}
                className="mc-btn-oak px-4 py-3 text-xs font-bold flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Baca Materi Inti Dulu</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.stopSpeech();
                    soundEngine.playClick();
                    setShowHonestyModal(false);
                  }}
                  className="mc-btn-stone px-4 py-3 text-xs font-bold"
                >
                  Batal
                </button>

                <button
                  type="button"
                  onClick={handleConfirmReadyStart}
                  className="mc-btn-emerald px-6 py-3 font-pixel text-xs sm:text-sm flex items-center justify-center gap-2 flex-1 sm:flex-none"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Siap, Mulai Ujian!</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

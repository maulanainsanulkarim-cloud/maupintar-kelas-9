import React, { useState, useEffect } from 'react';
import { SubjectId, ExamMode, StudentSession } from '../types';
import { SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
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
  RotateCcw
} from 'lucide-react';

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
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('9A');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject);
  const [examMode, setExamMode] = useState<ExamMode>('full');
  const [fullscreen, setFullscreen] = useState(true);

  // 3 Honesty Pledges — MUST reset every time selectedSubject changes
  const [pledge1, setPledge1] = useState(false);
  const [pledge2, setPledge2] = useState(false);
  const [pledge3, setPledge3] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setSelectedSubject(initialSubject);
  }, [initialSubject]);

  // Reset 3 pledges whenever subject changes
  useEffect(() => {
    setPledge1(false);
    setPledge2(false);
    setPledge3(false);
    setErrorMsg('');
  }, [selectedSubject]);

  const allPledgesChecked = pledge1 && pledge2 && pledge3;

  const handleSubjectClick = (subId: SubjectId) => {
    soundEngine.unlockAudio();
    soundEngine.playBlockPlace();
    setSelectedSubject(subId);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.unlockAudio();
    soundEngine.playClick();

    if (!studentName.trim()) {
      setErrorMsg('Isi Nama Lengkap siswa terlebih dahulu.');
      soundEngine.playWarningBeep();
      return;
    }
    if (!studentClass.trim()) {
      setErrorMsg('Isi Kelas siswa terlebih dahulu.');
      soundEngine.playWarningBeep();
      return;
    }
    if (!allPledgesChecked) {
      setErrorMsg('Centang ketiga Ikrar Kejujuran sebelum memulai ujian.');
      soundEngine.playWarningBeep();
      return;
    }

    setErrorMsg('');
    soundEngine.playLevelUp();
    onStartExam(studentName.trim(), studentClass.trim(), selectedSubject, examMode, fullscreen);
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
              {savedSession.studentName} ({savedSession.studentClass}) · {SUBJECTS[savedSession.subjectId]?.name} · Terjawab {Object.keys(savedSession.answers).length}/{savedSession.questions.length} soal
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

      {/* Minecraft Hero Banner */}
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
                  SAS Ganjil Kelas 9 · Kurikulum Merdeka · KKM 75 · Anti-Kecurangan
                </p>
                <h1 className="font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#ffd84d] drop-shadow-[3px_3px_0px_#000] leading-tight">
                  Persiapan Ujian SAS Kelas 9 MauPintar
                </h1>
                <p className="text-sm sm:text-base text-gray-200 mt-2 max-w-xl font-medium">
                  Tak Perlu Ragu, Prestasi Menunggu! Pelajari materi inti wajib paham lalu taklukkan ujian dengan jujur.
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
                  Klik mata pelajaran untuk membaca materi inti sebelum mulai ujian!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Minecraft Stone Form Card */}
      <form onSubmit={handleStart} className="mc-panel p-6 sm:p-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#c9c3b4] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3b8526] border-2 border-[#1b3d12] flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-pixel text-lg sm:text-xl text-[#1f2937]">
                Identitas & Pilih Mata Pelajaran
              </h2>
              <p className="text-xs text-gray-600">
                Tanpa login Google atau kata sandi · Progres jawaban tersimpan otomatis
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenMateri(selectedSubject);
            }}
            className="mc-btn-oak px-4 py-2 font-pixel text-xs flex items-center gap-2 self-start sm:self-auto"
          >
            <BookOpen className="w-4 h-4" />
            <span>Buka Materi Inti {SUBJECTS[selectedSubject].shortName}</span>
          </button>
        </div>

        {errorMsg && (
          <div className="bg-[#fee2e2] border-3 border-[#b91c1c] text-[#7f1d1d] px-4 py-3 font-bold text-sm">
            Peringatan: {errorMsg}
          </div>
        )}

        {/* Student Name & Class */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="studentName" className="block font-pixel text-xs text-[#374151] mb-2">
              Nama Lengkap Siswa
            </label>
            <input
              id="studentName"
              type="text"
              value={studentName}
              onChange={e => setStudentName(e.target.value)}
              placeholder="Contoh: Rina Amalia Putri"
              className="mc-input w-full px-4 py-3 text-base font-semibold"
              required
            />
          </div>

          <div>
            <label htmlFor="studentClass" className="block font-pixel text-xs text-[#374151] mb-2">
              Kelas
            </label>
            <input
              id="studentClass"
              type="text"
              value={studentClass}
              onChange={e => setStudentClass(e.target.value)}
              placeholder="Contoh: 9A / 9B"
              className="mc-input w-full px-4 py-3 text-base font-semibold"
              required
            />
          </div>
        </div>

        {/* 8 Subjects Grid */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-pixel text-xs text-[#374151]">
              Pilih Mata Pelajaran (8 Mapel Tersedia)
            </span>
            <span className="text-xs text-gray-600">
              Ikrar kejujuran otomatis direset setiap ganti mapel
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
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleSubjectClick(subId); }}
                  className={`cursor-pointer border-3 p-4 transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#e6f4ea] border-[#255917] shadow-[inset_2px_2px_0px_#ffffff,0_4px_0px_#255917] -translate-y-0.5'
                      : 'bg-white border-[#8c8577] hover:border-[#3b8526]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="inline-block w-4 h-4 border-2 border-black/40 shrink-0"
                        style={{ backgroundColor: info.accentHex }}
                      />
                      <span className="text-[11px] font-mono-num font-bold text-gray-600">
                        30 Soal · SAS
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
                    <span className="text-xs font-bold text-[#255917]">
                      {isSelected ? 'Terpilih' : 'Klik pilih'}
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

        {/* Mode & Fullscreen Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t-2 border-[#c9c3b4]">
          <div>
            <span className="block font-pixel text-xs text-[#374151] mb-2">
              Mode Pengerjaan
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => { soundEngine.playClick(); setExamMode('full'); }}
                className={`p-3.5 text-left border-3 transition-all ${
                  examMode === 'full'
                    ? 'bg-[#e6f4ea] border-[#255917] shadow-[0_3px_0_#255917]'
                    : 'bg-white border-[#8c8577] hover:border-gray-600'
                }`}
              >
                <div className="font-pixel text-xs text-[#1f2937] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#3b8526]" />
                  <span>Simulasi Penuh</span>
                </div>
                <div className="text-xs font-mono-num text-gray-700 mt-1">
                  30 Soal · 45 Menit
                </div>
              </button>

              <button
                type="button"
                onClick={() => { soundEngine.playClick(); setExamMode('quick'); }}
                className={`p-3.5 text-left border-3 transition-all ${
                  examMode === 'quick'
                    ? 'bg-[#e6f4ea] border-[#255917] shadow-[0_3px_0_#255917]'
                    : 'bg-white border-[#8c8577] hover:border-gray-600'
                }`}
              >
                <div className="font-pixel text-xs text-[#1f2937] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#b45309]" />
                  <span>Latihan Cepat</span>
                </div>
                <div className="text-xs font-mono-num text-gray-700 mt-1">
                  10 Soal · 15 Menit
                </div>
              </button>
            </div>
          </div>

          <div>
            <span className="block font-pixel text-xs text-[#374151] mb-2">
              Pengaturan Layar
            </span>
            <button
              type="button"
              onClick={() => { soundEngine.playClick(); setFullscreen(!fullscreen); }}
              className="w-full p-3.5 bg-white border-3 border-[#8c8577] hover:border-[#3b8526] flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <Maximize className="w-5 h-5 text-[#3b8526] shrink-0" />
                <div>
                  <div className="font-bold text-sm text-[#111827]">Mode Layar Penuh (Fullscreen)</div>
                  <div className="text-xs text-gray-600">Aktifkan pengawasan keluar layar penuh</div>
                </div>
              </div>
              {fullscreen
                ? <CheckSquare className="w-6 h-6 text-[#3b8526] shrink-0" />
                : <Square className="w-6 h-6 text-gray-400 shrink-0" />}
            </button>
          </div>
        </div>

        {/* 3 Honesty Pledges */}
        <div className="bg-[#fffbeb] border-3 border-[#b45309] p-5 space-y-3">
          <div className="flex items-center gap-2 font-pixel text-xs sm:text-sm text-[#92400e]">
            <ShieldCheck className="w-5 h-5 text-[#b45309] shrink-0" />
            <span>3 Ikrar Kejujuran Wajib ({SUBJECTS[selectedSubject].name})</span>
          </div>

          <div className="space-y-2.5 text-sm text-[#1f2937]">
            <button
              type="button"
              onClick={() => { soundEngine.playXpOrb(); setPledge1(!pledge1); }}
              className="w-full flex items-start gap-3 text-left hover:text-black"
            >
              {pledge1 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
              <span>1. Saya berjanji mengerjakan seluruh soal secara mandiri tanpa membuka catatan atau bantuan AI.</span>
            </button>

            <button
              type="button"
              onClick={() => { soundEngine.playXpOrb(); setPledge2(!pledge2); }}
              className="w-full flex items-start gap-3 text-left hover:text-black"
            >
              {pledge2 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
              <span>2. Saya tidak akan keluar tab, memakai split-screen, atau menyalin teks soal selama ujian.</span>
            </button>

            <button
              type="button"
              onClick={() => { soundEngine.playXpOrb(); setPledge3(!pledge3); }}
              className="w-full flex items-start gap-3 text-left hover:text-black"
            >
              {pledge3 ? <CheckSquare className="w-5 h-5 text-[#3b8526] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />}
              <span>3. Saya siap menerima hasil nilai sesuai kemampuan asli saya demi prestasi terbaik di MauPintar.</span>
            </button>
          </div>
        </div>

        {/* Submit CTA */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenMateri(selectedSubject);
            }}
            className="mc-btn-oak px-6 py-4 font-pixel text-sm flex items-center justify-center gap-2 sm:w-1/3"
          >
            <BookOpen className="w-5 h-5" />
            <span>Baca Materi Inti</span>
          </button>

          <button
            type="submit"
            className="mc-btn-emerald px-8 py-4 font-pixel text-base sm:text-lg flex items-center justify-center gap-3 flex-1"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Mulai Ujian {SUBJECTS[selectedSubject].shortName}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

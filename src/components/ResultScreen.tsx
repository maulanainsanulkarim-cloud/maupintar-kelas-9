import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StudentSession, SubmissionRecord, SubjectId } from '../types';
import { SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
import { ACTIVE_SESSION_STORAGE_KEY } from './ExamScreen';
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ShieldAlert,
  Home,
  RotateCcw,
  BookOpen,
  CloudUpload,
  Volume2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface ResultScreenProps {
  session: StudentSession;
  onRestartHome: () => void;
  onRetrySubject: (subjectId: SubjectId) => void;
  onOpenMateri: (subjectId: SubjectId) => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  session,
  onRestartHome,
  onRetrySubject,
  onOpenMateri
}) => {
  const subject = SUBJECTS[session.subjectId];
  const submittedOnceRef = useRef(false);

  const [syncState, setSyncState] = useState<{
    loading: boolean;
    synced: boolean;
    status: string;
  }>({
    loading: true,
    synced: false,
    status: 'Menyimpan hasil ujian ke server dan Google Spreadsheet...'
  });

  const [showReview, setShowReview] = useState(true);

  const evaluation = useMemo(() => {
    const correctQuestions: number[] = [];
    const wrongQuestions: number[] = [];

    const items = session.questions.map(q => {
      const userChoice = session.answers[q.id];
      const isCorrect = userChoice === q.correctAnswer;
      if (isCorrect) {
        correctQuestions.push(q.orderNumber);
      } else {
        wrongQuestions.push(q.orderNumber);
      }
      return {
        question: q,
        userChoice,
        isCorrect
      };
    });

    const totalQuestions = session.questions.length || 1;
    const correctCount = correctQuestions.length;
    const wrongCount = wrongQuestions.length;
    const finalScore = Math.round((correctCount / totalQuestions) * 100);
    const passedKKM = finalScore >= 75;

    return {
      items,
      correctQuestions,
      wrongQuestions,
      correctCount,
      wrongCount,
      totalQuestions,
      finalScore,
      passedKKM
    };
  }, [session]);

  useEffect(() => {
    // Clear active saved exam once completed
    try {
      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }

    if (evaluation.passedKKM) {
      soundEngine.playLevelUp();
    }

    if (soundEngine.isAutoDubbing()) {
      const msg = evaluation.passedKKM
        ? `Selamat ${session.studentName}! Nilai ujian ${subject.name} kamu ${evaluation.finalScore}, dinyatakan Lulus KKM 75 dengan status kejujuran ${session.cheatingStats.honestyStatus}.`
        : `Ujian ${subject.name} selesai, ${session.studentName}. Nilai kamu ${evaluation.finalScore}. Ayo pelajari kembali Materi Inti dan ulangi ujian agar mencapai KKM 75.`;
      soundEngine.speak(msg, 'id-ID', false);
    }

    if (submittedOnceRef.current) return;
    submittedOnceRef.current = true;

    const answerNotes = evaluation.items
      .map(
        it =>
          `No.${it.question.orderNumber}:${it.userChoice || '-'}(${
            it.isCorrect ? 'Benar' : `Salah->${it.question.correctAnswer}`
          })`
      )
      .join(' | ');

    const payload: SubmissionRecord = {
      sessionId: session.sessionId,
      submittedAt: new Date().toISOString(),
      studentName: session.studentName,
      studentClass: session.studentClass,
      subjectId: session.subjectId,
      subjectName: subject.name,
      mode: session.mode,
      finalScore: evaluation.finalScore,
      passedKKM: evaluation.passedKKM,
      correctCount: evaluation.correctCount,
      wrongCount: evaluation.wrongCount,
      totalQuestions: evaluation.totalQuestions,
      correctQuestions: evaluation.correctQuestions,
      wrongQuestions: evaluation.wrongQuestions,
      answerNotes,
      cheatingStats: session.cheatingStats
    };

    fetch('/api/submit-exam', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {
        setSyncState({
          loading: false,
          synced: Boolean(data.googleSheetsSynced),
          status:
            data.googleSheetsStatus ||
            (data.success
              ? 'Tersimpan aman di server MauPintar'
              : 'Gagal menyimpan ke server')
        });
      })
      .catch(() => {
        setSyncState({
          loading: false,
          synced: false,
          status: 'Gagal menghubungi server saat mengirim nilai.'
        });
      });
  }, [evaluation, session, subject.name]);

  const handleSpeakResult = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    const summary = `Hasil ujian ${subject.name} untuk ${session.studentName}, kelas ${session.studentClass}. Nilai akhir ${evaluation.finalScore}. ${
      evaluation.passedKKM ? 'Lulus KKM 75.' : 'Belum mencapai KKM 75.'
    } Benar ${evaluation.correctCount} dari ${evaluation.totalQuestions} soal. Status kejujuran: ${session.cheatingStats.honestyStatus}.`;
    soundEngine.speak(summary, 'id-ID', true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Main Trophy & Score Card */}
      <div className="mc-panel p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="shrink-0">
            <img
              src={
                evaluation.passedKKM
                  ? '/src/assets/images/minecraft_golden_trophy_1795919907197.jpg'
                  : '/src/assets/images/minecraft_teacher_avatar_1795919907486.jpg'
              }
              alt={evaluation.passedKKM ? 'Trofi Emas Minecraft' : 'Avatar Guru Penyemangat'}
              className="w-32 h-32 sm:w-36 sm:h-36 object-cover border-4 border-[#2b2b2b] shadow-[0_5px_0_#16181c]"
            />
          </div>

          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span
                className={`px-3 py-1 font-pixel text-xs border-2 ${
                  evaluation.passedKKM
                    ? 'bg-[#dcfce7] text-[#14532d] border-[#255917]'
                    : 'bg-[#fee2e2] text-[#7f1d1d] border-[#b91c1c]'
                }`}
              >
                {evaluation.passedKKM ? 'LULUS KKM 75' : 'BELUM KKM 75'}
              </span>
              <span className="px-3 py-1 bg-[#f3f4f6] border-2 border-[#6b7280] font-bold text-xs text-gray-800">
                {subject.name} · {session.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}
              </span>
            </div>

            <h1 className="font-pixel text-2xl sm:text-3xl text-[#111827]">
              {session.studentName} ({session.studentClass})
            </h1>

            <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-4">
              <div>
                <span className="text-xs font-bold uppercase text-gray-500 block">Nilai Akhir</span>
                <span
                  className={`font-pixel-title text-4xl sm:text-5xl ${
                    evaluation.passedKKM ? 'text-[#255917]' : 'text-[#b91c1c]'
                  }`}
                >
                  {evaluation.finalScore}
                </span>
              </div>

              <div className="text-sm text-gray-700 font-medium space-y-0.5">
                <div>
                  Benar: <strong className="text-[#255917] font-mono-num">{evaluation.correctCount}</strong> · Salah:{' '}
                  <strong className="text-[#b91c1c] font-mono-num">{evaluation.wrongCount}</strong> dari{' '}
                  <strong className="font-mono-num">{evaluation.totalQuestions}</strong> soal
                </div>
                <div className="text-xs text-gray-500 font-mono-num">
                  ID Sesi: {session.sessionId}
                </div>
              </div>
            </div>

            {/* Auto-Save / Google Sheets Sync Indicator */}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 border-2 text-xs font-bold ${
                syncState.loading
                  ? 'bg-[#fef3c7] border-[#d97706] text-[#92400e]'
                  : syncState.synced
                  ? 'bg-[#dcfce7] border-[#255917] text-[#14532d]'
                  : 'bg-[#e0f2fe] border-[#0369a1] text-[#0c4a6e]'
              }`}
            >
              <CloudUpload className="w-4 h-4 shrink-0" />
              <span>{syncState.status}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSpeakResult}
            className="mc-btn-oak px-4 py-2.5 text-xs font-bold flex items-center gap-2 shrink-0"
          >
            <Volume2 className="w-4 h-4" />
            <span>Bacakan Hasil</span>
          </button>
        </div>
      </div>

      {/* Google Form Style Summary & Anti-Cheat Report */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="mc-panel p-5 space-y-3">
          <h2 className="font-pixel text-sm text-[#111827] border-b-2 border-[#c9c3b4] pb-2">
            Ringkasan Jawaban (Format Laporan Guru)
          </h2>
          <div className="space-y-2.5 text-sm">
            <div>
              <div className="text-xs font-bold text-[#255917]">
                Daftar Nomor Soal Benar ({evaluation.correctQuestions.length}):
              </div>
              <p className="font-mono-num text-xs bg-white border-2 border-[#d5cfc0] p-2.5 mt-1 text-gray-800">
                {evaluation.correctQuestions.length > 0
                  ? evaluation.correctQuestions.join(', ')
                  : 'Belum ada jawaban benar'}
              </p>
            </div>
            <div>
              <div className="text-xs font-bold text-[#b91c1c]">
                Daftar Nomor Soal Salah ({evaluation.wrongQuestions.length}):
              </div>
              <p className="font-mono-num text-xs bg-white border-2 border-[#d5cfc0] p-2.5 mt-1 text-gray-800">
                {evaluation.wrongQuestions.length > 0
                  ? evaluation.wrongQuestions.join(', ')
                  : 'Tidak ada (Semua Benar!)'}
              </p>
            </div>
          </div>
        </div>

        <div className="mc-panel p-5 space-y-3">
          <div className="flex items-center justify-between border-b-2 border-[#c9c3b4] pb-2">
            <h2 className="font-pixel text-sm text-[#111827]">Laporan Kejujuran Ujian</h2>
            <span
              className={`px-2.5 py-0.5 border-2 text-xs font-bold flex items-center gap-1 ${
                session.cheatingStats.honestyStatus === 'Jujur Penuh'
                  ? 'bg-[#dcfce7] border-[#255917] text-[#14532d]'
                  : session.cheatingStats.honestyStatus === 'Perlu Perhatian'
                  ? 'bg-[#fef3c7] border-[#b45309] text-[#78350f]'
                  : 'bg-[#fee2e2] border-[#b91c1c] text-[#7f1d1d]'
              }`}
            >
              {session.cheatingStats.totalCheating === 0 ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5" />
              )}
              <span>{session.cheatingStats.honestyStatus}</span>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white border-2 border-[#d5cfc0] p-2.5">
              <div className="text-[11px] text-gray-500 font-bold">Keluar Tab/App</div>
              <div className="font-mono-num font-bold text-lg text-[#111827]">
                {session.cheatingStats.tabExitCount}
              </div>
            </div>
            <div className="bg-white border-2 border-[#d5cfc0] p-2.5">
              <div className="text-[11px] text-gray-500 font-bold">Split/Fullscreen</div>
              <div className="font-mono-num font-bold text-lg text-[#111827]">
                {session.cheatingStats.splitFullscreenCount}
              </div>
            </div>
            <div className="bg-white border-2 border-[#d5cfc0] p-2.5">
              <div className="text-[11px] text-gray-500 font-bold">Salin/Pintasan</div>
              <div className="font-mono-num font-bold text-lg text-[#111827]">
                {session.cheatingStats.copyShortcutCount}
              </div>
            </div>
          </div>

          {session.cheatingStats.details.length > 0 && (
            <div className="text-xs bg-white border-2 border-[#d5cfc0] p-2.5 max-h-28 overflow-y-auto space-y-1">
              {session.cheatingStats.details.map((log, i) => (
                <div key={i} className="text-[#991b1b] font-mono-num">
                  • {log}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.stopSpeech();
            soundEngine.playClick();
            onRestartHome();
          }}
          className="mc-btn-emerald px-6 py-3 font-pixel text-xs sm:text-sm flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Selesai / Ganti Mapel</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.stopSpeech();
            soundEngine.playClick();
            onOpenMateri(session.subjectId);
          }}
          className="mc-btn-oak px-5 py-3 font-pixel text-xs sm:text-sm flex items-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Review Materi Inti</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.stopSpeech();
            soundEngine.playLevelUp();
            onRetrySubject(session.subjectId);
          }}
          className="mc-btn-stone px-5 py-3 font-pixel text-xs sm:text-sm flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Kerjakan Lagi Mapel Ini</span>
        </button>
      </div>

      {/* Detailed Pembahasan */}
      <div className="mc-panel p-6 space-y-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setShowReview(!showReview);
          }}
          className="w-full flex items-center justify-between text-left"
        >
          <h2 className="font-pixel text-base sm:text-lg text-[#111827]">
            Pembahasan Lengkap ({evaluation.totalQuestions} Soal)
          </h2>
          {showReview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showReview && (
          <div className="space-y-4 pt-2 border-t-2 border-[#c9c3b4]">
            {evaluation.items.map(({ question, userChoice, isCorrect }) => (
              <div
                key={question.id}
                className={`border-3 p-4 space-y-2.5 ${
                  isCorrect ? 'bg-[#f0fdf4] border-[#255917]' : 'bg-[#fef2f2] border-[#b91c1c]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-pixel text-xs text-[#111827]">
                    Soal No. {question.orderNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-bold flex items-center gap-1 ${
                      isCorrect ? 'text-[#14532d]' : 'text-[#7f1d1d]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Salah
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm font-semibold text-[#111827] leading-relaxed">
                  {question.text}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-white border border-gray-300 p-2.5">
                    <span className="font-bold text-gray-500">Jawaban Kamu: </span>
                    <span className={isCorrect ? 'font-bold text-[#255917]' : 'font-bold text-[#b91c1c]'}>
                      {userChoice ? `${userChoice}. ${question.options[userChoice]}` : 'Tidak dijawab'}
                    </span>
                  </div>
                  <div className="bg-white border border-gray-300 p-2.5">
                    <span className="font-bold text-gray-500">Kunci Jawaban: </span>
                    <span className="font-bold text-[#255917]">
                      {question.correctAnswer}. {question.options[question.correctAnswer]}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#1f2937] bg-[#fffbeb] border border-[#d97706] p-3">
                  <strong className="text-[#92400e]">Pembahasan: </strong>
                  {question.explanation}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

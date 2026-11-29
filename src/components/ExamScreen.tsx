import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  SubjectId,
  ExamMode,
  StudentSession,
  ShuffledExamQuestion,
  CheatingStats,
  Question
} from '../types';
import { ALL_QUESTIONS, SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
import {
  preloadMauPintarLogo,
  evaluateAndGenerateCardForSession,
  triggerPngDownload,
  GeneratedResultCard
} from '../utils/resultCardImage';
import { AntiCheatMonitor } from './AntiCheatMonitor';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  Volume2,
  AlertCircle,
  CheckCircle2,
  LogOut
} from 'lucide-react';

export const ACTIVE_SESSION_STORAGE_KEY = 'maupintar_active_session_v2';

interface ExamScreenProps {
  initialConfig?: {
    studentName: string;
    studentClass: string;
    subjectId: SubjectId;
    mode: ExamMode;
    fullscreen: boolean;
  };
  resumedSession?: StudentSession | null;
  onFinishExam: (finalSession: StudentSession, preGeneratedCard?: GeneratedResultCard) => void;
  onAbortExam: () => void;
}

import { QuestionTableIllustration } from './QuestionTableIllustration';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const randomFloat =
      typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues
        ? window.crypto.getRandomValues(new Uint32Array(1))[0] / (0xffffffff + 1)
        : Math.random();
    const j = Math.floor(randomFloat * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledQuestions(subjectId: SubjectId, mode: ExamMode): ShuffledExamQuestion[] {
  const subjectQuestions: Question[] = ALL_QUESTIONS.filter(q => q.subjectId === subjectId);
  const numbered = subjectQuestions.map((q, idx) => ({
    question: q,
    originalNumber: idx + 1
  }));

  const targetCount = mode === 'full' ? Math.min(30, numbered.length) : Math.min(10, numbered.length);
  const picked = shuffleArray(numbered).slice(0, targetCount);

  return picked.map((item, idx) => {
    const q = item.question;
    const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const entries = keys.map(k => ({
      wasCorrect: k === q.correctAnswer,
      text: q.options[k]
    }));
    // Thoroughly shuffle options per question so option positions A, B, C, D are randomized per student
    const shuffledEntries = shuffleArray(entries);

    const newOptions = {
      A: shuffledEntries[0].text,
      B: shuffledEntries[1].text,
      C: shuffledEntries[2].text,
      D: shuffledEntries[3].text
    };
    const newCorrectIdx = shuffledEntries.findIndex(e => e.wasCorrect);
    const newCorrectAnswer = keys[newCorrectIdx >= 0 ? newCorrectIdx : 0];

    return {
      id: q.id,
      subjectId: q.subjectId,
      orderNumber: idx + 1,
      originalNumber: item.originalNumber,
      bab: q.bab,
      topic: q.topic,
      difficulty: q.difficulty,
      text: q.text,
      table: q.table,
      options: newOptions,
      correctAnswer: newCorrectAnswer,
      explanation: q.explanation
    };
  });
}

export const ExamScreen: React.FC<ExamScreenProps> = ({
  initialConfig,
  resumedSession,
  onFinishExam,
  onAbortExam
}) => {
  const [session, setSession] = useState<StudentSession>(() => {
    if (resumedSession) {
      return resumedSession;
    }
    const cfg = initialConfig!;
    const durationSeconds = cfg.mode === 'full' ? 45 * 60 : 15 * 60;
    const questions = buildShuffledQuestions(cfg.subjectId, cfg.mode);

    return {
      sessionId: `ses_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      studentName: cfg.studentName,
      studentClass: cfg.studentClass,
      subjectId: cfg.subjectId,
      mode: cfg.mode,
      questions,
      answers: {},
      startTime: Date.now(),
      remainingSeconds: durationSeconds,
      timeSpentSeconds: 0,
      cheatingStats: {
        tabExitCount: 0,
        splitFullscreenCount: 0,
        copyShortcutCount: 0,
        totalCheating: 0,
        honestyStatus: 'Jujur Penuh',
        details: []
      },
      pledgesAccepted: true,
      fullscreenEnabled: cfg.fullscreen
    };
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [syncIndicator, setSyncIndicator] = useState<'saved' | 'saving'>('saved');

  const sessionRef = useRef<StudentSession>(session);
  sessionRef.current = session;
  const finishedRef = useRef(false);

  const subject = SUBJECTS[session.subjectId];
  const currentQuestion = session.questions[currentIndex];
  const speechLang: 'id-ID' | 'en-US' = session.subjectId === 'english' ? 'en-US' : 'id-ID';

  // Request fullscreen on start if enabled
  const requestFullscreen = useCallback(() => {
    if (typeof document !== 'undefined' && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (session.fullscreenEnabled && typeof document !== 'undefined' && !document.fullscreenElement) {
      requestFullscreen();
    }
  }, [session.fullscreenEnabled, requestFullscreen]);

  // Persist to localStorage & server
  const persistProgress = useCallback(async (nextSession: StudentSession, syncServer: boolean) => {
    try {
      localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    } catch {
      // ignore quota error
    }

    if (syncServer) {
      setSyncIndicator('saving');
      try {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: nextSession.sessionId,
            studentName: nextSession.studentName,
            studentClass: nextSession.studentClass,
            subjectId: nextSession.subjectId,
            mode: nextSession.mode,
            answers: nextSession.answers,
            remainingSeconds: nextSession.remainingSeconds,
            cheatingStats: nextSession.cheatingStats
          })
        });
      } catch {
        // localStorage already saved safely
      } finally {
        setSyncIndicator('saved');
      }
    }
  }, []);

  // Save immediately when exam session initializes & preload Mau Pintar stamp logo
  useEffect(() => {
    persistProgress(sessionRef.current, true);
    void preloadMauPintarLogo();
  }, [persistProgress]);

  // Finish handler
  const finalizeExam = useCallback((preGeneratedCard?: GeneratedResultCard) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    soundEngine.stopSpeech();
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onFinishExam(sessionRef.current, preGeneratedCard);
  }, [onFinishExam]);

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSession(prev => {
        if (prev.remainingSeconds <= 1) {
          clearInterval(interval);
          const ended = {
            ...prev,
            remainingSeconds: 0,
            timeSpentSeconds: prev.timeSpentSeconds + 1
          };
          sessionRef.current = ended;
          setTimeout(() => finalizeExam(), 50);
          return ended;
        }
        const updated = {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
          timeSpentSeconds: prev.timeSpentSeconds + 1
        };
        if (updated.remainingSeconds % 5 === 0) {
          try {
            localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
        }
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [finalizeExam]);

  // Auto-dub current question on slide change if Auto-Dubbing is enabled
  useEffect(() => {
    if (!currentQuestion) return;
    if (soundEngine.isAutoDubbing()) {
      const prefix =
        session.subjectId === 'english'
          ? `Question ${currentQuestion.orderNumber}. `
          : `Soal nomor ${currentQuestion.orderNumber}. `;
      const optsText = `A: ${currentQuestion.options.A}. B: ${currentQuestion.options.B}. C: ${currentQuestion.options.C}. D: ${currentQuestion.options.D}.`;
      soundEngine.speak(`${prefix}${currentQuestion.text}. ${optsText}`, speechLang, false);
    }
  }, [currentIndex, currentQuestion, session.subjectId, speechLang]);

  const handleSelectOption = (choice: 'A' | 'B' | 'C' | 'D') => {
    soundEngine.unlockAudio();
    soundEngine.playXpOrb();

    setSession(prev => {
      const updated: StudentSession = {
        ...prev,
        answers: {
          ...prev.answers,
          [currentQuestion.id]: choice
        }
      };
      persistProgress(updated, true);
      return updated;
    });
  };

  const handleCheatingViolation = useCallback(
    (updatedStats: CheatingStats) => {
      setSession(prev => {
        const updated = { ...prev, cheatingStats: updatedStats };
        persistProgress(updated, true);
        return updated;
      });
    },
    [persistProgress]
  );

  const handleSpeakQuestion = () => {
    if (!currentQuestion) return;
    soundEngine.unlockAudio();
    soundEngine.playClick();
    const prefix =
      session.subjectId === 'english'
        ? `Question ${currentQuestion.orderNumber}. `
        : `Soal nomor ${currentQuestion.orderNumber}. `;
    const optsText = `A: ${currentQuestion.options.A}. B: ${currentQuestion.options.B}. C: ${currentQuestion.options.C}. D: ${currentQuestion.options.D}.`;
    soundEngine.speak(`${prefix}${currentQuestion.text}. ${optsText}`, speechLang, true);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = session.questions.filter(q => Boolean(session.answers[q.id])).length;
  const unansweredNumbers = session.questions
    .filter(q => !session.answers[q.id])
    .map(q => q.orderNumber);

  const isLowTime = session.remainingSeconds <= 300;

  if (!currentQuestion) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 space-y-5 exam-protected">
      {/* Anti-Cheat Live HUD */}
      <AntiCheatMonitor
        active={true}
        stats={session.cheatingStats}
        onViolation={handleCheatingViolation}
        fullscreenEnabled={session.fullscreenEnabled}
        onRequestFullscreen={requestFullscreen}
      />

      {/* Exam Metadata + Timer Strip */}
      <div className="mc-panel p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-pixel text-sm sm:text-base text-[#111827]">
              {subject.name}
            </span>
            <span className="px-2 py-0.5 bg-[#e6f4ea] border-2 border-[#255917] text-[#1b3d12] font-bold text-xs">
              {session.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)'}
            </span>
          </div>
          <p className="text-xs text-gray-600 font-medium">
            Siswa: <strong className="text-gray-900">{session.studentName}</strong> ({session.studentClass}) ·{' '}
            <span>
              {syncIndicator === 'saving' ? 'Menyimpan ke server...' : 'Progres tersimpan otomatis'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[11px] font-bold text-gray-500 uppercase">Terjawab</div>
            <div className="font-mono-num font-bold text-base text-[#255917]">
              {answeredCount}/{session.questions.length}
            </div>
          </div>

          <div
            className={`px-4 py-2 border-3 flex items-center gap-2 font-mono-num font-bold text-lg sm:text-xl ${
              isLowTime
                ? 'bg-[#fee2e2] border-[#b91c1c] text-[#991b1b] animate-pulse'
                : 'bg-[#22252a] border-[#121417] text-[#ffd84d]'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span>{formatTimer(session.remainingSeconds)}</span>
          </div>
        </div>
      </div>

      {/* Main Split Grid: Question Panel + Number Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 mc-panel p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#c9c3b4] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mc-btn-emerald px-3.5 py-1.5 font-pixel text-xs">
                Soal No. {currentQuestion.orderNumber}
              </span>
              <span className="text-xs text-gray-500 font-mono-num">
                dari {session.questions.length}
              </span>
              {currentQuestion.bab && (
                <span className="bg-[#f3f4f6] text-[#374151] border border-[#9ca3af] px-2.5 py-1 text-[11px] font-bold">
                  {currentQuestion.bab}
                </span>
              )}
              <span className="bg-[#dcfce7] text-[#14532d] border border-[#255917] px-2.5 py-1 text-[11px] font-bold">
                🎲 Opsi A-B-C-D Diacak (Anti-Contekan)
              </span>
            </div>

            <button
              type="button"
              onClick={handleSpeakQuestion}
              className="mc-btn-oak px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" />
              <span>{session.subjectId === 'english' ? 'Read Question (en-US)' : 'Bacakan Soal'}</span>
            </button>
          </div>

          {/* Question Text & Illustrated Table */}
          <div className="text-base sm:text-lg text-[#111827] font-semibold leading-relaxed bg-white border-2 border-[#d5cfc0] p-5">
            <p>{currentQuestion.text}</p>
            {currentQuestion.table && (
              <QuestionTableIllustration table={currentQuestion.table} />
            )}
          </div>

          {/* Shuffled Options A, B, C, D */}
          <div className="space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map(letter => {
              const selected = session.answers[currentQuestion.id] === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleSelectOption(letter)}
                  className={`w-full text-left p-4 border-3 transition-all flex items-start gap-4 ${
                    selected
                      ? 'bg-[#dcfce7] border-[#255917] shadow-[inset_2px_2px_0px_#ffffff,0_4px_0_#255917] -translate-y-0.5'
                      : 'bg-white border-[#8c8577] hover:border-[#3b8526] hover:bg-[#f9fafb]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 shrink-0 flex items-center justify-center font-pixel text-sm border-2 ${
                      selected
                        ? 'bg-[#3b8526] text-white border-[#1b3d12]'
                        : 'bg-[#e5e7eb] text-[#1f2937] border-[#6b7280]'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#111827] pt-1 leading-snug">
                    {currentQuestion.options[letter]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-[#c9c3b4]">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                soundEngine.playClick();
                setCurrentIndex(i => Math.max(0, i - 1));
              }}
              className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIndex < session.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setCurrentIndex(i => Math.min(session.questions.length - 1, i + 1));
                }}
                className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <span>Soal Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowConfirmModal(true);
                }}
                className="mc-btn-redstone px-5 py-2.5 font-pixel text-xs sm:text-sm flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Kumpulkan Ujian</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Sidebar: Grid Navigator & Submit */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="mc-panel p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-pixel text-xs text-[#1f2937]">Navigasi Nomor Soal</h3>
              <span className="text-xs font-mono-num text-gray-600">
                {answeredCount}/{session.questions.length} Terisi
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {session.questions.map((q, idx) => {
                const isAnswered = Boolean(session.answers[q.id]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCurrentIndex(idx);
                    }}
                    className={`py-2 font-mono-num text-xs font-bold border-2 transition-all ${
                      isCurrent
                        ? 'bg-[#ffd84d] text-[#111827] border-[#111827] shadow-[0_2px_0_#111827]'
                        : isAnswered
                        ? 'bg-[#3b8526] text-white border-[#1b3d12]'
                        : 'bg-white text-gray-700 border-[#8c8577] hover:border-gray-900'
                    }`}
                  >
                    {q.orderNumber}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-[11px] text-gray-600 pt-2 border-t border-[#d5cfc0]">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#3b8526] border border-black inline-block" /> Terjawab
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#ffd84d] border border-black inline-block" /> Aktif
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-white border border-gray-500 inline-block" /> Kosong
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowConfirmModal(true);
              }}
              className="w-full mc-btn-redstone py-3.5 font-pixel text-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Kumpulkan Sekarang</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.stopSpeech();
                soundEngine.playClick();
                if (typeof document !== 'undefined' && document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {});
                }
                onAbortExam();
              }}
              className="w-full mc-btn-stone py-2 text-xs font-bold flex items-center justify-center gap-1.5 opacity-85"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar ke Beranda (Progres Tetap Tersimpan)</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal Before Submitting */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="mc-panel max-w-md w-full p-6 space-y-5">
            <div className="flex items-start gap-3">
              {unansweredNumbers.length > 0 ? (
                <AlertCircle className="w-7 h-7 text-[#c52828] shrink-0" />
              ) : (
                <CheckCircle2 className="w-7 h-7 text-[#3b8526] shrink-0" />
              )}
              <div>
                <h3 className="font-pixel text-base text-[#111827]">
                  {unansweredNumbers.length > 0
                    ? `Masih Ada ${unansweredNumbers.length} Soal Kosong!`
                    : 'Konfirmasi Kumpulkan Ujian'}
                </h3>
                <p className="text-sm text-gray-700 mt-1.5 leading-relaxed">
                  {unansweredNumbers.length > 0
                    ? `Nomor soal yang belum dijawab: ${unansweredNumbers.join(', ')}. Jika dikumpulkan sekarang, soal kosong dihitung salah.`
                    : `Seluruh ${session.questions.length} soal telah dijawab. Yakin ingin mengumpulkan jawaban dan melihat hasil nilai?`}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowConfirmModal(false);
                }}
                className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold"
              >
                Periksa Kembali
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playLevelUp();
                  setShowConfirmModal(false);
                  const card = evaluateAndGenerateCardForSession(sessionRef.current);
                  const okDownload = triggerPngDownload(card.dataUrl, card.filename);
                  card.autoDownloaded = okDownload;
                  finalizeExam(card);
                }}
                className="mc-btn-emerald px-5 py-2.5 font-pixel text-xs sm:text-sm"
              >
                Ya, Kumpulkan!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

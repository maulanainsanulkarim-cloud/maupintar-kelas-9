import { useState, useEffect, useCallback } from 'react';
import { SubjectId, ExamMode, StudentSession } from './types';
import { SUBJECTS } from './data/questions';
import { soundEngine } from './utils/sound';
import { GeneratedResultCard, preloadMauPintarLogo } from './utils/resultCardImage';
import { Navbar } from './components/Navbar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MateriView } from './components/MateriView';
import { ExamScreen, ACTIVE_SESSION_STORAGE_KEY } from './components/ExamScreen';
import { ResultScreen } from './components/ResultScreen';
import { TeacherPanel } from './components/TeacherPanel';

type ViewMode = 'welcome' | 'materi' | 'exam' | 'result' | 'teacher';

export default function App() {
  const [view, setView] = useState<ViewMode>('welcome');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('indonesia');
  const [examConfig, setExamConfig] = useState<{
    studentName: string;
    studentClass: string;
    subjectId: SubjectId;
    mode: ExamMode;
    fullscreen: boolean;
  } | null>(null);
  const [resumedSession, setResumedSession] = useState<StudentSession | null>(null);
  const [finishedSession, setFinishedSession] = useState<StudentSession | null>(null);
  const [finishedCard, setFinishedCard] = useState<GeneratedResultCard | null>(null);
  const [savedSession, setSavedSession] = useState<StudentSession | null>(null);

  const loadSavedSession = useCallback(() => {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StudentSession;
        if (parsed && parsed.sessionId && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          setSavedSession(parsed);
          return;
        }
      }
      setSavedSession(null);
    } catch {
      setSavedSession(null);
    }
  }, []);

  useEffect(() => {
    loadSavedSession();
    void preloadMauPintarLogo();
  }, [loadSavedSession]);

  // Welcome Voice Guide on initial load + fallback activation on first user gesture
  useEffect(() => {
    const welcomeText =
      'Selamat datang di platform persiapan ujian S A S Kelas 9 MauPintar Bimbingan Belajar. Silakan isi nama lengkap kamu, lalu klik mata pelajaran yang ingin dikerjakan.';

    if (!soundEngine.hasWelcomed()) {
      soundEngine.speak(welcomeText, 'id-ID', false);
    }

    const handleFirstInteraction = () => {
      soundEngine.unlockAudio();
      if (!soundEngine.hasWelcomed()) {
        soundEngine.markWelcomed();
        soundEngine.playClick();
        if (soundEngine.isAutoDubbing()) {
          soundEngine.speak(welcomeText, 'id-ID', false);
        }
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleStartExam = (
    studentName: string,
    studentClass: string,
    subjectId: SubjectId,
    mode: ExamMode,
    fullscreen: boolean
  ) => {
    setResumedSession(null);
    setSelectedSubject(subjectId);
    setExamConfig({ studentName, studentClass, subjectId, mode, fullscreen });
    setView('exam');
  };

  const handleResumeExam = (session: StudentSession) => {
    setExamConfig(null);
    setResumedSession(session);
    setSelectedSubject(session.subjectId);
    setView('exam');
  };

  const handleDiscardSaved = () => {
    try {
      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedSession(null);
  };

  const handleFinishExam = (finalSession: StudentSession, preGeneratedCard?: GeneratedResultCard) => {
    setFinishedSession(finalSession);
    setFinishedCard(preGeneratedCard || null);
    setSavedSession(null);
    setView('result');
  };

  const handlePlayCurrentGuide = () => {
    if (view === 'welcome') {
      soundEngine.speak(
        'Ini adalah halaman beranda ujian MauPintar Kelas 9. Isi nama lengkap kamu, lalu klik salah satu dari delapan mata pelajaran untuk membaca aturan kejujuran dan menekan tombol Siap Mulai Ujian.',
        'id-ID',
        true
      );
    } else if (view === 'materi') {
      const sub = SUBJECTS[selectedSubject];
      const lang = selectedSubject === 'english' ? 'en-US' : 'id-ID';
      soundEngine.speak(
        `${sub.materiTitle}. ${sub.materiSections[0]?.summary || sub.description}`,
        lang,
        true
      );
    } else if (view === 'exam') {
      soundEngine.speak(
        'Ujian sedang berlangsung dengan pengawas kejujuran aktif. Gunakan tombol Bacakan Soal pada kartu soal untuk mendengarkan soal aktif.',
        'id-ID',
        true
      );
    } else if (view === 'result' && finishedSession) {
      soundEngine.speak(
        `Hasil ujian ${SUBJECTS[finishedSession.subjectId].name} untuk ${finishedSession.studentName} telah ditampilkan beserta pembahasannya.`,
        'id-ID',
        true
      );
    } else {
      soundEngine.speak('Panel Guru MauPintar untuk analitik nilai dan sinkronisasi Google Spreadsheet.', 'id-ID', true);
    }
  };

  const navView: 'welcome' | 'materi' | 'exam' | 'result' =
    view === 'teacher' ? 'welcome' : view;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onOpenTeacher={() => {
          soundEngine.stopSpeech();
          setView('teacher');
        }}
        onGoHome={() => {
          soundEngine.stopSpeech();
          loadSavedSession();
          setView('welcome');
        }}
        onOpenMateriTab={() => {
          soundEngine.stopSpeech();
          setView('materi');
        }}
        currentView={navView}
        currentSubjectId={selectedSubject}
        currentSubjectName={SUBJECTS[selectedSubject]?.shortName}
        onPlayCurrentGuide={handlePlayCurrentGuide}
      />

      <main className="flex-1">
        {view === 'welcome' && (
          <WelcomeScreen
            initialSubject={selectedSubject}
            savedSession={savedSession}
            onStartExam={handleStartExam}
            onResumeExam={handleResumeExam}
            onDiscardSaved={handleDiscardSaved}
            onOpenMateri={subId => {
              setSelectedSubject(subId);
              setView('materi');
            }}
          />
        )}

        {view === 'materi' && (
          <MateriView
            subjectId={selectedSubject}
            onSelectSubject={id => setSelectedSubject(id)}
            onBackToWelcome={() => {
              loadSavedSession();
              setView('welcome');
            }}
            onGoToExam={() => {
              loadSavedSession();
              setView('welcome');
            }}
          />
        )}

        {view === 'exam' && (examConfig || resumedSession) && (
          <ExamScreen
            key={
              examConfig
                ? `${examConfig.subjectId}_${examConfig.studentName}_${examConfig.mode}_${Date.now()}`
                : resumedSession?.sessionId || 'resumed'
            }
            initialConfig={examConfig || undefined}
            resumedSession={resumedSession}
            onFinishExam={handleFinishExam}
            onAbortExam={() => {
              loadSavedSession();
              setView('welcome');
            }}
          />
        )}

        {view === 'result' && finishedSession && (
          <ResultScreen
            session={finishedSession}
            initialResultCard={finishedCard}
            onRestartHome={() => {
              loadSavedSession();
              setView('welcome');
            }}
            onRetrySubject={subId => {
              setSelectedSubject(subId);
              loadSavedSession();
              setView('welcome');
            }}
            onOpenMateri={subId => {
              setSelectedSubject(subId);
              setView('materi');
            }}
          />
        )}

        {view === 'teacher' && (
          <TeacherPanel
            onClose={() => {
              loadSavedSession();
              setView('welcome');
            }}
          />
        )}
      </main>

      <footer className="bg-[#181a1f] border-t-4 border-[#121417] text-gray-400 text-xs py-4 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>MauPintar Bimbingan Belajar · Persiapan SAS Kurikulum Merdeka</span>
          <span className="text-[#ffd84d] font-pixel text-[11px]">Tak Perlu Ragu · Prestasi Menunggu</span>
        </div>
      </footer>
    </div>
  );
}

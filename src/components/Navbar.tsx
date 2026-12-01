import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Square, Settings, BookOpen, Home, Mic, Gauge, Printer } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { downloadAllMateriPdf } from '../utils/materiPdfExport';
import { SubjectId } from '../types';

interface NavbarProps {
  onOpenTeacher: () => void;
  onGoHome: () => void;
  onOpenMateriTab: () => void;
  currentView: 'welcome' | 'materi' | 'exam' | 'result';
  currentSubjectId?: SubjectId;
  currentSubjectName?: string;
  onPlayCurrentGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTeacher,
  onGoHome,
  onOpenMateriTab,
  currentView,
  currentSubjectId,
  currentSubjectName,
  onPlayCurrentGuide
}) => {
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted());
  const [autoDubbing, setAutoDubbing] = useState(soundEngine.isAutoDubbing());
  const [speechRate, setSpeechRate] = useState(soundEngine.getSpeechRate());
  const [isSpeaking, setIsSpeaking] = useState(soundEngine.isSpeaking());
  const [isPrintingPdf, setIsPrintingPdf] = useState(false);

  useEffect(() => {
    return soundEngine.subscribe(() => {
      setIsMuted(soundEngine.isMuted());
      setAutoDubbing(soundEngine.isAutoDubbing());
      setSpeechRate(soundEngine.getSpeechRate());
      setIsSpeaking(soundEngine.isSpeaking());
    });
  }, []);

  const toggleMute = () => {
    soundEngine.unlockAudio();
    const next = !isMuted;
    soundEngine.setMuted(next);
    if (!next) soundEngine.playClick();
  };

  const toggleAutoDub = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    soundEngine.setAutoDubbing(!autoDubbing);
  };

  const toggleSpeed = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    soundEngine.setSpeechRate(speechRate === 1.0 ? 0.78 : 1.0);
  };

  const handlePlay = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    onPlayCurrentGuide();
  };

  const handleStop = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    soundEngine.stopSpeech();
  };

  const handlePrintAllMateri = async () => {
    if (isPrintingPdf || isExamActive) return;
    soundEngine.unlockAudio();
    soundEngine.playXpOrb();
    setIsPrintingPdf(true);
    try {
      await downloadAllMateriPdf();
    } finally {
      setIsPrintingPdf(false);
    }
  };

  const isExamActive = currentView === 'exam';

  return (
    <div className="sticky top-0 z-40 select-none">
      {/* Main 3-Zone Minecraft Top Bar */}
      <header className="bg-[#22252a] border-b-4 border-[#121417] text-white px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Mark + Transparent Logo */}
          <button
            type="button"
            onClick={() => {
              if (!isExamActive) {
                soundEngine.playClick();
                onGoHome();
              }
            }}
            className={`flex items-center gap-3 whitespace-nowrap shrink-0 text-left ${isExamActive ? 'cursor-default' : 'cursor-pointer hover:opacity-90'}`}
          >
            <img
              src="/assets/logo_maupintar_transparent.png"
              alt="Logo MauPintar"
              className="w-11 h-11 object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)]"
            />
            <span className="font-pixel text-base sm:text-lg tracking-wide text-[#ffd84d] drop-shadow-[2px_2px_0px_#000]">
              MAUPINTAR SAS
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-200">
            <button
              type="button"
              disabled={isExamActive}
              onClick={() => { soundEngine.playClick(); onGoHome(); }}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                currentView === 'welcome' ? 'text-[#62b849] border-b-2 border-[#62b849]' : 'hover:text-white disabled:opacity-40'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Beranda Ujian</span>
            </button>

            <button
              type="button"
              disabled={isExamActive}
              onClick={() => { soundEngine.playClick(); onOpenMateriTab(); }}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                currentView === 'materi' ? 'text-[#ffd84d] border-b-2 border-[#ffd84d]' : 'hover:text-white disabled:opacity-40'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Materi Inti Wajib Paham</span>
            </button>

            <button
              type="button"
              disabled={isExamActive || isPrintingPdf}
              onClick={() => void handlePrintAllMateri()}
              title="Download 1 file PDF seluruh 12 mapel (maksimal 2 halaman per mapel)"
              className="flex items-center gap-1.5 whitespace-nowrap shrink-0 pb-0.5 text-[#93c5fd] hover:text-white transition-colors disabled:opacity-40"
            >
              <Printer className="w-4 h-4" />
              <span>{isPrintingPdf ? 'Membuat PDF...' : 'Print Out Materi (PDF)'}</span>
            </button>

            {currentSubjectName && (
              <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                Mapel: <strong className="text-white">{currentSubjectName}</strong>
              </span>
            )}
          </nav>

          {/* Zone 3: 1 Primary Action (Panel Guru) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              disabled={isExamActive}
              onClick={() => {
                soundEngine.unlockAudio();
                soundEngine.playClick();
                onOpenTeacher();
              }}
              className="mc-btn-diamond px-3.5 py-2 font-pixel text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-40"
            >
              <Settings className="w-4 h-4" />
              <span>Panel Guru</span>
            </button>
          </div>
        </div>
      </header>

      {/* Grass Block Strip Accent */}
      <div className="mc-grass-strip" />

      {/* Minecraft Audio Guide Toolbar */}
      <div className="bg-[#31343b] border-b-4 border-[#1a1c20] text-gray-100 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-gray-300 font-medium">
            <Mic className="w-4 h-4 text-[#62b849] shrink-0" />
            <span className="font-pixel text-[11px] text-[#ffd84d]">Suara Pemandu:</span>
            <span className="hidden sm:inline text-gray-300">
              {currentSubjectId === 'english' && (currentView === 'exam' || currentView === 'materi')
                ? 'Aksen English (en-US)'
                : 'Bahasa Indonesia (id-ID)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlay}
              className="mc-btn-emerald px-3 py-1.5 font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isSpeaking ? 'Ulangi Suara' : 'Putar'}</span>
            </button>

            <button
              type="button"
              onClick={handleStop}
              className="mc-btn-redstone px-3 py-1.5 font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Hentikan</span>
            </button>

            <button
              type="button"
              onClick={toggleAutoDub}
              className={`px-3 py-1.5 font-semibold whitespace-nowrap ${
                autoDubbing ? 'mc-btn-oak' : 'mc-btn-stone opacity-80'
              }`}
            >
              <span>Dubbing Otomatis: {autoDubbing ? 'Aktif' : 'Mati'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSpeed}
              className="mc-btn-stone px-3 py-1.5 font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>Kecepatan: {speechRate === 1.0 ? 'Normal' : 'Pelan'}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className={`px-3 py-1.5 font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                isMuted ? 'mc-btn-redstone' : 'mc-btn-stone'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isMuted ? 'SFX: Mute' : 'SFX: Aktif'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

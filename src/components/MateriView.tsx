import React, { useState } from 'react';
import { SubjectId } from '../types';
import { SUBJECTS } from '../data/questions';
import { soundEngine } from '../utils/sound';
import { downloadAllMateriPdf } from '../utils/materiPdfExport';
import {
  BookOpen,
  Volume2,
  ArrowLeft,
  Play,
  ExternalLink,
  Lightbulb,
  Calculator,
  CheckCircle2,
  Printer,
  Table as TableIcon
} from 'lucide-react';

interface MateriViewProps {
  subjectId: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  onBackToWelcome: () => void;
  onGoToExam: () => void;
}

export const MateriView: React.FC<MateriViewProps> = ({
  subjectId,
  onSelectSubject,
  onBackToWelcome,
  onGoToExam
}) => {
  const subject = SUBJECTS[subjectId];
  const speechLang: 'id-ID' | 'en-US' = subjectId === 'english' ? 'en-US' : 'id-ID';
  const [printingPdf, setPrintingPdf] = useState(false);
  const [printStatus, setPrintStatus] = useState('');

  const handleDownloadAllMateriPdf = async () => {
    if (printingPdf) return;
    soundEngine.unlockAudio();
    soundEngine.playXpOrb();
    setPrintingPdf(true);
    setPrintStatus('Menyiapkan 1 file PDF seluruh 12 mapel (maks. 2 halaman/mapel)...');
    try {
      const res = await downloadAllMateriPdf();
      if (res.ok) {
        setPrintStatus(
          `File "${res.filename}" (${res.totalPages} halaman, maks. ${res.maxPagesPerSubject} hal/mapel) berhasil terunduh!`
        );
      } else {
        setPrintStatus('Gagal membuat file PDF. Silakan coba kembali.');
      }
    } finally {
      setPrintingPdf(false);
    }
  };

  const formatTablesForSpeech = (secIndex: number): string => {
    const sec = subject.materiSections[secIndex];
    if (!sec?.tables || sec.tables.length === 0) return '';
    return sec.tables
      .map(tbl => {
        const rowsText = tbl.rows
          .map(row =>
            row
              .map((cell, idx) => `${tbl.headers[idx] || ''}: ${String(cell)}`)
              .join('. ')
          )
          .join('. ');
        return `${tbl.title || 'Tabel Ringkasan'}. ${rowsText}`;
      })
      .join('. ');
  };

  const handleReadSection = (index: number) => {
    const sec = subject.materiSections[index];
    if (!sec) return;
    soundEngine.unlockAudio();
    soundEngine.playClick();

    const parts = [
      sec.title,
      sec.summary,
      formatTablesForSpeech(index),
      sec.keyPoints && sec.keyPoints.length > 0 ? sec.keyPoints.join('. ') : '',
      sec.formulasOrRules && sec.formulasOrRules.length > 0
        ? (subjectId === 'english' ? 'Key rules: ' : 'Aturan atau rumus wajib: ') + sec.formulasOrRules.join('. ')
        : '',
      sec.thinkingPattern
        ? (subjectId === 'english' ? '1-breath trick: ' : 'Kunci hafal cepat: ') + sec.thinkingPattern
        : ''
    ].filter(Boolean);

    soundEngine.speak(parts.join('. '), speechLang, true);
  };

  const handleReadAllMateri = () => {
    soundEngine.unlockAudio();
    soundEngine.playClick();
    const fullText = subject.materiSections
      .map(
        (sec, idx) =>
          `${sec.title}. ${sec.summary}. ${formatTablesForSpeech(idx)}. ${
            sec.thinkingPattern ? sec.thinkingPattern : ''
          }`
      )
      .join('. ');
    soundEngine.speak(`${subject.materiTitle}. ${fullText}`, speechLang, true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.stopSpeech();
            soundEngine.playClick();
            onBackToWelcome();
          }}
          className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={printingPdf}
            onClick={() => void handleDownloadAllMateriPdf()}
            className="mc-btn-diamond px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2 disabled:opacity-60"
          >
            <Printer className="w-4 h-4" />
            <span>{printingPdf ? 'Menyiapkan PDF...' : 'Print Out Semua Materi (PDF)'}</span>
          </button>

          <button
            type="button"
            onClick={handleReadAllMateri}
            className="mc-btn-oak px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2"
          >
            <Volume2 className="w-4 h-4" />
            <span>Bacakan Semua Materi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.stopSpeech();
              soundEngine.playLevelUp();
              onGoToExam();
            }}
            className="mc-btn-emerald px-5 py-2.5 font-pixel text-xs sm:text-sm flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Siap Ujian {subject.shortName}</span>
          </button>
        </div>
      </div>

      {printStatus && (
        <div className="bg-[#eff6ff] border-2 border-[#1d4ed8] text-[#1e3a8a] px-4 py-2.5 text-xs font-bold flex items-center justify-between gap-3">
          <span>{printStatus}</span>
          <button
            type="button"
            onClick={() => setPrintStatus('')}
            className="underline text-[11px]"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Subject Switcher Tabs */}
      <div className="mc-panel-dark p-3">
        <div className="text-[11px] font-pixel text-[#ffd84d] mb-2 px-1">
          Pilih Mata Pelajaran Materi Inti (12 Mapel):
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {(Object.keys(SUBJECTS) as SubjectId[]).map(id => {
            const item = SUBJECTS[id];
            const active = id === subjectId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundEngine.stopSpeech();
                  soundEngine.playBlockPlace();
                  onSelectSubject(id);
                }}
                className={`px-2.5 py-2 text-xs font-bold text-center transition-all ${
                  active
                    ? 'mc-btn-emerald'
                    : 'mc-btn-stone opacity-85 hover:opacity-100'
                }`}
              >
                {item.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header Banner */}
      <div className="mc-panel p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-4 h-4 border-2 border-black"
                style={{ backgroundColor: subject.accentHex }}
              />
              <span className="font-pixel text-xs text-[#255917]">
                Rangkuman SAS Ganjil Kelas 9 Kurikulum Merdeka · Kemendikbudristek
              </span>
            </div>
            <h1 className="font-pixel text-xl sm:text-2xl text-[#111827]">
              {subject.materiTitle}
            </h1>
            <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
              Pelajari tabel hafalan ringkas 1 tarikan napas di bawah ini (Pengertian, Ciri/Rumus, dan Contoh Kunci SAS) sebelum mengerjakan 30 soal ujian {subject.name}.
            </p>
          </div>

          <a
            href={subject.textbookReference.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn-diamond px-4 py-3 text-xs font-bold flex items-center gap-2 shrink-0 self-start"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Sumber Buku Resmi</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
        <div className="mt-3 text-xs text-gray-600">
          Rujukan Utama: <span className="font-semibold text-gray-800">{subject.textbookReference.title}</span>
        </div>
      </div>

      {/* Materi Sections */}
      <div className="space-y-6">
        {subject.materiSections.map((sec, idx) => (
          <section key={sec.title} className="mc-panel p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#c9c3b4] pb-3.5">
              <div className="flex items-start gap-3">
                <span className="mc-btn-emerald px-3 py-1 font-pixel text-xs shrink-0">
                  Bagian {idx + 1}
                </span>
                <div>
                  <h2 className="font-pixel text-base sm:text-lg text-[#1f2937] leading-snug">
                    {sec.title}
                  </h2>
                  {sec.summary && (
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-snug">
                      {sec.summary}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleReadSection(idx)}
                className="mc-btn-oak px-3.5 py-2 text-xs font-bold flex items-center gap-2 shrink-0 self-start sm:self-auto"
              >
                <Volume2 className="w-4 h-4" />
                <span>Bacakan Tabel</span>
              </button>
            </div>

            {/* Structured Comparison / Concept Tables */}
            {sec.tables && sec.tables.length > 0 && (
              <div className="space-y-4">
                {sec.tables.map((tbl, tIdx) => (
                  <div
                    key={tIdx}
                    className="overflow-hidden rounded border-3 border-[#2b2b2b] bg-[#fbf9f4] shadow-[0_3px_0_#181a1f]"
                  >
                    <div className="flex items-center gap-2 border-b-2 border-[#2b2b2b] bg-[#242830] px-4 py-2.5 text-white">
                      <TableIcon className="h-4 w-4 text-[#ffd84d] shrink-0" />
                      <span className="font-pixel text-xs tracking-wide text-[#ffd84d]">
                        {tbl.title || `Tabel Ringkasan ${idx + 1}.${tIdx + 1}`}
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm tabular-nums">
                        <thead>
                          <tr className="border-b-2 border-[#8c8577] bg-[#ece7db] text-[#111827]">
                            {tbl.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className={`border-r border-[#8c8577] px-3.5 py-2.5 last:border-r-0 font-bold text-xs tracking-wide ${
                                  hIdx === 0 ? 'w-[20%]' : hIdx === 1 ? 'w-[28%]' : hIdx === 2 ? 'w-[28%]' : 'w-[24%]'
                                }`}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#d5cfc0]">
                          {tbl.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f5f2e9]'}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`border-r border-[#e0dbce] px-3.5 py-3 align-top last:border-r-0 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-bold text-[#14532d] bg-[#f0fdf4]/60'
                                      : 'text-[#1f2937] font-normal'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Key Points */}
            {sec.keyPoints && sec.keyPoints.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="font-pixel text-xs text-[#255917] uppercase tracking-wider">
                  Poin Penting Pendukung & Kesiapan SAS
                </h3>
                <ul className="space-y-2">
                  {sec.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#111827] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#3b8526] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Formulas or Rules */}
            {sec.formulasOrRules && sec.formulasOrRules.length > 0 && (
              <div className="bg-[#eff6ff] border-3 border-[#1d4ed8] p-4 space-y-2">
                <div className="flex items-center gap-2 font-pixel text-xs text-[#1e40af]">
                  <Calculator className="w-4 h-4 shrink-0" />
                  <span>Rumus, Tajwid, atau Kaidah Wajib Ingat</span>
                </div>
                <ul className="space-y-1.5 text-sm text-[#1e3a8a] font-medium">
                  {sec.formulasOrRules.map((rule, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="font-mono-num font-bold">▪</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Thinking Pattern (1-Breath Shortcut) */}
            {sec.thinkingPattern && (
              <div className="bg-[#fffbeb] border-3 border-[#b45309] p-3.5 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" />
                <div>
                  <div className="font-pixel text-xs text-[#92400e] mb-0.5">
                    Kunci Hafal 1 Tarikan Napas & Trik Jawab Soal
                  </div>
                  <p className="text-xs sm:text-sm text-[#78350f] font-semibold leading-relaxed">
                    {sec.thinkingPattern}
                  </p>
                </div>
              </div>
            )}

            {/* Verified Source Links */}
            {sec.sources && sec.sources.length > 0 && (
              <div className="pt-2 border-t border-[#d5cfc0] flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-gray-600">Tautan Sumber Terpercaya:</span>
                {sec.sources.map((src, sIdx) => (
                  <a
                    key={sIdx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0e7490] hover:underline font-semibold"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mc-panel-oak p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div>
          <h3 className="font-pixel text-base text-[#fff8dc]">
            Sudah Memahami Materi {subject.name}?
          </h3>
          <p className="text-xs sm:text-sm text-[#fef3c7] mt-1">
            Lanjutkan ke halaman ujian untuk menguji pemahamanmu dengan mode Simulasi Penuh atau Latihan Cepat.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.stopSpeech();
            soundEngine.playLevelUp();
            onGoToExam();
          }}
          className="mc-btn-emerald px-6 py-3 font-pixel text-sm flex items-center gap-2 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Mulai Ujian Sekarang</span>
        </button>
      </div>
    </div>
  );
};

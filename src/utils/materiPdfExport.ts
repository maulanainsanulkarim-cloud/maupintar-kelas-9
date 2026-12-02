import { jsPDF } from 'jspdf';
import { SUBJECTS } from '../data/questions';
import { SubjectId, SubjectInfo } from '../types';
import { preloadMauPintarLogo } from './resultCardImage';

const SUBJECT_ORDER: SubjectId[] = [
  'indonesia',
  'english',
  'jawa',
  'informatics',
  'ips',
  'pai',
  'pjok',
  'prakarya',
  'matematika',
  'pkn',
  'ipa',
  'seni'
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  }
  return [59, 133, 38];
}

/**
 * Sanitizes text for jsPDF built-in Helvetica (WinAnsi / Latin-1) so no mojibake
 * or "???" appears for symbols, Javanese script, or Arabic waqaf marks.
 */
function sanitizePdfText(raw: string): string {
  let out = raw
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/—|–/g, '-')
    .replace(/•|▪|·/g, '-')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/≠/g, '!=')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/±/g, '+/-')
    .replace(/°/g, ' derajat')
    .replace(/π/g, 'pi')
    .replace(/ρ/g, 'rho')
    .replace(/Δ/g, 'delta')
    .replace(/Ω/g, 'ohm')
    .replace(/μ/g, 'mikro')
    .replace(/α/g, 'alfa')
    .replace(/β/g, 'beta')
    .replace(/γ/g, 'gamma')
    .replace(/√/g, 'akar ')
    .replace(/θ/g, 'theta')
    .replace(/₀/g, '0')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/⁺/g, '+')
    .replace(/⁻/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/¹/g, '^1')
    .replace(/★|☆/g, '*')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, '...');

  // Replace specific Javanese & Arabic inline examples cleanly (visual cards are embedded separately)
  out = out
    .replace(/\(ꦄ A, ꦆ I, ꦈ U, ꦌ E, ꦎ O\)/g, '(A, I, U, E, O - lihat ilustrasi Aksara di bawah)')
    .replace(/Agustus = ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀, Oktober = ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ/g, 'Agustus & Oktober memakai Aksara Swara A & O')
    .replace(/zakat \(ꦗ꦳ꦏꦠ꧀\) dan fitrah \(ꦥ꦳ꦶꦠꦿꦃ\)/g, 'zakat & fitrah (aksara Rekan Za & Fa bertitik tiga)')
    .replace(/Surabaya = ꦯꦸꦫꦧꦪ, Sidoarjo = ꦯꦶꦢꦺꦴꦲꦂꦗ/g, 'Surabaya & Sidoarjo (Sa Murda di awal kata)')
    .replace(/\(꧑, ꧒, ꧓, \.\.\.\)/g, '(1, 2, 3, dst. dalam Aksara Angka Jawa)')
    .replace(/\(꧇ \.\.\. ꧇\)/g, '(Pada Pangkat)')
    .replace(/\(꧇\.\.\.꧇\)/g, '(Pada Pangkat)')
    .replace(/\(contoh: Tanggal 17 Agustus 1945 = ꦠꦁꦒꦭ꧀꧇꧑꧗꧇ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀꧇꧑꧙꧔꧕꧇\)/g, '(contoh penulisan lengkap: Tanggal 17 Agustus 1945 diapit Pada Pangkat)')
    .replace(/\(مـ\)/g, '(huruf Mim kecil)')
    .replace(/\(صلى\)/g, '(tanda Shad-Lam-Ya)')
    .replace(/\(قلى\)/g, '(tanda Qaf-Lam-Ya)')
    .replace(/\(ج\)/g, '(huruf Jim)')
    .replace(/\(لا\)/g, '(huruf Lam-Alif)')
    .replace(/\(∴ \.\.\. ∴\)/g, '(tanda titik tiga ganda)')
    .replace(/\(∴\)/g, '(tanda titik tiga ganda)')
    .replace(/صلى \(shad-lam-ya\)/g, 'Shad-Lam-Ya')
    .replace(/قلى \(qaf-lam-ya\)/g, 'Qaf-Lam-Ya');

  // Strip any remaining non-Latin1 characters safely
  out = out.replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
  return out.replace(/\s{2,}/g, ' ').trim();
}

function renderAksaraJawaVisualStrip(): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 175;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#fffbeb';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 22px Inter, system-ui, sans-serif';
  ctx.fillText('TABEL VISUAL AKSARA JAWA LANJUTAN (SWARA, REKAN, MURDA, & ANGKA):', 22, 34);

  const items = [
    { label: 'Swara (A I U E O)', glyph: 'ꦄ  ꦆ  ꦈ  ꦌ  ꦎ', sub: 'Agustus: ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀' },
    { label: 'Rekan (Cecak 3)', glyph: 'ꦗ꦳ꦏꦠ꧀  |  ꦥ꦳ꦶꦠꦿꦃ', sub: 'zakat & fitrah' },
    { label: 'Murda (1 di depan)', glyph: 'ꦯꦸꦫꦧꦪ  |  ꦯꦶꦢꦺꦴꦲꦂꦗ', sub: 'Surabaya & Sidoarjo' },
    { label: 'Angka (Pada Pangkat)', glyph: '꧇꧑꧗꧇  ꧇꧑꧙꧔꧕꧇', sub: '17 & 1945' }
  ];

  const colW = (canvas.width - 44) / items.length;
  items.forEach((item, idx) => {
    const x = 22 + idx * colW;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, 48, colW - 12, 112);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 48, colW - 12, 112);

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 18px Inter, system-ui, sans-serif';
    ctx.fillText(item.label, x + 12, 74);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 26px "Noto Sans Javanese", "Javanese Text", sans-serif';
    ctx.fillText(item.glyph, x + 12, 115);

    ctx.fillStyle = '#4b5563';
    ctx.font = '600 16px Inter, system-ui, sans-serif';
    ctx.fillText(item.sub, x + 12, 146);
  });

  return canvas.toDataURL('image/png');
}

function renderWaqafVisualStrip(): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 155;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#f0fdf4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.fillStyle = '#14532d';
  ctx.font = 'bold 21px Inter, system-ui, sans-serif';
  ctx.fillText('PANDUAN VISUAL TANDA WAQAF AL-QUR\'AN:', 22, 32);

  const items = [
    { glyph: 'مـ', title: 'Waqaf Lazim', desc: 'WAJIB berhenti' },
    { glyph: 'صلى', title: 'Al-Waslu Aula', desc: 'Lebih utama lanjut' },
    { glyph: 'قلى', title: 'Al-Waqfu Aula', desc: 'Lebih utama berhenti' },
    { glyph: 'ج', title: 'Waqaf Jaiz', desc: 'Boleh berhenti / lanjut' }
  ];

  const colW = (canvas.width - 44) / items.length;
  items.forEach((item, idx) => {
    const x = 22 + idx * colW;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, 44, colW - 12, 96);
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 44, colW - 12, 96);

    ctx.fillStyle = '#15803d';
    ctx.font = 'bold 34px "Amiri", "Noto Naskh Arabic", serif';
    ctx.fillText(item.glyph, x + 14, 88);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 19px Inter, system-ui, sans-serif';
    ctx.fillText(item.title, x + 96, 80);

    ctx.fillStyle = '#374151';
    ctx.font = '600 17px Inter, system-ui, sans-serif';
    ctx.fillText(item.desc, x + 96, 110);
  });

  return canvas.toDataURL('image/png');
}

interface LayoutStyle {
  fontSize: number;
  titleSize: number;
  lineHeight: number;
  sectionGap: number;
  itemGap: number;
  boxPad: number;
  cellPadY: number;
}

// Tier 0 enforces user's exact 11pt + Spasi 1 target; fallback tiers preserve <= 2 pages/subject hard limit
const LAYOUT_TIERS: LayoutStyle[] = [
  { fontSize: 11.0, titleSize: 11.2, lineHeight: 4.12, sectionGap: 1.5, itemGap: 0.7, boxPad: 0.95, cellPadY: 0.65 },
  { fontSize: 10.5, titleSize: 10.8, lineHeight: 3.95, sectionGap: 1.4, itemGap: 0.65, boxPad: 0.9, cellPadY: 0.6 },
  { fontSize: 10.0, titleSize: 10.3, lineHeight: 3.80, sectionGap: 1.3, itemGap: 0.6, boxPad: 0.85, cellPadY: 0.55 },
  { fontSize: 9.5,  titleSize: 9.8,  lineHeight: 3.65, sectionGap: 1.2, itemGap: 0.55, boxPad: 0.8, cellPadY: 0.5 },
  { fontSize: 9.0,  titleSize: 9.4,  lineHeight: 3.48, sectionGap: 1.1, itemGap: 0.5, boxPad: 0.75, cellPadY: 0.45 },
  { fontSize: 8.5,  titleSize: 8.9,  lineHeight: 3.30, sectionGap: 1.0, itemGap: 0.45, boxPad: 0.7, cellPadY: 0.42 },
  { fontSize: 8.0,  titleSize: 8.4,  lineHeight: 3.12, sectionGap: 0.9, itemGap: 0.4, boxPad: 0.65, cellPadY: 0.38 },
  { fontSize: 7.5,  titleSize: 7.9,  lineHeight: 2.95, sectionGap: 0.8, itemGap: 0.35, boxPad: 0.6, cellPadY: 0.35 }
];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 7;
const USABLE_W = PAGE_W - MARGIN_X * 2; // 196mm
const FOOTER_RESERVE = 7.5;
const PAGE_1_START_Y = 23.5;
const PAGE_2_START_Y = 14.5;
const MAX_Y = PAGE_H - FOOTER_RESERVE; // 289.5mm

function imageToDataUrl(img: HTMLImageElement | null): string | null {
  if (!img) return null;
  try {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || 256;
    c.height = img.naturalHeight || 256;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return c.toDataURL('image/png');
  } catch {
    return null;
  }
}

/**
 * Renders (or dry-runs when `dryRun === true`) one subject onto max 2 A4 pages.
 * Focuses on crisp tables at 11pt single spacing ("spasi 1") so students memorize easily.
 */
function renderSubjectToPdf(
  doc: jsPDF,
  subject: SubjectInfo,
  subjectIndex: number,
  style: LayoutStyle,
  logoDataUrl: string | null,
  visualStripDataUrl: string | null,
  dryRun: boolean
): number {
  const [r, g, b] = hexToRgb(subject.accentHex);
  let pageInSubject = 1;
  let y = PAGE_1_START_Y;
  const pageNumbers: number[] = [];

  const drawPageHeader = (isFirstPage: boolean) => {
    if (dryRun) return;
    pageNumbers.push(doc.getNumberOfPages());

    if (isFirstPage) {
      // Compact Minecraft-inspired Header Banner (y=6.5 to y=21.5)
      doc.setFillColor(30, 34, 40);
      doc.rect(MARGIN_X, 6.5, USABLE_W, 13.5, 'F');
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, 20.0, USABLE_W, 1.5, 'F');

      if (logoDataUrl) {
        try {
          doc.addImage(logoDataUrl, 'PNG', MARGIN_X + 2, 7.6, 11.2, 11.2);
        } catch {
          // ignore
        }
      }

      const textX = logoDataUrl ? MARGIN_X + 15.2 : MARGIN_X + 3.5;
      doc.setTextColor(255, 216, 77);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(
        sanitizePdfText(`${subjectIndex + 1}. ${subject.name.toUpperCase()} - TABEL HAFALAN SAS KELAS 9`),
        textX,
        12.4
      );

      doc.setTextColor(229, 231, 235);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.text(
        sanitizePdfText(`MauPintar · ${subject.textbookReference.title}`),
        textX,
        17.6,
        { maxWidth: USABLE_W - (textX - MARGIN_X) - 2 }
      );
    } else {
      // Slim continuation banner for Page 2 (y=6.5 to y=13)
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, 6.5, USABLE_W, 6.5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(
        sanitizePdfText(`LANJUTAN TABEL MATERI: ${subject.name.toUpperCase()} (KELAS 9 KURIKULUM MERDEKA)`),
        MARGIN_X + 3,
        11.0
      );
    }
  };

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight <= MAX_Y) return;
    pageInSubject += 1;
    if (!dryRun) {
      doc.addPage();
    }
    drawPageHeader(false);
    y = PAGE_2_START_Y;
  };

  drawPageHeader(true);

  const tblFont = style.fontSize;
  const tblLineH = style.lineHeight;
  const cellPadX = 1.1;
  const cellPadY = style.cellPadY;

  subject.materiSections.forEach((sec, secIdx) => {
    const hasTables = Boolean(sec.tables && sec.tables.length > 0);

    // Compact Section Header Bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(style.titleSize);
    const secTitleLines = doc.splitTextToSize(
      sanitizePdfText(`${secIdx + 1}. ${sec.title}`),
      USABLE_W - 5
    );
    const secHeaderH = secTitleLines.length * (style.lineHeight + 0.15) + 1.8;

    // Prevent orphan section header without at least table header + 1st row
    ensureSpace(secHeaderH + 18);

    if (!dryRun) {
      doc.setFillColor(240, 249, 244);
      doc.setDrawColor(r, g, b);
      doc.setLineWidth(0.45);
      doc.rect(MARGIN_X, y, USABLE_W, secHeaderH, 'FD');
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, y, 2.0, secHeaderH, 'F');

      doc.setTextColor(17, 24, 39);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(style.titleSize);
      doc.text(secTitleLines, MARGIN_X + 3.4, y + style.lineHeight + 0.15);
    }
    y += secHeaderH + 0.9;

    // Fallback summary/keyPoints only if a section lacks tables
    if (!hasTables && sec.summary) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(style.fontSize);
      const summaryLines = doc.splitTextToSize(sanitizePdfText(sec.summary), USABLE_W - 4);
      const summaryH = summaryLines.length * style.lineHeight + style.boxPad * 2;
      ensureSpace(summaryH);
      if (!dryRun) {
        doc.setFillColor(250, 248, 242);
        doc.setDrawColor(213, 207, 192);
        doc.setLineWidth(0.3);
        doc.rect(MARGIN_X, y, USABLE_W, summaryH, 'FD');
        doc.setTextColor(31, 41, 55);
        doc.text(summaryLines, MARGIN_X + 2, y + style.boxPad + style.lineHeight - 0.6);
      }
      y += summaryH + style.itemGap;
    }

    // Structured Tables inside PDF (Main Study Body at 11pt, spasi 1)
    if (sec.tables && sec.tables.length > 0) {
      sec.tables.forEach(tbl => {
        if (!tbl.headers || tbl.headers.length === 0) return;
        const colCount = tbl.headers.length;
        let colWidths: number[];
        if (colCount === 4) {
          colWidths = [34, 51, 59, 52]; // total = 196mm
        } else if (colCount === 3) {
          colWidths = [44, 76, 76];
        } else if (colCount === 2) {
          colWidths = [56, 140];
        } else {
          colWidths = Array.from({ length: colCount }, () => USABLE_W / colCount);
        }

        const drawTableHeader = () => {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(Math.min(tblFont, 10.4));
          const hdrLineH = Math.min(tblLineH, 3.85);
          const headerCells = tbl.headers.map((h, i) =>
            doc.splitTextToSize(sanitizePdfText(String(h)), colWidths[i] - cellPadX * 2)
          );
          const maxHeaderLines = Math.max(...headerCells.map(c => c.length), 1);
          const headerH = maxHeaderLines * hdrLineH + cellPadY * 2;

          if (!dryRun) {
            let cx = MARGIN_X;
            headerCells.forEach((lines, i) => {
              doc.setFillColor(36, 40, 48);
              doc.setDrawColor(90, 96, 106);
              doc.setLineWidth(0.25);
              doc.rect(cx, y, colWidths[i], headerH, 'FD');
              doc.setTextColor(255, 216, 77);
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(Math.min(tblFont, 10.4));
              doc.text(lines, cx + cellPadX, y + cellPadY + hdrLineH - 0.55);
              cx += colWidths[i];
            });
          }
          y += headerH;
        };

        // Measure header + first row together so table header never orphans
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(Math.min(tblFont, 10.4));
        const hdrLineH = Math.min(tblLineH, 3.85);
        const hCells = tbl.headers.map((h, i) =>
          doc.splitTextToSize(sanitizePdfText(String(h)), colWidths[i] - cellPadX * 2)
        );
        const estHeaderH = Math.max(...hCells.map(c => c.length), 1) * hdrLineH + cellPadY * 2;
        ensureSpace(estHeaderH + 9);
        drawTableHeader();

        tbl.rows.forEach((row, rIdx) => {
          const wrappedCells = row.map((cell, cIdx) => {
            doc.setFont('helvetica', cIdx === 0 ? 'bold' : 'normal');
            doc.setFontSize(tblFont);
            return doc.splitTextToSize(sanitizePdfText(String(cell)), (colWidths[cIdx] || 40) - cellPadX * 2);
          });
          const maxLines = Math.max(...wrappedCells.map(c => c.length), 1);
          const rowH = maxLines * tblLineH + cellPadY * 2;

          if (y + rowH > MAX_Y) {
            pageInSubject += 1;
            if (!dryRun) doc.addPage();
            drawPageHeader(false);
            y = PAGE_2_START_Y;
            drawTableHeader();
          }

          if (!dryRun) {
            let cx = MARGIN_X;
            wrappedCells.forEach((lines, cIdx) => {
              const cw = colWidths[cIdx] || 40;
              if (cIdx === 0) {
                doc.setFillColor(240, 253, 244);
              } else if (rIdx % 2 === 0) {
                doc.setFillColor(255, 255, 255);
              } else {
                doc.setFillColor(248, 245, 236);
              }
              doc.setDrawColor(196, 189, 174);
              doc.setLineWidth(0.2);
              doc.rect(cx, y, cw, rowH, 'FD');

              doc.setFont('helvetica', cIdx === 0 ? 'bold' : 'normal');
              doc.setFontSize(tblFont);
              if (cIdx === 0) {
                doc.setTextColor(20, 83, 45);
              } else {
                doc.setTextColor(17, 24, 39);
              }
              doc.text(lines, cx + cellPadX, y + cellPadY + tblLineH - 0.65);
              cx += cw;
            });
          }
          y += rowH;
        });

        y += style.itemGap;
      });
    }

    // Legacy fallback for keyPoints/formulas only if non-empty
    if (sec.keyPoints && sec.keyPoints.length > 0) {
      sec.keyPoints.forEach(pt => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(style.fontSize);
        const ptLines = doc.splitTextToSize(sanitizePdfText(pt), USABLE_W - 6);
        const ptH = ptLines.length * style.lineHeight + style.itemGap;
        ensureSpace(ptH);
        if (!dryRun) {
          doc.setFillColor(r, g, b);
          doc.rect(MARGIN_X + 1.2, y + 0.9, 1.3, 1.3, 'F');
          doc.setTextColor(17, 24, 39);
          doc.text(ptLines, MARGIN_X + 4.2, y + style.lineHeight - 0.6);
        }
        y += ptH;
      });
    }

    // Compact 1-Breath Shortcut strip
    if (sec.thinkingPattern) {
      const tpFont = Math.min(style.fontSize, 10.2);
      const tpLineH = Math.min(style.lineHeight, 3.8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(tpFont);
      const tpLines = doc.splitTextToSize(
        sanitizePdfText(`Kunci 1 Napas: ${sec.thinkingPattern}`),
        USABLE_W - 4
      );
      const tpH = tpLines.length * tpLineH + style.boxPad * 1.4;
      ensureSpace(tpH);

      if (!dryRun) {
        doc.setFillColor(255, 251, 235);
        doc.setDrawColor(180, 83, 9);
        doc.setLineWidth(0.3);
        doc.rect(MARGIN_X, y, USABLE_W, tpH, 'FD');
        doc.setTextColor(120, 53, 15);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(tpFont);
        doc.text(tpLines, MARGIN_X + 2, y + style.boxPad + tpLineH - 0.85);
      }
      y += tpH + style.itemGap;
    }

    y += style.sectionGap;
  });

  // Optional visual reference strip (Aksara Jawa / Waqaf Arab rendered cleanly via Canvas)
  if (visualStripDataUrl) {
    const stripH = 16.5;
    ensureSpace(stripH + 1.5);
    if (!dryRun) {
      try {
        doc.addImage(visualStripDataUrl, 'PNG', MARGIN_X, y, USABLE_W, stripH);
      } catch {
        // ignore
      }
    }
    y += stripH + 1.5;
  }

  // Deduplicated Verified Textbook & Article Sources Block once at end of subject
  const seenUrls = new Set<string>();
  const allRefs: string[] = [];
  if (subject.textbookReference?.url) {
    seenUrls.add(subject.textbookReference.url);
    allRefs.push(`Buku Kemendikbud/Modul: ${subject.textbookReference.url}`);
  }
  subject.materiSections.forEach(sec => {
    (sec.sources || []).forEach(src => {
      if (src.url && !seenUrls.has(src.url)) {
        seenUrls.add(src.url);
        allRefs.push(`${src.title}: ${src.url}`);
      }
    });
  });

  if (allRefs.length > 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(6.6);
    const refLines = doc.splitTextToSize(sanitizePdfText(`Rujukan Resmi: ${allRefs.join(' | ')}`), USABLE_W - 2);
    const refH = refLines.length * 2.55 + 1.0;
    ensureSpace(refH);
    if (!dryRun) {
      doc.setTextColor(55, 65, 81);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(6.6);
      doc.text(refLines, MARGIN_X + 1, y + 2.3);
    }
    y += refH;
  }

  // Draw Footers on pages belonging to this subject
  if (!dryRun) {
    const totalSubPages = pageNumbers.length;
    pageNumbers.forEach((pNum, idx) => {
      doc.setPage(pNum);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.22);
      doc.line(MARGIN_X, PAGE_H - 6.8, PAGE_W - MARGIN_X, PAGE_H - 6.8);
      doc.setTextColor(107, 114, 128);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.text(
        sanitizePdfText(`MauPintar Bimbingan Belajar · Materi Siap SAS Kelas 9 · ${subject.name} (Font ${style.fontSize}pt, Spasi 1)`),
        MARGIN_X,
        PAGE_H - 3.6
      );
      doc.setFont('helvetica', 'bold');
      doc.text(
        `Halaman ${idx + 1} dari ${totalSubPages} (Maks. 2 Hal/Mapel)`,
        PAGE_W - MARGIN_X,
        PAGE_H - 3.6,
        { align: 'right' }
      );
    });
  }

  return pageInSubject;
}

export async function buildAllMateriPdfDocument(): Promise<{
  doc: jsPDF;
  totalPages: number;
  maxPagesPerSubject: number;
  pagesBySubject: Record<string, number>;
  fontSizesBySubject: Record<string, number>;
}> {
  const logoImg = await preloadMauPintarLogo();
  const logoDataUrl = imageToDataUrl(logoImg);
  const aksaraStrip = renderAksaraJawaVisualStrip();
  const waqafStrip = renderWaqafVisualStrip();

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  let maxPagesUsed = 1;
  const pagesBySubject: Record<string, number> = {};
  const fontSizesBySubject: Record<string, number> = {};

  SUBJECT_ORDER.forEach((subId, index) => {
    const subject = SUBJECTS[subId];
    if (!subject) return;

    if (index > 0) {
      doc.addPage();
    }

    const visualStrip =
      subId === 'jawa' ? aksaraStrip : subId === 'pai' ? waqafStrip : null;

    // Pick the largest readable font tier (starting at exact 11pt, spasi 1) that strictly fits in <= 2 A4 pages
    let chosenTier = LAYOUT_TIERS[LAYOUT_TIERS.length - 1];
    for (const tier of LAYOUT_TIERS) {
      const measuredPages = renderSubjectToPdf(
        doc,
        subject,
        index,
        tier,
        logoDataUrl,
        visualStrip,
        true
      );
      if (measuredPages <= 2) {
        chosenTier = tier;
        break;
      }
    }

    const usedPages = renderSubjectToPdf(
      doc,
      subject,
      index,
      chosenTier,
      logoDataUrl,
      visualStrip,
      false
    );
    pagesBySubject[subId] = usedPages;
    fontSizesBySubject[subId] = chosenTier.fontSize;
    if (usedPages > maxPagesUsed) {
      maxPagesUsed = usedPages;
    }
  });

  return {
    doc,
    totalPages: doc.getNumberOfPages(),
    maxPagesPerSubject: maxPagesUsed,
    pagesBySubject,
    fontSizesBySubject
  };
}

export async function downloadAllMateriPdf(): Promise<{
  ok: boolean;
  filename: string;
  totalPages: number;
  maxPagesPerSubject: number;
}> {
  const filename = 'Print-Out-Materi-Lengkap-SAS-Kelas-9-MauPintar.pdf';

  try {
    const { doc, totalPages, maxPagesPerSubject } = await buildAllMateriPdfDocument();

    // Reliable mobile & desktop Blob download
    if (typeof document !== 'undefined') {
      const blob = doc.output('blob');
      if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        link.rel = 'noopener noreferrer';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => {
          try {
            URL.revokeObjectURL(blobUrl);
          } catch {
            // ignore
          }
        }, 60000);
      } else {
        doc.save(filename);
      }
    }

    return {
      ok: true,
      filename,
      totalPages,
      maxPagesPerSubject
    };
  } catch (err) {
    console.error('Gagal membuat PDF Print Out Materi:', err);
    return {
      ok: false,
      filename,
      totalPages: 0,
      maxPagesPerSubject: 0
    };
  }
}

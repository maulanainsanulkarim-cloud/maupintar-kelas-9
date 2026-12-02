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
}

const LAYOUT_TIERS: LayoutStyle[] = [
  { fontSize: 8.4, titleSize: 9.8, lineHeight: 3.6, sectionGap: 3.2, itemGap: 1.3, boxPad: 2.2 },
  { fontSize: 7.9, titleSize: 9.2, lineHeight: 3.35, sectionGap: 2.8, itemGap: 1.1, boxPad: 2.0 },
  { fontSize: 7.4, titleSize: 8.7, lineHeight: 3.15, sectionGap: 2.3, itemGap: 0.95, boxPad: 1.8 },
  { fontSize: 7.0, titleSize: 8.3, lineHeight: 2.95, sectionGap: 1.9, itemGap: 0.85, boxPad: 1.6 },
  { fontSize: 6.6, titleSize: 7.9, lineHeight: 2.8, sectionGap: 1.6, itemGap: 0.7, boxPad: 1.45 },
  { fontSize: 6.2, titleSize: 7.5, lineHeight: 2.65, sectionGap: 1.4, itemGap: 0.6, boxPad: 1.3 },
  { fontSize: 5.8, titleSize: 7.1, lineHeight: 2.5, sectionGap: 1.2, itemGap: 0.5, boxPad: 1.15 },
  { fontSize: 5.5, titleSize: 6.8, lineHeight: 2.35, sectionGap: 1.0, itemGap: 0.45, boxPad: 1.0 }
];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 11;
const USABLE_W = PAGE_W - MARGIN_X * 2; // 188mm
const FOOTER_RESERVE = 11;
const PAGE_1_START_Y = 39;
const PAGE_2_START_Y = 21;
const MAX_Y = PAGE_H - FOOTER_RESERVE; // 286mm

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
 * Returns the page count used (1 or 2, or >=3 during dryRun if font tier is too large).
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
      // Dark Minecraft-inspired Header Banner
      doc.setFillColor(30, 34, 40);
      doc.rect(MARGIN_X, 9, USABLE_W, 20, 'F');
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, 27, USABLE_W, 2, 'F');

      if (logoDataUrl) {
        try {
          doc.addImage(logoDataUrl, 'PNG', MARGIN_X + 2.5, 10.5, 15, 15);
        } catch {
          // ignore
        }
      }

      const textX = logoDataUrl ? MARGIN_X + 20 : MARGIN_X + 4;
      doc.setTextColor(255, 216, 77);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(
        sanitizePdfText(`${subjectIndex + 1}. ${subject.name.toUpperCase()} - MATERI INTI SAS KELAS 9`),
        textX,
        16.5
      );

      doc.setTextColor(229, 231, 235);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.text(
        sanitizePdfText('MauPintar Bimbingan Belajar · Kurikulum Merdeka (Maks. 2 Halaman/Mapel)'),
        textX,
        21.8
      );

      doc.setTextColor(147, 197, 253);
      doc.setFontSize(7);
      doc.text(
        sanitizePdfText(`Rujukan: ${subject.textbookReference.title}`),
        textX,
        25.6,
        { maxWidth: USABLE_W - (textX - MARGIN_X) - 3 }
      );

      // Reference URL line under banner
      doc.setFillColor(243, 244, 246);
      doc.rect(MARGIN_X, 30.2, USABLE_W, 6.2, 'F');
      doc.setTextColor(30, 58, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.text(
        sanitizePdfText(`Sumber Resmi: ${subject.textbookReference.url}`),
        MARGIN_X + 2.5,
        34.5,
        { maxWidth: USABLE_W - 5 }
      );
    } else {
      // Slim continuation banner for Page 2
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, 9, USABLE_W, 8.5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(
        sanitizePdfText(`LANJUTAN MATERI: ${subject.name.toUpperCase()} (KELAS 9 KURIKULUM MERDEKA)`),
        MARGIN_X + 3,
        14.6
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

  subject.materiSections.forEach((sec, secIdx) => {
    // Section Header Bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(style.titleSize);
    const secTitleLines = doc.splitTextToSize(
      sanitizePdfText(`${secIdx + 1}. ${sec.title}`),
      USABLE_W - 6
    );
    const secHeaderH = secTitleLines.length * (style.lineHeight + 0.4) + 3.2;

    // Also keep at least the first few lines of summary with the section header
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(style.fontSize);
    const summaryLines = doc.splitTextToSize(sanitizePdfText(sec.summary), USABLE_W - 5);
    const summaryH = summaryLines.length * style.lineHeight + style.boxPad * 2;

    ensureSpace(secHeaderH + Math.min(summaryH, 16));

    if (!dryRun) {
      doc.setFillColor(240, 249, 244);
      doc.setDrawColor(r, g, b);
      doc.setLineWidth(0.5);
      doc.rect(MARGIN_X, y, USABLE_W, secHeaderH, 'FD');
      doc.setFillColor(r, g, b);
      doc.rect(MARGIN_X, y, 2.2, secHeaderH, 'F');

      doc.setTextColor(17, 24, 39);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(style.titleSize);
      doc.text(secTitleLines, MARGIN_X + 4, y + style.lineHeight + 0.8);
    }
    y += secHeaderH + 1.5;

    // Summary Box
    ensureSpace(summaryH);
    if (!dryRun) {
      doc.setFillColor(250, 248, 242);
      doc.setDrawColor(213, 207, 192);
      doc.setLineWidth(0.3);
      doc.rect(MARGIN_X, y, USABLE_W, summaryH, 'FD');
      doc.setTextColor(31, 41, 55);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(style.fontSize);
      doc.text(summaryLines, MARGIN_X + 2.5, y + style.boxPad + style.lineHeight - 0.8);
    }
    y += summaryH + style.itemGap + 0.4;

    // Structured Tables inside PDF
    if (sec.tables && sec.tables.length > 0) {
      const tblFont = Math.max(5.2, style.fontSize - 0.55);
      const tblLineH = Math.max(2.15, style.lineHeight - 0.45);
      const cellPadX = 1.4;
      const cellPadY = 1.15;

      sec.tables.forEach(tbl => {
        if (!tbl.headers || tbl.headers.length === 0) return;
        const colCount = tbl.headers.length;
        let colWidths: number[];
        if (colCount === 4) {
          colWidths = [35, 53, 53, 47];
        } else if (colCount === 3) {
          colWidths = [44, 72, 72];
        } else if (colCount === 2) {
          colWidths = [56, 132];
        } else {
          colWidths = Array.from({ length: colCount }, () => USABLE_W / colCount);
        }

        const drawTableHeader = (includeTitle: boolean) => {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(tblFont);
          const headerCells = tbl.headers.map((h, i) =>
            doc.splitTextToSize(sanitizePdfText(String(h)), colWidths[i] - cellPadX * 2)
          );
          const maxHeaderLines = Math.max(...headerCells.map(c => c.length), 1);
          const headerH = maxHeaderLines * tblLineH + cellPadY * 2;
          const titleH = includeTitle && tbl.title ? tblLineH + 2.0 : 0;

          if (!dryRun) {
            if (titleH > 0 && tbl.title) {
              doc.setFillColor(36, 40, 48);
              doc.rect(MARGIN_X, y, USABLE_W, titleH, 'F');
              doc.setTextColor(255, 216, 77);
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(tblFont + 0.2);
              doc.text(sanitizePdfText(tbl.title), MARGIN_X + 2, y + tblLineH + 0.4, {
                maxWidth: USABLE_W - 4
              });
            }
            const hy = y + titleH;
            let cx = MARGIN_X;
            headerCells.forEach((lines, i) => {
              doc.setFillColor(236, 231, 219);
              doc.setDrawColor(140, 133, 119);
              doc.setLineWidth(0.28);
              doc.rect(cx, hy, colWidths[i], headerH, 'FD');
              doc.setTextColor(17, 24, 39);
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(tblFont);
              doc.text(lines, cx + cellPadX, hy + cellPadY + tblLineH - 0.5);
              cx += colWidths[i];
            });
          }
          y += titleH + headerH;
        };

        // Measure first row too so header isn't orphaned
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(tblFont);
        const hCells = tbl.headers.map((h, i) =>
          doc.splitTextToSize(sanitizePdfText(String(h)), colWidths[i] - cellPadX * 2)
        );
        const estHeaderH = Math.max(...hCells.map(c => c.length), 1) * tblLineH + cellPadY * 2 + (tbl.title ? tblLineH + 2.0 : 0);
        ensureSpace(estHeaderH + 8);
        drawTableHeader(true);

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
            drawTableHeader(false);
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
              doc.setLineWidth(0.22);
              doc.rect(cx, y, cw, rowH, 'FD');

              doc.setFont('helvetica', cIdx === 0 ? 'bold' : 'normal');
              doc.setFontSize(tblFont);
              if (cIdx === 0) {
                doc.setTextColor(20, 83, 45);
              } else {
                doc.setTextColor(31, 41, 55);
              }
              doc.text(lines, cx + cellPadX, y + cellPadY + tblLineH - 0.5);
              cx += cw;
            });
          }
          y += rowH;
        });

        y += style.itemGap + 0.6;
      });
    }

    // Key Points
    sec.keyPoints.forEach(pt => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(style.fontSize);
      const ptLines = doc.splitTextToSize(sanitizePdfText(pt), USABLE_W - 7);
      const ptH = ptLines.length * style.lineHeight + style.itemGap;
      ensureSpace(ptH);

      if (!dryRun) {
        doc.setFillColor(r, g, b);
        doc.rect(MARGIN_X + 1.5, y + 1.0, 1.5, 1.5, 'F');
        doc.setTextColor(17, 24, 39);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(style.fontSize);
        doc.text(ptLines, MARGIN_X + 5, y + style.lineHeight - 0.6);
      }
      y += ptH;
    });

    // Formulas / Rules Box
    if (sec.formulasOrRules && sec.formulasOrRules.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(style.fontSize - 0.2);
      const ruleWrapped: string[][] = sec.formulasOrRules.map(rule =>
        doc.splitTextToSize(sanitizePdfText(`- ${rule}`), USABLE_W - 6)
      );
      const totalRuleLines = ruleWrapped.reduce((acc, l) => acc + l.length, 0);
      const ruleBoxH = 4.2 + totalRuleLines * (style.lineHeight - 0.15) + style.boxPad * 1.4;
      ensureSpace(ruleBoxH);

      if (!dryRun) {
        doc.setFillColor(239, 246, 255);
        doc.setDrawColor(29, 78, 216);
        doc.setLineWidth(0.35);
        doc.rect(MARGIN_X, y, USABLE_W, ruleBoxH, 'FD');

        doc.setTextColor(30, 64, 175);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(style.fontSize - 0.2);
        doc.text('Kaidah / Rumus / Aturan Wajib Ingat:', MARGIN_X + 2.5, y + 3.4);

        let ry = y + 3.4 + style.lineHeight - 0.2;
        doc.setTextColor(30, 58, 138);
        doc.setFont('helvetica', 'normal');
        ruleWrapped.forEach(lines => {
          doc.text(lines, MARGIN_X + 3, ry);
          ry += lines.length * (style.lineHeight - 0.15);
        });
      }
      y += ruleBoxH + style.itemGap;
    }

    // Thinking Pattern Box
    if (sec.thinkingPattern) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(style.fontSize - 0.2);
      const tpLines = doc.splitTextToSize(
        sanitizePdfText(`Cara Berpikir Cepat Menjawab Soal: ${sec.thinkingPattern}`),
        USABLE_W - 6
      );
      const tpH = tpLines.length * (style.lineHeight - 0.1) + style.boxPad * 1.6;
      ensureSpace(tpH);

      if (!dryRun) {
        doc.setFillColor(255, 251, 235);
        doc.setDrawColor(180, 83, 9);
        doc.setLineWidth(0.35);
        doc.rect(MARGIN_X, y, USABLE_W, tpH, 'FD');
        doc.setTextColor(120, 53, 15);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(style.fontSize - 0.2);
        doc.text(tpLines, MARGIN_X + 2.5, y + style.boxPad + style.lineHeight - 1.0);
      }
      y += tpH + style.itemGap;
    }

    // Section Verified Sources line
    if (sec.sources && sec.sources.length > 0) {
      const srcStr = sec.sources.map(s => `${s.title} (${s.url})`).join(' | ');
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(Math.max(5.8, style.fontSize - 1.3));
      const srcLines = doc.splitTextToSize(sanitizePdfText(`Sumber: ${srcStr}`), USABLE_W - 4);
      const srcH = srcLines.length * (style.lineHeight - 0.6) + 1.0;
      ensureSpace(srcH);
      if (!dryRun) {
        doc.setTextColor(75, 85, 99);
        doc.text(srcLines, MARGIN_X + 2, y + style.lineHeight - 1.2);
      }
      y += srcH;
    }

    y += style.sectionGap;
  });

  // Optional visual reference strip (Aksara Jawa / Waqaf Arab rendered cleanly via Canvas)
  if (visualStripDataUrl) {
    const stripH = 22;
    ensureSpace(stripH + 2);
    if (!dryRun) {
      try {
        doc.addImage(visualStripDataUrl, 'PNG', MARGIN_X, y, USABLE_W, stripH);
      } catch {
        // ignore
      }
    }
    y += stripH + 2;
  }

  // Draw Footers on pages belonging to this subject
  if (!dryRun) {
    const totalSubPages = pageNumbers.length;
    pageNumbers.forEach((pNum, idx) => {
      doc.setPage(pNum);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.25);
      doc.line(MARGIN_X, PAGE_H - 9, PAGE_W - MARGIN_X, PAGE_H - 9);
      doc.setTextColor(107, 114, 128);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text(
        sanitizePdfText(`MauPintar Bimbingan Belajar · Materi Siap SAS Kelas 9 · ${subject.name}`),
        MARGIN_X,
        PAGE_H - 4.8
      );
      doc.setFont('helvetica', 'bold');
      doc.text(
        `Halaman ${idx + 1} dari ${totalSubPages} (Maks. 2 Hal/Mapel)`,
        PAGE_W - MARGIN_X,
        PAGE_H - 4.8,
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

  SUBJECT_ORDER.forEach((subId, index) => {
    const subject = SUBJECTS[subId];
    if (!subject) return;

    if (index > 0) {
      doc.addPage();
    }

    const visualStrip =
      subId === 'jawa' ? aksaraStrip : subId === 'pai' ? waqafStrip : null;

    // Pick the largest readable font tier that strictly fits in <= 2 A4 pages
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
    if (usedPages > maxPagesUsed) {
      maxPagesUsed = usedPages;
    }
  });

  return {
    doc,
    totalPages: doc.getNumberOfPages(),
    maxPagesPerSubject: maxPagesUsed,
    pagesBySubject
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

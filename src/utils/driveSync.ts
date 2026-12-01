import { SubmissionRecord, SubjectId } from '../types';
import { SUBJECTS } from '../data/questions';

export const DEFAULT_DRIVE_FOLDER_NAME = 'MauPintar SAS Kelas 9 - Hasil Siswa';

export const SUBJECT_SPREADSHEET_TITLES: Record<SubjectId, string> = {
  indonesia: '01 - Bahasa Indonesia',
  english: '02 - Bahasa Inggris',
  jawa: '03 - Bahasa Jawa',
  informatics: '04 - Informatika',
  ips: '05 - IPS',
  pai: '06 - PAI',
  pjok: '07 - PJOK',
  prakarya: '08 - Prakarya',
  matematika: '09 - Matematika',
  pkn: '10 - Pendidikan Pancasila (PKN)',
  ipa: '11 - IPA (Ilmu Pengetahuan Alam)',
  seni: '12 - Seni Budaya'
};

export const SHEET_HEADERS = [
  'Nama Siswa',
  'Kelas',
  'Percobaan Ke',
  'Nilai Akhir',
  'Status KKM 75',
  'Keterangan Kesiapan',
  'Mode',
  'Waktu Kirim',
  'Benar / Total',
  'Total Jumlah Kecurangan',
  'Keluar Tab/Aplikasi',
  'Split-Screen/Keluar Fullscreen',
  'Salin/Tempel/Pintasan',
  'Status Kejujuran',
  'Log Detail Kecurangan',
  'ID Sesi'
];

export function extractDriveFolderId(input: string): string {
  const trimmed = (input || '').trim();
  if (!trimmed) return '';
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];
  return trimmed.replace(/[^a-zA-Z0-9_-]/g, '');
}

function escapeDriveQueryValue(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function driveJsonFetch(url: string, accessToken: string, init?: RequestInit): Promise<any> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Google API HTTP ${res.status}`);
  }
  return data;
}

export async function ensureRootFolder(
  accessToken: string,
  folderIdOrUrl?: string
): Promise<{ folderId: string; folderName: string; folderUrl: string }> {
  const explicitId = extractDriveFolderId(folderIdOrUrl || '');
  if (explicitId) {
    const meta = await driveJsonFetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(explicitId)}?fields=id,name,mimeType,webViewLink,trashed&supportsAllDrives=true`,
      accessToken
    );
    if (meta.trashed) {
      throw new Error('Folder Drive yang dipilih berada di Sampah (Trash).');
    }
    if (meta.mimeType !== 'application/vnd.google-apps.folder') {
      throw new Error('ID/Link yang dimasukkan bukan merupakan Folder Google Drive.');
    }
    return {
      folderId: meta.id,
      folderName: meta.name,
      folderUrl: meta.webViewLink || `https://drive.google.com/drive/folders/${meta.id}`
    };
  }

  const q = `name='${escapeDriveQueryValue(DEFAULT_DRIVE_FOLDER_NAME)}' and mimeType='application/vnd.google-apps.folder' and trashed=false`;
  const search = await driveJsonFetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)&pageSize=5`,
    accessToken
  );

  if (Array.isArray(search.files) && search.files.length > 0) {
    const f = search.files[0];
    return {
      folderId: f.id,
      folderName: f.name,
      folderUrl: f.webViewLink || `https://drive.google.com/drive/folders/${f.id}`
    };
  }

  const created = await driveJsonFetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,webViewLink',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        name: DEFAULT_DRIVE_FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder'
      })
    }
  );

  return {
    folderId: created.id,
    folderName: created.name,
    folderUrl: created.webViewLink || `https://drive.google.com/drive/folders/${created.id}`
  };
}

async function ensureSubjectSpreadsheet(
  accessToken: string,
  folderId: string,
  subjectId: SubjectId
): Promise<{ spreadsheetId: string; title: string; sheetId: number }> {
  const title = SUBJECT_SPREADSHEET_TITLES[subjectId] || SUBJECTS[subjectId]?.name || subjectId;
  const q = `'${escapeDriveQueryValue(folderId)}' in parents and name='${escapeDriveQueryValue(title)}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;

  const search = await driveJsonFetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=5&supportsAllDrives=true&includeItemsFromAllDrives=true`,
    accessToken
  );

  let spreadsheetId: string;
  let sheetId = 0;

  if (Array.isArray(search.files) && search.files.length > 0) {
    spreadsheetId = search.files[0].id;
    const meta = await driveJsonFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets(properties(sheetId,title))`,
      accessToken
    );
    sheetId = meta?.sheets?.[0]?.properties?.sheetId ?? 0;
  } else {
    const created = await driveJsonFetch(
      'https://www.googleapis.com/drive/v3/files?fields=id,name&supportsAllDrives=true',
      accessToken,
      {
        method: 'POST',
        body: JSON.stringify({
          name: title,
          mimeType: 'application/vnd.google-apps.spreadsheet',
          parents: [folderId]
        })
      }
    );
    spreadsheetId = created.id;
    const meta = await driveJsonFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets(properties(sheetId,title))`,
      accessToken
    );
    sheetId = meta?.sheets?.[0]?.properties?.sheetId ?? 0;

    await driveJsonFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/A1:P1?valueInputOption=USER_ENTERED`,
      accessToken,
      {
        method: 'PUT',
        body: JSON.stringify({ values: [SHEET_HEADERS] })
      }
    );
  }

  return { spreadsheetId, title, sheetId };
}

function buildSheetRow(sub: SubmissionRecord): Array<string | number> {
  const cheat = sub.cheatingStats || {
    tabExitCount: 0,
    splitFullscreenCount: 0,
    copyShortcutCount: 0,
    totalCheating: 0,
    honestyStatus: 'Jujur Penuh',
    details: []
  };
  const totalQ = sub.totalQuestions || (sub.mode === 'full' ? 30 : 10);
  const correctCount = sub.correctCount ?? (sub.correctQuestions || []).length;
  const score = Number(sub.finalScore || 0);
  const attempt = Number(sub.attemptNumber || 1);
  const readiness =
    sub.readinessStatus ||
    (score >= 75
      ? Number(cheat.totalCheating || 0) === 0
        ? 'Sudah Siap Ujian Besok'
        : 'Nilai Cukup, Jaga Kejujuran Besok'
      : 'Harus Belajar Lagi');
  const formattedTime = new Date(sub.submittedAt || Date.now()).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta'
  });

  return [
    sub.studentName || '',
    sub.studentClass || 'Kelas 9',
    attempt,
    score,
    score >= 75 ? 'Lulus KKM 75' : 'Belum KKM (<75)',
    readiness,
    sub.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)',
    formattedTime,
    `${correctCount}/${totalQ}`,
    Number(cheat.totalCheating || 0),
    Number(cheat.tabExitCount || 0),
    Number(cheat.splitFullscreenCount || 0),
    Number(cheat.copyShortcutCount || 0),
    cheat.honestyStatus || 'Jujur Penuh',
    (cheat.details || []).join(' | ') || '-',
    sub.sessionId
  ];
}

export async function syncSubmissionsToDriveFolder(
  accessToken: string,
  submissions: SubmissionRecord[],
  folderIdOrUrl?: string
): Promise<{
  folderId: string;
  folderName: string;
  folderUrl: string;
  writtenCount: number;
  subjectFilesCreated: number;
}> {
  const folder = await ensureRootFolder(accessToken, folderIdOrUrl);
  const grouped = new Map<SubjectId, SubmissionRecord[]>();

  for (const subId of Object.keys(SUBJECTS) as SubjectId[]) {
    grouped.set(subId, []);
  }
  for (const sub of submissions) {
    const list = grouped.get(sub.subjectId) || [];
    list.push(sub);
    grouped.set(sub.subjectId, list);
  }

  let writtenCount = 0;
  let subjectFilesCreated = 0;

  for (const [subId, list] of grouped.entries()) {
    const sheetInfo = await ensureSubjectSpreadsheet(accessToken, folder.folderId, subId);
    subjectFilesCreated += 1;

    const existingValuesRes = await driveJsonFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetInfo.spreadsheetId)}/values/A1:Q2000`,
      accessToken
    );
    const existingRows: any[][] = existingValuesRes.values || [];

    if (existingRows.length === 0) {
      await driveJsonFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetInfo.spreadsheetId)}/values/A1:P1?valueInputOption=USER_ENTERED`,
        accessToken,
        {
          method: 'PUT',
          body: JSON.stringify({ values: [SHEET_HEADERS] })
        }
      );
    }

    const existingIds = new Set<string>();
    for (let i = 1; i < existingRows.length; i++) {
      const row = existingRows[i] || [];
      const idVal = String(row[15] || row[16] || '').trim();
      if (idVal) existingIds.add(idVal);
    }

    const newRows = list
      .filter(s => s.sessionId && !existingIds.has(s.sessionId))
      .map(buildSheetRow);

    if (newRows.length > 0) {
      await driveJsonFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetInfo.spreadsheetId)}/values/A:P:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
        accessToken,
        {
          method: 'POST',
          body: JSON.stringify({ values: newRows })
        }
      );
      writtenCount += newRows.length;
    }

    // Sort rows 2..end alphabetically by column A (Nama Siswa)
    const totalDataRows = Math.max(existingRows.length - 1, 0) + newRows.length;
    if (totalDataRows > 1) {
      await driveJsonFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetInfo.spreadsheetId)}:batchUpdate`,
        accessToken,
        {
          method: 'POST',
          body: JSON.stringify({
            requests: [
              {
                sortRange: {
                  range: {
                    sheetId: sheetInfo.sheetId,
                    startRowIndex: 1,
                    endRowIndex: totalDataRows + 1,
                    startColumnIndex: 0,
                    endColumnIndex: SHEET_HEADERS.length
                  },
                  sortSpecs: [{ dimensionIndex: 0, sortOrder: 'ASCENDING' }]
                }
              }
            ]
          })
        }
      );
    }
  }

  return {
    folderId: folder.folderId,
    folderName: folder.folderName,
    folderUrl: folder.folderUrl,
    writtenCount,
    subjectFilesCreated
  };
}

function inferSubjectIdFromTitle(title: string): SubjectId {
  const lower = title.toLowerCase();
  if (lower.includes('inggris')) return 'english';
  if (lower.includes('jawa')) return 'jawa';
  if (lower.includes('informatika')) return 'informatics';
  if (lower.includes('ips')) return 'ips';
  if (lower.includes('pai') || lower.includes('agama')) return 'pai';
  if (lower.includes('pjok') || lower.includes('jasmani')) return 'pjok';
  if (lower.includes('prakarya')) return 'prakarya';
  if (lower.includes('matematika') || lower.includes('mtk')) return 'matematika';
  if (lower.includes('pancasila') || lower.includes('pkn') || lower.includes('ppkn')) return 'pkn';
  if (lower.includes('ipa') || lower.includes('alam')) return 'ipa';
  if (lower.includes('seni') || lower.includes('rupa') || lower.includes('musik')) return 'seni';
  return 'indonesia';
}

export async function readSubmissionsFromDriveFolder(
  accessToken: string,
  folderIdOrUrl?: string
): Promise<{ folderId: string; folderName: string; folderUrl: string; submissions: SubmissionRecord[] }> {
  const folder = await ensureRootFolder(accessToken, folderIdOrUrl);
  const q = `'${escapeDriveQueryValue(folder.folderId)}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const listRes = await driveJsonFetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=50&supportsAllDrives=true&includeItemsFromAllDrives=true`,
    accessToken
  );

  const files: Array<{ id: string; name: string }> = listRes.files || [];
  const all: SubmissionRecord[] = [];

  for (const file of files) {
    const valRes = await driveJsonFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(file.id)}/values/A2:Q2000`,
      accessToken
    );
    const rows: any[][] = valRes.values || [];
    const subId = inferSubjectIdFromTitle(file.name);

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row[0] && !row[15] && !row[16]) continue;

      const isLegacy17 = Boolean(row[16]);
      if (isLegacy17) {
        const score = Number(row[2] || 0);
        const totalCheating = Number(row[10] || 0);
        const modeStr = String(row[4] || '');
        const detailsStr = String(row[15] || '');
        const ratioParts = String(row[6] || '').split('/');
        const correctCount = Number(ratioParts[0] || 0);
        const totalQ = Number(ratioParts[1] || (modeStr.includes('10') ? 10 : 30));

        all.push({
          sessionId: String(row[16] || `drive_${file.id}_${i}`),
          studentName: String(row[0] || ''),
          studentClass: String(row[1] || 'Kelas 9'),
          subjectId: subId,
          subjectName: SUBJECTS[subId]?.name || file.name,
          mode: modeStr.includes('10') ? 'quick' : 'full',
          attemptNumber: 1,
          readinessStatus:
            score >= 75
              ? totalCheating === 0
                ? 'Sudah Siap Ujian Besok'
                : 'Nilai Cukup, Jaga Kejujuran Besok'
              : 'Harus Belajar Lagi',
          finalScore: score,
          passedKKM: score >= 75,
          submittedAt: String(row[5] || new Date().toISOString()),
          correctCount,
          wrongCount: Math.max(0, totalQ - correctCount),
          totalQuestions: totalQ,
          correctQuestions: [],
          wrongQuestions: [],
          cheatingStats: {
            totalCheating,
            tabExitCount: Number(row[11] || 0),
            splitFullscreenCount: Number(row[12] || 0),
            copyShortcutCount: Number(row[13] || 0),
            honestyStatus: (String(row[14] || 'Jujur Penuh') as any),
            details: detailsStr && detailsStr !== '-' ? detailsStr.split(' | ') : []
          },
          googleSheetsSynced: true,
          googleSheetsStatus: `Tersinkron di folder ${folder.folderName}`
        });
      } else {
        const attempt = Number(row[2] || 1);
        const score = Number(row[3] || 0);
        const totalCheating = Number(row[9] || 0);
        const modeStr = String(row[6] || '');
        const detailsStr = String(row[14] || '');
        const ratioParts = String(row[8] || '').split('/');
        const correctCount = Number(ratioParts[0] || 0);
        const totalQ = Number(ratioParts[1] || (modeStr.includes('10') ? 10 : 30));

        all.push({
          sessionId: String(row[15] || `drive_${file.id}_${i}`),
          studentName: String(row[0] || ''),
          studentClass: String(row[1] || 'Kelas 9'),
          subjectId: subId,
          subjectName: SUBJECTS[subId]?.name || file.name,
          mode: modeStr.includes('10') ? 'quick' : 'full',
          attemptNumber: attempt,
          readinessStatus: String(
            row[5] ||
              (score >= 75
                ? totalCheating === 0
                  ? 'Sudah Siap Ujian Besok'
                  : 'Nilai Cukup, Jaga Kejujuran Besok'
                : 'Harus Belajar Lagi')
          ),
          finalScore: score,
          passedKKM: score >= 75,
          submittedAt: String(row[7] || new Date().toISOString()),
          correctCount,
          wrongCount: Math.max(0, totalQ - correctCount),
          totalQuestions: totalQ,
          correctQuestions: [],
          wrongQuestions: [],
          cheatingStats: {
            totalCheating,
            tabExitCount: Number(row[10] || 0),
            splitFullscreenCount: Number(row[11] || 0),
            copyShortcutCount: Number(row[12] || 0),
            honestyStatus: (String(row[13] || 'Jujur Penuh') as any),
            details: detailsStr && detailsStr !== '-' ? detailsStr.split(' | ') : []
          },
          googleSheetsSynced: true,
          googleSheetsStatus: `Tersinkron di folder ${folder.folderName}`
        });
      }
    }
  }

  return {
    folderId: folder.folderId,
    folderName: folder.folderName,
    folderUrl: folder.folderUrl,
    submissions: all
  };
}

import crypto from 'crypto';

interface ServiceAccountCreds {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

const SUBJECT_SPREADSHEET_TITLES: Record<string, string> = {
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

const SHEET_HEADERS = [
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

let cachedSaToken: { token: string; expiresAt: number } | null = null;

function stripWrappingQuotes(val: string): string {
  const t = val.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1).trim();
  }
  return t;
}

function parseServiceAccountCreds(): ServiceAccountCreds | null {
  const raw = stripWrappingQuotes(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || '');
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.client_email === 'string' && typeof parsed.private_key === 'string') {
      return {
        client_email: parsed.client_email,
        private_key: parsed.private_key.replace(/\\n/g, '\n'),
        token_uri: parsed.token_uri || 'https://oauth2.googleapis.com/token'
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function isServiceAccountConfigured(): boolean {
  return Boolean(parseServiceAccountCreds() && stripWrappingQuotes(process.env.GOOGLE_DRIVE_FOLDER_ID || ''));
}

export function getServiceAccountEmail(): string {
  return parseServiceAccountCreds()?.client_email || '';
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getServiceAccountAccessToken(): Promise<string> {
  if (cachedSaToken && Date.now() < cachedSaToken.expiresAt - 60000) {
    return cachedSaToken.token;
  }
  const creds = parseServiceAccountCreds();
  if (!creds) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON belum dikonfigurasi.');

  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/spreadsheets',
      aud: creds.token_uri,
      iat: now,
      exp: now + 3600
    })
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  const signature = base64UrlEncode(signer.sign(creds.private_key));
  const assertion = `${signingInput}.${signature}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  const res = await fetch(creds.token_uri!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    signal: controller.signal,
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });
  clearTimeout(timer);

  const json: any = await res.json();
  if (!res.ok || !json.access_token) {
    throw new Error(json.error_description || json.error || 'Gagal mendapatkan token Service Account.');
  }

  cachedSaToken = {
    token: json.access_token,
    expiresAt: Date.now() + Number(json.expires_in || 3600) * 1000
  };
  return cachedSaToken.token;
}

async function saFetch(url: string, token: string, init?: RequestInit): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  const res = await fetch(url, {
    ...init,
    signal: controller.signal,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {})
    }
  });
  clearTimeout(timer);
  const json: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error?.message || `Google API HTTP ${res.status}`);
  }
  return json;
}

function escapeQuery(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export async function postSubmissionToSharedDriveFolder(
  folderId: string,
  submission: any
): Promise<{ ok: boolean; status: string }> {
  const cleanFolderId = (folderId || process.env.GOOGLE_DRIVE_FOLDER_ID || '').trim();
  if (!cleanFolderId || !parseServiceAccountCreds()) {
    return { ok: false, status: 'Service Account / Folder ID belum dikonfigurasi' };
  }

  try {
    const token = await getServiceAccountAccessToken();
    const title = SUBJECT_SPREADSHEET_TITLES[submission.subjectId] || submission.subjectName || submission.subjectId;
    const q = `'${escapeQuery(cleanFolderId)}' in parents and name='${escapeQuery(title)}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;

    const search = await saFetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=5&supportsAllDrives=true&includeItemsFromAllDrives=true`,
      token
    );

    let spreadsheetId: string;
    let sheetId = 0;

    if (Array.isArray(search.files) && search.files.length > 0) {
      spreadsheetId = search.files[0].id;
      const meta = await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets(properties(sheetId))`,
        token
      );
      sheetId = meta?.sheets?.[0]?.properties?.sheetId ?? 0;
    } else {
      const created = await saFetch(
        'https://www.googleapis.com/drive/v3/files?fields=id,name&supportsAllDrives=true',
        token,
        {
          method: 'POST',
          body: JSON.stringify({
            name: title,
            mimeType: 'application/vnd.google-apps.spreadsheet',
            parents: [cleanFolderId]
          })
        }
      );
      spreadsheetId = created.id;
      const meta = await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets(properties(sheetId))`,
        token
      );
      sheetId = meta?.sheets?.[0]?.properties?.sheetId ?? 0;

      await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/A1:P1?valueInputOption=USER_ENTERED`,
        token,
        { method: 'PUT', body: JSON.stringify({ values: [SHEET_HEADERS] }) }
      );
    }

    const existing = await saFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/A1:Q2000`,
      token
    );
    const rows: any[][] = existing.values || [];
    if (rows.length === 0) {
      await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/A1:P1?valueInputOption=USER_ENTERED`,
        token,
        { method: 'PUT', body: JSON.stringify({ values: [SHEET_HEADERS] }) }
      );
    }

    for (let i = 1; i < rows.length; i++) {
      const existingId = String(rows[i]?.[15] || rows[i]?.[16] || '').trim();
      if (existingId && existingId === String(submission.sessionId || '').trim()) {
        return { ok: true, status: 'Tersinkron ke Folder Drive (anti-duplikat)' };
      }
    }

    const cheat = submission.cheatingStats || {};
    const totalQ = submission.totalQuestions || (submission.mode === 'full' ? 30 : 10);
    const correctCount = submission.correctCount ?? (submission.correctQuestions || []).length;
    const score = Number(submission.finalScore || 0);
    const attempt = Number(submission.attemptNumber || 1);
    const readiness =
      submission.readinessStatus ||
      (score >= 75
        ? Number(cheat.totalCheating || 0) === 0
          ? 'Sudah Siap Ujian Besok'
          : 'Nilai Cukup, Jaga Kejujuran Besok'
        : 'Harus Belajar Lagi');
    const waktu = new Date(submission.submittedAt || Date.now()).toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta'
    });

    const newRow = [
      submission.studentName || '',
      submission.studentClass || 'Kelas 9',
      attempt,
      score,
      score >= 75 ? 'Lulus KKM 75' : 'Belum KKM (<75)',
      readiness,
      submission.mode === 'full' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)',
      waktu,
      `${correctCount}/${totalQ}`,
      Number(cheat.totalCheating || 0),
      Number(cheat.tabExitCount || 0),
      Number(cheat.splitFullscreenCount || 0),
      Number(cheat.copyShortcutCount || 0),
      cheat.honestyStatus || 'Jujur Penuh',
      Array.isArray(cheat.details) && cheat.details.length > 0 ? cheat.details.join(' | ') : '-',
      submission.sessionId || ''
    ];

    await saFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/A:P:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      token,
      { method: 'POST', body: JSON.stringify({ values: [newRow] }) }
    );

    const totalDataRows = Math.max(rows.length - 1, 0) + 1;
    if (totalDataRows > 1) {
      await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
        token,
        {
          method: 'POST',
          body: JSON.stringify({
            requests: [
              {
                sortRange: {
                  range: {
                    sheetId,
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

    return { ok: true, status: `Tersinkron ke Folder Drive (${title})` };
  } catch (err: any) {
    return { ok: false, status: `Gagal tulis Folder Drive: ${err.message}` };
  }
}

export async function fetchSubmissionsFromSharedDriveFolder(folderId: string): Promise<any[] | null> {
  const cleanFolderId = (folderId || process.env.GOOGLE_DRIVE_FOLDER_ID || '').trim();
  if (!cleanFolderId || !parseServiceAccountCreds()) return null;

  try {
    const token = await getServiceAccountAccessToken();
    const q = `'${escapeQuery(cleanFolderId)}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
    const listRes = await saFetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=50&supportsAllDrives=true&includeItemsFromAllDrives=true`,
      token
    );
    const files: Array<{ id: string; name: string }> = listRes.files || [];
    const results: any[] = [];

    for (const file of files) {
      const valRes = await saFetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(file.id)}/values/A2:Q2000`,
        token
      );
      const rows: any[][] = valRes.values || [];
      const lower = file.name.toLowerCase();
      const subjectId = lower.includes('inggris')
        ? 'english'
        : lower.includes('jawa')
        ? 'jawa'
        : lower.includes('informatika')
        ? 'informatics'
        : lower.includes('ips')
        ? 'ips'
        : lower.includes('pai') || lower.includes('agama')
        ? 'pai'
        : lower.includes('pjok') || lower.includes('jasmani')
        ? 'pjok'
        : lower.includes('prakarya')
        ? 'prakarya'
        : lower.includes('matematika') || lower.includes('mtk')
        ? 'matematika'
        : lower.includes('pancasila') || lower.includes('pkn') || lower.includes('ppkn')
        ? 'pkn'
        : lower.includes('ipa') || lower.includes('alam')
        ? 'ipa'
        : lower.includes('seni') || lower.includes('rupa') || lower.includes('musik')
        ? 'seni'
        : 'indonesia';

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

          results.push({
            sessionId: String(row[16] || `sa_${file.id}_${i}`),
            studentName: String(row[0] || ''),
            studentClass: String(row[1] || 'Kelas 9'),
            subjectId,
            subjectName: file.name,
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
              honestyStatus: String(row[14] || 'Jujur Penuh'),
              details: detailsStr && detailsStr !== '-' ? detailsStr.split(' | ') : []
            },
            googleSheetsSynced: true,
            googleSheetsStatus: 'Tersinkron ke Folder Drive'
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

          results.push({
            sessionId: String(row[15] || `sa_${file.id}_${i}`),
            studentName: String(row[0] || ''),
            studentClass: String(row[1] || 'Kelas 9'),
            subjectId,
            subjectName: file.name,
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
              honestyStatus: String(row[13] || 'Jujur Penuh'),
              details: detailsStr && detailsStr !== '-' ? detailsStr.split(' | ') : []
            },
            googleSheetsSynced: true,
            googleSheetsStatus: 'Tersinkron ke Folder Drive'
          });
        }
      }
    }

    return results;
  } catch {
    return null;
  }
}

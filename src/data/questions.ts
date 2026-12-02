import { Question, SubjectInfo, SubjectId } from '../types';

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  indonesia: {
    id: 'indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    blockColor: 'bg-[#3b8526]',
    accentHex: '#3b8526',
    description: 'Bab 1 Teks Deskripsi, Bab 2 Teks Prosedur & Esai, Bab 3 Teks Rekon & Netiket, serta Pengayaan Teks Eksplanasi & Diskusi',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Indonesia Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas IX Edisi Revisi — Kemendikdasmen (SIBI) & Modul MGMP Sidoarjo',
      url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
    },
    materiSections: [
      {
        title: 'Bab 1 · Demi Keluarga (Teks Deskripsi, Pancaindra, Kohesi-Koherensi, & EYD V)',
        summary: 'Teks deskripsi memaparkan suatu objek (keluarga, tempat, atau benda) secara terperinci dengan pancaindra agar pembaca seolah melihat, mendengar, dan merasakannya langsung.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1: Teks Deskripsi, Kepaduan Paragraf, & EYD V',
            headers: ['Materi / Konsep', 'Pengertian Mudah Dipahami', 'Ciri / Struktur / Aturan Baku', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Teks Deskripsi & Strukturnya',
                'Pemaparan suatu objek secara jelas dan rinci menggunakan kata konkret (KBBI).',
                '1. Identifikasi (gambaran umum nama/lokasi); 2. Deskripsi Bagian (rincian khusus); 3. Simpulan/Kesan (opsional).',
                '"Rumah tua itu berdiri di Jalan Diponegoro..." = Identifikasi. Spasial = tata ruang; Objektif = fakta; Subjektif = kesan.'
              ],
              [
                'Cerapan Pancaindra & Majas',
                'Pelukisan objek memakai kalimat perincian indrawi dan gaya bahasa kias.',
                'Melibatkan indra penglihatan, pendengaran, penciuman, pengecapan, perabaan; majas personifikasi, metafora, asosiasi.',
                '"Angin sore berbisik lembut menyapa dedaunan" = indra peraba/dengar + personifikasi. Memakai kalimat perincian konkret.'
              ],
              [
                'Sudut Pandang & Keluarga',
                'Posisi pencerita dalam teks bertema keluarga ("Yang Lebih Penting dari Aku").',
                'Orang pertama ("aku") pelaku utama; Keluarga inti = ayah, ibu, anak; Keluarga besar = ditambah kakek/nenek/kerabat.',
                'Rumah Pak Hartono berisi ayah, ibu, anak, kakek, dan nenek = keluarga besar.'
              ],
              [
                'Kohesi, Koherensi, & Kosakata Daerah',
                'Kepaduan bentuk kata (kohesi) dan kepaduan makna gagasan (koherensi) dalam paragraf.',
                'Kohesi dijaga repetisi & kata ganti (beliau, mereka); Koherensi rusak bila ada kalimat sumbang. Bahasa daerah memperkaya nuansa.',
                'Kalimat melenceng dari topik = merusak koherensi. Kosakata daerah misal: guyub (rukun), sungkan (segan).'
              ],
              [
                'Kaidah EYD V (di, Kapital, Koma, Baku)',
                'Aturan ejaan resmi bahasa Indonesia edisi ke-5 dari Kemendikdasmen.',
                'Kata depan "di" (tempat) DIPISAH; awalan pasif "di-" DISAMBUNG; koma wajib setelah konjungsi antarkalimat; kapital sapaan langsung.',
                '"di Sidoarjo", "di rumah" (pisah) vs "ditulis" (sambung). "Oleh karena itu," pakai koma. Baku: apotek, praktik, nasihat, sistem, analisis.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Konjungsi tujuan menggunakan kata "agar" atau "supaya", sedangkan konjungsi antarkalimat ("Namun,", "Oleh karena itu,") wajib diikuti tanda koma.',
          'Huruf kapital dipakai di awal kalimat, nama diri, geografi (Jalan Diponegoro), dan kata sapaan kekerabatan langsung ("Selamat pagi, Bu!").'
        ],
        formulasOrRules: [
          'Kata depan tempat = di + spasi (di sekolah, di teras) | Awalan pasif = di- + kata kerja (dikerjakan, disimpan).',
          'Kata Baku SAS: apotek (bukan apotik), praktik (bukan praktek), nasihat (bukan nasehat), sistem (bukan sistim), analisis (bukan analisa).'
        ],
        thinkingPattern: 'Cek bentuk vs makna: pengulangan kata/kata ganti = Kohesi; nyambung antar-ide tanpa kalimat melenceng = Koherensi. Untuk "di": menyatakan tempat -> pisah; kata kerja pasif -> sambung.',
        sources: [
          {
            title: 'Buku Bahasa Indonesia Kelas IX Edisi Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
          },
          {
            title: 'EYD V Kemendikdasmen — Pedoman Umum Ejaan Bahasa Indonesia',
            url: 'https://ejaan.kemendikdasmen.go.id/'
          },
          {
            title: 'Kompas Skola — Kaidah Ejaan Bahasa Indonesia & Penerapannya',
            url: 'https://www.kompas.com/skola/read/2023/09/19/040000769/kaidah-ejaan-bahasa-indonesia-pengertian-fungsi-dan-penerapannya?page=all'
          }
        ]
      },
      {
        title: 'Bab 2 · Buku-Buku Berbicara (Teks Prosedur, Kata Serapan, Wawancara, & Esai)',
        summary: 'Mempelajari penyusunan langkah kerja sistematis (teks prosedur), alih wahana cerpen, cara menyerap kosakata asing, teknik wawancara, dan penulisan esai serta infografik.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 2: Teks Prosedur, Kata Serapan, Wawancara, & Esai',
            headers: ['Materi / Konsep', 'Pengertian Mudah Dipahami', 'Ciri / Struktur / Kaidah', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Teks Prosedur',
                'Teks panduan langkah-langkah berurutan untuk membuat atau melakukan sesuatu.',
                'Struktur: Tujuan, Alat & Bahan, Langkah-langkah urut, Penutup (opsional). Memakai kalimat perintah (imperatif), verba material, konjungsi waktu.',
                '"Catatlah ukuran..." (imperatif), "kemudian", "selanjutnya". Alih wahana cerpen -> ubah narasi tokoh jadi instruksi urut.'
              ],
              [
                'Menilai Infografik',
                'Media penyaji data/prosedur yang memadukan teks ringkas dengan ilustrasi visual.',
                'Kriteria baik: judul sesuai topik, alur baca teratur, gambar mendukung isi, dan data fakta akurat.',
                'Infografik yang penuh teks panjang dan berbelit dianggap kurang efektif bagi pembaca.'
              ],
              [
                'Kata Serapan (Adopsi, Adaptasi, Pungutan)',
                'Kosakata dari bahasa daerah/asing yang diterima ke dalam bahasa Indonesia.',
                'Adopsi: ejaan utuh; Adaptasi: bunyi/ejaan disesuaikan kaidah Indonesia; Pungutan/Terjemahan: padanan kata baru berkonsep sama.',
                'Adopsi: museum, radio, internet, video. Adaptasi: literasi, organisasi, aktivitas. Pungutan: unduh, unggah, daring, luring.'
              ],
              [
                'Teknik Wawancara',
                'Tanya jawab terarah bersama narasumber untuk memperoleh informasi tepercaya.',
                'Tahap: (1) Persiapan (rumus ADiKSiMBa & janji temu), (2) Pelaksanaan (santun, catat/rekam), (3) Laporan (Bagian Hasil memuat narasi/transkrip).',
                'ADiKSiMBa = Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.'
              ],
              [
                'Teks Esai',
                'Karangan prosa nonfiksi pendek yang membahas topik dari sudut pandang pribadi penulis.',
                'Struktur: Pendahuluan (latar belakang + tesis/pendirian penulis), Isi/Pembahasan (argumen logis & bukti), Penutup (simpulan).',
                'Gagasan utama/sikap penulis di akhir paragraf pembuka esai disebut Tesis.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pada laporan wawancara, jawaban asli narasumber yang ditulis ulang dalam bentuk dialog atau narasi ditempatkan pada bagian Hasil Wawancara.',
          'Dalam alih wahana cerpen ke prosedur, pertahankan inti langkah tokoh namun hilangkan dialog emosional dan ubah ke kalimat perintah baku.'
        ],
        formulasOrRules: [
          'Penyerapan: Utuh = Adopsi (internet, video) | Sesuai ejaan = Adaptasi (literasi, organisasi) | Ganti kata baru = Terjemahan (unduh, daring).',
          'Pendahuluan Esai = Latar Belakang + Tesis | Persiapan Wawancara = Susun daftar pertanyaan ADiKSiMBa.'
        ],
        thinkingPattern: 'Bedakan 3 penyerapan: persis aslinya (video) = Adopsi; diubah sedikit akhiran/hurufnya (organisasi) = Adaptasi; diterjemahkan jadi kata baru (unduh/daring) = Pungutan.',
        sources: [
          {
            title: 'KBBI Daring Kemendikdasmen — Kosakata Baku & Kata Serapan',
            url: 'https://kbbi.kemendikdasmen.go.id/'
          },
          {
            title: 'Ruangguru — Teks Prosedur: Pengertian, Struktur, & Kaidah Bahasa',
            url: 'https://www.ruangguru.com/blog/teks-prosedur'
          }
        ]
      },
      {
        title: 'Bab 3 & Pengayaan · Teks Rekon, Fakta-Opini-Asumsi, Eksplanasi, Diskusi, & Netiket',
        summary: 'Membahas penceritaan ulang peristiwa lampau (teks rekon), pembedaan fakta-opini-asumsi, etika digital, serta pengayaan teks eksplanasi dan teks diskusi.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 3 & Pengayaan: Rekon, Eksplanasi, Diskusi, & Fakta-Opini-Asumsi',
            headers: ['Jenis Teks / Konsep', 'Pengertian Mudah Dipahami', 'Struktur & Ciri Kebahasaan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Teks Rekon (Cerita Ulang)',
                'Teks yang menceritakan kembali pengalaman pribadi atau peristiwa faktual di masa lalu.',
                'Orientasi (tokoh, waktu, tempat) -> Urutan Peristiwa kronologis -> Reorientasi (kesan penutup opsional). Memakai keterangan waktu lampau.',
                'Rekon Pribadi = pengalaman liburan; Rekon Faktual = sejarah telepon 1876. Penanda waktu: "Pada tahun 1990-an...".'
              ],
              [
                'Teks Eksplanasi (Pengayaan)',
                'Teks ilmiah yang menjelaskan proses "mengapa" dan "bagaimana" fenomena alam/sosial terjadi.',
                '1. Pernyataan Umum (definisi fenomena); 2. Deretan Penjelas (urutan sebab-akibat/kausalitas); 3. Interpretasi (simpulan opsional).',
                'Proses terjadinya banjir, hujan asam, atau gempa bumi bersifat faktual, bukan opini pribadi.'
              ],
              [
                'Teks Diskusi (Pengayaan)',
                'Teks yang mengulas suatu isu hangat dari dua sudut pandang berbeda secara berimbang.',
                '1. Isu (masalah); 2. Argumen Mendukung (Pro); 3. Argumen Menentang (Kontra); 4. Simpulan/Saran jalan tengah.',
                'Diskusi gawai di sekolah memaparkan alasan setuju (Pro) dan alasan menolak (Kontra).'
              ],
              [
                'Fakta vs Opini vs Asumsi',
                'Tiga jenis pernyataan dalam teks informasi dan komunikasi digital.',
                'Fakta: data/tanggal/angka nyata; Opini: pendapat subjektif ("sebaiknya", "menurut saya"); Asumsi: dugaan belum terbukti ("mungkin", "diperkirakan").',
                '"Indonesia merdeka 1945" (Fakta); "Sebaiknya siswa disiplin" (Opini); "Sepertinya nanti hujan" (Asumsi).'
              ],
              [
                'Netiket & Surat Pembaca',
                'Tata krama bermedia internet agar komunikasi digital aman, santun, dan bebas hoaks.',
                'Prinsip utama: "Saring sebelum sharing". Surat pembaca memakai bahasa baku, santun, berdasarkan fakta, serta mencantumkan identitas jelas.',
                'Menurut KBBI, internet adalah jaringan komunikasi elektronik penghubung jaringan komputer sedunia.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perbedaan Rekon vs Eksplanasi: Teks Rekon berfokus pada urutan waktu kronologis kejadian masa lalu, sedangkan Eksplanasi berfokus pada hubungan sebab-akibat proses fenomena.',
          'Saat menerima kabar berantai di media sosial, langkah netiket pertama adalah memeriksa kebenaran sumbernya (saring sebelum sharing).'
        ],
        formulasOrRules: [
          'Struktur Rekon: Orientasi -> Urutan Peristiwa -> Reorientasi | Eksplanasi: Pernyataan Umum -> Deretan Penjelas -> Interpretasi.',
          'Fakta = teruji nyata | Opini = pendapat ("menurut saya") | Asumsi = dugaan belum pasti ("mungkin", "sepertinya").'
        ],
        thinkingPattern: 'Cari kata penanda kalimat: ada angka/tahun teruji = Fakta; ada "sebaiknya/menurut saya" = Opini; ada "mungkin/sepertinya/diperkirakan" = Asumsi.',
        sources: [
          {
            title: 'Ruangguru — Teks Rekon: Pengertian, Jenis, & Struktur Kelas 9',
            url: 'https://www.ruangguru.com/blog/teks-rekon'
          },
          {
            title: 'Ruangguru — Pengertian, Ciri-Ciri, dan Struktur Teks Eksplanasi',
            url: 'https://www.ruangguru.com/blog/ciri-ciri-dan-contoh-teks-eksplanasi'
          }
        ]
      }
    ]
  },
  english: {
    id: 'english',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    blockColor: 'bg-[#0284c7]',
    accentHex: '#0284c7',
    description: 'Ch 1 Exploring Fauna (Report, Noun Groups, Passive) & Narrative; Ch 2 Taking Trips (Recount, Past Continuous, Reported Speech); Ch 3 Descriptive & Present Perfect',
    materiTitle: 'Materi Inti Wajib Paham: English for Nusantara Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan & Siswa English for Nusantara SMP/MTs Kelas IX — Kemendikbudristek (SIBI) & Modul MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BG_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Chapter 1 · Exploring Fauna (Report Text, Noun Groups, Passive Voice) & Narrative Legend',
        summary: 'Mempelajari Report Text tentang fauna khas Indonesia (Bekantan, Orangutan, Cendrawasih) menggunakan Noun Groups, Simple Present, dan Passive Voice, serta teks Narrative (Legend).',
        tables: [
          {
            title: 'Table 1: Report Text, Narrative Legend, Noun Groups, Passive Voice, & Opinions',
            headers: ['Topic / Grammar', 'Definition & Social Function', 'Structure & Formula', 'Key Example & SAS Clue'],
            rows: [
              [
                'Report Text (Fauna in General)',
                'Describes a species/class of animals in general based on factual observation.',
                '1. General Classification (definition/scientific name); 2. Description (habitat, physical features, diet). Uses Simple Present.',
                'Title "Bekantan" (general species) = Report Text, NOT Descriptive Text (which describes one specific place/thing).'
              ],
              [
                'Noun Groups & Has / Have',
                'Adjectives arranged before a main noun to describe appearance clearly.',
                'Order: Determiner + Adjectives + Noun. Singular subject uses "has"; Plural subject uses "have".',
                '"Bekantan has a reddish-brown long-nosed appearance." Plural: "Orangutans have long strong arms."'
              ],
              [
                'Passive Voice (Simple Present)',
                'Focuses on the object receiving an action in factual scientific sentences.',
                'Pattern: Subject + is / am / are + Verb 3 (+ by ...). Match to-be with singular (is) or plural (are).',
                '"Bekantan and their habitats are protected by conservation rules." Singular: "Bekantan is categorized..."'
              ],
              [
                'Narrative Text (Legend) & Simple Past',
                'Imaginative folk story explaining the origin of a place/name with moral values.',
                'Orientation -> Complication (conflict/climax) -> Resolution -> Re-orientation. Simple Past: (+) S + V2; (-) S + did not + V1; was/were.',
                'Swim -> swam; (-) did not build. Plural "The villagers were..."; singular "the hero was...".'
              ],
              [
                'Asking & Giving Opinions',
                'Expressions for sharing ideas, agreeing strongly, or disagreeing politely.',
                'Opinion: "In my opinion..."; Strong Agreement: "I couldn\'t agree more!"; Polite Disagreement: "I\'m afraid I have to disagree."',
                'Check context clue: "couldn\'t agree more" actually means 100% AGREE, not disagree!'
              ]
            ]
          }
        ],
        keyPoints: [
          'Saying/thinking verbs (said, asked, thought, felt) frequently appear in Narrative Legend dialogues.',
          'Always match Passive to-be: plural subject ("mangroves", "habitats") takes "are + V3"; singular subject takes "is + V3".'
        ],
        formulasOrRules: [
          'Passive Present: S + is/am/are + V3 | Simple Past: (+) S + V2, (-) S + did not + V1, To Be = was (tunggal) / were (jamak).',
          'Has (he/she/it/singular) vs Have (I/you/we/they/plural).'
        ],
        thinkingPattern: 'General species title ("Bekantan") -> Report Text (General Classification + Description). For Passive Voice, check if the subject is singular (is + V3) or plural (are + V3).',
        sources: [
          {
            title: 'Buku English for Nusantara Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BG_KLS_IX.pdf'
          },
          {
            title: 'Ruangguru — Struktur & Kaidah Bahasa Report Text Bahasa Inggris',
            url: 'https://www.ruangguru.com/blog/kupas-tuntas-kaidah-bahasa-report-text-berbahasa-inggris'
          },
          {
            title: 'Ruangguru — Rumus dan Contoh Passive Voice (Kalimat Pasif)',
            url: 'https://www.ruangguru.com/blog/pola-kalimat-dan-contoh-passive-form'
          }
        ]
      },
      {
        title: 'Chapter 2 · Taking Trips (Recount Text, Past Continuous Tense, & Reported Speech)',
        summary: 'Mengulas Recount Text untuk menceritakan pengalaman perjalanan lampau secara urut, kombinasi Past Continuous + Simple Past (when/while), serta Reported Speech.',
        tables: [
          {
            title: 'Table 2: Recount Text, Past Continuous vs Simple Past, & Reported Speech Rules',
            headers: ['Topic / Grammar', 'Definition & Function', 'Structure & Formula', 'Key Example & Exam Shift'],
            rows: [
              [
                'Recount Text & Connectors',
                'Retells past personal trip/holiday experiences in chronological time order.',
                'Orientation (who, where, when) -> Events (series of activities) -> Re-orientation (personal impression). Connectors: first, then, after that, finally.',
                '"First we boarded the boat... After that we walked... Finally we went home."'
              ],
              [
                'Past Continuous + Simple Past',
                'Shows an ongoing past action interrupted by a sudden shorter action.',
                'Ongoing: S + was/were + V-ing (often after "while"). Interruption: V2 Simple Past (often after "when").',
                '"While we were taking photos, the boat arrived." / "We were sailing when heavy rain poured down."'
              ],
              [
                'Reported Speech (Statements)',
                'Reports what someone said earlier without using quotation marks.',
                'When reporting verb is past (said/told): backshift tense (V1->V2; will->would) and adjust pronouns & time markers.',
                '"I will go tomorrow" -> She said that she would go the next day.'
              ],
              [
                'Reported Speech (Prohibitions & Yes/No)',
                'Converts negative commands and past Yes/No questions into indirect speech.',
                'Prohibition "Don\'t + V1" -> told [obj] not to + V1. Past Yes/No "Did S + V1... yesterday?" -> asked if/whether S + had + V3 + the day before.',
                '"Don\'t throw trash!" -> The guide told them not to throw trash. "yesterday" -> "the day before".'
              ]
            ]
          }
        ],
        keyPoints: [
          'Remember Subject-Verb agreement in Past Continuous: I/he/she/it + was + V-ing; you/we/they + were + V-ing.',
          'Time shift cheat sheet for Reported Speech: tomorrow -> the next day / the following day; yesterday -> the day before.'
        ],
        formulasOrRules: [
          'While + S + was/were + V-ing | When + S + V2 | "Don\'t + V1" -> told [object] not to + V1.',
          'Reported Shift: live -> lived | will -> would | did + V1 -> had + V3 | yesterday -> the day before.'
        ],
        thinkingPattern: 'Spot "while" -> choose "was/were + V-ing"; spot "when" interrupting a long activity -> choose "V2". In Reported Speech, check all 3 items: pronoun, tense backshift, and time word!',
        sources: [
          {
            title: 'Ruangguru — Past Continuous Tense: Rumus, Fungsi, & Contoh',
            url: 'https://www.ruangguru.com/blog/past-continuous-tense-dan-fungsinya'
          },
          {
            title: 'Ruangguru — Pengertian dan Struktur Recount Text',
            url: 'https://www.ruangguru.com/blog/aspects-of-recount-text'
          }
        ]
      },
      {
        title: 'Chapter 3 · Fantasy Worlds, Descriptive Text (Lusi Island), & Present Perfect Tense',
        summary: 'Memahami Descriptive Text tempat wisata spesifik (Pulau Lusi Sidoarjo), perbedaan Simple Past vs Present Perfect Tense, penanda waktu (for, since, yet), dan kata kerja V3.',
        tables: [
          {
            title: 'Table 3: Descriptive Text, Present Perfect Tense, Time Markers, & Irregular Verbs',
            headers: ['Topic / Grammar', 'Definition & Usage', 'Structure & Formula', 'Key Example & SAS Clue'],
            rows: [
              [
                'Descriptive Text (Specific Object)',
                'Describes one specific place, person, or landmark vividly (e.g. Lusi Island Sidoarjo).',
                '1. Identification; 2. Description. Uses Simple Present (singular V1-s/es; plural V1), linking verbs (is/are), adjectives. Short answer: Yes, it does.',
                '"The mangrove forest is lush and peaceful." Question: "Does the boat trip take...?" -> "Yes, it does."'
              ],
              [
                'Present Perfect Tense',
                'States life experiences or events completed without a specific past time.',
                '(+) S + have/has + V3; (-) S + have/has not + V3; (?) Have/Has + S + ever + V3?',
                '"Reog Cemandi has performed..."; "Nadia has watched..."; "They have not prepared..."; "Have you ever gone...?"'
              ],
              [
                'For vs Since vs Yet',
                'Time markers showing duration, starting point, or expectation until now.',
                '"For" + duration; "Since" + starting point; "Yet" at the END of negative/interrogative sentences.',
                '"for more than fifty years" (durasi); "since early this morning" (titik awal); "haven\'t arrived yet".'
              ],
              [
                'Simple Past vs Present Perfect',
                'Distinguishes finished actions with exact time vs general experiences.',
                'Exact past time (last Sunday, yesterday, 2022) -> Simple Past (V2). No exact time / with for/since/ever -> Present Perfect (have/has + V3).',
                '(1) "I visited Lusi Island last Sunday." (V2) vs (2) "I have visited Lusi Island twice." (Present Perfect).'
              ],
              [
                'Irregular Verbs (V1-V2-V3)',
                'Verbs whose past and past participle forms do not end in -ed.',
                'Must memorize V3 form used after have/has and in Passive Voice.',
                'sing-sang-sung | win-won-won | wear-wore-worn | write-wrote-written | go-went-gone | see-saw-seen.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Singular subjects (Nadia, the dancer, Reog Cemandi) require "has + V3", while plural subjects (they, students, you) require "have + V3".',
          'Reading comprehension tip: identify the main topic of a cultural paragraph (e.g., preservation of Reog Cemandi in Sidoarjo) from its opening sentence and repeated key terms.'
        ],
        formulasOrRules: [
          'Present Perfect: S + has (tunggal) / have (jamak) + V3 | Pertanyaan pengalaman: Have you ever + V3?',
          'Penanda Waktu: for = lama durasi | since = awal waktu mulai | last Sunday / yesterday = wajib Simple Past (V2).'
        ],
        thinkingPattern: 'Always scan for a specific past time word ("last Sunday", "yesterday"). If present -> use V2! If absent (or paired with "ever/never/for/since/yet") -> use "have/has + V3".',
        sources: [
          {
            title: 'Kompas Skola — Pengertian, Tujuan, dan Struktur Descriptive Text',
            url: 'https://www.kompas.com/skola/read/2020/10/26/163000569/descriptive-text--pengertian-tujuan-struktur-dan-contohnya?page=all'
          },
          {
            title: 'Ruangguru — Rumus dan Contoh Present Perfect Tense',
            url: 'https://www.ruangguru.com/blog/rumus-kalimat-present-perfect-tense'
          },
          {
            title: 'Ruangguru — Pengertian dan Struktur Narrative Text',
            url: 'https://www.ruangguru.com/blog/struktur-dari-narrative-text'
          }
        ]
      }
    ]
  },
  jawa: {
    id: 'jawa',
    name: 'Bahasa Jawa / Mulok',
    shortName: 'B. Jawa',
    blockColor: 'bg-[#b45309]',
    accentHex: '#b45309',
    description: 'Wulangan 1 Upacara Adat Mantu, Wulangan 2 Macapat Dhandhanggula, Basa Rinengga & Cangkriman, Wulangan 3 Aksara Jawa Lanjutan & Ramayana',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Jawa Kelas IX (Kirtya Basa Jatim & MGMP Sidoarjo)',
    textbookReference: {
      title: 'Buku Kirtya Basa SMP/MTs Kelas IX — Dinas Pendidikan Jawa Timur & Modul MGMP Bahasa Jawa Kab. Sidoarjo',
      url: 'https://galerimedia.bbgtkjateng.org/koleksi-media/aksara-jawa-lanjutan-penggunaan-aksara-murda-aksara-rekan-atau-aksara-swara'
    },
    materiSections: [
      {
        title: 'Wulangan 1 · Teks Dheskripsi Upacara Adat Penganten Jawa',
        summary: 'Upacara adat mantu Jawa kaya akan makna simbolis doa dan nasihat rumah tangga. Siswa wajib memahami struktur teks deskripsi adat, makna ubarampe tarub, serta urutan prosesi panggih.',
        tables: [
          {
            title: 'Tabel Materi Inti Wulangan 1: Struktur Teks, Ubarampe Tarub, & Prosesi Mantu',
            headers: ['Bagian / Adicara', 'Tegese (Pengertian)', 'Makna Filosofis / Ciri', 'Tuladha & Kata Kunci Soal'],
            rows: [
              [
                'Struktur Teks Dheskripsi',
                'Urutan penyusunan karangan pelukisan adat Jawa.',
                '1. Idhentifikasi (jeneng & papan acara); 2. Dheskripsi Bagean (ubarampe & urutan adicara); 3. Dudutan (amanat/simpulan).',
                'Paragraf sing njlentrehake rinci ubarampe tarub kalebu Dheskripsi Bagean.'
              ],
              [
                'Ubarampe Tarub & Krobongan',
                'Perlengkapan tetuwuhan lan panggonan khusus kanggo manten.',
                'Tebu Wulung/Arjuna = antebing kalbu (tekad mantep); Gedhang Raja = watak luhur mulya; Cengkir Gading = tekad suci; Krobongan = senthong tengah.',
                'Gedhang raja setandan nglambangake pangajab watak utama lan mulya.'
              ],
              [
                'Siraman & Midodareni',
                'Rangkaian tata cara sadurunge akad utawa panggih.',
                'Siraman = adus suci nyuwun pangestu wong tuwa; Midodareni = wengi sadurunge ijab kabul (mugi ayu kados widodari).',
                'Adicara ing wengi sadurunge ijab diarani Midodareni.'
              ],
              [
                'Balangan Gantal & Wiji Dadi',
                'Prosesi awal temune penganten kakung lan putri (Panggih).',
                'Balangan Gantal = uncalan suruh lambang sih katresnan; Wiji Dadi = ngidak endhog banjur penganten putri mijiki sikil kakung.',
                'Ciri khas Wiji Dadi: penganten kakung ngidak endhog pitik nganti pecah.'
              ],
              [
                'Sinduran, Kacar-Kucur, Dulangan, Sungkeman',
                'Puncak adicara panggih lan nyuwun donga pangestu.',
                'Sinduran = diiringi kain sindur; Kacar-Kucur (Tampa Kaya) = nuang beras kuning/dhuwit receh (nafkah); Dulangan = suap rukun; Sungkeman = bekti mring tiyang sepuh.',
                'Kacar-Kucur nglambangake tanggung jawab kakung nyukupi nafkah kulawarga.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Urutan ringkas adicara mantu: Pasang Tarub -> Siraman -> Midodareni -> Ijab Kabul -> Panggih (Balangan Gantal -> Wiji Dadi -> Sinduran -> Kacar-Kucur -> Dulangan -> Sungkeman).',
          'Krobongan utawa Petanen ing senthong tengah omah adat Jawa dipasangi kain cinde minangka papan lenggahe penganten.'
        ],
        formulasOrRules: [
          'Ubarampe Tarub: Tebu Wulung = Antebing Kalbu | Gedhang Raja = Watak Luhur Mulya | Krobongan = Senthong Tengah.',
          'Prosesi Kunci: Wiji Dadi = ngidak endhog | Kacar-Kucur = tampa kaya (nafkah) | Midodareni = wengi sadurunge ijab.'
        ],
        thinkingPattern: 'Cocokake adicara karo perlambange: ngidak endhog -> Wiji Dadi; nuang beras kuning & dhuwit -> Kacar-Kucur; wengi sadurunge akad -> Midodareni; saling suap -> Dulangan.',
        sources: [
          {
            title: 'Kompas Stori — Urutan Prosesi Pernikahan Adat Jawa dan Maknanya',
            url: 'https://www.kompas.com/stori/read/2022/08/25/140000879/urutan-prosesi-pernikahan-adat-jawa-dan-maknanya'
          }
        ]
      },
      {
        title: 'Wulangan 2 · Tembang Dhandhanggula, Basa Rinengga, Serat Tripama, & Cangkriman',
        summary: 'Menguasai aturan guru gatra-wilangan-lagu Tembang Dhandhanggula, teladan 3 tokoh Serat Tripama, jenis gaya bahasa Basa Rinengga, serta teka-teki Cangkriman Jawa.',
        tables: [
          {
            title: 'Tabel Materi Inti Wulangan 2: Dhandhanggula, Tripama, Basa Rinengga, & Cangkriman',
            headers: ['Materi / Konsep', 'Tegese (Pengertian)', 'Paugeran / Ciri / Jenis', 'Tuladha & Poin Penting SAS'],
            rows: [
              [
                'Tembang Dhandhanggula',
                'Tembang macapat kang nduweni watak luwes, manis, lan nyenengake ati.',
                '10 Gatra: 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a. Nggancarake (parafrase) diawali negesi tembung angel; Sandi Asma = jeneng pengarang ing awal gatra.',
                'Gatra ka-1 guru wilangane 10 lan guru lagune "i" (10i).'
              ],
              [
                'Serat Tripama (Mangkunegara IV)',
                'Piwulang 3 patuladhan kaprajuritan lan kesetiaan.',
                '1. Patih Suwanda (Tri Prakara: Guna=pinter, Kaya=sugih ilmu/bandha, Purun=wani); 2. Kumbakarna (bela tanah kelairan); 3. Adipati Karna (setya janji).',
                'Wani mbela negara kanthi ikhlas lan jujur senajan adhine ratu angkara = watak Kumbakarna.'
              ],
              [
                'Basa Rinengga: Saroja & Entar',
                'Tembung panggabung lan kiasan kanggo ngendahake ukara.',
                'Tembung Saroja = 2 tembung padha tegese digabung kanggo mbangetake; Tembung Entar = tembung kiasan dudu teges salugune.',
                'Saroja: andhap asor, babak bundhas, gugur gunung. Entar: dawa tangane (seneng nyolong), gedhe endhase (sombong).'
              ],
              [
                'Pepindhan, Paribasan, Purwakanthi',
                'Unen-unen mbandingake sifat, pepatah lugas, lan rima swara.',
                'Pepindhan = ana tembung "kaya/lir/pindha"; Paribasan = unen-unen ajeg teges lugas; Purwakanthi = guru swara (vokal), sastra (konsonan), lumaksita.',
                'Pepindhan: "Polahe kaya gabah diinteri" (bingung/repot banget).'
              ],
              [
                '4 Jenis Cangkriman',
                'Unen-unen awujud bedhekan (teka-teki) khas Jawa.',
                '1. Wancahan (singkatan); 2. Pepindhan (perumpamaan); 3. Blenderan (plesetan); 4. Sinawung ing tembang (Pocung).',
                'Pakboletus (tapak kebo lelene satus) = Wancahan. Sega sekepel dirubung tinggi (salak) = Pepindhan.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Langkah awal nggancarake (mengubah tembang menjadi prosa) selalu dimulai dengan mengartikan kata-kata Kawi/sulit (negesi tembung angel).',
          'Perhatikan beda Saroja vs Entar: "andhap asor" adalah Saroja (dua kata mirip arti), sedangkan "dawa tangane" adalah Entar (makna kiasan).'
        ],
        formulasOrRules: [
          'Paugeran Dhandhanggula (10 Gatra): 10i - 10a - 8e - 7u - 9i - 7a - 6u - 8a - 12i - 7a.',
          'Tri Prakara Patih Suwanda: Guna (pinter/mumpuni), Kaya (sugih daya/bandha), Purun (wani mbela negara).'
        ],
        thinkingPattern: 'Bedakake Basa Rinengga: rong tembung meh padha tegese = Saroja; tegese kiasan/ora nyata = Entar; ana tembung "kaya/pindha" = Pepindhan.',
        sources: [
          {
            title: 'Kompas Skola — Tembang Dhandhanggula: Watak, Aturan, dan Contohnya',
            url: 'https://www.kompas.com/skola/read/2021/10/18/140000169/tembang-dhandhanggula--watak-aturan-dan-contohnya'
          },
          {
            title: 'Kompas Skola — Tembung Pepindhan: Pengertian, Contoh, dan Artinya',
            url: 'https://www.kompas.com/skola/read/2024/03/19/170000569/tembung-pepindhan--contoh-dan-artinya'
          }
        ]
      },
      {
        title: 'Wulangan 3 · Aksara Jawa Lanjutan (Swara, Rekan, Murda, Sandhangan), Ramayana, & Krama Alus',
        summary: 'Menguasai aturan penulisan Aksara Jawa lanjutan beserta sandhangan swara dan panyigeg wanda, kisah teladan Ramayana, serta unggah-ungguh Basa Krama Alus.',
        tables: [
          {
            title: 'Tabel Materi Inti Wulangan 3: Aksara Lanjutan, Sandhangan, Ramayana, & Krama Alus',
            headers: ['Materi / Aksara', 'Tegese & Fungsi', 'Aturan / Wujud Penulisan', 'Tuladha & Poin Penting SAS'],
            rows: [
              [
                'Aksara Swara (5 Vokal)',
                'Aksara vokal mandhiri kanggo nulis tembung serapan asing/sasi.',
                'ꦄ (A), ꦆ (I), ꦈ (U), ꦌ (E), ꦎ (O). Aturan: ORA kena dadi pasangan lan ORA kena diwenehi sandhangan swara.',
                'Agustus = ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀, Oktober = ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ.'
              ],
              [
                'Aksara Rekan (5 Huruf)',
                'Aksara kanggo swara serapan Arab/asing kang ora ana ing Carakan.',
                'Kha, Dza, Fa/Va, Za, Gha. Ditandhani titik telu (cecak telu) ing ndhuwure aksara.',
                'zakat (ꦗ꦳ꦏꦠ꧀) lan fitrah (ꦥ꦳ꦶꦠꦿꦃ).'
              ],
              [
                'Aksara Murda (8 Huruf)',
                'Pengganti huruf kapital kanggo pakurmatan jeneng kutha, gelar, utawa tokoh.',
                'Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba. Cukup ditulis 1 aksara murda ing ngarep dhewe kang nduweni murda.',
                'Surabaya = ꦯꦸꦫꦧꦪ, Sidoarjo = ꦯꦶꦢꦺꦴꦲꦂꦗ.'
              ],
              [
                'Angka Jawa & Sandhangan',
                'Panulisan angka lan tandha swara utawa sigeg wanda ing Aksara Jawa.',
                'Angka (꧑, ꧒, ꧓, ...) wajib diapit Pada Pangkat (꧇ ... ꧇). Swara: wulu(i), suku(u), taling(e), pepet(e lemah), taling tarung(o). Panyigeg: wignyan(-h), layar(-r), cecak(-ng), pangkon.',
                'Tanggal 17 Agustus 1945 -> angka 17 & 1945 diapit Pada Pangkat. Akhiran "-ng" nganggo Cecak; "-r" Layar; "-h" Wignyan.'
              ],
              [
                'Wayang Ramayana & Krama Alus',
                'Wiracarita karya Empu Walmiki lan basa pakurmatan kanggo tiyang sepuh/guru.',
                'Tokoh: Kumbakarna, Gunawan Wibisana, Anoman. Falsafah: "Sura dira jayaningrat lebur dening pangastuti".',
                'Krama Alus: lunga->tindak, teka->rawuh, mangan->dhahar, ngomong->dhawuh, turu->sare, marang->dhateng.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Beda pengarang wiracarita: Ramayana ditulis oleh Empu Walmiki, sedangkan Mahabharata ditulis oleh Empu Wiyasa.',
          'Saat menyusun kalimat Basa Krama Alus untuk orang tua/guru, gunakan tindak, rawuh, dhahar, dhawuh, dan sare.'
        ],
        formulasOrRules: [
          'Sandhangan Panyigeg: Wignyan (sigeg -h) | Layar (sigeg -r) | Cecak (sigeg -ng) | Pangkon (mateni vokal akhir ukara).',
          'Swara = ora kena pasangan/sandhangan swara | Rekan = cecak telu | Angka = diapit Pada Pangkat (꧇ ... ꧇).'
        ],
        thinkingPattern: 'Cek akhiran wanda mati: "-ng" = Cecak, "-r" = Layar, "-h" = Wignyan. Tembung Arab (zakat/fitrah) = Rekan; jeneng kutha/gelar = Murda; angka = kudu diapit Pada Pangkat.',
        sources: [
          {
            title: 'BBGTK Kemendikdasmen — Aksara Jawa Lanjutan: Murda, Rekan, & Swara',
            url: 'https://galerimedia.bbgtkjateng.org/koleksi-media/aksara-jawa-lanjutan-penggunaan-aksara-murda-aksara-rekan-atau-aksara-swara'
          }
        ]
      }
    ]
  },
  informatics: {
    id: 'informatics',
    name: 'Informatika',
    shortName: 'Informatika',
    blockColor: 'bg-[#4338ca]',
    accentHex: '#4338ca',
    description: 'Bangunan Informatika, 4 Pilar Berpikir Komputasional (Tree, Graph, Boolean), Office, Blog/Vlog, Bilangan Biner, Hardware, Jaringan, & Keamanan Siber',
    materiTitle: 'Materi Inti Wajib Paham: Informatika Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Informatika SMP/MTs Kelas IX Edisi Revisi — Kemendikbudristek (SIBI) & Modul Informatika Sidoarjo',
      url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
    },
    materiSections: [
      {
        title: 'Bab 1 & Bab 2 · Bangunan Informatika & Berpikir Komputasional (4 Pilar, Tree, Graph, Boolean)',
        summary: 'Berpikir Komputasional menjadi fondasi Bangunan Informatika Kelas IX untuk memecahkan masalah kompleks secara sistematis melalui empat pilar, struktur data Tree & Graph, dan logika Boolean.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1 & 2: 4 Pilar BK, Tree vs Graph, & Logika Boolean',
            headers: ['Konsep / Topik', 'Pengertian Mudah Dipahami', 'Ciri / Komponen / Aturan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                '4 Pilar Berpikir Komputasional & Modularitas',
                'Cara berpikir logis mencari solusi masalah kompleks agar mudah dijalankan manusia/komputer.',
                '1. Dekomposisi (pecah masalah besar); 2. Pengenalan Pola (cari kemiripan); 3. Abstraksi (ambil inti, buang detail tak perlu); 4. Algoritma (langkah urut).',
                'Peta hanya tampilkan jalan utama tanpa gambar pohon = Abstraksi. Tugas berulang dipecah jadi Function/Procedure (modular). Kerja tim = Bergotong Royong & Berkebinekaan Global.'
              ],
              [
                'Struktur Data Tree (Pohon)',
                'Model data bertingkat menyerupai silsilah keluarga atau struktur folder.',
                'Bersifat hierarkis dan tidak bersiklus (acyclic); simpul paling atas = Root (akar), simpul paling ujung tanpa anak = Leaf (daun).',
                'Struktur folder komputer atau bagan organisasi OSIS adalah contoh Tree.'
              ],
              [
                'Struktur Data Graph (Graf)',
                'Model jaringan hubungan antartitik yang saling terhubung bebas.',
                'Non-hierarkis dan BOLEH memiliki siklus; terdiri atas Vertex (simpul) dan Edge (sisi penghubung yang bisa berarah & berbobot jarak/waktu).',
                'Peta rute jalan raya atau jaringan transportasi antar-kota termasuk Graph berbobot.'
              ],
              [
                'Gerbang & Logika Boolean',
                'Logika biner yang hanya bernilai TRUE (Benar = 1) atau FALSE (Salah = 0).',
                'AND = TRUE hanya jika SEMUA input TRUE; OR = TRUE jika MINIMAL SATU input TRUE; NOT = membalik nilai.',
                'Jika P = BENAR dan Q = SALAH, maka (P AND Q) OR (NOT Q) = SALAH OR BENAR = BENAR.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perbedaan utama Tree vs Graph: Tree bertingkat (hierarkis) tanpa jalan memutar/siklus, sedangkan Graph bebas terhubung (boleh bersiklus) dan sering memiliki bobot jarak.',
          'Algoritma modular (Function/Procedure) memudahkan pemeliharaan kode karena bagian berulang cukup ditulis sekali lalu dipanggil berkali-kali.'
        ],
        formulasOrRules: [
          '4 Pilar BK: Dekomposisi (pecah) -> Pengenalan Pola (kemiripan) -> Abstraksi (saring inti) -> Algoritma (urutan langkah).',
          'Boolean: AND (semua benar -> benar) | OR (minimal satu benar -> benar) | NOT (kebalikan).'
        ],
        thinkingPattern: 'Jika soal bercerita menyaring detail tak relevan agar fokus pada hal penting = Abstraksi. Jika masalah dipecah menjadi modul-modul kecil = Dekomposisi / Modularitas.',
        sources: [
          {
            title: 'Buku Informatika Kelas IX Edisi Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab 3 & Bab 4 · Integrasi Aplikasi Perkantoran, Blog/Vlog, & Analisis Data',
        summary: 'Mengintegrasikan Word dan Spreadsheet agar dokumen dinamis, mengelola konten Blog dan Vlog bebas plagiarisme, serta mengolah data mentah menjadi visualisasi grafik bermakna.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 3 & 4: Integrasi Office, Blog/Vlog, & Analisis Data',
            headers: ['Aplikasi / Konsep', 'Pengertian & Fungsi', 'Menu / Fitur / Tahap Kunci', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Integrasi Word & Excel',
                'Menghubungkan data angka/grafik Spreadsheet ke dalam dokumen pengolah kata.',
                'Paste Special -> Link (Object Linking) agar grafik otomatis terbarui saat sumber Excel diubah; Mail Merge untuk surat/sertifikat massal.',
                'Berkas .csv menyimpan data tabel teks dengan pemisah tanda koma (comma-separated).'
              ],
              [
                'Rumus & Logika Spreadsheet',
                'Fungsi perhitungan otomatis dan pengambilan keputusan pada tabel Excel.',
                '=AVERAGE(...) rata-rata; =SUM(...) jumlah; =MAX/MIN; =IF(kondisi; "Benar"; "Salah") untuk uji syarat.',
                '=AVERAGE(B2:B20) cari nilai rata-rata kelas; =IF(C2>=75;"Tuntas";"Remedial") cek kelulusan KKM.'
              ],
              [
                'Pengelolaan Blog & Vlog',
                'Media publikasi artikel web (Blog) dan cerita video digital (Vlog).',
                'Blog: artikel berkala -> menu Posts; halaman tetap (Profil/Kontak) -> menu Pages. Vlog: tahap Praproduksi (ide, naskah, storyboard).',
                'Musik latar Vlog wajib berlisensi Creative Commons (bebas royalti/izin resmi) agar aman hak cipta.'
              ],
              [
                'Data vs Informasi & Grafik',
                'Mengubah fakta mentah (Data) menjadi hasil olahan bermakna (Informasi).',
                'Langkah awal analisis: menentukan kriteria/tujuan. Persentase bagian dari total 100% memakai Pie Chart (Diagram Lingkaran).',
                'Daftar harga 15 barang mentah = Data; grafik perbandingan penentu keputusan = Informasi.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Agar data tabel/grafik dari Excel yang ditempel ke Word otomatis ikut berubah saat file Excel diperbarui, pilih Paste Special -> Link (bukan Copy-Paste biasa).',
          'Menu Posts pada blog menampilkan artikel berurutan dari terbaru ke terlama, sedangkan Pages bersifat statis untuk informasi tetap seperti halaman Kontak.'
        ],
        formulasOrRules: [
          'Integrasi Dinamis: Paste Special -> Link | Surat Massal: Mail Merge | File Teks Koma: .csv.',
          'Rumus Wajib: =AVERAGE(range) | =IF(C2>=75;"Tuntas";"Remedial") | Persentase 100% = Pie Chart.'
        ],
        thinkingPattern: 'Pilih grafik sesuai tujuan: tren waktu = Line Chart; perbandingan kategori = Bar/Column Chart; proporsi persentase dari 100% = Pie Chart.',
        sources: [
          {
            title: 'Katalog Informatika Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab 5, 6, & 8 · Sistem Bilangan Biner, Perangkat Komputer, Jaringan, & Keamanan Siber',
        summary: 'Membahas konversi sistem bilangan biner komputer, fungsi memori RAM vs ROM, jenis jaringan LAN-MAN-WAN beserta IP Address, perawatan perangkat, enkripsi, dan keamanan siber.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 5, 6, & 8: Biner, Memori, Jaringan, & Keamanan Siber',
            headers: ['Materi / Konsep', 'Pengertian Mudah Dipahami', 'Ciri / Rumus / Perbedaan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Bilangan Biner (Basis 2)',
                'Sistem bilangan komputer yang hanya terdiri dari dua angka: 0 dan 1.',
                'Biner -> Desimal: kalikan tiap digit dari kanan dengan 2^0, 2^1, 2^2, 2^3, 2^4 (1-2-4-8-16). Desimal -> Biner: bagi 2 berulang ambil sisa dari bawah.',
                '10110(biner) = 16 + 0 + 4 + 2 + 0 = 22(desimal). Sebaliknya 13(desimal) = 1101(biner).'
              ],
              [
                'CPU, RAM, ROM, & Perawatan',
                'Komponen pemroses utama, penyimpanan sementara, dan memori permanen sistem.',
                'CPU = otak pemroses; RAM = volatile (data hilang saat listrik padam); ROM = non-volatile (permanen simpan firmware BIOS); SSD/HDD = simpan data.',
                'Perawatan aman: jauhkan cairan/makanan, matikan via Shut Down, klik Safely Remove sebelum cabut flashdisk.'
              ],
              [
                'Jaringan (LAN, MAN, WAN) & IP',
                'Cakupan koneksi antarperangkat komputer berdasarkan luas wilayah.',
                'LAN = 1 gedung/lab sekolah; MAN = antarkota/provinsi; WAN = antarnegara/benua (internet). Tiap perangkat memakai alamat IP Address.',
                'Koneksi antarkantor cabang kota berdekatan memakai MAN; identitas numerik unik komputer = IP Address.'
              ],
              [
                'Keamanan Siber, Enkripsi, & 2FA',
                'Perlindungan data pribadi, akun, dan jejak digital dari kejahatan daring.',
                'Jejak digital bersifat permanen; Phishing = jebakan tautan palsu pencuri NIK/OTP; Cyberbullying = perundungan daring; Caesar Cipher = enkripsi geser huruf.',
                'Aktifkan 2FA (Two-Factor Authentication) sebagai lapis pengaman kedua jika password bocor.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perbedaan RAM dan ROM: RAM bersifat sementara (volatile) untuk menjalankan aplikasi aktif, sedangkan ROM bersifat permanen (non-volatile) menyimpan instruksi awal booting (BIOS).',
          'Enkripsi mengubah teks asli (plaintext) menjadi teks sandi (ciphertext) agar informasi rahasia tidak terbaca pihak tak berwenang.'
        ],
        formulasOrRules: [
          'Bobot Biner 5 Bit (kiri -> kanan): 16 - 8 - 4 - 2 - 1 | Contoh: 10110 = 16 + 4 + 2 = 22.',
          'RAM = Sementara (Volatile) | ROM = Permanen (Non-Volatile BIOS) | Jaringan: LAN < MAN < WAN.'
        ],
        thinkingPattern: 'Konversi biner super cepat: tulis bobot 16-8-4-2-1 di atas digit biner, lalu jumlahkan angka bobot yang berada tepat di atas digit "1" saja!',
        sources: [
          {
            title: 'Kompas Skola — 4 Sistem Bilangan Komputer (Desimal, Biner, Oktal, Heksadesimal)',
            url: 'https://www.kompas.com/skola/read/2023/02/24/163000669/4-bilangan-komputer--desimal-biner-oktal-dan-heksadesimal?page=all'
          },
          {
            title: 'Badan Siber dan Sandi Negara (BSSN) — Literasi Keamanan Siber',
            url: 'https://bssn.go.id'
          }
        ]
      }
    ]
  },
  ips: {
    id: 'ips',
    name: 'Ilmu Pengetahuan Sosial (IPS)',
    shortName: 'IPS',
    blockColor: 'bg-[#d97706]',
    accentHex: '#d97706',
    description: 'Tema 1 Perubahan Sosial, Modernisasi, Globalisasi & Kearifan Lokal; Tema 2 Sejarah Uang, Bank/LKBB, & Ekonomi Digital',
    materiTitle: 'Materi Inti Wajib Paham: IPS Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa IPS SMP/MTs Kelas IX Edisi Revisi PDF — Kemendikbudristek & Modul MGMP IPS Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_IX_Rev_.pdf'
    },
    materiSections: [
      {
        title: 'Tema 1 · Manusia dan Perubahan (Perubahan Sosial, Modernisasi, Globalisasi, & Kearifan Lokal)',
        summary: 'Perubahan sosial adalah perubahan pada lembaga kemasyarakatan yang memengaruhi sistem nilai, sikap, dan pola perilaku manusia, termasuk pengaruh modernisasi, globalisasi, serta pelestarian kearifan lokal.',
        tables: [
          {
            title: 'Tabel Materi Inti Tema 1: Bentuk Perubahan Sosial, Faktor, Budaya, & Kearifan Lokal',
            headers: ['Konsep / Topik', 'Pengertian Mudah Dipahami', 'Ciri / Pembagian / Faktor', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Bentuk Perubahan: Waktu & Pengaruh',
                'Pengelompokan perubahan sosial berdasarkan kecepatan dan dampaknya.',
                'Evolusi = lambat bertahap tanpa gejolak; Revolusi = cepat mendasar tatanan pokok. Kecil = tak ubah struktur; Besar = ubah sistem kerja.',
                'Evolusi: berburu ke bertani. Revolusi: Revolusi Industri. Kecil: model rambut. Besar: industrialisasi desa.'
              ],
              [
                'Planned vs Unplanned Change',
                'Perubahan sosial berdasarkan ada tidaknya rencana dari agen perubahan.',
                'Planned Change = direncanakan pemerintah/agen perubahan; Unplanned Change = terjadi mendadak di luar kendali manusia.',
                'Planned: pembangunan jalan tol, wajib belajar. Unplanned: gempa bumi, pandemi, banjir bandang.'
              ],
              [
                'Faktor Penyebab & Penghambat',
                'Hal dari dalam atau luar masyarakat yang memicu maupun menghalangi perubahan.',
                'Internal: jumlah penduduk, penemuan baru, konflik sosial, pemberontakan. Eksternal: alam, perang, budaya asing. Penghambat: sikap tradisional kaku & prasangka buruk.',
                'Ledakan penduduk desa & konflik warga = faktor internal; ketakutan tradisi rusak = penghambat.'
              ],
              [
                'Discovery, Invention, & Akulturasi',
                'Proses penemuan inovasi dan perpaduan budaya antar-masyarakat.',
                'Discovery = penemuan baru awal; Invention = penemuan sudah diakui & dipakai massal. Akulturasi = paduan budaya tanpa hilangkan jati diri asli.',
                'Masjid Menara Kudus (perpaduan Islam-Hindu tanpa hilang unsur asli) adalah contoh Akulturasi.'
              ],
              [
                'Cultural Shock & Cultural Lag',
                'Ketidaksiapan mental dan ketimpangan budaya akibat masuknya teknologi/budaya baru.',
                'Cultural Shock = bingung/kaget menghadapi budaya baru asing; Cultural Lag = perilaku/aturan sosial tertinggal dari kemajuan teknologi.',
                'Sudah ada motor/lampu merah canggih tapi warga tetap menerobos trotoar = Cultural Lag.'
              ],
              [
                'Modernisasi, Globalisasi, & Kearifan Lokal',
                'Transformasi masyarakat berdasar IPTEK (modernisasi) dan terhubung mendunia (globalisasi).',
                'Ciri manusia modern (Alex Inkeles): terbuka hal baru, orientasi masa depan, hargai waktu. Dampak negatif: Westernisasi, Konsumerisme, Hedonisme, Demoralisasi.',
                'Pelestarian Nyadran nelayan Sidoarjo: Culture Experience (terjun praktik) & Culture Knowledge (belajar informasinya).'
              ]
            ]
          }
        ],
        keyPoints: [
          'Westernisasi adalah meniru gaya hidup Barat secara buta tanpa menyaring, sedangkan Modernisasi mengutamakan IPTEK, rasionalitas, dan kedisiplinan tanpa melepas jati diri bangsa.',
          'Pelajar menjaga kearifan lokal melalui dua cara: mempraktikkan langsung (Culture Experience) dan mempelajari sejarah/maknanya (Culture Knowledge).'
        ],
        formulasOrRules: [
          'Urutan Penemuan: Discovery (awal ditemukan) -> Invention (diakui dan diterapkan masyarakat luas).',
          'Cultural Shock = kaget budaya baru | Cultural Lag = kesadaran/aturan tertinggal dari kemajuan alat teknologi.'
        ],
        thinkingPattern: 'Bedakan istilah globalisasi: meniru gaya Barat mentah-mentah = Westernisasi; belanja berlebih tak perlu = Konsumerisme; kejar kesenangan semata = Hedonisme; perilaku tertinggal dari alat modern = Cultural Lag.',
        sources: [
          {
            title: 'Buku Siswa IPS Kelas IX Edisi Revisi PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_IX_Rev_.pdf'
          },
          {
            title: 'Kompas Skola — Perubahan Sosial: Arti, Bentuk, dan Faktornya',
            url: 'https://www.kompas.com/skola/read/2020/03/05/140000869/perubahan-sosial-arti-dan-bentuknya?page=all'
          }
        ]
      },
      {
        title: 'Tema 2 · Perkembangan Ekonomi Digital (Uang, Bank/LKBB, Masyarakat Jaringan, & Literasi Finansial)',
        summary: 'Mengulas sejarah dan fungsi uang, jenis uang (kartal, giral, elektronik), peran Bank Indonesia-Bank Umum-BPR-LKBB, masyarakat jaringan (Network Society), dan pengelolaan keuangan bijak.',
        tables: [
          {
            title: 'Tabel Materi Inti Tema 2: Uang, Bank/LKBB, Masyarakat Jaringan, & Literasi Finansial',
            headers: ['Materi / Lembaga', 'Pengertian Mudah Dipahami', 'Ciri / Fungsi / Aturan Kunci', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Sejarah, Syarat, & Fungsi Uang',
                'Alat pembayaran sah pengganti sistem tukar-menukar barang (barter).',
                'Barter sulit karena syarat double coincidence of wants. Syarat Divisibility = mudah dibagi pecahan kecil. Fungsi asli: Alat Tukar & Satuan Hitung; turunan: penyimpan nilai.',
                'Label harga Rp15.000 di toko menunjukkan fungsi uang sebagai Satuan Hitung.'
              ],
              [
                'Jenis Uang (Kartal, Giral, Elektronik)',
                'Pengelompokan uang berdasarkan wujud fisik dan penerbitnya.',
                'Kartal = kertas & logam sah dari Bank Indonesia; Giral = simpanan bank ditarik via cek/bilyet giro; Elektronik = saldo aplikasi/QRIS/kartu tol.',
                'Pembayaran harian tunai di warung memakai Uang Kartal; transaksi cek perusahaan memakai Uang Giral.'
              ],
              [
                'Bank Sentral (BI), Bank Umum, & BPR',
                'Lembaga perbankan dengan wewenang kebijakan moneter vs layanan masyarakat.',
                'Bank Indonesia (BI) = Bank Sentral jaga stabilitas rupiah & sistem bayar; Bank Umum = layani giro, tabungan, transfer lengkap; BPR = tabungan/kredit kecil TANPA layanan giro.',
                'Perbedaan utama Bank Umum vs BPR: BPR tidak ikut menyelenggarakan jasa lalu lintas pembayaran giro.'
              ],
              [
                'Lembaga Keuangan Bukan Bank (LKBB)',
                'Lembaga penghimpun/penyalur dana non-bank yang diawasi OJK.',
                'Pegadaian = pinjaman jaminan barang bergerak/emas; Asuransi = bayar premi alihkan risiko; Dana Pensiun = jaminan hari tua; Pasar Modal = saham/obligasi.',
                'Pinjaman cepat berjaminan emas perhiasan atau BPKB merupakan layanan Pegadaian.'
              ],
              [
                'Masyarakat Jaringan & Prinsip REP',
                'Masyarakat modern yang terhubung internet lintas batas (Manuel Castells).',
                'Meninggalkan jejak digital permanen. Prinsip REP: Respect (saling hormat), Educate (literasi cek hoaks), Protect (lindungi NIK, sandi, OTP).',
                'Menjaga kerahasiaan kode OTP dan password akun dompet digital menerapkan prinsip Protect.'
              ],
              [
                'E-Commerce, Fintech, 50-30-20, & 2L',
                'Aktivitas dagang-bayar digital serta pengelolaan anggaran pribadi pelajar.',
                'E-Commerce = jual beli lokapasar; Fintech = QRIS/e-wallet; cegah impulsive buying; Anggaran 50-30-20; Cek investasi 2L (Legal & Logis).',
                'Anggaran 50% kebutuhan pokok, 30% keinginan, 20% tabungan/dana darurat/investasi.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Prinsip 2L dari OJK mencegah penipuan investasi bodong: Legal (berizin resmi OJK/BI) dan Logis (imbal hasil masuk akal).',
          'Fintech pembayaran nontunai memudahkan transaksi cepat, tetapi tetap memerlukan kontrol diri agar tidak memicu perilaku konsumtif (impulsive buying).'
        ],
        formulasOrRules: [
          'Anggaran 50-30-20: 50% Kebutuhan Pokok | 30% Keinginan | 20% Tabungan, Dana Darurat, & Investasi.',
          'Prinsip REP Netizen: Respect (hormat) - Educate (cek fakta/literasi) - Protect (lindungi data/OTP).'
        ],
        thinkingPattern: 'Pilah lembaga cepat: atur rupiah & moneter = Bank Indonesia; ada jasa giro = Bank Umum; kredit rakyat tanpa giro = BPR; gadai barang = Pegadaian; bayar premi risiko = Asuransi.',
        sources: [
          {
            title: 'Kompas Skola — Perbedaan Bank Sentral, Bank Umum, dan BPR',
            url: 'https://www.kompas.com/skola/read/2025/05/07/220000069/perbedaan-bank-sentral-bank-umum-dan-bpr'
          },
          {
            title: 'Ruangguru — Literasi Finansial: Pengertian, Manfaat, & Penerapan',
            url: 'https://www.ruangguru.com/blog/literasi-finansial'
          }
        ]
      }
    ]
  },
  pai: {
    id: 'pai',
    name: 'Pendidikan Agama Islam (PAI)',
    shortName: 'PAI & BP',
    blockColor: 'bg-[#15803d]',
    accentHex: '#15803d',
    description: 'Bab 1 Ilmu & Waqaf, Bab 2 Iman Hari Akhir, Bab 3 Adab Pergaulan, Bab 4 Sembelih-Akikah-Kurban, Bab 5 Daulah Usmani',
    materiTitle: 'Materi Inti Wajib Paham: PAI & Budi Pekerti Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa PAI dan Budi Pekerti SMP/MTs Kelas IX — Kemendikbudristek (SIBI) & Modul MGMP PAI Sidoarjo',
      url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-smpmts-kelas-ix'
    },
    materiSections: [
      {
        title: 'Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu & Tajwid Waqaf',
        summary: 'Islam memuliakan orang beriman dan berilmu dengan mengangkat derajatnya. Bab ini merinci dalil kewajiban belajar, adab penuntut ilmu, ilmuwan muslim, serta 6 tanda waqaf Al-Qur\'an.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1: Dalil Ilmu, Adab Pelajar, & 6 Tanda Waqaf Al-Qur\'an',
            headers: ['Topik / Tanda Waqaf', 'Pengertian & Dalil', 'Hukum / Cara Membaca', 'Contoh & Catatan SAS'],
            rows: [
              [
                'Keutamaan Ilmu & Ulul Albab',
                'Q.S. Al-Mujadilah [58]: 11 (angkat derajat orang beriman & berilmu); Q.S. Az-Zumar [39]: 9 (Ulul Albab).',
                'H.R. Ibnu Abdil Barri: menuntut ilmu hukumnya Fardu Ain bagi setiap muslim dan muslimah.',
                'Ulul Albab = orang berakal sehat, jernih berpikir, dan mengambil pelajaran. Al-Khawarizmi = penemu aljabar & algoritma.'
              ],
              [
                'Waqaf Lazim (مـ) & Al-Waqfu Aula (قلى)',
                'Tanda berhenti utama pada akhir atau tengah ayat Al-Qur\'an.',
                'Waqaf Lazim (مـ) = WAJIB berhenti. Al-Waqfu Aula (قلى) = lebih utama berhenti.',
                'Huruf Mim kecil (مـ) menandakan makna ayat sudah sempurna sehingga wajib berhenti agar tidak salah arti.'
              ],
              [
                'Al-Waslu Aula (صلى) & Waqaf Jaiz (ج)',
                'Tanda waqaf yang membolehkan menyambung bacaan ayat.',
                'Al-Waslu Aula (صلى) = lebih utama dilanjut (washal). Waqaf Jaiz (ج) = boleh berhenti atau lanjut.',
                'Shad-Lam-Ya (صلى) berasal dari kata al-washlu yang berarti menyambung bacaan.'
              ],
              [
                'Laa Washal (لا) & Mu\'anaqah (∴ ... ∴)',
                'Tanda larangan berhenti dan tanda titik tiga ganda yang berpasangan.',
                'Laa Washal (لا) = DILARANG berhenti (wajib disambung) di tengah ayat. Mu\'anaqah (∴ ... ∴) = berhenti di SALAH SATU tanda titik tiga saja.',
                'Jika berhenti di tanda titik tiga pertama Mu\'anaqah, maka pada titik tiga kedua wajib diteruskan.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Adab penuntut ilmu meliputi ikhlas niat karena Allah Swt., menghormati guru, bersikap rendah hati (tawadu\'), serta mengamalkan dan mengajarkan ilmu.',
          'Al-Khawarizmi berkarya di Baitul Hikmah Baghdad dan menulis kitab Al-Jabr wal Muqabalah.'
        ],
        formulasOrRules: [
          'Waqaf Lazim (مـ) = Wajib berhenti | Laa Washal (لا) = Dilarang berhenti | Mu\'anaqah (∴ ... ∴) = Berhenti di salah satu.',
          'Al-Waslu Aula (صلى) = Utama lanjut | Al-Waqfu Aula (قلى) = Utama berhenti | Waqaf Jaiz (ج) = Boleh berhenti/lanjut.'
        ],
        thinkingPattern: 'Ingat singkatan huruf Arab waqaf: Mim (مـ) = Lazim wajib berhenti; La (لا) = Larangan berhenti; Shad-Lam-Ya (صلى) = Washal (lanjut); Qaf-Lam-Ya (قلى) = Waqaf (berhenti).',
        sources: [
          {
            title: 'Buku PAI & Budi Pekerti Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Qur\'an Kemenag RI — Q.S. Al-Mujadilah: 11 & Az-Zumar: 9',
            url: 'https://quran.kemenag.go.id'
          }
        ]
      },
      {
        title: 'Bab 2 & Bab 3 · Meyakini Hari Akhir & Adab Pergaulan Islami',
        summary: 'Iman kepada Hari Akhir (Rukun Iman ke-5) menumbuhkan tanggung jawab moral atas setiap amal, dipadukan dengan etika pergaulan Islami, tabayyun berita, dan menjauhi khalwat.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 2 & 3: Kiamat, Tahapan Akhirat, & Adab Pergaulan Islami',
            headers: ['Materi / Konsep', 'Pengertian & Dalil', 'Ciri / Urutan / Ketentuan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Kiamat Sugra vs Kubra',
                'Berakhirnya kehidupan sebagian makhluk (Sugra) vs hancurnya seluruh alam semesta (Kubra, Q.S. Al-Qari\'ah).',
                'Sugra: kematian, gempa/bencana. Kubra: didahului matahari terbit dari barat, Dajjal, Ya\'juj Ma\'juj, Nabi Isa a.s. Q.S. Al-A\'raf: 187 -> waktu hanya diketahui Allah.',
                'Astronomi memprediksi bahan bakar hidrogen matahari habis ~6,5 miliar tahun lagi.'
              ],
              [
                '6 Tahapan Hari Akhir',
                'Perjalanan ruh dan manusia sejak meninggal hingga mendapat balasan amal.',
                '1. Alam Barzakh (kubur); 2. Yaumul Ba\'ats (dibangkitkan); 3. Yaumul Mahsyar (dikumpulkan); 4. Yaumul Hisab (dihitung); 5. Yaumul Mizan (ditimbang); 6. Yaumul Jaza\' (balasan).',
                'Hari penimbangan amal baik dan buruk = Yaumul Mizan; dikumpulkan di padang luas = Mahsyar.'
              ],
              [
                'Tabayyun & Etika Bermedsos',
                'Klarifikasi kebenaran berita sebelum meneruskannya (Q.S. Al-Hujurat [49]: 6).',
                'Cek sumber asli, tidak menyebar fitnah/ghibah, menggunakan kata-kata santun di ruang digital.',
                'Menahan diri tidak meneruskan kabar mencurigakan sebelum memastikan faktanya = Tabayyun.'
              ],
              [
                'Adab Pergaulan & Khalwat',
                'Tata krama bersikap dengan sebaya, orang tua, yang lebih muda, serta lawan jenis.',
                'Sebaya: jaga privasi & empati; Orang tua: tutur lembut & hormat; Lebih muda: kasih sayang & teladan; Jauhi Khalwat (berdua tanpa mahram di tempat sepi).',
                'Khalwat dilarang karena dapat membuka pintu fitnah dan kemaksiatan.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Urutan 6 fase akhirat wajib hafal berurutan: Barzakh -> Ba\'ats -> Mahsyar -> Hisab -> Mizan -> Jaza\'.',
          'Iman kepada Hari Akhir merupakan Rukun Iman ke-5 yang mendorong manusia berbuat kebajikan dan menjauhi kezaliman.'
        ],
        formulasOrRules: [
          'Tahapan Akhirat: Barzakh (kubur) -> Ba\'ats (bangkit) -> Mahsyar (kumpul) -> Hisab (hitung) -> Mizan (timbang) -> Jaza\' (balas).',
          'Tabayyun (Q.S. Al-Hujurat: 6) = Cek kebenaran berita | Khalwat = Berdua non-mahram di tempat sepi.'
        ],
        thinkingPattern: 'Hafalkan kata kunci istilah akhirat: Ba\'ats = bangkit; Mahsyar = kumpul; Hisab = hitung; Mizan = timbang; Jaza\' = balas surga/neraka.',
        sources: [
          {
            title: 'Qur\'an Kemenag RI — Q.S. Al-A\'raf: 187, Al-Qari\'ah, & Al-Hujurat: 6',
            url: 'https://quran.kemenag.go.id'
          }
        ]
      },
      {
        title: 'Bab 4 · Penyembelihan Hewan, Ibadah Akikah, & Ibadah Kurban',
        summary: 'Memahami rukun dan syarat penyembelihan hewan sesuai syariat Islam agar halal dikonsumsi, beserta ketentuan pelaksanaan akikah kelahiran anak dan kurban Iduladha.',
        tables: [
          {
            title: 'Tabel Perbandingan Bab 4: Penyembelihan Hewan, Ibadah Akikah, & Ibadah Kurban',
            headers: ['Aspek Ibadah', 'Pengertian & Dasar Hukum', 'Syarat, Waktu, & Jumlah Hewan', 'Cara Pelaksanaan & Pembagian'],
            rows: [
              [
                'Penyembelihan Hewan',
                'Mematikan hewan halal secara syariat agar dagingnya halal dikonsumsi.',
                'Penyembelih: muslim berakal; Alat: tajam & HARAM dari tulang, kuku, atau gigi; Hewan: halal & hidup.',
                'Baca Basmalah, salawat, takbir; wajib memutus 3 saluran: napas (hulqum), makan (mari\'), dan dua urat nadi (wadajain).'
              ],
              [
                'Ibadah Akikah',
                'Penyembelihan hewan sebagai ungkapan syukur atas kelahiran seorang anak.',
                'Waktu paling utama: hari ke-7 kelahiran (H.R. Ibnu Majah). Putra = 2 kambing; Putri = 1 kambing.',
                'Anak kembar 1 putra + 1 putri = 3 kambing. Daging disunahkan dibagikan dalam keadaan MATANG.'
              ],
              [
                'Ibadah Kurban',
                'Ibadah sunah muakad menyembelih hewan pada Hari Raya Iduladha (Q.S. Al-Kautsar: 1-3).',
                'Waktu: 10 Zulhijah (usai salat Id) s.d. 13 Zulhijah (hari Tasyrik). 1 kambing = 1 orang; 1 sapi/kerbau = maks. 7 orang.',
                'Daging dibagikan MENTAH: 1/3 shohibul kurban & keluarga, 1/3 tetangga/kerabat, 1/3 fakir miskin.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perbedaan utama cara pembagian daging: daging Akikah disunahkan dimasak dahulu (matang), sedangkan daging Kurban dibagikan dalam keadaan mentah.',
          'Alat berbahan tulang, kuku, dan gigi haram dipakai menyembelih karena menyiksa hewan.'
        ],
        formulasOrRules: [
          'Akikah: Hari ke-7 | Putra = 2 kambing, Putri = 1 kambing | Dibagikan MATANG.',
          'Kurban: 10-13 Zulhijah | 1 Sapi maks. 7 orang | Dibagikan MENTAH (1/3 keluarga, 1/3 tetangga, 1/3 fakir miskin).'
        ],
        thinkingPattern: 'Ingat pasangan cepat: Akikah -> hari ke-7 & dimasak MATANG; Kurban -> 10-13 Zulhijah, 1 sapi untuk 7 orang, & dibagikan MENTAH (1/3 bagian).',
        sources: [
          {
            title: 'Kompas Skola — Materi PAI Kelas 9: Penyembelihan, Akikah, & Kurban',
            url: 'https://www.kompas.com/skola/read/2026/11/03/200000669/kunci-jawaban-pai-kelas-9-halaman-110--penyembelihan-hewan-akikah-dan?page=all'
          }
        ]
      },
      {
        title: 'Bab 5 · Mengapresiasi Peradaban Daulah Usmani (Turki Usmani)',
        summary: 'Daulah Usmani adalah kekhalifahan Islam besar yang berdiri sekitar 1299 M di Anatolia dan mencapai kejayaan gemilang di bidang militer, hukum, serta arsitektur Islam sebelum melemah.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 5: Tokoh, Masa Kejayaan, & Faktor Kemunduran Daulah Usmani',
            headers: ['Tokoh / Periode', 'Tahun / Gelar Kunci', 'Peran & Prestasi Utama', 'Warisan & Ibrah Pelajar'],
            rows: [
              [
                'Usman I (Pendiri Daulah)',
                'Sekitar 1299 M (Usman bin Ertugrul)',
                'Mendirikan Daulah Usmani di wilayah Anatolia (Turki) dan menyatukan kabilah-kabilah Turki.',
                'Keteguhan membangun pemerintahan yang adil dan disiplin dari wilayah kecil menjadi kekuatan besar.'
              ],
              [
                'Sultan Muhammad II',
                'Bergelar Al-Fatih (29 Mei 1453 M)',
                'Menaklukkan Konstantinopel pada usia 21 tahun, menjadikannya ibu kota (Istanbul), dan mengubah Hagia Sophia menjadi masjid.',
                'Meneladani keberanian, strategi ilmu, dan penguasaan teknologi pertahanan sejak usia muda.'
              ],
              [
                'Sultan Sulaiman I',
                'Al-Qanuni / The Magnificent (1520-1566 M)',
                'Membawa Daulah Usmani ke puncak keemasan militer, diplomasi, serta menyusun kitab undang-undang Qanun Usmani.',
                'Ketertiban hukum dan tata kelola birokrasi yang kuat menjadi fondasi kemakmuran negara.'
              ],
              [
                'Mimar Sinan (Arsitek Agung)',
                'Kepala Arsitek Kekhalifahan',
                'Merancang ratusan bangunan indah termasuk mahakarya Masjid Agung Suleymaniye (Istanbul) dan Masjid Selimiye (Edirne).',
                'Ketinggian estetika arsitektur kubah dan menara Islam yang menginspirasi dunia.'
              ],
              [
                'Faktor Kemunduran Usmani',
                'Abad 18-20 ("The Sick Man of Europe")',
                'Krisis kepemimpinan sultan, korupsi birokrasi, konflik internal pasukan Janissari, serta ketertinggalan IPTEK dari Eropa.',
                'Ibrah: umat Islam wajib terus menguasai sains-teknologi modern, menjaga persatuan, dan menjauhi korupsi.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Penaklukan Konstantinopel tahun 1453 M oleh Sultan Muhammad Al-Fatih menjadi salah satu titik balik penting sejarah peradaban Islam.',
          'Kemajuan budaya Usmani tampak pada perpaduan seni kaligrafi, keramik Iznik, dan arsitektur masjid karya Mimar Sinan.'
        ],
        formulasOrRules: [
          'Urutan Tokoh: Usman I (Pendiri 1299) -> Muhammad Al-Fatih (Konstantinopel 1453) -> Sulaiman Al-Qanuni (Puncak Hukum 1520-1566) -> Mimar Sinan (Arsitek).'
        ],
        thinkingPattern: 'Pasangkan cepat kata kunci tokoh Usmani: "Pendiri 1299" = Usman I; "Konstantinopel 1453" = Al-Fatih; "Kitab Qanun/Puncak Keemasan" = Sulaiman I; "Arsitek Suleymaniye" = Mimar Sinan.',
        sources: [
          {
            title: 'Kompas Skola — Sejarah Berdirinya Daulah Turki Usmani',
            url: 'https://www.kompas.com/skola/read/2020/02/14/160000569/sejarah-berdirinya-turki-usmani?page=all'
          },
          {
            title: 'Kompas Skola — Sejarah Penaklukan Konstantinopel 1453 oleh Al-Fatih',
            url: 'https://www.kompas.com/skola/read/2020/11/24/163320569/sejarah-penaklukan-konstantinopel-1453'
          }
        ]
      }
    ]
  },
  pjok: {
    id: 'pjok',
    name: 'PJOK',
    shortName: 'PJOK',
    blockColor: 'bg-[#b91c1c]',
    accentHex: '#b91c1c',
    description: 'Unit 1 Permainan Invasi, Unit 2 Net, Unit 3 Lapangan, Unit 4 Beladiri, & Kebugaran Jasmani',
    materiTitle: 'Materi Inti Wajib Paham: PJOK Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa PJOK SMP/MTs Kelas IX PDF — Kemendikbudristek & Modul Ajar PJOK Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Unit 1 & Unit 2 · Permainan Invasi (Sepak Bola, Basket, Bola Tangan) & Permainan Net',
        summary: 'Permainan invasi melatih strategi menerobos wilayah pertahanan lawan untuk mencetak poin, sedangkan permainan net mempertandingkan ketangkasan memukul bola melewati jaring pemisah.',
        tables: [
          {
            title: 'Tabel Materi Inti Unit 1 & 2: Teknik & Peraturan Permainan Invasi dan Net',
            headers: ['Cabang Olahraga', 'Pengertian & Jumlah Pemain', 'Teknik Dasar & Aturan Resmi', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Sepak Bola (Invasi)',
                'Permainan bola besar beregu menerobos pertahanan gawang lawan (11 pemain/regu).',
                'Umpan datar pendek akurat = kaki bagian dalam. Lemparan ke dalam (throw-in) = 2 kaki menapak tanah & bola dilempar 2 tangan dari belakang atas kepala.',
                'Jika salah satu kaki terangkat saat throw-in, wasit memberi lemparan ulang kepada tim lawan.'
              ],
              [
                'Bola Basket (Invasi)',
                'Olahraga bola besar memasukkan bola ke keranjang/ring lawan (5 pemain/regu).',
                'Pivot = berputar bertumpu pada satu kaki poros untuk melindungi bola. Lay-up shoot = melangkah 2 kali lalu melompat melempar dekat ring.',
                'Dribbling hanya boleh memakai satu tangan bergantian, tidak boleh memukul bola dengan kepalan tinju.'
              ],
              [
                'Bola Tangan / Handball',
                'Permainan invasi memindahkan dan menembakkan bola memakai tangan ke gawang (7 pemain/regu).',
                'Aturan gerak membawa bola: pemain maksimal melangkah 3 langkah sambil memegang bola sebelum mengoper, memantulkan, atau menembak.',
                'Melebihi 3 langkah tanpa memantulkan bola dinyatakan pelanggaran walking/steps.'
              ],
              [
                'Bola Voli (Permainan Net)',
                'Olahraga net tanpa kontak fisik dengan batas 25 poin reli per set ke-1 s.d. ke-4 (6 pemain/regu).',
                'Urutan Smash = Awalan -> Tolakan -> Pukulan Melayang -> Mendarat. Blocking = membendung bola serangan lawan tepat di atas net.',
                'Passing bawah untuk menerima bola rendah/servis; passing atas untuk mengumpan bola ke smasher.'
              ],
              [
                'Bulu Tangkis & Tenis Meja',
                'Permainan raket/bet melewati net secara tunggal maupun ganda.',
                'Bulu tangkis: Forehand grip (jabatan tangan), Lob (lambung jauh ke belakang). Tenis meja (ITTF): servis sah melambung vertikal min. 16 cm; Chop = iris bertahan backspin.',
                'Pukulan backspin datar yang menukik di tenis meja dihasilkan oleh gerakan menebas dari atas ke bawah.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Ciri khas Permainan Invasi adalah adanya perebutan penguasaan bola di satu lapangan yang sama tanpa jaring pemisah.',
          'Pada permainan Bola Voli, set penentuan ke-5 menggunakan target 15 poin, sedangkan set ke-1 sampai ke-4 menggunakan 25 poin reli.'
        ],
        formulasOrRules: [
          'Handball = maksimal 3 langkah pegang bola | Throw-in Sepak Bola = 2 kaki menapak tanah + lempar 2 tangan atas kepala.',
          'Smash Voli = Awalan -> Tolakan -> Pukulan Melayang -> Mendarat | Servis Tenis Meja = lambung vertikal minimal 16 cm.'
        ],
        thinkingPattern: 'Invasi = tembus area lawan (Pivot basket, maks 3 langkah handball); Net = dipisahkan jaring (Smash/Block voli, Lob/Forehand grip bulu tangkis, Chop & lambung 16 cm tenis meja).',
        sources: [
          {
            title: 'Buku Siswa PJOK Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
          }
        ]
      },
      {
        title: 'Unit 3, Unit 4, & Kebugaran Jasmani · Lapangan, Beladiri, & Komponen Kebugaran',
        summary: 'Membahas teknik melempar-menangkap permainan lapangan (kasti, bola bakar, rounders), tiga seni beladiri resmi nasional-internasional, serta pengukuran komponen kebugaran jasmani.',
        tables: [
          {
            title: 'Tabel Materi Inti Unit 3, 4, & Kebugaran: Lapangan, Beladiri, & Tes Fisik',
            headers: ['Materi / Cabang', 'Pengertian & Induk Organisasi', 'Teknik Dasar & Aturan', 'Contoh & Kata Kunci SAS'],
            rows: [
              [
                'Permainan Lapangan (Kasti, Bola Bakar, Rounders)',
                'Olahraga bola kecil memukul bola lalu berlari menyentuh tiang hinggap/base.',
                'Lemparan jauh = ayunan atas melambung. Bola Bakar: home run = 2 poin. Kasti: mematikan dengan melempar ke tubuh (bukan kepala). Rounders: 1 babak = 1 Inning; sentuh pelari = Mengetik (tik).',
                'Melempar bola ke arah kepala pelari kasti melanggar aturan sportivitas dan keselamatan.'
              ],
              [
                'Pencak Silat (IPSI)',
                'Seni beladiri warisan budaya asli Indonesia di bawah induk IPSI.',
                'Elakan = menghindar serangan lawan tanpa kontak fisik memindahkan sasaran; Tendangan Sabit = lintasan melengkung memakai punggung kaki.',
                'Tangkisan = membendung serangan memakai lengan/tungkai dengan kontak langsung.'
              ],
              [
                'Taekwondo (PBTI)',
                'Beladiri asal Korea yang menonjolkan kecepatan teknik tendangan kaki (induk PBTI).',
                'Ap Chagi = tendangan lurus ke depan memakai pangkal jari kaki; Arae Makki = tangkisan bagian bawah melindungi perut/pinggang.',
                'Akhiran "Chagi" menandakan tendangan, sedangkan "Makki" menandakan tangkisan.'
              ],
              [
                'Karate (FORKI)',
                'Beladiri asal Jepang yang melatih jurus dan pertarungan (induk FORKI).',
                'Kata = peragaan rangkaian jurus baku; Kumite = pertarungan bebas terkendali; Oi Tsuki = pukulan langkah lurus; Mae Geri = tendangan depan lurus.',
                'Akhiran "Tsuki" = pukulan; akhiran "Geri" = tendangan (bahasa Jepang).'
              ],
              [
                'Kebugaran Jasmani',
                'Kemampuan tubuh beraktivitas fisik tanpa kelelahan berarti dengan cadangan tenaga.',
                'Kekuatan otot: push-up (lengan), sit-up (perut), back-up (punggung). Daya tahan jantung-paru (VO2max): lari 12 menit / bleep test. Kelincahan: shuttle run / zig-zag.',
                'Kelentukan = cium lutut; Kecepatan = lari sprint jarak pendek 50-60 meter.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Induk organisasi beladiri di Indonesia wajib dihafal: IPSI (Pencak Silat), PBTI (Taekwondo), dan FORKI (Karate).',
          'Latihan shuttle run (lari bolak-balik secepatnya memindahkan benda/melewati garis) mengukur kelincahan (agility) mengubah arah gerak.'
        ],
        formulasOrRules: [
          'Induk Beladiri: Pencak Silat = IPSI | Taekwondo = PBTI | Karate = FORKI.',
          'Tes Kebugaran: Jantung-Paru = Lari 12 Menit/Bleep Test | Kelincahan = Shuttle Run | Otot Lengan = Push-Up.'
        ],
        thinkingPattern: 'Kenali istilah beladiri lewat bahasanya: "Chagi/Makki" = Taekwondo (PBTI); "Geri/Tsuki/Kata/Kumite" = Karate (FORKI); "Elakan/Sabit" = Pencak Silat (IPSI).',
        sources: [
          {
            title: 'Kompas Skola — Kebugaran Jasmani: Pengertian, Komponen, & Bentuk Latihan',
            url: 'https://www.kompas.com/skola/read/2020/01/24/060000769/kebugaran-jasmani-pengertian-dan-manfaat?page=all'
          },
          {
            title: 'Kompas Skola — Pencak Silat: Arti, Sejarah, dan Teknik Dasar',
            url: 'https://www.kompas.com/skola/read/2020/03/06/080000569/pencak-silat-arti-sejarahnya-dan-teknik-dasar?page=all'
          }
        ]
      }
    ]
  },
  prakarya: {
    id: 'prakarya',
    name: 'Prakarya — Kerajinan',
    shortName: 'Prakarya',
    blockColor: 'bg-[#0f766e]',
    accentHex: '#0f766e',
    description: 'Unit 1 Kerajinan Tekstil Bahan Alam & Kearifan Lokal; Unit 2 Tekstil Bahan Buatan, HPP, & Kewirausahaan',
    materiTitle: 'Materi Inti Wajib Paham: Prakarya Kerajinan Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan Guru & Siswa Prakarya: Kerajinan SMP/MTs Kelas IX — Kemendikbudristek & Modul Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Prakarya_Kerajinan_BG_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Unit 1 · Kerajinan Tekstil Bahan Alam & Kearifan Lokal Daerah',
        summary: 'Tekstil adalah bahan lentur dari tenunan, rajutan, atau kempaan benang hasil pemintalan serat. Unit 1 mempelajari jenis serat alam, teknik permukaan vs struktur, fiksasi pewarna alam, serta batik Sidoarjo.',
        tables: [
          {
            title: 'Tabel Materi Inti Unit 1: Serat Alam, Desain Tekstil, Fiksasi Warna, & Batik Lokal',
            headers: ['Konsep / Topik', 'Pengertian Mudah Dipahami', 'Ciri / Klasifikasi / Prinsip', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Serat Alam Tumbuhan (Selulosa)',
                'Serat alami berasal dari bagian biji, batang, daun, pelepah, atau buah tumbuhan.',
                'Biji (kapas, kapuk), Batang (rami, kenaf), Daun (nanas, pandan, mendong), Buah (sabut kelapa). Pelepah pisang/eceng gondok wajib dijemur kering cegah jamur.',
                'Kain katun berasal dari serat biji kapas yang nyaman dan mudah menyerap keringat.'
              ],
              [
                'Serat Alam Hewan (Protein)',
                'Serat alami berkadar protein tinggi dari rambut/bulu atau kepompong hewan.',
                'Wol dari pencukuran bulu domba (hangat/tebal); Sutra dari filamen kepompong ulat Bombyx mori (halus/berkilau).',
                'Kain sutra bernilai ekonomi tinggi karena proses pemintalan filamen kepompong sangat halus.'
              ],
              [
                'Surface vs Structural Design',
                'Dua teknik utama berkarya kerajinan tekstil berdasarkan cara pembuatannya.',
                'Surface Design = menghias permukaan kain jadi; Structural Design = menyusun serat/benang menjadi lembaran/produk utuh.',
                'Surface: membatik, menyulam, bordir, sablon, ecoprint. Structural: menenun lungsin-pakan ATBM, merajut, makrame.'
              ],
              [
                'Mordanting / Fiksasi Warna Alam',
                'Penguncian zat warna alam pada kain agar warna tidak mudah luntur.',
                'Tawas menghasilkan warna cerah/terang; Kapur menghasilkan warna sedang/kecokelatan; Tunjung menghasilkan warna tua/gelap.',
                'Pewarna daun mangga atau kunyit dikunci memakai tunjung akan berubah menjadi kecokelatan gelap/kehitaman.'
              ],
              [
                'Ergonomis, Jurnal Visual, & Batik Sidoarjo',
                'Standar kenyamanan produk, dokumentasi ide, dan pelestarian kerajinan khas daerah.',
                '5 syarat ergonomis: kegunaan, kenyamanan, keluwesan, keamanan, keindahan. Kemasan karton kraft/blacu lindungi produk & angkat nilai jual.',
                'Jurnal Visual = buku sketsa ide & sampel bahan. Sentra batik khas Sidoarjo = Kampung Batik Jetis.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Empat tahapan pembuatan karya kerajinan: Perencanaan (riset & sketsa) -> Pelaksanaan -> Finishing (uji mutu/quality control) -> Penyajian/Kemasan.',
          'Teknik ecoprint memukul-mukul atau mengukus daun/bunga asli langsung di atas kain katun/sutra yang sudah dimordanting.'
        ],
        formulasOrRules: [
          'Fiksasi Pewarna Alam: Tawas = Terang/Cerah | Kapur = Sedang/Kecokelatan | Tunjung = Tua/Gelap.',
          'Surface Design (hias kain jadi: batik, sulam, ecoprint) vs Structural Design (susun benang: tenun, rajut, makrame).'
        ],
        thinkingPattern: 'Cek bahan baku & teknik: dari ulat Bombyx mori = sutra; dari bulu domba = wol; hias kain jadi = Surface; susun benang lungsin-pakan = Structural; pengunci warna jadi gelap = Tunjung.',
        sources: [
          {
            title: 'Buku Prakarya Kerajinan Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Prakarya_Kerajinan_BG_KLS_IX.pdf'
          },
          {
            title: 'Kompas Skola — Kerajinan Tekstil: Pengertian, Fungsi, dan Prinsipnya',
            url: 'https://www.kompas.com/skola/read/2023/06/01/060000369/kerajinan-tekstil--pengertian-fungsi-dan-prinsipnya-?page=all'
          }
        ]
      },
      {
        title: 'Unit 2 · Kerajinan Tekstil Bahan Buatan (Sintetis), Teknik Modern, & Perhitungan HPP/RAB',
        summary: 'Mempelajari karakteristik serat sintetis dan semisintetis, daur ulang plastik PET menjadi benang, teknik kerajinan tekstil modern, penataan display, serta perhitungan RAB dan HPP.',
        tables: [
          {
            title: 'Tabel Materi Inti Unit 2: Serat Buatan, Teknik Modern, RAB, & Perhitungan HPP',
            headers: ['Materi / Teknik', 'Pengertian Mudah Dipahami', 'Ciri / Sifat / Langkah', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Serat Sintetis (Polimer Kimia)',
                'Serat buatan pabrik dari turunan minyak bumi atau batu bara.',
                'Poliester, nilon, akrilik: sangat kuat, awet, cepat kering, tidak mudah kusut, non-biodegradable, sensitif panas (setrika SUHU RENDAH).',
                'Spandeks (lycra) memiliki elastisitas sangat tinggi untuk baju olahraga. Botol plastik PET didaur ulang jadi recycled polyester.'
              ],
              [
                'Serat Semisintetis (Rayon/Viskosa)',
                'Serat olahan kimia berbahan dasar selulosa alami dari bubur kayu.',
                'Bertekstur lembut, jatuh, terasa dingin di kulit, serta mampu menyerap keringat lebih baik dibanding poliester.',
                'Banyak dipakai sebagai bahan busana gamis, kemeja santai, atau kain batik cap modern.'
              ],
              [
                'Teknik Kerajinan Tekstil Modern',
                'Kreasi olah tekstil yang memanfaatkan alat cetak panas, jahit tindas, atau simpul.',
                'Sublimasi Digital (tinta + heat press pada poliester); Quilting (2 lapis kain berisi dakron dijahit tindas empuk); Patchwork (sambung kain perca).',
                'Makrame = menyimpul tali nilon/kur; Flanel (felt) = kain kempa non-tenun untuk bros dan gantungan kunci.'
              ],
              [
                'RAB, Display, HPP, & Harga Jual',
                'Perencanaan anggaran biaya produksi, penataan pameran, dan penentuan harga produk.',
                'RAB bahan baku langsung = komponen inti produk (misal tas kanvas: kain kanvas, benang, resleting). Display = penataan estetis di meja/stan.',
                'HPP/unit = Total Biaya Produksi / Jumlah Unit. Harga Jual = HPP/unit + Laba. Contoh: Rp360.000 / 24 = HPP Rp15.000 + laba Rp5.000 = Rp20.000.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Jangan menyetrika kain nilon atau poliester murni dengan suhu terlalu panas karena serat plastik termoplastik dapat meleleh dan lengket.',
          'Penataan display produk tekstil memperhatikan pencahayaan, pengelompokan warna/tema, dan label keterangan harga atau cerita karya.'
        ],
        formulasOrRules: [
          'Aturan Setrika Sintetis (Nilon/Poliester): Gunakan suhu RENDAH agar polimer serat tidak meleleh.',
          'Rumus Wirausaha: HPP per Unit = Total Biaya Produksi / Jumlah Produk | Harga Jual = HPP + Laba.'
        ],
        thinkingPattern: 'Soal hitungan wirausaha tekstil: jumlahkan biaya bahan + tenaga kerja + kemasan -> bagi total produk jadi = HPP per buah -> tambahkan keuntungan untuk mendapat Harga Jual.',
        sources: [
          {
            title: 'Kompas Skola — Jenis dan Karakteristik Kerajinan Tekstil',
            url: 'https://www.kompas.com/skola/read/2023/04/14/053000269/jenis-dan-karakteristik-kerajinan-tekstil-'
          },
          {
            title: 'Gramedia Literasi — Mengenal Kerajinan Tekstil, Jenis, dan Tekniknya',
            url: 'https://www.gramedia.com/best-seller/kerajinan-tekstil/'
          }
        ]
      }
    ]
  },
  matematika: {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Matematika',
    blockColor: 'bg-[#dc2626]',
    accentHex: '#dc2626',
    description: 'Bab 1 SPLDV, Bab 2 Bangun Ruang Sisi Datar-Lengkung & Perubahan Proporsional, Bab 3 Transformasi Geometri',
    materiTitle: 'Materi Inti Wajib Paham: Matematika SMP/MTs Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Matematika SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek SIBI) & Modul MGMP Matematika Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Matematika_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Sistem Persamaan Linear Dua Variabel (SPLDV)',
        summary: 'SPLDV memadukan dua persamaan linear berderajat satu dengan dua variabel yang sama (ax + by = c dan dx + ey = f) untuk menemukan pasangan nilai (x, y) yang memenuhi keduanya.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1: Metode, Kedudukan Garis, Pecahan, & Soal Cerita SPLDV',
            headers: ['Subtopik SPLDV', 'Pengertian & Konsep', 'Langkah / Rumus Penyelesaian', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Model Umum & 4 Metode',
                'Dua persamaan garis lurus dengan variabel sama, misal x dan y.',
                '1. Grafik (titik potong); 2. Substitusi (ganti variabel); 3. Eliminasi (samakan koefisien); 4. Campuran (eliminasi lalu substitusi paling cepat).',
                'Samakan koefisien variabel terkecil saat eliminasi agar tidak salah tanda positif/negatif.'
              ],
              [
                'Kedudukan Dua Garis SPLDV',
                'Banyaknya penyelesaian SPLDV bergantung pada posisi kedua garis di bidang Kartesius.',
                'Berpotongan = tepat 1 solusi; Berimpit (kelipatan penuh, misal 2x+y=6 & 4x+2y=12) = tak hingga solusi; Sejajar (koefisien x,y sebanding, konstanta beda) = 0 solusi.',
                'Garis 2x + 3y = 6 dan 4x + 6y = 10 adalah SEJAJAR (tidak memiliki penyelesaian).'
              ],
              [
                'SPLDV Bentuk Pecahan',
                'Persamaan dengan variabel berada di bagian penyebut pecahan (1/x, 1/y).',
                'Lakukan pemisalan a = 1/x dan b = 1/y agar menjadi linear biasa, cari a dan b, lalu balikkan x = 1/a dan y = 1/b.',
                'Jika 6/x + 6/y = 5 dan 4/x - 3/y = 1, ubah dulu ke 6a + 6b = 5 dan 4a - 3b = 1.'
              ],
              [
                'Soal Cerita UMKM, Parkir, & Geometri',
                'Penerapan SPLDV pada transaksi belanja, tarif kendaraan, serta keliling/selisih bangun.',
                'Buat pemisalan jelas (x = barang A, y = barang B), susun 2 persamaan, selesaikan, lalu hitung pertanyaan akhir (misal total belanja baru atau luas).',
                'Keliling persegi panjang: K = 2(p + l) => p + l = K/2; Luas: L = p x l.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perhatikan kata kunci "selisih dua bilangan" (x - y = selisih) dan "keliling kebun" (2p + 2l = K) sebelum mengeliminasi.',
          'Jika hasil x dan y masih berupa a = 1/x pada soal pecahan, jangan lupa membalik nilainya menjadi x = 1/a di langkah terakhir.'
        ],
        formulasOrRules: [
          'Model Umum: ax + by = c & dx + ey = f | Persegi Panjang: K = 2(p + l), L = p x l.',
          'SPLDV Pecahan: Misal a = 1/x, b = 1/y -> selesaikan linear -> balik x = 1/a dan y = 1/b.'
        ],
        thinkingPattern: 'Langkah anti-keliru soal cerita SPLDV: (1) Tulis pemisalan x & y; (2) Bentuk 2 persamaan; (3) Eliminasi-Substitusi; (4) Baca ulang apa yang ditanyakan soal (bukan sekadar x dan y).',
        sources: [
          {
            title: 'Buku Siswa Matematika Kelas IX PDF — Kemendikbudristek SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Matematika_BS_KLS_IX.pdf'
          },
          {
            title: 'Ruangguru — Cara Menyelesaikan Sistem Persamaan Linear Dua Variabel (SPLDV)',
            url: 'https://www.ruangguru.com/blog/matematika-kelas-8-cara-menyelesaikan-sistem-persamaan-linear-dua-variabel-spldv'
          }
        ]
      },
      {
        title: 'Bab 2 · Bangun Ruang Sisi Datar, Sisi Lengkung, & Perubahan Proporsional',
        summary: 'Mempelajari rumus luas permukaan dan volume prisma, limas, tabung, kerucut, bola, belahan bola padat, bangun ruang gabungan, serta pengaruh perubahan faktor skala k.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 2: Rumus Bangun Ruang & Perubahan Proporsional',
            headers: ['Bangun / Konsep', 'Ciri & Unsur Penting', 'Rumus Luas Permukaan (L) & Volume (V)', 'Contoh & Jebakan SAS'],
            rows: [
              [
                'Kubus & Balok',
                '6 sisi datar persegi/persegi panjang, 12 rusuk, 8 titik sudut.',
                'Kubus: L = 6s^2, V = s^3, d_bidang = s akar 2, d_ruang = s akar 3. Balok: L = 2(pl + pt + lt), V = p x l x t.',
                'Periksa apakah bak/kotak memakai tutup atau tanpa tutup.'
              ],
              [
                'Prisma & Limas',
                'Prisma = alas & tutup kongruen; Limas = alas poligon + sisi tegak segitiga bertemu di puncak.',
                'Prisma: V = L_alas x t, L = 2.L_alas + K_alas x t. Limas: V = 1/3 x L_alas x t, L = L_alas + jumlah L_segitiga tegak.',
                'Tinggi segitiga tegak limas persegi dicari dengan Pythagoras: akar((s/2)^2 + t_limas^2).'
              ],
              [
                'Tabung',
                '3 sisi (2 lingkaran + 1 selimut lengkung), 2 rusuk lengkung, tanpa titik sudut.',
                'V = pi x r^2 x t | L_lengkap = 2 x pi x r(r + t) | L_tanpa_tutup = pi x r^2 + 2 x pi x r x t.',
                'Jika jari-jari kelipatan 7 gunakan pi = 22/7; jika bukan gunakan 3,14.'
              ],
              [
                'Kerucut',
                '2 sisi (1 alas lingkaran + 1 selimut), 1 rusuk lengkung, 1 titik puncak, garis pelukis s.',
                's = akar(r^2 + t^2) | V = 1/3 x pi x r^2 x t | L_selimut = pi x r x s | L_total = pi x r(r + s).',
                'Pasangan triple Pythagoras langganan SAS: r = 6, t = 8 -> s = 10; atau r = 5, t = 12 -> s = 13.'
              ],
              [
                'Bola & Belahan Bola Padat',
                '1 sisi lengkung berjarak sama dari titik pusat.',
                'V_bola = 4/3 x pi x r^3 | L_bola = 4 x pi x r^2 | Belahan BERONGGA = 2.pi.r^2 | Belahan PADAT = 3.pi.r^2.',
                'Jebakan SAS: semangka/belahan bola PADAT (r = 14) -> L = 3 x 22/7 x 14 x 14 = 1.848 cm^2.'
              ],
              [
                'Gabungan & Faktor Skala k',
                'Dua bangun ditumpuk atau seluruh ukuran bangun diperbesar/diperkecil k kali.',
                'Gabungan: sisi berimpit di dalam TIDAK dihitung pada luas luar! Perubahan skala k: L_baru = k^2 x L_awal; V_baru = k^3 x V_awal.',
                'Jika jari-jari tabung jadi 2 kali & tinggi tetap: Volume jadi 2^2 x 1 = 4 kali (bukan 2 kali!).'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pada bangun gabungan (misalnya tabung + kerucut atau tabung + setengah bola), luas permukaan luar hanya menjumlahkan bagian luar yang terlihat.',
          'Jika HANYA jari-jari tabung yang diubah k kali (tinggi t tetap), karena V = pi.r^2.t, maka volume berubah menjadi k^2 kali.'
        ],
        formulasOrRules: [
          'Tabung Tanpa Tutup: L = pi.r^2 + 2.pi.r.t | Kerucut: V = 1/3.pi.r^2.t, L_selimut = pi.r.s, s = akar(r^2 + t^2).',
          'Belahan Bola Berongga = 2.pi.r^2 | Belahan Bola PADAT (pejal) = 3.pi.r^2 | Skala penuh k: L_baru = k^2.L, V_baru = k^3.V.'
        ],
        thinkingPattern: 'Dua jebakan utama Bab 2: (1) Belahan bola PADAT memiliki tutup lingkaran datar sehingga rumusnya 3.pi.r^2, bukan 2.pi.r^2; (2) Pada bangun gabungan, jangan ikut menghitung alas/tutup yang saling menempel di dalam!',
        sources: [
          {
            title: 'Ruangguru — Rumus Luas Permukaan & Volume Bangun Ruang',
            url: 'https://www.ruangguru.com/blog/rumus-luas-dan-volume-bangun-ruang'
          },
          {
            title: 'Ruangguru — Rumus Luas Permukaan dan Volume Kerucut',
            url: 'https://www.ruangguru.com/blog/rumus-luas-dan-volume-kerucut'
          }
        ]
      },
      {
        title: 'Bab 3 · Transformasi Geometri (Translasi, Refleksi, Rotasi, & Dilatasi)',
        summary: 'Mempelajari pergeseran (translasi), pencerminan (refleksi), perputaran (rotasi), serta pembesaran/pengecilan ukuran (dilatasi) pada bidang koordinat baik pusat O(0,0) maupun pusat P(a, b).',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 3: Rumus Lengkap Transformasi Geometri (x, y) -> (x\', y\')',
            headers: ['Jenis Transformasi', 'Pengertian & Sifat', 'Rumus Bayangan (x\', y\')', 'Contoh & Soal Balik SAS'],
            rows: [
              [
                'Translasi T(a, b)',
                'Pergeseran titik sejauh a satuan mendatar dan b satuan tegak (isometri).',
                '(x, y) -> (x + a, y + b). Translasi berurutan T1 lalu T2 cukup dijumlahkan komponennya.',
                'Cari titik ASAL dari bayangan (x\', y\'): kurangkan translasinya -> (x\' - a, y\' - b).'
              ],
              [
                'Refleksi Sumbu & Titik Asal',
                'Pencerminan bangun dengan jarak ke cermin selalu sama dan berlawanan arah.',
                'sb-X -> (x, -y) | sb-Y -> (-x, y) | O(0,0) -> (-x, -y) | garis y=x -> (y, x) | garis y=-x -> (-y, -x).',
                'A(3, -5) dicerminkan ke sb-X menjadi (3, 5); lalu ke sb-Y menjadi (-3, 5).'
              ],
              [
                'Refleksi Garis x = h & y = k',
                'Pencerminan terhadap garis tegak x = h atau garis mendatar y = k.',
                'Terhadap garis x = h -> (2h - x, y). Terhadap garis y = k -> (x, 2k - y).',
                'Titik (4, 1) dicerminkan terhadap garis x = 2 -> (2(2) - 4, 1) = (0, 1).'
              ],
              [
                'Rotasi Pusat O(0,0) & P(a, b)',
                'Perputaran berlawanan jarum jam (+) atau searah jarum jam (-) sejauh sudut alfa.',
                'Pusat O(0,0): +90 deg -> (-y, x); -90 deg (+270 deg) -> (y, -x); 180 deg -> (-x, -y).',
                'Jika pusatnya P(a, b), kurangi (x-a, y-b), putar sesuai rumus O(0,0), lalu tambah lagi (a, b).'
              ],
              [
                'Dilatasi Pusat O(0,0) & P(a, b)',
                'Perkalian ukuran dengan faktor skala k (memperbesar atau memperkecil bangun).',
                'Pusat O(0,0) -> (kx, ky). Pusat P(a, b) -> (a + k(x - a), b + k(y - a)). Luas bayangan = k^2 x Luas awal.',
                'B(5, -1) didilatasi pusat P(2, 3) skala 3: x\' = 2 + 3(5-2) = 11, y\' = 3 + 3(-1-3) = -9 => (11, -9).'
              ]
            ]
          }
        ],
        keyPoints: [
          'Translasi, Refleksi, dan Rotasi hanya mengubah posisi/orientasi (bentuk & luas TETAP), sedangkan Dilatasi mengubah ukuran (luas menjadi k^2 kali luas awal).',
          'Arah putaran positif (+90 derajat) berarti berlawanan arah jarum jam; arah negatif (-90 derajat) berarti searah jarum jam.'
        ],
        formulasOrRules: [
          'Refleksi garis x = h -> (2h - x, y) | garis y = k -> (x, 2k - y) | Rotasi +90 -> (-y, x), -90 -> (y, -x), 180 -> (-x, -y).',
          'Dilatasi Pusat P(a, b) faktor skala k: x\' = a + k(x - a), y\' = b + k(y - b) | Luas baru = k^2 x Luas awal.'
        ],
        thinkingPattern: 'Jika pusat dilatasi/rotasi bukan O(0,0) melainkan P(a, b), gunakan jurus "geser ke nol, hitung, kembalikan ke P(a, b)": x\' = a + k(x - a).',
        sources: [
          {
            title: 'Ruangguru — Pengertian, Jenis, dan Rumus Transformasi Geometri',
            url: 'https://www.ruangguru.com/blog/pengertian-dan-jenis-jenis-transformasi-geometri'
          },
          {
            title: 'Ruangguru — Kumpulan Materi Matematika SMP Kelas 9',
            url: 'https://www.ruangguru.com/blog/c/matematika/matematika-smp-kelas-9'
          }
        ]
      }
    ]
  },
  pkn: {
    id: 'pkn',
    name: 'Pendidikan Pancasila (PKN)',
    shortName: 'PKN',
    blockColor: 'bg-[#be123c]',
    accentHex: '#be123c',
    description: 'Bab 1 Pancasila, Dinamika Penerapan, Ideologi Terbuka & Hierarki UU; Bab 2 Hak & Kewajiban; Bab 3 Kemerdekaan Berpendapat',
    materiTitle: 'Materi Inti Wajib Paham: Pendidikan Pancasila SMP/MTs Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Pendidikan Pancasila SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek SIBI) & Modul MGMP PPKn Sidoarjo',
      url: 'https://buku.kemendikdasmen.go.id/hasil-penilaian/99e4e7a1-5fff-4b63-8563-9ac5eb3ed78d?type=btpcatalogue'
    },
    materiSections: [
      {
        title: 'Bab 1 · Pancasila, UUD 1945, Dinamika Sejarah, Ideologi Terbuka, & Hierarki Peraturan',
        summary: 'Memahami hubungan Pancasila dengan UUD NRI 1945, Bhinneka Tunggal Ika, dan NKRI sebagai 4 Pilar Kebangsaan, dinamika Pancasila lintas masa, ideologi terbuka, dan tata urutan perundang-undangan.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1: Pancasila, Pembukaan UUD 1945, Sejarah, & Hierarki UU',
            headers: ['Konsep / Materi', 'Pengertian & Kedudukan', 'Ciri / Pembagian / Urutan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Hubungan Formal-Material & 4 Pokok Pikiran',
                'Pancasila tercantum resmi di Alinea IV Pembukaan UUD 1945 (kaidah fundamental negara).',
                'Pokok Pikiran I = Persatuan (Sila 3); II = Keadilan Sosial (Sila 5); III = Kedaulatan Rakyat (Sila 4); IV = Ketuhanan-Kemanusiaan (Sila 1 & 2).',
                'Pembukaan UUD 1945 memuat dasar negara Pancasila sehingga tidak boleh diubah oleh siapa pun.'
              ],
              [
                'Hierarki Peraturan (UU No. 12/2011)',
                'Tata urutan kekuatan hukum peraturan perundang-undangan nasional di Indonesia.',
                '1. UUD 1945 -> 2. Tap MPR -> 3. UU/Perppu -> 4. PP -> 5. Perpres -> 6. Perda Provinsi -> 7. Perda Kab/Kota.',
                'Peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan di atasnya (azas lex superior).'
              ],
              [
                'Dinamika Pancasila Lintas Masa',
                'Tantangan penerapan Pancasila sebagai dasar negara dari 1945 hingga Era Reformasi.',
                '1945-1959: PKI Madiun 1948, DI/TII, RMS. Orde Lama (1959-1966): Dekrit 5 Juli 1959, Demokrasi Terpimpin, G30S/PKI. Orde Baru: murni-konsekuen. Reformasi: tantangan globalisasi.',
                'Upaya mengganti Pancasila periode awal kemerdekaan (1945-1959) antara lain PKI Madiun 1948 & DI/TII.'
              ],
              [
                'Pancasila Ideologi Terbuka',
                'Ideologi yang nilai dasarnya tetap, namun penjabaran pelaksanaannya mengikuti perkembangan zaman.',
                '3 Dimensi Nilai: Nilai Dasar (5 Sila tetap), Nilai Instrumental (pasal UUD/UU/PP dinamis), Nilai Praksis (perwujudan perilaku sehari-hari).',
                'Undang-Undang/PP = Nilai Instrumental; gotong royong & toleransi nyata di sekolah = Nilai Praksis.'
              ],
              [
                'Bhinneka Tunggal Ika & NKRI',
                'Semboyan pemersatu keberagaman suku-budaya dalam Negara Kesatuan Republik Indonesia.',
                'Dari Kitab Sutasoma karya Mpu Tantular; NKRI bersifat final ditegaskan Pasal 1(1) dan Pasal 37(5) UUD NRI 1945.',
                'Di sekolah, menghargai teman berbeda suku/agama dalam tugas kelompok mencerminkan nilai persatuan.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Secara material, seluruh materi muatan peraturan perundang-undangan Indonesia harus bersumber dan dijiwai oleh nilai Pancasila.',
          'Empat Pilar Kebangsaan Indonesia terdiri atas Pancasila, UUD NRI Tahun 1945, Bhinneka Tunggal Ika, dan NKRI.'
        ],
        formulasOrRules: [
          'Hierarki UU No. 12/2011: 1. UUD 1945 -> 2. Tap MPR -> 3. UU/Perppu -> 4. PP -> 5. Perpres -> 6. Perda Prov -> 7. Perda Kab/Kota.',
          '3 Nilai Ideologi Terbuka: Nilai Dasar (5 Sila tetap) | Nilai Instrumental (UU/PP penjabaran) | Nilai Praksis (praktik keseharian).'
        ],
        thinkingPattern: 'Bedakan 3 dimensi ideologi: 5 Sila pokok = Nilai Dasar; bentuk pasal UU/PP = Nilai Instrumental; tindakan nyata gotong royong = Nilai Praksis. Cek urutan UU 12/2011 dari UUD -> Tap MPR -> UU/Perppu -> PP -> Perpres -> Perda.',
        sources: [
          {
            title: 'Katalog Resmi Buku Pendidikan Pancasila Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/hasil-penilaian/99e4e7a1-5fff-4b63-8563-9ac5eb3ed78d?type=btpcatalogue'
          },
          {
            title: 'Kompas Skola — Penerapan Pancasila dari Masa ke Masa',
            url: 'https://www.kompas.com/skola/read/2021/04/14/152113969/penerapan-pancasila-dari-masa-ke-masa'
          },
          {
            title: 'Kompas Skola — Hubungan Pancasila dengan Pembukaan UUD 1945',
            url: 'https://www.kompas.com/skola/read/2021/07/15/132944669/hubungan-pancasila-dengan-pembukaan-uud-1945'
          }
        ]
      },
      {
        title: 'Bab 2 · Hak dan Kewajiban Warga Negara Secara Seimbang',
        summary: 'Hak adalah segala sesuatu yang pantas dan sah diterima warga negara, sedangkan kewajiban adalah tugas yang harus dilaksanakan penuh tanggung jawab agar tercipta keadilan sosial.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 2: Pasal Hak & Kewajiban Warga Negara dalam UUD NRI 1945',
            headers: ['Konsep / Pasal UUD 1945', 'Pengertian / Bunyi Pokok', 'Kewajiban / Batasan Terkait', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Harmonisasi Hak & Kewajiban',
                'Pelaksanaan kewajiban harus sejalan dengan penuntutan hak agar adil dan tertib.',
                'Menuntut hak tanpa menunaikan kewajiban merusak keharmonisan sosial dan melanggar aturan.',
                'Siswa berhak memakai kelas bersih, tetapi wajib piket kebersihan dan merawat meja-kursi.'
              ],
              [
                'Pasal 27 Ayat (1), (2), & (3)',
                '(1) Persamaan hukum & pemerintahan; (2) Pekerjaan & penghidupan layak; (3) Bela negara.',
                'Wajib menjunjung tinggi hukum tanpa kecuali (27 ayat 1) serta ikut membela negara sesuai profesi (27 ayat 3).',
                'Pelajar membela negara lewat belajar giat, menjaga persatuan, dan berprestasi mengharumkan bangsa.'
              ],
              [
                'Pasal 23A & Pasal 30 Ayat (1)',
                '23A = Pajak & pungutan memaksa diatur UU; 30(1) = Hak-kewajiban pertahanan & keamanan.',
                'Pajak wajib dibayar warga taat untuk membiayai sekolah, jalan raya, dan fasilitas publik. Sishankamrata (TNI-Polri + rakyat).',
                'Mangkir membayar pajak atau melanggar lalu lintas merupakan bentuk pengingkaran kewajiban.'
              ],
              [
                'Pasal 31 Ayat (1)-(2) & Pasal 28J',
                '31 = Hak mendapat pendidikan & wajib mengikuti pendidikan dasar; 28J = Pembatasan HAM.',
                'Pasal 28J(1)-(2): wajib menghormati HAM orang lain serta tunduk pembatasan UU demi moral, agama, keamanan, dan ketertiban.',
                'Hak bebas berkendara tetap dibatasi aturan helm & SIM demi keselamatan bersama.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pengingkaran kewajiban warga negara contohnya membuang sampah ke sungai, merusak fasilitas umum, menerobos rambu lalu lintas, dan menghindari pajak.',
          'Solusi atas kasus pengingkaran kewajiban memadukan edukasi kesadaran hukum sejak sekolah serta penegakan sanksi tegas dan adil.'
        ],
        formulasOrRules: [
          'Pasal Kunci UUD 1945: 27(1) Hukum | 27(2) Pekerjaan | 27(3) Bela Negara | 23A Pajak | 30(1) Hankam | 31 Pendidikan | 28J Batasan HAM.'
        ],
        thinkingPattern: 'Ingat nomor pasal dari kata kuncinya: "sama di depan hukum" = 27(1); "bela negara" = 27(3); "pajak" = 23A; "pendidikan dasar" = 31; "hormat HAM & batas UU" = 28J.',
        sources: [
          {
            title: 'Kompas Skola — Hak Warga Negara Indonesia dalam UUD 1945',
            url: 'https://www.kompas.com/skola/read/2021/01/13/135539669/hak-warga-negara-indonesia-dalam-uud-1945'
          },
          {
            title: 'Kompas Skola — Hak dan Kewajiban Warga Negara Sesuai UUD 1945',
            url: 'https://www.kompas.com/skola/read/2022/10/10/123000269/hak-dan-kewajiban-warga-negara-indonesia-sesuai-uud-1945'
          }
        ]
      },
      {
        title: 'Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi',
        summary: 'Kemerdekaan berpendapat adalah hak konstitusional warga negara untuk menyampaikan kritik, gagasan, dan aspirasi secara bebas namun bertanggung jawab sesuai etika, fakta, dan hukum.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 3: Konstitusi, UU 9/1998, Keterbukaan Informasi, & Etika Digital',
            headers: ['Dasar Hukum / Konsep', 'Pengertian & Isi Pokok', 'Syarat / Asas / Pengecualian', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Konstitusi (Pasal 28, 28E(3), 28F)',
                'Jaminan konstitusional kebebasan berserikat, mengeluarkan pendapat, dan mencari informasi.',
                'Pasal 28E(3) = kebebasan berpendapat; Pasal 28F = hak berkomunikasi dan memperoleh informasi publik.',
                'Kebebasan berpendapat tetap dibatasi kehormatan orang lain, fakta, dan ketertiban umum.'
              ],
              [
                'UU No. 9 Tahun 1998 (5 Asas)',
                'Aturan penyampaian pendapat di muka umum (unjuk rasa, pawai, rapat umum, mimbar bebas).',
                '5 Asas: keseimbangan hak-kewajiban, musyawarah mufakat, kepastian hukum & keadilan, proporsionalitas, dan manfaat.',
                'Pemberitahuan tertulis ke Polri wajib disampaikan selambat-lambatnya 3 x 24 jam sebelum kegiatan.'
              ],
              [
                'Lokasi Terlarang Unjuk Rasa',
                'Objek strategis dan pelayanan umum yang tidak boleh dijadikan tempat demonstrasi.',
                'Dilarang di istana presiden, tempat ibadah, rumah sakit, instalasi militer, dan objek vital nasional.',
                'Pelajar sekolah menyalurkan aspirasi sekolah lewat musyawarah OSIS, MPK, atau kotak saran resmi.'
              ],
              [
                'UU KIP No. 14/2008 & Etika Digital',
                'Payung hukum keterbukaan informasi badan publik serta tata krama kritik di media sosial.',
                'Akses data melalui PPID; aduan layanan publik via SP4N-LAPOR!. Dikecualikan: rahasia negara & data privasi pribadi.',
                'Kritik di medsos wajib berbasis data akurat dan santun, dilarang hoaks, ujaran kebencian, atau doxing.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Doxing (menyebarkan alamat rumah, nomor telepon, atau identitas pribadi orang lain tanpa izin) melanggar privasi dan etika hukum digital.',
          'Kanal pengaduan resmi layanan publik seperti jalan rusak atau fasilitas umum disalurkan melalui SP4N-LAPOR! atau DPRD/PPID.'
        ],
        formulasOrRules: [
          'Pasal 28E(3): Berpendapat | Pasal 28F: Informasi | Lapor Polri Unjuk Rasa: maksimal 3 x 24 jam sebelumnya.',
          'Kanal Aspirasi Resmi: SP4N-LAPOR!, PPID (UU KIP No. 14/2008), musyawarah OSIS/DPRD.'
        ],
        thinkingPattern: 'Jika ada soal kasus penyampaian kritik: pilih opsi yang faktual, santun, dan memakai kanal resmi (SP4N-LAPOR! / PPID / musyawarah) — tolak opsi berbau fitnah, ujaran kebencian, atau doxing.',
        sources: [
          {
            title: 'Kompas Skola — Kebebasan Menyampaikan Pendapat & UU No. 9/1998',
            url: 'https://www.kompas.com/skola/read/2020/03/27/200000869/kebebasan-menyampaikan-pendapat'
          },
          {
            title: 'Kompas Skola — Materi Kemerdekaan Berpendapat Kelas 9',
            url: 'https://www.kompas.com/skola/read/2026/11/17/150000369/kunci-jawaban-ppkn-kelas-9-halaman-94-kemerdekaan-berpendapat?page=all'
          }
        ]
      }
    ]
  },
  ipa: {
    id: 'ipa',
    name: 'Ilmu Pengetahuan Alam (IPA)',
    shortName: 'IPA',
    blockColor: 'bg-[#0f766e]',
    accentHex: '#0f766e',
    description: 'Bab 1 Pertumbuhan & Perkembangan; Bab 2 Koordinasi, Reproduksi, Zat Adiktif & Homeostasis; Bab 3 Tekanan; Bab 4 Listrik, Magnet, & Energi Alternatif',
    materiTitle: 'Materi Inti Wajib Paham: IPA SMP/MTs Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa IPA SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek) & Modul MGMP IPA Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPA_BS_KLS_IX_Rev.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Pertumbuhan dan Perkembangan Makhluk Hidup',
        summary: 'Memahami perbedaan pertumbuhan (kuantitatif & tidak dapat balik) vs perkembangan (kualitatif pematangan fungsi), metamorfosis, perkecambahan tumbuhan, dan hormon tumbuhan.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 1: Pertumbuhan-Perkembangan, Metamorfosis, & Fitohormon',
            headers: ['Konsep / Topik', 'Pengertian Mudah Dipahami', 'Ciri / Jenis / Mekanisme', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Pertumbuhan vs Perkembangan',
                'Pertambahan ukuran/jumlah sel (kuantitatif) vs pematangan fungsi organ (kualitatif).',
                'Pertumbuhan = dapat diukur & irreversible (tinggi/massa). Perkembangan = menuju kedewasaan (pubertas, mulai berbuah).',
                'Fase manusia: zigot -> embrio -> janin -> bayi -> remaja -> dewasa. Reproduksi: ovipar, vivipar, ovovivipar.'
              ],
              [
                'Metamorfosis Hewan',
                'Perubahan bentuk tubuh hewan secara bertahap dari menetas hingga dewasa.',
                'Sempurna (Holometabola, 4 fase ada pupa): telur -> larva -> pupa -> imago. Tidak sempurna (Hemimetabola, 3 fase): telur -> nimfa -> imago.',
                'Sempurna: kupu-kupu, nyamuk, lalat. Tidak sempurna: belalang, kecoa, jangkrik.'
              ],
              [
                'Perkecambahan & Meristem',
                'Munculnya individu tumbuhan baru dari biji serta pertumbuhan panjang-lebar batang.',
                'Epigeal = kotiledon terangkat ke atas tanah (hipokotil memanjang). Hipogeal = kotiledon tetap di tanah (epikotil). Primer = ujung akar/batang; Sekunder = kambium.',
                'Epigeal: kacang hijau, kedelai. Hipogeal: jagung, padi, kacang kapri.'
              ],
              [
                'Fitohormon & Faktor Luar',
                'Hormon pengatur tumbuh tumbuhan beserta pengaruh air, cahaya, suhu, pH, nutrisi.',
                'Auksin (pemanjangan sel, dominansi apikal, etiolasi); Giberelin (kecambah); Sitokinin (belah sel); Etilen (matang buah); Asam Absisat (dormansi).',
                'Etiolasi: kecambah di tempat gelap tumbuh lebih cepat/tinggi tetapi batang lemah dan daun pucat!'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pada eksperimen kecambah tempat terang vs gelap, kecambah gelap lebih tinggi karena hormon auksin bekerja aktif tanpa terurai cahaya (gejala etiolasi).',
          'Pemangkasan pucuk batang menghilangkan dominansi apikal auksin sehingga tunas cabang samping tumbuh lebat.'
        ],
        formulasOrRules: [
          'Epigeal (kacang hijau) = kotiledon terangkat | Hipogeal (jagung) = kotiledon di dalam tanah.',
          'Etiolasi = batang tinggi-lemah-pucat di tempat gelap | Metamorfosis Sempurna = ada fase Pupa.'
        ],
        thinkingPattern: 'Jika muncul tabel perbandingan tinggi kecambah tempat gelap vs terang: tempat gelap selalu paling tinggi tetapi pucat/kurus (etiolasi akibat auksin).',
        sources: [
          {
            title: 'Buku Paket IPA Kelas IX — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPA_BS_KLS_IX_Rev.pdf'
          },
          {
            title: 'Kompas Skola — Hormon-Hormon Pertumbuhan Tumbuhan',
            url: 'https://www.kompas.com/skola/read/2020/11/26/211904369/soal-uas-biologi-hormon-hormon-pertumbuhan-tumbuhan'
          }
        ]
      },
      {
        title: 'Bab 2 · Sistem Koordinasi, Reproduksi, Zat Adiktif, & Homeostasis Manusia',
        summary: 'Membahas sel saraf dan biolistrik tubuh, hormon endokrin, alat indra, bahaya zat adiktif-psikotropika, organ reproduksi manusia, serta homeostasis pengatur suhu dan cairan tubuh.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 2: Koordinasi Saraf-Hormon, Zat Adiktif, Reproduksi, & Homeostasis',
            headers: ['Sistem / Topik', 'Pengertian & Organ Kunci', 'Mekanisme / Fungsi / Kelainan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Saraf, Biolistrik, & Otak',
                'Neuron (dendrit, badan sel, akson bermielin) penghantar impuls listrik tubuh.',
                'Biolistrik saraf = aliran ion Na+, K+, Cl- dengan energi ATP (beda dari kabel elektron). Serebrum (berpikir), Serebelum (seimbang), Medula Oblongata (napas/jantung).',
                'Gerak Refleks: Reseptor -> Sensorik -> Sumsum Tulang Belakang -> Motorik -> Efektor.'
              ],
              [
                'Hormon Endokrin & Indra',
                'Zat kimia pengatur kerja organ tubuh dan indra penerima rangsang.',
                'Insulin (turunkan gula darah) vs Glukagon (naikkan); Tiroksin (metabolisme); Adrenalin (pacu jantung). Miopi = lensa cekung (-); Hipermetropi = cembung (+).',
                'Kekurangan hormon insulin menyebabkan kadar glukosa darah tinggi (diabetes melitus).'
              ],
              [
                'Zat Adiktif & Psikotropika',
                'Zat kimia pembuat ketagihan/ketergantungan (berbeda dari zat aditif makanan).',
                'Narkotika (ganja, morfin, heroin); Psikotropika pengubah aktivitas mental/saraf pusat (amfetamin, diazepam); Adiktif lain (nikotin rokok, kafein, alkohol).',
                'Zat Aditif = bahan tambahan pangan (pewarna/pengawet), BUKAN Zat Adiktif pemicu kecanduan.'
              ],
              [
                'Reproduksi & Homeostasis',
                'Organ kelamin penghasil gamet serta penjaga keseimbangan kondisi dalam tubuh.',
                'Pria: testis (sperma), epididimis (pematangan), vas deferens. Wanita: ovarium, tuba fallopi (fertilisasi), uterus (janin/menstruasi). Suhu ~37 C; Ginjal + hormon ADH.',
                'Banyak minum -> hormon ADH turun -> urine banyak & encer. Kurang minum -> ADH naik -> urine sedikit & pekat.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pertemuan sel sperma dan ovum (fertilisasi) pada manusia terjadi di dalam Tuba Fallopi (Oviduk), lalu zigot berkembang di rahim (Uterus).',
          'Selubung mielin pada akson berfungsi mempercepat jalannya impuls listrik saraf.'
        ],
        formulasOrRules: [
          'Lintasan Gerak Refleks: Reseptor -> Saraf Sensorik -> Sumsum Tulang Belakang -> Saraf Motorik -> Efektor.',
          'Fertilisasi = Tuba Fallopi | Pematangan Sperma = Epididimis | Gula Darah = Insulin (turun) vs Glukagon (naik).'
        ],
        thinkingPattern: 'Jangan tertukar: Zat Adiktif = pemicu kecanduan (narkotika, psikotropika, nikotin); Zat Aditif = pengawet/pemanis makanan. Tempat fertilisasi = Tuba Fallopi.',
        sources: [
          {
            title: 'Ruangguru — Biolistrik pada Sistem Saraf Manusia Kelas 9',
            url: 'https://www.ruangguru.com/blog/ipa-kelas-9-bisakah-kita-memiliki-energi-listrik-seperti-electro'
          },
          {
            title: 'Ruangguru — Zat Adiktif dan Psikotropika: Jenis & Dampaknya',
            url: 'https://www.ruangguru.com/blog/apa-saja-yang-termasuk-zat-adiktif'
          }
        ]
      },
      {
        title: 'Bab 3 · Tekanan Zat dan Aplikasinya dalam Kehidupan',
        summary: 'Membahas konsep tekanan zat padat, tekanan hidrostatis zat cair, Hukum Pascal, Hukum Archimedes, variasi tekanan udara terhadap ketinggian, serta Hukum Boyle dan transportasi xilem.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 3: Rumus & Aplikasi Tekanan Padat, Cair, dan Gas',
            headers: ['Konsep / Hukum', 'Pengertian & Prinsip Kerja', 'Rumus Matematis Wajib', 'Aplikasi & Contoh Hitungan SAS'],
            rows: [
              [
                'Tekanan Zat Padat',
                'Besarnya gaya tekan tegak lurus per satuan luas bidang sentuh.',
                'P = F / A (P dalam N/m^2 atau Pa; F dalam N; A luas dalam m^2).',
                'Luas A makin kecil -> tekanan P makin besar (ujung paku tajam, pisau, alas kaki bebek lebar).'
              ],
              [
                'Tekanan Hidrostatis',
                'Tekanan ke segala arah oleh zat cair diam akibat gaya gravitasi pada kedalaman h.',
                'P_h = rho x g x h (h diukur dari permukaan atas air!).',
                'Dinding bendungan bagian bawah dibuat lebih tebal; lubang paling bawah memancarkan air paling jauh.'
              ],
              [
                'Hukum Pascal',
                'Tekanan pada zat cair dalam ruang tertutup diteruskan sama besar ke segala arah.',
                'F1 / A1 = F2 / A2 (jika diketahui jari-jari/diameter: A ~ r^2 atau d^2).',
                'Dongkrak hidrolik bengkel mobil, rem hidrolik, pompa hidrolik, dan tensimeter darah.'
              ],
              [
                'Hukum Archimedes',
                'Benda tercelup sebagian/seluruhnya dalam fluida mendapat gaya apung ke atas sebesar berat fluida terdesak.',
                'F_A = rho_f x g x V_celup = w_udara - w_air. Terapung: rho_b < rho_f; Melayang: =; Tenggelam: >.',
                'Kapal selam mengatur tangki balast (isi air untuk menyelam, pompa udara untuk mengapung).'
              ],
              [
                'Tekanan Udara & Hukum Boyle',
                'Tekanan atmosfer berkurang 1 cmHg tiap naik 100 m; tekanan gas berbanding terbalik volume.',
                'Ketinggian: h (m) = (76 - P_cmHg) x 100 | Hukum Boyle: P1 x V1 = P2 x V2.',
                'Barometer kota menunjukkan 70 cmHg -> ketinggian = (76 - 70) x 100 = 600 meter mdpl. Tumbuhan: kapilaritas xilem.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pada tekanan hidrostatis, kedalaman h selalu dihitung dari permukaan atas cairan ke titik benda, bukan dari dasar kolam.',
          'Mekanisme inspirasi dan ekspirasi paru-paru manusia bekerja sesuai Hukum Boyle (saat volume rongga dada membesar, tekanan paru mengecil sehingga udara masuk).'
        ],
        formulasOrRules: [
          'P = F/A | P_h = rho.g.h | Pascal: F1/A1 = F2/A2 | Archimedes: F_A = rho_f.g.V_celup = w_udara - w_air.',
          'Tekanan Udara Barometer: h (meter) = (76 - P_cmHg) x 100 | Hukum Boyle: P1 x V1 = P2 x V2.'
        ],
        thinkingPattern: 'Untuk barometer ketinggian: selalu kurangkan dari 76 cmHg lalu kali 100 m. Untuk Archimedes: bandingkan massa jenis benda (rho_b) dengan cairan (rho_f)!',
        sources: [
          {
            title: 'Ruangguru — Rumus dan Penerapan Hukum Pascal',
            url: 'https://www.ruangguru.com/blog/hukum-pascal'
          },
          {
            title: 'Ruangguru — Konsep dan Penerapan Hukum Archimedes',
            url: 'https://www.ruangguru.com/blog/penerapan-hukum-archimedes'
          }
        ]
      },
      {
        title: 'Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif',
        summary: 'Membahas muatan listrik statis (Hukum Coulomb), rangkaian listrik dinamis (Hukum Ohm, seri-paralel, rekening kWh), Gaya Lorentz & Transformator, serta sumber energi terbarukan.',
        tables: [
          {
            title: 'Tabel Materi Inti Bab 4: Listrik Statis, Rangkaian Ohm, Rekening kWh, Trafo, & Energi Alternatif',
            headers: ['Materi / Hukum', 'Pengertian & Konsep', 'Rumus & Perbandingan Wajib', 'Contoh Hitungan & Poin SAS'],
            rows: [
              [
                'Listrik Statis & Hukum Coulomb',
                'Interaksi muatan listrik diam akibat perpindahan elektron melalui penggosokan.',
                'Plastik + rambut -> NEGATIF (tarik elektron); Kaca + sutra -> POSITIF (lepas elektron). Coulomb: F = k.q1.q2 / r^2.',
                'Muatan sejenis tolak-menolak; berlawanan jenis tarik-menarik.'
              ],
              [
                'Hukum Ohm & Rangkaian Seri-Paralel',
                'Hubungan tegangan V, kuat arus I, dan hambatan R dalam rangkaian tertutup.',
                'Ohm: V = I x R (I = V / R). Seri: I sama, R_s = R1 + R2. Paralel: V sama, 1/R_p = 1/R1 + 1/R2.',
                'Jika V = 12 V dan R = 24 ohm -> I = 12/24 = 0,5 A. Instalasi lampu rumah memakai PARALEL agar tetap menyala jika satu mati.'
              ],
              [
                'Daya, Energi, & Biaya Listrik',
                'Menghitung konsumsi energi listrik peralatan rumah tangga dalam satuan kWh.',
                'P = V x I | Energi W(kWh) = (P_watt x jam x hari) / 1.000 | Biaya = W(kWh) x Tarif.',
                'Total 200 W x 5 jam x 30 hari = 30.000 Wh = 30 kWh x Rp1.500 = Rp45.000.'
              ],
              [
                'Gaya Lorentz & Transformator',
                'Kawat berarus dalam medan magnet (motor listrik) serta pengubah tegangan listrik AC.',
                'Lorentz: F = B x I x L. Trafo ideal: Vp / Vs = Np / Ns. Step-Up (Ns > Np); Step-Down (Ns < Np).',
                'Jika Vp = 220 V, Np = 1.200, Ns = 300 -> Vs = (300/1.200) x 220 = 55 V (Step-Down).'
              ],
              [
                'Sumber Energi Alternatif',
                'Energi terbarukan ramah lingkungan pengganti bahan bakar fosil.',
                'Panel surya (sel fotovoltaik/PLTS), turbin angin (PLTB), mikrohidro, panas bumi (geotermal), bioenergi.',
                'Panel surya mengubah energi cahaya matahari langsung menjadi energi listrik.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Pada rangkaian paralel rumah tangga, setiap cabang menerima tegangan penuh 220 V yang sama sehingga nyala lampu terang merata.',
          'Jika jarak dua muatan listrik diperbesar 2 kali, gaya Coulomb menyusut menjadi 1/4 kali karena berbanding terbalik dengan kuadrat jarak (r^2).'
        ],
        formulasOrRules: [
          'Ohm: V = I x R | Seri: R_s = R1 + R2 | Paralel: 1/R_p = 1/R1 + 1/R2 | Biaya kWh = (Watt x Jam x Hari / 1000) x Tarif.',
          'Transformator: Vp / Vs = Np / Ns = Is / Ip (Step-Up: Ns > Np; Step-Down: Ns < Np).'
        ],
        thinkingPattern: 'Dua rumus paling sering keluar di SAS Bab 4: (1) Hitung biaya listrik (ingat bagi 1.000 untuk ubah Wh jadi kWh); (2) Trafo Vp/Vs = Np/Ns (lilitan sedikit berarti tegangan keluar kecil = Step-Down).',
        sources: [
          {
            title: 'Kompas Skola — Listrik Statis & Hukum Coulomb: Rumus dan Contohnya',
            url: 'https://www.kompas.com/skola/read/2023/06/06/053000769/listrik-statis--pengertian-sumber-dan-cara-menghilangkan-'
          },
          {
            title: 'Kompas Skola — Hukum Ohm, Pengertian, dan Rangkaian Listrik',
            url: 'https://www.kompas.com/skola/read/2022/11/23/093000569/hukum-ohm--pengertian-bunyi-dan-hambatannya-?page=all'
          },
          {
            title: 'Kompas Skola — Transformator & Gaya Lorentz',
            url: 'https://www.kompas.com/skola/read/2022/02/07/144348069/transformator-pengertian-fungsi-dan-prinsip-kerjanya'
          }
        ]
      }
    ]
  },
  seni: {
    id: 'seni',
    name: 'Seni Budaya (Rupa & Musik)',
    shortName: 'Seni Budaya',
    blockColor: 'bg-[#7e22ce]',
    accentHex: '#7e22ce',
    description: 'Seni Rupa: Unsur-Prinsip, Perspektif, Grafis, Poster, Lukis-Patung & Pameran; Seni Musik: Vokal, Tangga Nada, Birama, Ansambel, & Ulasan',
    materiTitle: 'Materi Inti Wajib Paham: Seni Budaya SMP/MTs Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan Guru Seni Rupa & Seni Musik SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek) & Modul MGMP Sidoarjo',
      url: 'https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-seni-rupa-untuk-smpmts-kelas-ix'
    },
    materiSections: [
      {
        title: 'Bagian 1 · Seni Rupa: Unsur-Prinsip, Perspektif, Seni Grafis, Poster, Lukis-Patung, & Pameran',
        summary: 'Memahami unsur-prinsip seni rupa, teori warna, gambar perspektif, poster kampanye, aliran lukis, teknik patung, empat teknik seni grafis, apresiasi karya, serta pameran sekolah.',
        tables: [
          {
            title: 'Tabel Materi Inti Seni Rupa: Unsur, Perspektif, Grafis, Lukis-Patung, & Pameran',
            headers: ['Topik Seni Rupa', 'Pengertian & Fungsi', 'Jenis / Teknik / Tahapan', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Unsur Rupa, Warna, Perspektif, & Poster',
                'Elemen visual dasar, campuran warna, ilusi ruang 3D, serta media informasi kampanye.',
                'Warna Primer (Merah, Kuning, Biru); Sekunder (Biru+Kuning=Hijau, Merah+Kuning=Jingga, Merah+Biru=Ungu). Perspektif: garis horizon + 1 atau 2 titik lenyap.',
                'Poster efektif wajib punya focal point (pusat perhatian) dan hierarki tipografi jelas. Arah cahaya tentukan highlight & bayangan.'
              ],
              [
                'Aliran & Teknik Seni Lukis',
                'Pengungkapan gagasan estetis pada bidang dua dimensi (kanvas/kertas).',
                'Representatif (naturalisme, realisme, romantisme); Deformatif (kubisme=geometris, ekspresionisme=luapan batin); Abstrak. Teknik: Aquarel (transparan) vs Plakat (tebal).',
                'Melukis wajah dipecah jadi kubus-silinder = Kubisme; cat air sapuan tipis transparan = Aquarel.'
              ],
              [
                '4 Teknik Seni Grafis (Cetak 2D)',
                'Karya seni rupa dwimatra yang dibuat melalui proses pencetakan berulang.',
                '1. Cetak Tinggi (bagian menonjol mengantar tinta: stempel, cukil kayu); 2. Cetak Dalam (gores plat logam); 3. Cetak Datar (litografi); 4. Cetak Saring (sablon screen & rakel).',
                'Sablon kaos memakai kain kasa/screen berpori dan rakel = Cetak Saring (serigrafi).'
              ],
              [
                'Teknik Patung (3 Dimensi)',
                'Karya seni rupa trimatra bervolume yang dapat dilihat dari segala arah.',
                'Teknik Pahat (mengurangi batu/kayu); Butsir (membentuk tanah liat/plastisin lunak); Cor/Cetak (tuang logam cair/gips); Merakit.',
                'Membentuk batu padas atau kayu jati keras dilakukan dengan teknik Pahat.'
              ],
              [
                'Jurnal Visual, Apresiasi, & Pameran',
                'Rekam proses kreatif, kritik karya santun, serta penyajian karya ke publik.',
                'See-Think-Wonder; Tangga Umpan Balik: Klarifikasi -> Penilaian Positif -> Perhatian -> Saran. Kritik: Deskripsi -> Analisis -> Interpretasi -> Evaluasi.',
                'Pameran 32 siswa khusus lukisan di aula = Kelompok, Homogen (1 jenis karya), Indoor. Tata ruang atur alur 1 arah setinggi mata.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Kurasi karya pameran bertujuan menyeleksi mutu dan mengelompokkan karya sesuai tema agar ruang pamer rapi dan komunikatif.',
          'Jurnal visual mendokumentasikan sketsa awal, eksperimen warna/bahan, kliping inspirasi, hingga refleksi perkembangan karya siswa.'
        ],
        formulasOrRules: [
          '4 Teknik Seni Grafis: Cetak Tinggi (stempel/cukil) | Cetak Dalam (gores plat) | Cetak Datar (litografi) | Cetak Saring (sablon).',
          'Urutan Tangga Umpan Balik: 1. Klarifikasi -> 2. Penilaian Positif -> 3. Perhatian -> 4. Saran Perbaikan.'
        ],
        thinkingPattern: 'Kenali kata kunci Seni Rupa: screen berpori & rakel = Cetak Saring (Sablon); cukil kayu/stempel = Cetak Tinggi; cat air transparan = Aquarel; bentuk kotak geometris = Kubisme; 1 jenis karya = Homogen.',
        sources: [
          {
            title: 'Buku Panduan Seni Rupa Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-seni-rupa-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Kompas Skola — Mengenal 4 Jenis Teknik Seni Grafis',
            url: 'https://www.kompas.com/skola/read/2024/04/25/170000169/mengenal-4-jenis-seni-grafis'
          },
          {
            title: 'Kompas Skola — Perencanaan Pameran Seni Rupa Sekolah',
            url: 'https://www.kompas.com/skola/read/2024/05/27/110000769/6-perencanaan-pameran-seni-rupa-yang-perlu-diketahui?page=all'
          }
        ]
      },
      {
        title: 'Bagian 2 · Seni Musik: Vokal, Tangga Nada, Sumber Bunyi, Ansambel, & Apresiasi Pertunjukan',
        summary: 'Memahami teknik pernapasan dan vokal solo/grup, tangga nada diatonis & pentatonis, tanda birama, klasifikasi sumber bunyi alat musik, aransemen ansambel, serta ulasan kritis musik.',
        tables: [
          {
            title: 'Tabel Materi Inti Seni Musik: Vokal, Tangga Nada, Sumber Bunyi, & Ansambel',
            headers: ['Topik Seni Musik', 'Pengertian & Fungsi', 'Unsur / Klasifikasi / Istilah', 'Contoh & Poin Penting SAS'],
            rows: [
              [
                'Teknik Vokal & Wilayah Suara',
                'Keterampilan bernyanyi merdu, jelas, tepat nada, dan sehat bagi pita suara.',
                'Pernapasan diafragma paling stabil. Artikulasi (kejelasan ucapan), Intonasi (ketepatan nada), Phrasering (pemenggalan kalimat), Resonansi kepala (nada tinggi jernih).',
                'Wilayah suara Wanita: Sopran (tinggi) - Mezosopran - Alto (rendah); Pria: Tenor (tinggi) - Bariton - Bas (rendah).'
              ],
              [
                'Tangga Nada, Birama, Tempo, & Dinamika',
                'Susunan nada, jumlah ketukan tiap ruas birama, kecepatan lagu, dan volume bunyi.',
                'Diatonis 7 nada (Mayor gembira vs Minor syahdu); Pentatonis 5 nada (Pelog & Slendro). Birama 3/4 = 3 ketuk not 1/4. Tempo: Largo < Moderato < Allegro.',
                'Dinamika crescendo (<) = berangsur makin keras hingga forte (f); decrescendo (>) = makin lembut.'
              ],
              [
                'Klasifikasi Sumber Bunyi Alat Musik',
                'Pengelompokan instrumen berdasarkan bagian alat yang bergetar menghasilkan bunyi.',
                'Idiofon (badan alat bergetar); Membranofon (selaput kulit); Kordofon (senar/dawai); Aerofon (udara tiupan); Elektrofon (listrik).',
                'Idiofon: angklung, kolintang. Membranofon: kendang, drum. Kordofon: gitar, sasando, biola. Aerofon: suling, rekorder.'
              ],
              [
                'Vokal Grup, Ansambel, & Ulasan Kritis',
                'Bernyanyi bersama, sajian musik kelompok, dan apresiasi tertulis pertunjukan musik.',
                'Kanon = sahut-sahutan; Akapela = tanpa iringan alat. Ansambel Sejenis (1 jenis alat) vs Campuran (Melodis, Harmonis, Ritmis).',
                'Struktur lagu modern: Intro-Verse-Chorus-Bridge-Coda. Tempo ansambel tidak kompak diatasi dengan latihan metronom & dirigen.'
              ]
            ]
          }
        ],
        keyPoints: [
          'Perbedaan fungsi vs sumber bunyi alat musik: Gitar menurut fungsinya adalah alat harmonis (akor), sedangkan menurut sumber bunyinya adalah kordofon (dawai).',
          'Angklung tradisional Jawa Barat terdiri atas tabung bambu bernada satu nada per alat sehingga dimainkan berkelompok secara kompak.'
        ],
        formulasOrRules: [
          'Sumber Bunyi: Idiofon (angklung, saron) | Membranofon (kendang, drum) | Kordofon (gitar, sasando) | Aerofon (rekorder, seruling).',
          'Fungsi Ansambel: Melodis (melodi utama) | Harmonis (pengiring akor) | Ritmis (penjaga ketukan) | Birama 3/4 = 3 ketuk per birama.'
        ],
        thinkingPattern: 'Jangan tertukar di soal Musik: jika ditanya "asal getaran/sumber bunyinya" jawab Idiofon/Membranofon/Kordofon/Aerofon; jika ditanya "peran/fungsinya dalam ansambel" jawab Melodis/Harmonis/Ritmis.',
        sources: [
          {
            title: 'Buku Panduan Seni Musik Kelas IX — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Seni_Musik_BG_KLS_IX_Rev.pdf'
          },
          {
            title: 'Roboguru Ruangguru — Bank Soal & Pembahasan Seni SMP',
            url: 'https://roboguru.ruangguru.com/smp/seni'
          }
        ]
      }
    ]
  }
};

// 360 Total Questions (30 per subject x 12 subjects)
export const ALL_QUESTIONS: Question[] = [
  {
    "id": 1,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Sedang",
    "text": "Dalam keluarga besar Pak Hartono di Sidoarjo, tinggal ayah, ibu, dua anak kandung, serta kakek dan nenek yang datang dari desa untuk menetap bersama. Berdasarkan struktur keanggotaannya, susunan keluarga yang tinggal dalam rumah tersebut tergolong ....",
    "options": {
      "A": "Keluarga tunggal tanpa hubungan darah",
      "B": "Keluarga inti yang terdiri tiga orang",
      "C": "Keluarga besar mencakup anggota kerabat",
      "D": "Keluarga sementara pada masa liburan"
    },
    "correctAnswer": "C",
    "explanation": "Keluarga yang mencakup ayah, ibu, anak, serta kakek dan nenek disebut keluarga besar."
  },
  {
    "id": 2,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Mudah",
    "text": "Rina menulis paragraf pembuka dalam teks deskripsi tentang rumah peninggalan neneknya: \"Rumah tua bercat putih gading itu berdiri kokoh di sudut Jalan Diponegoro sejak tahun 1950.\" Bagian struktur teks deskripsi yang ditunjukkan oleh kutipan tersebut adalah ....",
    "options": {
      "A": "Orientasi yang mengenalkan konflik tokoh",
      "B": "Deskripsi bagian rincian ruang tamu",
      "C": "Simpulan yang berisi kesan pribadi",
      "D": "Identifikasi yang memuat gambaran umum"
    },
    "correctAnswer": "D",
    "explanation": "Pengenalan nama, lokasi, dan gambaran awal objek merupakan bagian Identifikasi."
  },
  {
    "id": 3,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Mudah",
    "text": "Perhatikan kutipan teks deskripsi berikut: \"Ruang kerja ayah berukuran empat kali lima meter dengan rak buku jati setinggi plafon di sisi barat, meja tulis kayu mahoni di tengah ruangan, serta jendela kaca lebar menghadap taman belakang.\" Jenis teks deskripsi yang digunakan penulis tersebut adalah ....",
    "options": {
      "A": "Deskripsi spasial menggambarkan ruang tempat",
      "B": "Deskripsi objektif memuat data statistik",
      "C": "Deskripsi subjektif berisi perasaan sedih",
      "D": "Deskripsi naratif menceritakan urutan peristiwa"
    },
    "correctAnswer": "A",
    "explanation": "Menggambarkan rincian ruang dan tata letak benda di dalamnya termasuk deskripsi spasial."
  },
  {
    "id": 4,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Sedang",
    "text": "Dalam teks \"Yang Lebih Penting dari Aku\", penulis menceritakan pengorbanan seorang kakak bagi adiknya dengan menempatkan dirinya langsung sebagai tokoh utama di dalam cerita menggunakan kata ganti \"aku\" dan \"kami\". Sudut pandang yang digunakan penulis tersebut adalah ....",
    "options": {
      "A": "Sudut pandang orang ketiga serba tahu",
      "B": "Sudut pandang orang pertama pelaku utama",
      "C": "Sudut pandang orang ketiga pengamat luar",
      "D": "Sudut pandang campuran tanpa tokoh utama"
    },
    "correctAnswer": "B",
    "explanation": "Penggunaan kata ganti \"aku\" sebagai tokoh utama menunjukkan sudut pandang orang pertama pelaku utama."
  },
  {
    "id": 5,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Mudah",
    "text": "Bacalah kalimat berikut: \"Ibu selalu menyiapkan bekal sarapan sejak subuh agar kami tidak terlambat berangkat ke sekolah.\" Jenis konjungsi yang ditunjukkan oleh kata bercetak miring \"agar\" pada kalimat tersebut adalah ....",
    "options": {
      "A": "Konjungsi antarkalimat menyatakan pertentangan logis",
      "B": "Konjungsi koordinatif menyatakan hubungan setara",
      "C": "Konjungsi subordinatif menyatakan hubungan tujuan",
      "D": "Konjungsi temporal menyatakan urutan waktu"
    },
    "correctAnswer": "C",
    "explanation": "Kata \"agar\" merupakan konjungsi subordinatif yang menyatakan hubungan tujuan."
  },
  {
    "id": 6,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Mudah",
    "text": "Perhatikan dua kalimat berikut: \"Ayah bekerja keras mengelola tambak bandeng di pesisir Sidoarjo setiap hari. Oleh karena itu, kebutuhan pendidikan seluruh anak-anaknya dapat terpenuhi dengan baik.\" Tanda baca koma setelah frasa \"Oleh karena itu\" wajib dibubuhkan karena frasa tersebut berfungsi sebagai ....",
    "options": {
      "A": "Kata seru penyapa tokoh cerita",
      "B": "Konjungsi intrakalimat di tengah klausa",
      "C": "Kata depan penunjuk arah tempat",
      "D": "Konjungsi antarkalimat di awal kalimat"
    },
    "correctAnswer": "D",
    "explanation": "\"Oleh karena itu\" adalah konjungsi antarkalimat di awal kalimat sehingga wajib diikuti koma."
  },
  {
    "id": 7,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "Sedang",
    "text": "Dalam sebuah paragraf deskripsi tentang suasana makan malam keluarga, penulis mengulang kata kunci \"kehangatan\" di beberapa kalimat serta menggunakan kata ganti \"mereka\" untuk merujuk pada anggota keluarga sebelumnya. Keterpaduan bentuk lahiriah antarunsur kalimat tersebut disebut ....",
    "options": {
      "A": "Kohesi melalui repetisi dan pronomina",
      "B": "Koherensi melalui kesatuan gagasan pokok",
      "C": "Deduksi melalui simpulan di awal",
      "D": "Induksi melalui rincian di akhir"
    },
    "correctAnswer": "A",
    "explanation": "Repetisi (pengulangan kata) dan pronomina (kata ganti) merupakan penanda kohesi (kepaduan bentuk)."
  },
  {
    "id": 8,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "HOTS",
    "text": "Sebuah paragraf membahas keindahan taman bunga milik ibu, tetapi kalimat ketiganya tiba-tiba menceritakan harga tiket masuk museum sejarah di pusat kota. Paragraf tersebut dinilai tidak padu secara makna karena melanggar syarat ....",
    "table": {
      "title": "Perbandingan Kohesi vs Koherensi Paragraf",
      "headers": [
        "Aspek Pembeda",
        "Kohesi (Kepaduan Bentuk)",
        "Koherensi (Kepaduan Makna)"
      ],
      "rows": [
        [
          "Fokus Utama",
          "Kerapian tata bahasa lahiriah",
          "Kelogisan alur gagasan & ide pokok"
        ],
        [
          "Ciri / Alat",
          "Repetisi kata kunci, kata ganti (pronomina), konjungsi",
          "Semua kalimat mendukung 1 gagasan utama"
        ],
        [
          "Penyebab Rusak",
          "Kata ganti ambigu / konjungsi keliru",
          "Ada kalimat sumbang (menyimpang topik)"
        ]
      ]
    },
    "options": {
      "A": "Kohesi atau penggunaan huruf kapital",
      "B": "Koherensi atau kepaduan gagasan logis",
      "C": "Ejaan atau penulisan kata serapan",
      "D": "Tipografi atau pengaturan jarak baris"
    },
    "correctAnswer": "B",
    "explanation": "Kalimat yang menyimpang dari gagasan utama paragraf merusak kepaduan makna (koherensi)."
  },
  {
    "id": 9,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "HOTS",
    "text": "Ketika mendeskripsikan acara kumpul keluarga saat Lebaran, penulis menyisipkan kosakata daerah Jawa seperti \"sungkan\" dan \"guyub\", serta kata serapan asing seperti \"harmonis\" dan \"tradisi\". Tujuan utama penggunaan kosakata serapan daerah dalam teks deskripsi adalah ....",
    "options": {
      "A": "Membingungkan pembaca dari daerah lain",
      "B": "Menggantikan seluruh kaidah bahasa baku",
      "C": "Memperkuat nuansa lokal yang hidup",
      "D": "Menghilangkan makna asli kalimat utama"
    },
    "correctAnswer": "C",
    "explanation": "Kosakata serapan daerah memperkaya pilihan kata dan menghidupkan nuansa lokal dalam deskripsi."
  },
  {
    "id": 10,
    "subjectId": "indonesia",
    "bab": "Bab 1 · Demi Keluarga",
    "topic": "Teks Deskripsi & Kohesi-Koherensi",
    "difficulty": "HOTS",
    "text": "OSIS membuat infografik bertema \"Lima Tips Menjaga Keharmonisan Keluarga di Era Digital\" yang memadukan ikon keluarga, alur baca bernomor, dan kalimat ringkas. Langkah pertama yang tepat ketika menilai kualitas infografik tersebut adalah memeriksa ....",
    "options": {
      "A": "Rumus perhitungan matematika pada tabel",
      "B": "Jumlah halaman daftar pustaka ilmiah",
      "C": "Panjang paragraf narasi tanpa gambar",
      "D": "Kesesuaian judul dan kejelasan alur"
    },
    "correctAnswer": "D",
    "explanation": "Menilai infografik dimulai dari memeriksa kesesuaian judul, kejelasan alur baca, dan keakuratan pesan."
  },
  {
    "id": 11,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Sedang",
    "text": "Nadia membaca cerpen tentang seorang pemuda yang merintis taman bacaan masyarakat di desanya, lalu guru memintanya mengubah kutipan cerpen tersebut menjadi teks prosedur berjudul \"Cara Merintis Taman Bacaan Sederhana\". Perubahan bentuk kalimat yang wajib dilakukan Nadia adalah ....",
    "options": {
      "A": "Mengubah kalimat naratif menjadi imperatif",
      "B": "Mengubah kalimat perintah menjadi tanya",
      "C": "Menghilangkan urutan tahapan kegiatan tokoh",
      "D": "Menambahkan konflik batin antar tokoh"
    },
    "correctAnswer": "A",
    "explanation": "Mengubah cerpen menjadi teks prosedur dilakukan dengan mengubah narasi menjadi kalimat perintah (imperatif) yang urut."
  },
  {
    "id": 12,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Penyuntingan EYD V & Kata Baku KBBI",
    "difficulty": "Mudah",
    "text": "Saat menyunting naskah esai bertema perpustakaan sekolah sesuai kaidah EYD V dan KBBI, kelompok siswa menemukan kalimat: \"Para pelajar membeli buku diapotek dekat sekolah sebelum mempraktekan cara mencatat katalog.\" Penulisan bentuk kata baku dan kata depan yang tepat adalah ....",
    "options": {
      "A": "diapotek dan mempraktekan sesuai ejaan",
      "B": "di apotek dan mempraktikkan sesuai KBBI",
      "C": "di apotik dan mempraktekan sesuai lisan",
      "D": "diapotik dan mempraktikan sesuai kamus"
    },
    "correctAnswer": "B",
    "explanation": "Menurut EYD V, kata depan penunjuk tempat \"di\" ditulis terpisah (\"di apotek\"), sedangkan bentuk baku KBBI untuk apotik dan praktek adalah \"apotek\" serta \"praktik\" (mempraktikkan)."
  },
  {
    "id": 13,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Mudah",
    "text": "Dalam sebuah teks prosedur membuat pembatas buku dari daun kering, bagian yang mencantumkan kertas karton, daun kering, lem kayu, gunting, dan plastik laminating termasuk ke dalam struktur ....",
    "options": {
      "A": "Langkah-langkah kerja secara kronologis urut",
      "B": "Tujuan akhir pembuatan karya kerajinan",
      "C": "Alat dan bahan yang diperlukan",
      "D": "Penegasan ulang berisi harapan penulis"
    },
    "correctAnswer": "C",
    "explanation": "Daftar perlengkapan yang digunakan untuk membuat produk termasuk struktur Alat dan Bahan."
  },
  {
    "id": 14,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Sedang",
    "text": "Bacalah urutan langkah berikut: \"(1) Siapkan daftar pertanyaan wawancara. (2) Hubungi narasumber untuk membuat janji. (3) ..., perkenalkan diri dengan santun sebelum memulai wawancara.\" Konjungsi temporal yang paling tepat untuk melengkapi bagian rumpang nomor (3) adalah ....",
    "options": {
      "A": "Tetapi narasumber menolak hadir wawancara",
      "B": "Sebab demikian wawancara segera berakhir",
      "C": "Meskipun begitu pertanyaan tidak perlu",
      "D": "Selanjutnya saat bertemu narasumber langsung"
    },
    "correctAnswer": "D",
    "explanation": "\"Selanjutnya\" adalah konjungsi temporal yang menyatakan urutan tahapan berikutnya."
  },
  {
    "id": 15,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Mudah",
    "text": "Dalam perkembangan bahasa Indonesia modern, kata asing \"download\", \"upload\", dan \"online\" diserap menjadi \"unduh\", \"unggah\", dan \"daring\". Proses penyerapan kosakata tersebut dilakukan dengan cara ....",
    "options": {
      "A": "Pungutan atau terjemahan konsep asing",
      "B": "Adopsi utuh tanpa perubahan ejaan",
      "C": "Adaptasi penyesuaian pelafalan kata asing",
      "D": "Pemotongan suku kata awal tengah"
    },
    "correctAnswer": "A",
    "explanation": "\"Unduh\", \"unggah\", dan \"daring\" merupakan hasil penyerapan melalui terjemahan konsep asing."
  },
  {
    "id": 16,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Mudah",
    "text": "Kata \"museum\", \"radio\", \"internet\", dan \"video\" diserap dari bahasa asing ke dalam bahasa Indonesia dengan mempertahankan bentuk tulisan dan ejaan aslinya. Proses penyerapan kosakata semacam ini disebut ....",
    "options": {
      "A": "Adaptasi mengubah huruf akhir kata",
      "B": "Adopsi mengambil bentuk kata utuh",
      "C": "Terjemahan mencari padanan kata daerah",
      "D": "Kreasi menciptakan istilah baru bebas"
    },
    "correctAnswer": "B",
    "explanation": "\"Museum\", \"radio\", \"internet\", dan \"video\" diserap utuh tanpa perubahan ejaan (adopsi)."
  },
  {
    "id": 17,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Sedang",
    "text": "Kata \"literasi\" (dari literacy) dan \"organisasi\" (dari organization) mengalami penyesuaian ejaan dan pelafalan agar sesuai dengan kaidah bahasa Indonesia. Proses penyerapan kedua kata tersebut tergolong ....",
    "options": {
      "A": "Terjemahan mengalihkan makna ke daerah",
      "B": "Adopsi mempertahankan ejaan asli asing",
      "C": "Adaptasi menyesuaikan ejaan bahasa Indonesia",
      "D": "Akronim menggabungkan huruf awal kata"
    },
    "correctAnswer": "C",
    "explanation": "\"Literasi\" dan \"organisasi\" disesuaikan ejaannya dengan kaidah bahasa Indonesia (adaptasi)."
  },
  {
    "id": 18,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "HOTS",
    "text": "Sebelum mewawancarai pengelola Taman Bacaan Masyarakat (TBM) di Sidoarjo, kelompok siswa menyusun daftar pertanyaan menggunakan rumus ADiKSiMBa. Kegiatan menyusun daftar pertanyaan dan membuat janji temu termasuk dalam tahap ....",
    "table": {
      "title": "Klasifikasi Jalur Penyerapan Kosakata Asing (KBBI)",
      "headers": [
        "Jenis Penyerapan",
        "Ciri & Proses",
        "Contoh Kata Serapan"
      ],
      "rows": [
        [
          "Adopsi",
          "Diserap utuh tanpa mengubah ejaan/lafal",
          "museum, radio, internet, video, bus"
        ],
        [
          "Adaptasi",
          "Disesuaikan ejaan & lafal kaidah Indonesia",
          "literacy → literasi, actor → aktor"
        ],
        [
          "Pungutan / Terjemahan",
          "Diterjemahkan konsep maknanya ke bahasa kita",
          "download → unduh, upload → unggah, online → daring"
        ]
      ]
    },
    "options": {
      "A": "Penyuntingan ejaan pada naskah akhir",
      "B": "Pelaksanaan saat merekam jawaban narasumber",
      "C": "Penyusunan laporan setelah data terkumpul",
      "D": "Persiapan sebelum pelaksanaan wawancara berlangsung"
    },
    "correctAnswer": "D",
    "explanation": "Menyusun daftar pertanyaan ADiKSiMBa dan membuat janji termasuk tahap persiapan wawancara."
  },
  {
    "id": 19,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "HOTS",
    "text": "Saat menulis esai singkat mengenai pentingnya minat baca di kalangan remaja, bagian pendahuluan esai harus memuat latar belakang masalah serta pernyataan sikap utama penulis yang disebut ....",
    "options": {
      "A": "Tesis atau gagasan utama penulis",
      "B": "Daftar pustaka dari buku rujukan",
      "C": "Biodata lengkap seluruh anggota kelompok",
      "D": "Lampiran foto kegiatan di perpustakaan"
    },
    "correctAnswer": "A",
    "explanation": "Bagian pendahuluan esai memuat latar belakang dan tesis (gagasan utama/pendirian penulis)."
  },
  {
    "id": 20,
    "subjectId": "indonesia",
    "bab": "Bab 2 · Buku-Buku Berbicara",
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "HOTS",
    "text": "Dalam sebuah laporan wawancara, bagian yang memaparkan transkrip tanya jawab atau narasi informasi yang disampaikan oleh narasumber secara sistematis disebut bagian ....",
    "options": {
      "A": "Latar belakang pemilihan topik kegiatan",
      "B": "Hasil wawancara yang diperoleh pewawancara",
      "C": "Identitas waktu dan tempat pertemuan",
      "D": "Daftar alat perekam yang digunakan"
    },
    "correctAnswer": "B",
    "explanation": "Transkrip atau narasi jawaban narasumber dimuat pada bagian Hasil Wawancara."
  },
  {
    "id": 21,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Sedang",
    "text": "Pada materi evolusi komunikasi, manusia zaman dahulu menggunakan isyarat asap dan merpati pos, kemudian berkembang menjadi telegraf pada tahun 1800-an hingga telepon cerdas pada abad ke-21. Menurut Kamus Besar Bahasa Indonesia (KBBI), internet didefinisikan sebagai ....",
    "options": {
      "A": "Pesawat penerima siaran gelombang radio",
      "B": "Alat pencetak dokumen kertas jarak jauh",
      "C": "Jaringan komunikasi elektronik menghubungkan komputer",
      "D": "Surat tertulis yang dikirim merpati"
    },
    "correctAnswer": "C",
    "explanation": "Menurut KBBI, internet adalah jaringan komunikasi elektronik yang menghubungkan jaringan komputer di seluruh dunia."
  },
  {
    "id": 22,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Mudah",
    "text": "Fajar menulis teks yang menceritakan kembali pengalaman pribadinya saat pertama kali mengikuti lomba pidato daring tingkat kabupaten dari awal persiapan hingga pengumuman juara secara kronologis. Jenis teks yang ditulis Fajar adalah ....",
    "options": {
      "A": "Teks prosedur langkah membuat video",
      "B": "Teks rekon faktual peristiwa sejarah",
      "C": "Teks rekon imajinatif cerita khayalan",
      "D": "Teks rekon pribadi pengalaman langsung"
    },
    "correctAnswer": "D",
    "explanation": "Menceritakan pengalaman pribadi masa lalu secara kronologis disebut teks rekon pribadi."
  },
  {
    "id": 23,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Mudah",
    "text": "Sebuah artikel menceritakan sejarah penemuan telepon oleh Alexander Graham Bell pada tahun 1876 berdasarkan arsip dan catatan peristiwa nyata masa lalu secara urut. Teks tersebut termasuk jenis ....",
    "options": {
      "A": "Teks rekon faktual atau informasional",
      "B": "Teks rekon pribadi pengalaman penulis",
      "C": "Teks deskripsi spasial ruang laboratorium",
      "D": "Teks eksposisi ajakan membeli telepon"
    },
    "correctAnswer": "A",
    "explanation": "Peristiwa nyata sejarah penemuan teknologi berdasarkan fakta masa lalu termasuk rekon faktual."
  },
  {
    "id": 24,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Sedang",
    "text": "Dalam struktur teks rekon, bagian pembuka yang memperkenalkan siapa tokoh yang terlibat, kapan peristiwa terjadi, dan di mana tempat kejadian berlangsung disebut ....",
    "options": {
      "A": "Urutan peristiwa secara kronologis rinci",
      "B": "Orientasi sebagai pengenalan awal peristiwa",
      "C": "Reorientasi sebagai komentar penutup opsional",
      "D": "Komplikasi sebagai puncak konflik batin"
    },
    "correctAnswer": "B",
    "explanation": "Pengenalan tokoh, waktu, dan tempat pada teks rekon disebut Orientasi."
  },
  {
    "id": 25,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Mudah",
    "text": "Perhatikan tiga kalimat berikut: (1) Telegraf mulai digunakan secara luas untuk komunikasi jarak jauh pada abad ke-19. (2) Menurut saya, penggunaan media sosial sangat bermanfaat jika digunakan secara bijak. (3) Sepertinya jaringan internet di desa terpencil akan sepenuhnya merata tahun depan. Kategori ketiga kalimat tersebut secara berurutan adalah ....",
    "options": {
      "A": "Asumsi, opini, dan fakta berurutan",
      "B": "Opini, fakta, dan asumsi berurutan",
      "C": "Fakta, opini, dan asumsi berurutan",
      "D": "Fakta, asumsi, dan opini berurutan"
    },
    "correctAnswer": "C",
    "explanation": "Kalimat (1) fakta sejarah, kalimat (2) pendapat (\"Menurut saya\", opini), kalimat (3) dugaan (\"Sepertinya\", asumsi)."
  },
  {
    "id": 26,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Mudah",
    "text": "Kata penanda seperti \"mungkin\", \"barangkali\", \"sepertinya\", dan \"diperkirakan\" dalam sebuah teks berita atau artikel komunikasi umumnya menunjukkan bahwa kalimat tersebut merupakan ....",
    "table": {
      "title": "Matriks Pembeda: Fakta, Opini, dan Asumsi",
      "headers": [
        "Kategori",
        "Karakteristik Utama",
        "Contoh Penanda Kalimat"
      ],
      "rows": [
        [
          "Fakta",
          "Pasti, terbukti nyata, ada data/waktu empiris",
          "\"Penemuan telepon dicatat tahun 1876.\""
        ],
        [
          "Opini",
          "Pendapat atau penilaian subjektif penulis",
          "\"Menurut saya, media sosial sangat bermanfaat.\""
        ],
        [
          "Asumsi",
          "Dugaan sementara yang belum terbukti kebenarannya",
          "\"Sepertinya / Mungkin / Diperkirakan sinyal rusak.\""
        ]
      ]
    },
    "options": {
      "A": "Kalimat perintah kepada pembaca umum",
      "B": "Fakta objektif berdasarkan data statistik",
      "C": "Opini resmi dari keputusan pengadilan",
      "D": "Asumsi atau dugaan belum terbukti"
    },
    "correctAnswer": "D",
    "explanation": "Kata \"mungkin\", \"sepertinya\", dan \"diperkirakan\" menandai dugaan belum terbukti (asumsi)."
  },
  {
    "id": 27,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "Sedang",
    "text": "Saat menerima pesan berantai di grup percakapan yang mengabarkan libur sekolah mendadak tanpa sumber resmi, langkah paling tepat sesuai etika komunikasi daring (netiket) adalah ....",
    "options": {
      "A": "Memeriksa kebenaran informasi sebelum membagikan",
      "B": "Langsung meneruskan pesan ke semua",
      "C": "Menambahkan komentar marah di grup",
      "D": "Menghapus aplikasi percakapan dari ponsel"
    },
    "correctAnswer": "A",
    "explanation": "Etika digital (netiket) menuntut prinsip saring sebelum sharing (verifikasi kebenaran berita)."
  },
  {
    "id": 28,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari & Pengayaan",
    "topic": "Teks Eksplanasi Fenomena Alam & Sosial",
    "difficulty": "HOTS",
    "text": "Sebuah artikel ilmiah populer menjelaskan secara berurutan mengenai mengapa dan bagaimana proses terjadinya banjir rob di wilayah pesisir timur Sidoarjo akibat pasang air laut dan penyempitan saluran air. Susunan struktur teks eksplanasi yang tepat dalam artikel tersebut adalah ....",
    "options": {
      "A": "Identifikasi awal, deskripsi bagian, simpulan",
      "B": "Pernyataan umum, deretan penjelas, interpretasi",
      "C": "Orientasi tokoh, komplikasi konflik, resolusi",
      "D": "Tujuan kerja, bahan utama, langkah urut"
    },
    "correctAnswer": "B",
    "explanation": "Teks eksplanasi menjelaskan proses sebab-akibat fenomena alam/sosial secara faktual dengan struktur: (1) Pernyataan Umum, (2) Deretan Penjelas, dan (3) Interpretasi."
  },
  {
    "id": 29,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "HOTS",
    "text": "Perhatikan kalimat berikut: \"Pada tahun 1990-an, surat elektronik atau email mulai menggantikan surat kertas dalam korespondensi perkantoran.\" Unsur kebahasaan teks rekon yang tampak pada frasa \"Pada tahun 1990-an\" adalah ....",
    "options": {
      "A": "Konjungsi syarat yang belum terjadi",
      "B": "Kata kerja perintah bagi pembaca",
      "C": "Keterangan waktu lampau yang jelas",
      "D": "Kata sifat penilaian subjektif penulis"
    },
    "correctAnswer": "C",
    "explanation": "Frasa \"Pada tahun 1990-an\" merupakan keterangan waktu lampau khas teks rekon."
  },
  {
    "id": 30,
    "subjectId": "indonesia",
    "bab": "Bab 3 · Komunikasi Ujung Jari & Pengayaan",
    "topic": "Struktur Teks Diskusi Pro dan Kontra",
    "difficulty": "HOTS",
    "text": "Forum OSIS menyusun teks diskusi bertema \"Bolehkah Siswa Membawa Ponsel ke Sekolah?\" yang memaparkan manfaat akses literasi digital sekaligus risiko gangguan konsentrasi belajar secara berimbang. Bagian teks diskusi yang memuat pendapat mendukung isu disebut ....",
    "options": {
      "A": "Isu pengenalan topik perdebatan utama",
      "B": "Simpulan jalan tengah rekomendasi akhir",
      "C": "Argumen menentang atau sudut kontra",
      "D": "Argumen mendukung atau sudut pro"
    },
    "correctAnswer": "D",
    "explanation": "Struktur teks diskusi terdiri atas Isu, Argumen Mendukung (Pro), Argumen Menentang (Kontra), dan Simpulan/Saran."
  },
  {
    "id": 31,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Sedang",
    "text": "Long time ago, the Kingdom of Jenggala and Panjalu had a long conflict before peace was finally restored in the Brantas delta area, which later became known as Sidoarjo. A story that explains the origin of a place or historical name like this is categorized as ....",
    "options": {
      "A": "A legend explaining origin of place",
      "B": "A fable with talking forest animals",
      "C": "A procedure text listing cooking steps",
      "D": "A greeting card wishing happy birthday"
    },
    "correctAnswer": "A",
    "explanation": "Cerita rakyat yang menjelaskan asal-usul nama atau tempat disebut Legend."
  },
  {
    "id": 32,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Mudah",
    "text": "Read the opening paragraph of a story: \"Once upon a time, in a quiet village near the Brantas River, lived a wise old fisherman named Ki Ageng.\" Which part of the generic structure of a narrative text does this paragraph represent?",
    "options": {
      "A": "Complication showing the climax of problem",
      "B": "Orientation introducing characters, time, and place",
      "C": "Resolution solving the conflict happily ever",
      "D": "Re-orientation stating the final moral lesson"
    },
    "correctAnswer": "B",
    "explanation": "Pengenalan tokoh (Ki Ageng), waktu (Once upon a time), dan tempat (Brantas River) adalah Orientation."
  },
  {
    "id": 33,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Mudah",
    "text": "In a narrative text, the part where the main character faces a difficult conflict, betrayal, or dangerous problem that reaches its peak is called ....",
    "options": {
      "A": "Identification where the place is described",
      "B": "Orientation where the setting is introduced",
      "C": "Complication where the conflict rises peaks",
      "D": "Re-orientation where the moral is given"
    },
    "correctAnswer": "C",
    "explanation": "Munculnya konflik hingga mencapai klimaks disebut Complication."
  },
  {
    "id": 34,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Sedang",
    "text": "Complete the sentence using the correct Simple Past Tense verb: \"Yesterday, the brave young warrior ... across the wide river to save the villagers.\"",
    "options": {
      "A": "Has swum across the wide river",
      "B": "Swims across the wide river bravely",
      "C": "Swimming across the wide river bravely",
      "D": "Swam across the wide river bravely"
    },
    "correctAnswer": "D",
    "explanation": "Simple Past Tense menggunakan V2; bentuk lampau dari swim adalah swam."
  },
  {
    "id": 35,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Mudah",
    "text": "Change the following sentence into the negative form of Simple Past Tense: \"The king built a grand palace near the river.\"",
    "options": {
      "A": "The king did not build palace",
      "B": "The king did not built palace",
      "C": "The king does not build palace",
      "D": "The king was not build palace"
    },
    "correctAnswer": "A",
    "explanation": "Kalimat negatif Simple Past menggunakan did not + V1 (did not build)."
  },
  {
    "id": 36,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Mudah",
    "text": "Look at the nominal sentence in Simple Past Tense: \"The villagers ... very grateful because the hero ... kind and honest.\" Which pair of 'to be' correctly completes the sentence?",
    "table": {
      "title": "Irregular Verbs Table (Narrative & Past Events)",
      "headers": [
        "Base Form (V1)",
        "Past Simple (V2)",
        "Past Participle (V3)",
        "Indonesian Meaning"
      ],
      "rows": [
        [
          "Swim",
          "Swam",
          "Swum",
          "Berenang"
        ],
        [
          "Build",
          "Built",
          "Built",
          "Membangun"
        ],
        [
          "Catch",
          "Caught",
          "Caught",
          "Menangkap"
        ],
        [
          "Speak",
          "Spoke",
          "Spoken",
          "Berbicara"
        ],
        [
          "Write",
          "Wrote",
          "Written",
          "Menulis"
        ]
      ]
    },
    "options": {
      "A": "Was grateful and were kind honest",
      "B": "Were grateful and was kind honest",
      "C": "Are grateful and is kind honest",
      "D": "Were grateful and were kind honest"
    },
    "correctAnswer": "B",
    "explanation": "Subjek jamak (The villagers) memakai were, sedangkan subjek tunggal (the hero) memakai was."
  },
  {
    "id": 37,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Report Text vs Descriptive Text (Bekantan)",
    "difficulty": "Sedang",
    "text": "Read this excerpt from English for Nusantara: \"Bekantan is a reddish-brown monkey with a long and big nose. Its scientific name is Nasalis larvatus, and it lives in the mangrove forests of Kalimantan.\" Based on its general scientific focus, the generic structure of this Report Text consists of ....",
    "options": {
      "A": "Orientation, Complication, Resolution, and Coda",
      "B": "Goal, Materials, Equipment, and Steps",
      "C": "General Classification and Detailed Description",
      "D": "Identification of one specific local pet"
    },
    "correctAnswer": "C",
    "explanation": "Report Text mendeskripsikan spesies/objek secara umum dan ilmiah dengan struktur General Classification (klasifikasi umum) dan Description (deskripsi ciri/habitat)."
  },
  {
    "id": 38,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Noun Groups & Has/Have in Report Text",
    "difficulty": "HOTS",
    "text": "Which sentence accurately uses a descriptive noun group and the correct Simple Present verb ('has' or 'have') to describe Indonesian endangered fauna?",
    "options": {
      "A": "Bekantan have a monkey reddish-brown long-nosed",
      "B": "Orangutans has arms long strong reddish",
      "C": "Cendrawasih birds has a tail bright yellow",
      "D": "Bekantan has a reddish-brown long-nosed appearance"
    },
    "correctAnswer": "D",
    "explanation": "Subjek tunggal (Bekantan) memakai 'has', dan urutan Noun Group yang tepat menempatkan kata sifat (reddish-brown, long-nosed) sebelum kata benda inti (appearance)."
  },
  {
    "id": 39,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "HOTS",
    "text": "Sinta says: \"I think the legend of Sidoarjo teaches us to stay united and protect our environment.\" Andi responds: \"I couldn't agree more! Unity is the key to overcoming disasters.\" Andi's expression shows ....",
    "options": {
      "A": "Complete agreement with Sinta's thoughtful opinion",
      "B": "Strong refusal to accept Sinta's idea",
      "C": "Deep doubt about the story's ending",
      "D": "Polite apology for interrupting the class"
    },
    "correctAnswer": "A",
    "explanation": "\"I couldn't agree more!\" menunjukkan persetujuan penuh (strong agreement)."
  },
  {
    "id": 40,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Passive Voice (Simple Present)",
    "difficulty": "HOTS",
    "text": "Change this active sentence from a fauna conservation report into the correct Passive Voice: \"Indonesian laws strictly protect Bekantan and their mangrove habitats.\"",
    "options": {
      "A": "Bekantan and habitats are protecting Indonesian laws",
      "B": "Bekantan and habitats are protected by laws",
      "C": "Bekantan and habitats is protected by laws",
      "D": "Bekantan and habitats were protect by laws"
    },
    "correctAnswer": "B",
    "explanation": "Passive Voice Simple Present berpola S + is/am/are + V3. Karena subjeknya jamak (Bekantan and habitats), digunakan \"are protected\"."
  },
  {
    "id": 41,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Recount Text & Sequence Connectors",
    "difficulty": "Sedang",
    "text": "Raka wrote an essay retelling his school study tour to Mount Bromo last month: \"First, our bus left Sidoarjo at midnight. After that, we watched the sunrise from Penanjakan Hill. Finally, we returned home happily.\" What type of text and generic structure did Raka write?",
    "options": {
      "A": "Report Text: Classification and Detailed Description",
      "B": "Procedure Text: Goal, Materials, and Steps",
      "C": "Recount Text: Orientation, Events, and Re-orientation",
      "D": "Narrative Text: Orientation, Complication, and Resolution"
    },
    "correctAnswer": "C",
    "explanation": "Recount Text menceritakan pengalaman perjalanan masa lalu secara kronologis memakai sequence connectors (first, after that, finally) dengan struktur Orientation, Events, dan Re-orientation."
  },
  {
    "id": 42,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Mudah",
    "text": "Change this Direct Speech into Indirect Speech: The old woman said, \"I live near the mangrove forest.\"",
    "options": {
      "A": "She said she will live there",
      "B": "She said she lives near forest",
      "C": "She said I lived near forest",
      "D": "She said she lived near forest"
    },
    "correctAnswer": "D",
    "explanation": "Direct Speech Simple Present (\"live\") berubah menjadi Simple Past (\"lived\") pada Indirect Speech, dengan pronoun menyesuaikan subjek \"she\"."
  },
  {
    "id": 43,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Mudah",
    "text": "Read the Direct Speech: Raka told his sister, \"I will visit Lusi Island tomorrow.\" What is the correct Indirect Speech form?",
    "options": {
      "A": "Raka told he would visit next",
      "B": "Raka told he will visit tomorrow",
      "C": "Raka told she would visit next",
      "D": "Raka told he visited day before"
    },
    "correctAnswer": "A",
    "explanation": "\"I\" merujuk pada Raka (\"he\"), \"will\" berubah menjadi \"would\", dan \"tomorrow\" menjadi \"the next day\"."
  },
  {
    "id": 44,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Sedang",
    "text": "Change this imperative sentence into Indirect Speech: The tour guide told the students, \"Don't throw trash into the river!\"",
    "options": {
      "A": "He told them don't throw trash",
      "B": "He told them not to throw",
      "C": "He told them to not threw",
      "D": "He told them not throwing trash"
    },
    "correctAnswer": "B",
    "explanation": "Kalimat larangan (\"Don't throw...\") berubah menjadi \"told + object + not to + V1\" (\"told them not to throw\")."
  },
  {
    "id": 45,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Mudah",
    "text": "Change this Yes/No question into Indirect Speech: Mother asked Beni, \"Did you finish reading the folktale yesterday?\"",
    "options": {
      "A": "Mother asked whether he finishes reading",
      "B": "Mother asked did he finish reading",
      "C": "Mother asked if he had finished",
      "D": "Mother asked if he will finish"
    },
    "correctAnswer": "C",
    "explanation": "Yes/No question Simple Past (\"Did you finish... yesterday?\") berubah menjadi \"asked if/whether + S + had + V3 + the day before\"."
  },
  {
    "id": 46,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Time Shifts",
    "difficulty": "Mudah",
    "text": "Study the Direct to Indirect Speech shift table below. If Santi said, \"I will visit my grandmother tomorrow,\" how do you report her statement correctly?",
    "table": {
      "title": "Direct to Indirect (Reported) Speech Shift Rules",
      "headers": [
        "Direct Speech Element",
        "Indirect / Reported Shift",
        "Practical Example"
      ],
      "rows": [
        [
          "Simple Present (\"live\")",
          "Simple Past (\"lived\")",
          "\"I live here\" → He said he lived there"
        ],
        [
          "Modal \"will\"",
          "Modal \"would\"",
          "\"I will help\" → She said she would help"
        ],
        [
          "Imperative (\"Don't talk!\")",
          "\"told + object + not to talk\"",
          "Teacher told us not to talk"
        ],
        [
          "Time: \"tomorrow\"",
          "\"the next day / following day\"",
          "...would come the next day"
        ]
      ]
    },
    "options": {
      "A": "Santi said she will visit tomorrow",
      "B": "Santi said I would visit tomorrow",
      "C": "Santi said she visits next day",
      "D": "Santi said she would visit next"
    },
    "correctAnswer": "D",
    "explanation": "Sesuai tabel aturan shift, \"I\" menjadi \"she\", \"will\" mundur menjadi \"would\", dan \"tomorrow\" menjadi \"the next day\"."
  },
  {
    "id": 47,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Past Continuous Tense (While / When)",
    "difficulty": "Sedang",
    "text": "Complete this Recount Text sentence using the correct Past Continuous Tense: \"While we ... photos of the mangrove forest, a friendly fisherman waved at our boat.\"",
    "options": {
      "A": "were taking photos of the forest",
      "B": "was taking photos of the forest",
      "C": "are taking photos of the forest",
      "D": "were took photos of the forest"
    },
    "correctAnswer": "A",
    "explanation": "Setelah \"while\" digunakan Past Continuous Tense (was/were + V-ing) untuk aktivitas yang sedang berlangsung; subjek jamak \"we\" memakai \"were taking\"."
  },
  {
    "id": 48,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Past Continuous + Simple Past (When)",
    "difficulty": "HOTS",
    "text": "Combine the ongoing trip activity and the sudden interruption correctly: \"The students ... across the sea toward Lusi Island when a sudden rain ... down.\"",
    "options": {
      "A": "sailed across the sea when poured",
      "B": "were sailing across when rain poured",
      "C": "was sailing across when rain pouring",
      "D": "are sailing across when rain pours"
    },
    "correctAnswer": "B",
    "explanation": "Aktivitas panjang yang sedang berlangsung memakai Past Continuous (were sailing), sedangkan kejadian singkat penyela setelah \"when\" memakai Simple Past V2 (poured)."
  },
  {
    "id": 49,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Linking Verbs (Lusi Island)",
    "difficulty": "HOTS",
    "text": "Which sentence from a descriptive text uses relating/linking verbs and adjectives correctly to describe a specific tourist wonder like Lusi Island?",
    "options": {
      "A": "The boat ride were very exciting",
      "B": "The visitors walks along wooden bridge",
      "C": "The mangrove forest is lush peaceful",
      "D": "Many birds flies above green trees"
    },
    "correctAnswer": "C",
    "explanation": "\"The mangrove forest is lush and peaceful\" menggunakan linking verb \"is\" dan adjectives \"lush, peaceful\" secara tepat."
  },
  {
    "id": 50,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Short Answer",
    "difficulty": "HOTS",
    "text": "Look at the sentence in a descriptive guide: \"Does the boat trip from Tlocor Pier to Lusi Island take twenty minutes?\" Which short answer is grammatically correct?",
    "options": {
      "A": "Yes, it did took twenty minutes",
      "B": "Yes, it do take twenty minutes",
      "C": "Yes, it is take twenty minutes",
      "D": "Yes, it does take twenty minutes"
    },
    "correctAnswer": "D",
    "explanation": "Pertanyaan Simple Present dengan auxiliary \"Does... it\" dijawab dengan \"Yes, it does\"."
  },
  {
    "id": 51,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Sedang",
    "text": "Reog Cemandi is a famous traditional performing art from Cemandi Village, Sedati District, Sidoarjo. Read this sentence: \"Our school dance team has performed Reog Cemandi at the provincial cultural festival.\" Which tense is used in this sentence?",
    "options": {
      "A": "Present Perfect Tense showing past experience",
      "B": "Simple Past Tense with specific time",
      "C": "Simple Present Tense showing daily habit",
      "D": "Past Continuous Tense showing ongoing action"
    },
    "correctAnswer": "A",
    "explanation": "Pola \"has performed\" menunjukkan Present Perfect Tense untuk pengalaman masa lalu tanpa waktu spesifik."
  },
  {
    "id": 52,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Mudah",
    "text": "Choose the correct auxiliary verb and past participle (V3) to complete the sentence: \"Nadia ... never ... Reog Cemandi live on stage before.\"",
    "options": {
      "A": "Have never watched Reog Cemandi live",
      "B": "Has never watched Reog Cemandi live",
      "C": "Has never watch Reog Cemandi live",
      "D": "Had never watching Reog Cemandi live"
    },
    "correctAnswer": "B",
    "explanation": "Subjek tunggal Nadia memakai \"has\" diikuti V3 \"watched\"."
  },
  {
    "id": 53,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Mudah",
    "text": "Look at the dialogue: Teacher: \"... you ever ... to Sedati to see the traditional art rehearsal?\" Student: \"Yes, I have. I went there last month.\" Which words correctly complete the teacher's question?",
    "options": {
      "A": "Did you ever gone to Sedati",
      "B": "Has you ever went to Sedati",
      "C": "Have you ever gone to Sedati",
      "D": "Have you ever go to Sedati"
    },
    "correctAnswer": "C",
    "explanation": "Subjek \"you\" dalam pertanyaan Present Perfect memakai \"Have + you + ever + V3 (gone)\"."
  },
  {
    "id": 54,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Sedang",
    "text": "Choose the correct time expression to complete this Present Perfect Tense sentence: \"The cultural community in Sidoarjo has preserved Reog Cemandi ... more than fifty years.\"",
    "options": {
      "A": "Last week more than fifty years",
      "B": "Since more than fifty years now",
      "C": "Yesterday more than fifty years ago",
      "D": "For more than fifty years now"
    },
    "correctAnswer": "D",
    "explanation": "\"For\" digunakan untuk menyatakan durasi/rentang waktu (\"more than fifty years\")."
  },
  {
    "id": 55,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Mudah",
    "text": "Read this sentence: \"The performers have practiced the traditional drum rhythms ... early this morning.\" Why is \"since\" the correct word to fill in the blank?",
    "options": {
      "A": "Because it shows starting point time",
      "B": "Because it shows total duration hours",
      "C": "Because the sentence is negative form",
      "D": "Because the action happens every Sunday"
    },
    "correctAnswer": "A",
    "explanation": "\"Since\" digunakan untuk menyatakan titik waktu dimulainya suatu kegiatan (\"early this morning\")."
  },
  {
    "id": 56,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Mudah",
    "text": "Which sentence correctly uses the word \"yet\" in Present Perfect Tense?",
    "table": {
      "title": "Simple Past vs Present Perfect Tense Comparison",
      "headers": [
        "Tense",
        "Pattern (Formula)",
        "Time Signals",
        "Usage"
      ],
      "rows": [
        [
          "Simple Past",
          "S + V2 (verbal) / S + was/were",
          "yesterday, last week, in 2020",
          "Completed action at specific past time"
        ],
        [
          "Present Perfect",
          "S + have/has + V3",
          "for, since, already, ever, never, yet",
          "Action with current result / life experience"
        ]
      ]
    },
    "options": {
      "A": "The dancers have yet worn costumes",
      "B": "The dancers haven't worn costumes yet",
      "C": "The dancers yet haven't worn costumes",
      "D": "The dancers didn't wore costumes yet"
    },
    "correctAnswer": "B",
    "explanation": "Kata \"yet\" pada Present Perfect diletakkan di akhir kalimat negatif atau tanya."
  },
  {
    "id": 57,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "Sedang",
    "text": "Compare these two sentences: (1) I visited Lusi Island with my family last Sunday. (2) I have visited Lusi Island three times. Why does sentence (1) use Simple Past Tense while sentence (2) uses Present Perfect Tense?",
    "options": {
      "A": "Negative command versus polite direct question",
      "B": "Future plan versus daily routine habit",
      "C": "Specific past time versus unspecified experience",
      "D": "Plural subject versus singular third subject"
    },
    "correctAnswer": "C",
    "explanation": "Simple Past (1) memakai waktu lampau spesifik (\"last Sunday\"), sedangkan Present Perfect (2) menyatakan pengalaman tanpa waktu spesifik."
  },
  {
    "id": 58,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "HOTS",
    "text": "Change this sentence into the negative form of Present Perfect Tense: \"The musicians have prepared the traditional instruments.\"",
    "options": {
      "A": "They have not prepare instruments yet",
      "B": "They has not prepared instruments yet",
      "C": "They did not prepared instruments yet",
      "D": "They have not prepared instruments yet"
    },
    "correctAnswer": "D",
    "explanation": "Bentuk negatif Present Perfect untuk subjek jamak adalah \"have not + V3 (prepared)\"."
  },
  {
    "id": 59,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "HOTS",
    "text": "Which list contains the correct Past Participle (V3) forms of the verbs \"sing\", \"win\", \"wear\", and \"write\"?",
    "options": {
      "A": "Sung, won, worn, and written correctly",
      "B": "Sang, won, wore, and wrote correctly",
      "C": "Singed, winned, weared, and writed correctly",
      "D": "Sung, win, worn, and writing correctly"
    },
    "correctAnswer": "A",
    "explanation": "Bentuk V3 yang tepat: sing-sang-sung, win-won-won, wear-wore-worn, write-wrote-written."
  },
  {
    "id": 60,
    "subjectId": "english",
    "bab": "Chapter 3 · Journey to Fantasy & Specific Wonders",
    "topic": "Descriptive Text & Present Perfect",
    "difficulty": "HOTS",
    "text": "Read the short paragraph: \"Reog Cemandi has been an iconic cultural heritage of Sidoarjo for decades. Many young students have joined the local art studio to learn its unique movements. They have already performed in several regional events.\" What is the main idea of the paragraph?",
    "options": {
      "A": "Steps to build a wooden boat",
      "B": "Preservation and performance of Reog Cemandi",
      "C": "A legend about two warring kingdoms",
      "D": "Ingredients for cooking traditional Sidoarjo food"
    },
    "correctAnswer": "B",
    "explanation": "Paragraf tersebut membahas pelestarian dan pementasan kesenian Reog Cemandi oleh generasi muda Sidoarjo."
  },
  {
    "id": 61,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Sedang",
    "text": "Gatekna cuplikan teks iki: \"Ing ngarep regol omah wis dipasang tarub lan tuwuhan. Ana gedhang raja setandhan ing kiwa tengene kori, tebu wulung sepasang, sarta cengkir gadhing sarakit sing ditata asri.\" Bageyan struktur teks dheskripsi upacara adat Jawa kasebut kalebu ....",
    "options": {
      "A": "Dudutan ngandharake pitutur luhur penganten",
      "B": "Idhentifikasi ngenalake jeneng upacara adat",
      "C": "Dheskripsi bagean ngrinci ubarampe tarub",
      "D": "Orientasi ngenalake paraga crita wayang"
    },
    "correctAnswer": "C",
    "explanation": "Cuplikan kasebut ngrinci ubarampe tarub, mula kalebu Dheskripsi Bagean."
  },
  {
    "id": 62,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Mudah",
    "text": "Nalika pasang tarub sedina sadurunge ijab kabul, dipasang tebu Arjuna (tebu wulung) sepasang ing kiwa tengene lawang regol. Pralambang utawa makna filosofis saka pemasangan tebu wulung kasebut yaiku ....",
    "options": {
      "A": "Nduweni watak luhur kaya raja",
      "B": "Sandhang pangan tansah kecukupan terus",
      "C": "Kalis saka sakehing alangan sambekala",
      "D": "Antebing kalbu mantep atine penganten"
    },
    "correctAnswer": "D",
    "explanation": "Tebu wulung (Arjuna) pralambang antebing kalbu (mantep atine penganten)."
  },
  {
    "id": 63,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Mudah",
    "text": "Saliyane tebu wulung, ing tarub uga dipasang gedhang raja setandhan (loro uwit) lan pari sagedheng. Makna pralambang saka gedhang raja ing upacara adat mantu Jawa yaiku ....",
    "options": {
      "A": "Penganten nduweni watak luhur mulya",
      "B": "Penganten tansah kuwat ngadhepi pacoban",
      "C": "Penganten enggal pinaringan momongan akeh",
      "D": "Penganten ora tau nandhang susah"
    },
    "correctAnswer": "A",
    "explanation": "Gedhang raja pralambang supaya penganten nduweni watak luhur kaya raja."
  },
  {
    "id": 64,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Sedang",
    "text": "Ing urut-urutan upacara penganten adat Jawa, adicara wengi sadurunge ijab kabul nalika calon penganten putri dipingit ana ing kamar lan dirias alus tanpa paes minangka pralambang rawuhe para widadari diarani ....",
    "options": {
      "A": "Siraman nganggo banyu kembang setaman",
      "B": "Midodareni ing wengi sadurunge ijab",
      "C": "Sinduran dikemuli kain dening rama",
      "D": "Kacar-kucur maringake guna kaya garwa"
    },
    "correctAnswer": "B",
    "explanation": "Midodareni ditindakake ing wengi sadurunge ijab kabul."
  },
  {
    "id": 65,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Mudah",
    "text": "Nalika upacara panggih penganten, penganten kakung ngidak endhog pitik nganti pecah banjur penganten putri mijiki sikile penganten kakung nganggo banyu kembang setaman. Tata cara iki diarani ....",
    "options": {
      "A": "Bobot timbang dipangku dening bapake",
      "B": "Balangan gantal mbalang suruh dilinting",
      "C": "Wiji dadi pralambang bekti garwa",
      "D": "Dulangan dhahar sekul punar bareng"
    },
    "correctAnswer": "C",
    "explanation": "Ngidak endhog banjur mijiki sikile penganten kakung diarani Wiji Dadi."
  },
  {
    "id": 66,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Mudah",
    "text": "Upacara adat Jawa nalika penganten kakung ngilingake dhuwit receh, beras kuning, kacang-kacangan, lan empon-empon menyang pangkon kain sing dicekel penganten putri minangka pralambang tanggung jawab menehi nafkah diarani ....",
    "table": {
      "title": "Ubarampe Pasang Tarub & Pralambang Makna Filosofis",
      "headers": [
        "Ubarampe Tarub",
        "Pralambang (Makna Filosofis)",
        "Karep / Pangajab"
      ],
      "rows": [
        [
          "Tebu Wulung (Sepasang)",
          "Antebing kalbu (mantep atine)",
          "Tekad bulat lan mantep mbangun bale wisma"
        ],
        [
          "Gedhang Raja (Setandhan)",
          "Kaelokan lan watak luhur raja",
          "Keluarga mulya, ngayomi, lan pinunjul"
        ],
        [
          "Cengkir Gadhing",
          "Kencenging pikir (pikirane wening)",
          "Pikirane resik lan suci anggone bebojoan"
        ],
        [
          "Godhong Alang-alang",
          "Nyingkirake sakabehing godha",
          "Kalis ing sambekala (luput saka bebaya)"
        ]
      ]
    },
    "options": {
      "A": "Lamaran srah-srahan tanda iketan manten",
      "B": "Sungkeman nyuwun pangestu wong tuwa",
      "C": "Dodol dhawet dening rama ibu",
      "D": "Kacar-kucur utawa tampa kaya garwa"
    },
    "correctAnswer": "D",
    "explanation": "Kacar-kucur (tampa kaya) pralambang tanggung jawab suami maringi nafkah marang garwa."
  },
  {
    "id": 67,
    "subjectId": "jawa",
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
    "difficulty": "Sedang",
    "text": "Papan mirunggan ing senthong tengah omah adat Jawa sing dipajang kain cindhe, kasur, bantal, guling, lan ubarampe sesaji kanggo lungguhe penganten sarimbit sawise upacara panggih diarani ....",
    "options": {
      "A": "Krobongan minangka pajangan kamulyan penganten",
      "B": "Pendhapa minangka papan nampa tamu",
      "C": "Pawon minangka papan masak dhaharan",
      "D": "Gandhok minangka kamar anak lanang"
    },
    "correctAnswer": "A",
    "explanation": "Krobongan yaiku pajangan mirunggan ing senthong tengah kanggo penganten sarimbit."
  },
  {
    "id": 68,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat Dhandhanggula",
    "difficulty": "HOTS",
    "text": "Tembang macapat Dhandhanggula nduweni watak luwes, resep, manis, lan ngresepake ati. Cacahing gatra saben sapada ing tembang macapat Dhandhanggula yaiku ....",
    "options": {
      "A": "Pitung gatra saben sapada tembang",
      "B": "Sepuluh gatra saben sapada tembang",
      "C": "Sangang gatra saben sapada tembang",
      "D": "Limang gatra saben sapada tembang"
    },
    "correctAnswer": "B",
    "explanation": "Tembang Dhandhanggula dumadi saka 10 gatra saben sapada."
  },
  {
    "id": 69,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat Dhandhanggula",
    "difficulty": "HOTS",
    "text": "Paugeran guru wilangan lan guru lagu tembang macapat Dhandhanggula saka gatra kapisan nganti gatra kaping sepuluh kang bener yaiku ....",
    "options": {
      "A": "12u, 6a, 8i, 12a, 7i, 8u, 8a, 10i, 9a, 7u",
      "B": "8a, 11i, 8u, 7a, 12u, 8a, 8i, 10a, 9i, 7a",
      "C": "10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a",
      "D": "10i, 6o, 10e, 10i, 6i, 6u, 8a, 12i, 7a, 8u"
    },
    "correctAnswer": "C",
    "explanation": "Paugeran Dhandhanggula: 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a."
  },
  {
    "id": 70,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Serat Tripama & Tri Prakara",
    "difficulty": "HOTS",
    "text": "Ing Serat Tripama pupuh Dhandhanggula anggitan KGPAA Mangkunegara IV, Patih Suwanda saka negara Maespati dicritakake nduweni telung watak utama (Tri Prakara) sing patut dituladhani dening para prajurit, yaiku ....",
    "options": {
      "A": "Nesu, kasar, lan gampang menyerah",
      "B": "Sugih, umuk, lan srakah bandha",
      "C": "Wedi, mundur, lan lali marang",
      "D": "Guna, kaya, lan purun satriya"
    },
    "correctAnswer": "D",
    "explanation": "Tri Prakara Patih Suwanda ing Serat Tripama yaiku Guna, Kaya, lan Purun."
  },
  {
    "id": 71,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Basa Rinengga (Saroja, Entar, Pepindhan)",
    "difficulty": "Sedang",
    "text": "Gatekna tembung basa rinengga ing ukara iki: (1) \"Bocah kuwi dawa tangane mula kanca-kancane padha waspada.\" (2) \"Kita kudu tansah andhap asor marang wong tuwa.\" Jinis basa rinengga nomer (1) lan (2) kanthi urut yaiku ....",
    "options": {
      "A": "Tembung entar lan tembung saroja",
      "B": "Tembung saroja lan tembung pepindhan",
      "C": "Tembung paribasan lan purwakanthi swara",
      "D": "Tembung pepindhan lan cangkriman wancahan"
    },
    "correctAnswer": "A",
    "explanation": "\"Dawa tangane\" (seneng nyolong) iku tembung entar (makna kiasan), dene \"andhap asor\" (rendah hati, rong tembung padha tegese) iku tembung saroja."
  },
  {
    "id": 72,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
    "difficulty": "Mudah",
    "text": "Jeneng pujangga utawa pangripta tembang sing disamarake lan didhelikake ing saben wiwitaning gatra utawa pedhotan wanda sajeroning karya sastra Jawa diarani ....",
    "options": {
      "A": "Tembung garba kang disuda wandane",
      "B": "Sandi asma jeneng kang sinamar",
      "C": "Wangsalan kang ngemu batangane dhewe",
      "D": "Paribasan kang ajeg panganggone"
    },
    "correctAnswer": "B",
    "explanation": "Sandi asma yaiku jeneng pangripta sing disamarake ing sajeroning tembang."
  },
  {
    "id": 73,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
    "difficulty": "Mudah",
    "text": "Gatekna cangkriman wancahan iki: \"Pakboletus\" lan \"Burnaskopen\". Batangan utawa tegese cangkriman wancahan kasebut kanthi urut yaiku ....",
    "options": {
      "A": "Tapak jaran dalan alus lan sega panas enak",
      "B": "Bapak tuku lele satus lan bubur ketan dipangan",
      "C": "Tapak kebo lelene satus lan bubur panas kokopen",
      "D": "Kebo mangan suket alus lan kopi panas legi"
    },
    "correctAnswer": "C",
    "explanation": "Pakboletus = tapak kebo lelene satus; burnaskopen = bubur panas kokopen."
  },
  {
    "id": 74,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
    "difficulty": "Sedang",
    "text": "Cangkriman pepindhan kang unine \"Sega sekepel dirubung tinggi\" lan \"Pitik walik saba kebon\" batangane yaiku ....",
    "options": {
      "A": "Woh gedhang lan woh pelem",
      "B": "Woh duren lan woh nangka",
      "C": "Woh manggis lan woh rambutan",
      "D": "Woh salak lan woh nanas"
    },
    "correctAnswer": "D",
    "explanation": "Sega sekepel dirubung tinggi = salak; pitik walik saba kebon = nanas."
  },
  {
    "id": 75,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Sandhangan",
    "difficulty": "Mudah",
    "text": "Aksara swara ing aksara Jawa cacahe ana lima (A, I, U, E, O) sing gunane kanggo nulis tembung manca utawa jeneng kutha/wong supaya cetha pangucapane. Aturan panulisan aksara swara kang trep yaiku ....",
    "options": {
      "A": "Ora kena dadi pasangan pepet",
      "B": "Kena dadi pasangan ing tengah",
      "C": "Kena diwenehi wulu lan suku",
      "D": "Mung ditulis ing pungkasaning ukara"
    },
    "correctAnswer": "A",
    "explanation": "Aksara swara ora kena dadi pasangan lan ora kena diwenehi sandhangan swara maneh."
  },
  {
    "id": 76,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Sandhangan",
    "difficulty": "Mudah",
    "text": "Tembung \"Agustus\" lan \"Oktober\" yen ditulis nganggo aksara Jawa nggunakake aksara swara kang bener yaiku ....",
    "table": {
      "title": "Paugeran Macapat Dhandhanggula (10 Gatra)",
      "headers": [
        "Gatra (Baris)",
        "Guru Wilangan (Cacahing Wanda)",
        "Guru Lagu (Dhawahing Swara)"
      ],
      "rows": [
        [
          "Gatra 1 & 2",
          "10 wanda / 10 wanda",
          "Swara: i / Swara: a"
        ],
        [
          "Gatra 3 & 4",
          "8 wanda / 7 wanda",
          "Swara: e / Swara: u"
        ],
        [
          "Gatra 5 & 6",
          "9 wanda / 7 wanda",
          "Swara: i / Swara: a"
        ],
        [
          "Gatra 7 & 8",
          "6 wanda / 8 wanda",
          "Swara: u / Swara: a"
        ],
        [
          "Gatra 9 & 10",
          "12 wanda / 7 wanda",
          "Swara: i / Swara: a"
        ]
      ]
    },
    "options": {
      "A": "ꦲꦒꦸꦱ꧀ꦠꦸꦱ꧀ lan ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ kanthi trep",
      "B": "ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀ lan ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ kanthi trep",
      "C": "ꦆꦒꦸꦱ꧀ꦠꦸꦱ꧀ lan ꦈꦏ꧀ꦠꦺꦴꦧꦼꦂ kanthi trep",
      "D": "ꦌꦒꦸꦱ꧀ꦠꦸꦱ꧀ lan ꦄꦏ꧀ꦠꦺꦴꦧꦼꦂ kanthi trep"
    },
    "correctAnswer": "B",
    "explanation": "Agustus = ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀; Oktober = ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ."
  },
  {
    "id": 77,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Sandhangan Panyigeg Wanda Aksara Jawa",
    "difficulty": "Sedang",
    "text": "Ing panulisan aksara Jawa, yen kepengin nulis suku kata mati ing pungkasan wanda kanthi swara \"-h\", \"-r\", lan \"-ng\" (tuladhane tembung \"gajah\", \"pasar\", lan \"kacang\"), sandhangan panyigeg wanda sing digunakake kanthi urut yaiku ....",
    "options": {
      "A": "Wulu, suku, lan taling tarung",
      "B": "Pepet, layar, lan pangkon akhir",
      "C": "Wignyan, layar, lan cecak panyigeg",
      "D": "Cecak, wignyan, lan taling biasa"
    },
    "correctAnswer": "C",
    "explanation": "Sandhangan panyigeg wanda: wignyan (-h, kaya ing gajah), layar (-r, kaya ing pasar), lan cecak (-ng, kaya ing kacang)."
  },
  {
    "id": 78,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Sandhangan",
    "difficulty": "HOTS",
    "text": "Wujud panulisan tembung serapan \"zakat\" lan \"fitrah\" nganggo aksara rekan kang bener yaiku ....",
    "options": {
      "A": "ꦒ꦳ꦏꦠ꧀ lan ꦗ꦳ꦶꦠꦿꦃ nganggo cecak telu",
      "B": "ꦗꦏꦠ꧀ lan ꦥꦶꦠꦿꦃ tanpa cecak telu",
      "C": "ꦢ꦳ꦏꦠ꧀ lan ꦏ꦳ꦶꦠꦿꦃ nganggo cecak telu",
      "D": "ꦗ꦳ꦏꦠ꧀ lan ꦥ꦳ꦶꦠꦿꦃ nganggo cecak telu"
    },
    "correctAnswer": "D",
    "explanation": "Zakat = ꦗ꦳ꦏꦠ꧀; fitrah = ꦥ꦳ꦶꦠꦿꦃ nganggo aksara rekan za lan fa."
  },
  {
    "id": 79,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Sandhangan",
    "difficulty": "HOTS",
    "text": "Aksara murda cacahe ana wolu (Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba) sing gunane minangka pakurmatan kanggo nulis jeneng gelar, papan panggonan, utawa wong luhur. Paugeran panulisan aksara murda kang bener yaiku ....",
    "options": {
      "A": "Cukup siji aksara murda ngarep",
      "B": "Kabeh aksara ing tembung murda",
      "C": "Aksara murda kena dipangkon mburi",
      "D": "Ora bisa dadi pasangan aksara"
    },
    "correctAnswer": "A",
    "explanation": "Aksara murda cukup ditulis siji ing aksara ngarep dhewe saben saktembung sing ana murdane."
  },
  {
    "id": 80,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Sandhangan",
    "difficulty": "HOTS",
    "text": "Jeneng kutha \"Surabaya\" lan \"Sidoarjo\" yen ditulis nganggo aksara murda ing wiwitaning tembung kang trep yaiku ....",
    "options": {
      "A": "ꦱꦸꦫꦨꦪ lan ꦱꦶꦢꦺꦴꦲꦂꦗ tanpa murda",
      "B": "ꦯꦸꦫꦧꦪ lan ꦯꦶꦢꦺꦴꦲꦂꦗ kanthi murda",
      "C": "ꦯꦸꦫꦨꦪ lan ꦯꦶꦢꦺꦴꦲꦂꦗ murda kabeh",
      "D": "ꦯꦸꦫꦧꦪ lan ꦯꦶꦢꦺꦴꦄꦂꦗ nganggo swara"
    },
    "correctAnswer": "B",
    "explanation": "Surabaya = ꦯꦸꦫꦧꦪ (Sa murda); Sidoarjo = ꦯꦶꦢꦺꦴꦲꦂꦗ (Sa murda)."
  },
  {
    "id": 81,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Sedang",
    "text": "Ing panulisan angka Jawa, saben nulis angka kudu diapit dening tanda wacan khusus supaya ora kliru diwaca kaya aksara Jawa biasa. Tanda wacan pengapit angka Jawa kasebut diarani ....",
    "options": {
      "A": "Pada lingsa ing tengahing ukara",
      "B": "Pada lungsi ing pungkasaning ukara",
      "C": "Pada pangkat ing ngarep mburi",
      "D": "Adeg-adeg ing wiwitaning paragraf anyar"
    },
    "correctAnswer": "C",
    "explanation": "Angka Jawa wajib diapit Pada Pangkat (꧇ ... ꧇)."
  },
  {
    "id": 82,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Mudah",
    "text": "Gatekna tulisan angka Jawa iki: ꦠꦁꦒꦭ꧀꧇꧑꧗꧇ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀꧇꧑꧙꧔꧕꧇. Tulisan aksara Jawa kasebut yen diwaca nganggo aksara Latin unine yaiku ....",
    "options": {
      "A": "Tanggal 27 Agustus 1954 trep",
      "B": "Tanggal 18 Agustus 1945 trep",
      "C": "Tanggal 17 Oktober 1945 trep",
      "D": "Tanggal 17 Agustus 1945 trep"
    },
    "correctAnswer": "D",
    "explanation": "ꦠꦁꦒꦭ꧀꧇꧑꧗꧇ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀꧇꧑꧙꧔꧕꧇ unine Tanggal 17 Agustus 1945."
  },
  {
    "id": 83,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Mudah",
    "text": "Seni pagelaran wayang sing wis diakui UNESCO minangka warisan budaya donya nduweni rong sumber crita baku (babon), yaiku wiracarita Ramayana lan Mahabharata. Pujangga sing nganggit crita Ramayana yaiku ....",
    "options": {
      "A": "Empu Walmiki pangripta kitab Ramayana",
      "B": "Empu Wiyasa pangripta kitab Mahabharata",
      "C": "Empu Sedah pangripta kitab Bharatayuddha",
      "D": "Empu Kanwa pangripta kitab Arjunawiwaha"
    },
    "correctAnswer": "A",
    "explanation": "Kitab Ramayana dianggit dening Empu Walmiki, dene Mahabharata dening Empu Wiyasa."
  },
  {
    "id": 84,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Sedang",
    "text": "Ing lakon pewayangan Ramayana, salah sawijining paraga saka negara Alengka sing nduweni watak satriya sejati, tresna marang tanah kelairane, lan maju perang mbela negara senajan ngerti kakange (Prabu Dasamuka) tumindak salah yaiku ....",
    "options": {
      "A": "Raden Indrajit putra Prabu Dasamuka",
      "B": "Raden Kumbakarna satriya negara Alengka",
      "C": "Patih Prahasta patih negara Alengka",
      "D": "Raden Subali raja guwa Kiskendha"
    },
    "correctAnswer": "B",
    "explanation": "Kumbakarna maju perang dudu mbela angkarane Dasamuka, nanging mbela tanah kelairane Alengka."
  },
  {
    "id": 85,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Mudah",
    "text": "Adhine Prabu Dasamuka sing nduweni watak jujur, wicaksana, wani ngelingake kakange supaya mbalekake Dewi Sinta marang Prabu Rama, lan pungkasane mihak marang bebener ing pihak Prabu Rama yaiku ....",
    "options": {
      "A": "Patih Marica malih kidang kencana",
      "B": "Raden Kumbakarna watak raseksa turu",
      "C": "Raden Gunawan Wibisana watak wicaksana",
      "D": "Prabu Rahwana raja angkara murka"
    },
    "correctAnswer": "C",
    "explanation": "Raden Wibisana watake jujur lan mbela bebener ing pihak Prabu Rama."
  },
  {
    "id": 86,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Mudah",
    "text": "Kethek putih utusane Prabu Rama sing nduweni watak setya tuhu, kendel, sekti mandraguna nalika diutus dadi duta menyang Taman Argasoka negara Alengka kanggo nemoni Dewi Sinta yaiku ....",
    "table": {
      "title": "Klasifikasi Aksara Jawa Khusus Kelas IX",
      "headers": [
        "Jinis Aksara",
        "Cacah & Karakteristik",
        "Guna / Paedah Penulisan"
      ],
      "rows": [
        [
          "Aksara Swara (5)",
          "ꦄ (A), ꦆ (I), ꦈ (U), ꦌ (E), ꦎ (O)",
          "Nulis tembung manca/wulan (Agustus, Oktober)"
        ],
        [
          "Aksara Rekan (5)",
          "ꦗ꦳ (Za), ꦥ꦳ (Fa/Va), ꦑ꦳ (Kha), ꦢ꦳ (Dza), ꦒ꦳ (Gha)",
          "Nulis basa Arab nganggo cecak telu (zakat, fitrah)"
        ],
        [
          "Aksara Murda (8)",
          "Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba",
          "Pakurmatan asma kutha/priyayi (cukup siji ngarep)"
        ],
        [
          "Angka Jawa (10)",
          "꧑ ꧒ ꧓ ꧔ ꧕ ꧖ ꧗ ꧘ ꧙ ꧐",
          "Wajib diapit Pada Pangkat (꧇...꧇)"
        ]
      ]
    },
    "options": {
      "A": "Anggada anake Resi Subali Kiskendha",
      "B": "Sugriwa raja kethek ing Kiskendha",
      "C": "Subali kakange Sugriwa sing sekti",
      "D": "Anoman utawa Senggana duta utama"
    },
    "correctAnswer": "D",
    "explanation": "Anoman (Senggana) dadi dutane Prabu Rama menyang Taman Argasoka Alengka."
  },
  {
    "id": 87,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "Sedang",
    "text": "Pitutur luhur (amanat) utama kang bisa kapethik saka lakon pewayangan Ramayana antarane Prabu Rama nglawan Prabu Dasamuka yaiku ....",
    "options": {
      "A": "Bebener dan kabecikan mesthi ngalahake",
      "B": "Kasugihan bandha bisa tuku kabeh",
      "C": "Wong kuwat oleh tumindak sawenang-wenang",
      "D": "Nesu lan angkara nggawa katentreman"
    },
    "correctAnswer": "A",
    "explanation": "Amanat utama Ramayana yaiku bebener lan kabecikan (sura dira jayaningrat lebur dening pangastuti) mesthi menang nglawan angkara murka."
  },
  {
    "id": 88,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "HOTS",
    "text": "Nalika nyritakake ringkesan crita wayang marang bapak/ibu guru ing ngarep kelas, siswa kudu migunakake basa krama alus. Ukara basa krama alus kang trep kanggo nyritakake Prabu Rama yaiku ....",
    "options": {
      "A": "Prabu Rama ngomong karo Raden Lesmana",
      "B": "Prabu Rama dhawuh dhateng Raden Lesmana",
      "C": "Prabu Rama kandha marang Raden Lesmana",
      "D": "Prabu Rama celathu dhumateng Raden Lesmana"
    },
    "correctAnswer": "B",
    "explanation": "\"Dhawuh\" lan \"dhateng\" minangka tembung krama alus/inggil kanggo tokoh agung."
  },
  {
    "id": 89,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "HOTS",
    "text": "Ing basa krama alus, tembung ngoko \"lunga\", \"teka\", lan \"mangan\" yen diowahi dadi tembung krama inggil kanggo wong sing diajeni yaiku ....",
    "options": {
      "A": "Mlaku, teka, lan mangan alus",
      "B": "Kesah, dugi, lan nedha alus",
      "C": "Tindak, rawuh, lan dhahar alus",
      "D": "Budhal, mrene, lan ngombe alus"
    },
    "correctAnswer": "C",
    "explanation": "Krama inggile lunga = tindak, teka = rawuh, mangan = dhahar."
  },
  {
    "id": 90,
    "subjectId": "jawa",
    "bab": "Wulangan 3 · Aksara Jawa Lanjutan & Ramayana",
    "topic": "Aksara Swara, Rekan, Murda, & Ramayana",
    "difficulty": "HOTS",
    "text": "Nalika nggancarake (parafrase) tembang macapat Dhandhanggula supaya isine gampang dimangerteni dening pamaca, langkah pisanan sing kudu ditindakake yaiku ....",
    "options": {
      "A": "Nambahake cacahing gatra dadi rolas",
      "B": "Ngowahi guru lagu saben gatra",
      "C": "Mbusak kabeh tembung panggandheng ukara",
      "D": "Negesi tembung-tembung angel utawa kawi"
    },
    "correctAnswer": "D",
    "explanation": "Nggancarake tembang diwiwiti kanthi negesi tembung-tembung angel (tembung kawi)."
  },
  {
    "id": 91,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Sedang",
    "text": "Dalam peta konsep \"Bangunan Informatika\" pada buku siswa kelas IX, seluruh pilar pengetahuan seperti Sistem Komputer, Jaringan Internet, Analisis Data, dan Algoritma berdiri di atas satu landasan utama yang menjadi fondasi pola pikir informatika, yaitu ....",
    "options": {
      "A": "Berpikir Komputasional sebagai fondasi utama",
      "B": "Praktik Lintas Bidang sebagai atap",
      "C": "Aplikasi Perkantoran sebagai perangkat tambahan",
      "D": "Media Sosial sebagai jaringan komunikasi"
    },
    "correctAnswer": "A",
    "explanation": "Berpikir Komputasional (BK) merupakan landasan/fondasi utama Bangunan Informatika."
  },
  {
    "id": 92,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "4 Pilar Berpikir Komputasional & Modularitas",
    "difficulty": "Mudah",
    "text": "Saat membuat peta rute perjalanan pulang-pergi sekolah di Sidoarjo menggunakan Berpikir Komputasional, siswa hanya menggambar jalan raya utama serta titik persimpangan dan membuang detail pohon, pagar rumah, maupun warna genting. Pilar Berpikir Komputasional yang diterapkan siswa adalah ....",
    "options": {
      "A": "Dekomposisi memecah tugas menjadi subprogram",
      "B": "Abstraksi menyaring inti membuang detail",
      "C": "Pengenalan pola mencari kesamaan urutan",
      "D": "Algoritma menyusun langkah instruksi terurut"
    },
    "correctAnswer": "B",
    "explanation": "Abstraksi berfokus pada penyaringan informasi penting dan membuang detail yang tidak relevan; Dekomposisi memecah masalah besar; Pola mencari kesamaan; Algoritma menyusun langkah urut."
  },
  {
    "id": 93,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Mudah",
    "text": "Saat mengerjakan proyek pembuatan kampanye literasi digital secara berkelompok, para siswa saling menghargai perbedaan pendapat anggota tim dan membagi tugas secara adil. Dimensi Profil Pelajar Pancasila yang tercermin dalam kegiatan tersebut adalah ....",
    "options": {
      "A": "Kompetitif mengalahkan teman satu kelompok",
      "B": "Mandiri tanpa bantuan orang lain",
      "C": "Bergotong royong dan berkebinekaan global",
      "D": "Individualis dalam menyelesaikan tugas sekolah"
    },
    "correctAnswer": "C",
    "explanation": "Kerja sama tim yang menghargai perbedaan mencerminkan dimensi Bergotong royong dan Berkebinekaan global."
  },
  {
    "id": 94,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Sedang",
    "text": "Dalam struktur data Pohon (Tree), hubungan antar-simpul tersusun secara hierarkis seperti bagan silsilah keluarga atau struktur direktori folder komputer. Simpul paling atas yang tidak memiliki induk disebut Root, sedangkan simpul paling bawah yang tidak memiliki cabang anak disebut ....",
    "options": {
      "A": "Graph atau jaringan bebas arah",
      "B": "Edge atau garis penghubung simpul",
      "C": "Cycle atau jalur melingkar tertutup",
      "D": "Leaf atau simpul daun ujung"
    },
    "correctAnswer": "D",
    "explanation": "Simpul ujung pada struktur Tree yang tidak memiliki anak disebut Leaf (daun)."
  },
  {
    "id": 95,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Mudah",
    "text": "Perbedaan mendasar antara struktur data Pohon (Tree) dan struktur data Graf (Graph) dalam representasi data non-linear adalah ....",
    "options": {
      "A": "Tree hierarkis tanpa siklus, Graph bebas",
      "B": "Tree boleh berputar, Graph harus lurus",
      "C": "Tree untuk peta jalan, Graph silsilah",
      "D": "Tree tidak bersimpul, Graph tanpa garis"
    },
    "correctAnswer": "A",
    "explanation": "Tree berbentuk hierarkis dan tidak boleh memiliki siklus (acyclic), sedangkan Graph bebas dan boleh memiliki siklus."
  },
  {
    "id": 96,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Mudah",
    "text": "Aplikasi navigasi daring seperti Google Maps memodelkan persimpangan jalan raya sebagai simpul (Vertex) dan ruas jalan beserta jarak tempuhnya sebagai garis penghubung (Edge) yang membentuk jalur tertutup. Struktur data yang paling tepat merepresentasikan jaringan jalan raya tersebut adalah ....",
    "table": {
      "title": "Tabel Kebenaran (Truth Table) Gerbang Logika Boolean",
      "headers": [
        "Input P",
        "Input Q",
        "P AND Q",
        "P OR Q",
        "NOT P"
      ],
      "rows": [
        [
          "TRUE (1)",
          "TRUE (1)",
          "TRUE (1)",
          "TRUE (1)",
          "FALSE (0)"
        ],
        [
          "TRUE (1)",
          "FALSE (0)",
          "FALSE (0)",
          "TRUE (1)",
          "FALSE (0)"
        ],
        [
          "FALSE (0)",
          "TRUE (1)",
          "FALSE (0)",
          "TRUE (1)",
          "TRUE (1)"
        ],
        [
          "FALSE (0)",
          "FALSE (0)",
          "FALSE (0)",
          "FALSE (0)",
          "TRUE (1)"
        ]
      ]
    },
    "options": {
      "A": "Pohon biner satu akar tunggal",
      "B": "Graf berbobot dan dapat berarah",
      "C": "Tumpukan (Stack) prinsip terakhir masuk",
      "D": "Antrean (Queue) prinsip pertama masuk"
    },
    "correctAnswer": "B",
    "explanation": "Jaringan jalan raya dimodelkan sebagai Graf (Graph) dengan persimpangan sebagai vertex dan jalan sebagai edge berbobot."
  },
  {
    "id": 97,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Sedang",
    "text": "Diketahui pernyataan logika P = BENAR dan Q = SALAH. Jika dijalankan ekspresi logika \"(P AND Q) OR (NOT Q)\", maka nilai kebenaran akhir yang dihasilkan adalah ....",
    "options": {
      "A": "SALAH karena semua masukan berbeda",
      "B": "SALAH karena P AND Q salah",
      "C": "BENAR karena NOT Q bernilai benar",
      "D": "TIDAK TERDEFINISI dalam logika Boolean"
    },
    "correctAnswer": "C",
    "explanation": "P AND Q = BENAR AND SALAH = SALAH; NOT Q = NOT SALAH = BENAR; SALAH OR BENAR = BENAR."
  },
  {
    "id": 98,
    "subjectId": "informatics",
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "HOTS",
    "text": "Sebuah sistem pintu otomatis laboratorium hanya akan terbuka (Output = TRUE) apabila siswa menempelkan kartu identitas valid (A = TRUE) DAN memasukkan kode PIN yang benar (B = TRUE). Gerbang atau operasi logika yang sesuai dengan aturan pintu tersebut adalah ....",
    "options": {
      "A": "Operasi logika XOR harus berbeda",
      "B": "Operasi logika OR salah satu",
      "C": "Operasi logika NOT membalik nilai",
      "D": "Operasi logika AND kedua benar"
    },
    "correctAnswer": "D",
    "explanation": "Operasi AND menghasilkan TRUE hanya jika kedua kondisi (kartu valid dan PIN benar) terpenuhi."
  },
  {
    "id": 99,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Spreadsheet & Integrasi Office",
    "difficulty": "HOTS",
    "text": "Seorang siswa ingin menganalisis data nilai ulangan harian seluruh siswa kelas IX, menghitung nilai rata-rata, mencari nilai tertinggi, serta menampilkannya dalam bentuk diagram batang otomatis. Jenis perangkat lunak perkantoran yang paling tepat digunakan adalah ....",
    "options": {
      "A": "Pengolah lembar kerja atau spreadsheet",
      "B": "Pengolah kata atau word processor",
      "C": "Pembuat presentasi atau slide deck",
      "D": "Pengolah gambar vektor atau ilustrasi"
    },
    "correctAnswer": "A",
    "explanation": "Spreadsheet (Excel/Sheets) dirancang khusus untuk pengolahan angka, fungsi statistik, dan pembuatan grafik."
  },
  {
    "id": 100,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Integrasi Word & Excel (Paste Special Link)",
    "difficulty": "HOTS",
    "text": "Rina menyusun laporan kegiatan karya wisata di Microsoft Word yang di dalamnya memuat grafik pengeluaran anggaran yang dibuat di Microsoft Excel. Rina ingin setiap kali angka pengeluaran di file Excel diubah, grafik di dokumen Word ikut diperbarui secara otomatis. Teknik integrasi yang harus dipilih Rina adalah ....",
    "options": {
      "A": "Copy-Paste biasa gambar statis",
      "B": "Paste Special dengan opsi Link",
      "C": "Mengetik ulang angka secara manual",
      "D": "Menyimpan dokumen menjadi format PDF"
    },
    "correctAnswer": "B",
    "explanation": "Paste Special -> Link (Object Linking) menghubungkan grafik Word dengan data sumber di Excel secara dinamis."
  },
  {
    "id": 101,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Sedang",
    "text": "Panitia pentas seni sekolah perlu mencetak 250 lembar sertifikat penghargaan dengan desain tata letak sama di aplikasi pengolah kata, sementara daftar nama dan kelas penerima tersimpan rapi di tabel aplikasi pengolah lembar kerja. Fitur integrasi otomatis yang paling efisien digunakan panitia adalah ....",
    "options": {
      "A": "Track Changes melacak koreksi tulisan",
      "B": "Screen Capture memotong layar monitor",
      "C": "Mail Merge menggabungkan dokumen data",
      "D": "Slide Master mengatur tema presentasi"
    },
    "correctAnswer": "C",
    "explanation": "Mail Merge menggabungkan dokumen utama (Word) dengan sumber data tabel (Excel) secara otomatis."
  },
  {
    "id": 102,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Mudah",
    "text": "Ketika sebuah dokumen hasil pengolah kata memiliki ekstensi \".docx\" dan berkas pengolah lembar kerja memiliki ekstensi \".xlsx\", jenis berkas dengan ekstensi \".csv\" (Comma Separated Values) berfungsi untuk ....",
    "options": {
      "A": "Menyimpan animasi tiga dimensi bergerak",
      "B": "Menyimpan rekaman video definisi tinggi",
      "C": "Menyimpan berkas suara musik latar",
      "D": "Menyimpan data tabel teks terpisah"
    },
    "correctAnswer": "D",
    "explanation": "Berkas .csv menyimpan data tabular dalam bentuk teks yang dipisahkan tanda koma."
  },
  {
    "id": 103,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Mudah",
    "text": "Seorang siswa membuat jurnal daring menggunakan platform Blogger untuk membagikan catatan pembelajaran Informatika, gambar infografik, dan tips belajar secara kronologis dengan tulisan terbaru muncul di bagian paling atas. Media publikasi digital yang dibuat siswa tersebut adalah ....",
    "options": {
      "A": "Blog atau web log pribadi",
      "B": "Vlog atau video blog daring",
      "C": "Spreadsheet atau lembar kerja angka",
      "D": "Antivirus atau pelindung sistem komputer"
    },
    "correctAnswer": "A",
    "explanation": "Blog (Web Log) adalah jurnal web daring yang menampilkan tulisan/gambar secara kronologis terbalik."
  },
  {
    "id": 104,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Sedang",
    "text": "Pada pengelolaan Blog (seperti Blogger atau WordPress), terdapat perbedaan fungsi antara fitur Postingan (Posts) dengan fitur Laman (Pages), yaitu ....",
    "options": {
      "A": "Posts berisi video, Pages hanya angka",
      "B": "Posts berurutan kronologis, Pages informasi statis",
      "C": "Posts tidak bisa dibaca, Pages rahasia",
      "D": "Posts tanpa judul, Pages tanpa teks"
    },
    "correctAnswer": "B",
    "explanation": "Posts digunakan untuk artikel berkala yang diurutkan berdasarkan waktu, sedangkan Pages untuk halaman statis (seperti Profil/Kontak)."
  },
  {
    "id": 105,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Mudah",
    "text": "Dina ingin membuat Vlog edukasi tentang cara memilah sampah organik dan anorganik di lingkungan sekolah untuk diunggah ke kanal YouTube sekolah. Tahapan praproduksi yang wajib dilakukan Dina sebelum mulai merekam gambar adalah ....",
    "options": {
      "A": "Mengunggah video ke kanal YouTube",
      "B": "Memotong klip video dan memberi musik",
      "C": "Menentukan ide, menulis naskah storyboard",
      "D": "Membalas komentar penonton di kolom"
    },
    "correctAnswer": "C",
    "explanation": "Praproduksi vlog meliputi penentuan ide, penyusunan naskah/storyboard, dan persiapan alat rekam."
  },
  {
    "id": 106,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Mudah",
    "text": "Pada tahap pascaproduksi pembuatan Vlog, kreator melakukan penyuntingan video (video editing) dan menambahkan musik latar belakang. Etika hak cipta yang wajib dipatuhi saat menambahkan musik latar pada Vlog adalah ....",
    "table": {
      "title": "Ringkasan Rumus Fungsi Spreadsheet / Microsoft Excel",
      "headers": [
        "Sintaks Rumus",
        "Fungsi Matematis",
        "Contoh Penerapan Kasus"
      ],
      "rows": [
        [
          "=AVERAGE(range)",
          "Menghitung nilai rata-rata angka",
          "=AVERAGE(B2:B31) untuk nilai rata-rata kelas"
        ],
        [
          "=SUM(range)",
          "Menjumlahkan seluruh total data angka",
          "=SUM(C2:C50) untuk total penerimaan dana"
        ],
        [
          "=COUNT(range)",
          "Menghitung cacah sel yang berisi angka",
          "=COUNT(A2:A100) untuk jumlah peserta terdata"
        ],
        [
          "=IF(logical; true; false)",
          "Pengambilan keputusan berdasar syarat",
          "=IF(D2>=75; \"Tuntas\"; \"Remidi\") evaluasi KKM"
        ]
      ]
    },
    "options": {
      "A": "Mengakui karya orang milik sendiri",
      "B": "Mengambil lagu komersial tanpa izin",
      "C": "Menghapus nama pencipta lagu asli",
      "D": "Menggunakan musik bebas lisensi royalti"
    },
    "correctAnswer": "D",
    "explanation": "Kreator wajib menghormati hak cipta dengan memakai musik bebas royalti (royalty-free / Creative Commons) atau berizin."
  },
  {
    "id": 107,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "Jaringan MAN, WAN, & IP Address",
    "difficulty": "Sedang",
    "text": "Pemerintah Kabupaten Sidoarjo menghubungkan server Dinas Pendidikan dengan seluruh jaringan komputer sekolah menengah negeri se-kabupaten lintas kecamatan menggunakan fiber optik dan alamat pengenal IP Address. Jaringan berskala antarkota atau wilayah metropolitan ini dikategorikan sebagai ....",
    "options": {
      "A": "Metropolitan Area Network atau MAN",
      "B": "Personal Area Network atau PAN",
      "C": "Local Area Network atau LAN",
      "D": "Universal Serial Bus atau USB"
    },
    "correctAnswer": "A",
    "explanation": "MAN (Metropolitan Area Network) menjangkau area antarkota/kabupaten atau antargedung lintas kecamatan, lebih luas dari LAN (satu gedung) namun lebih kecil dari WAN (antarnegara/benua)."
  },
  {
    "id": 108,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "Perbedaan Memori RAM vs ROM",
    "difficulty": "HOTS",
    "text": "Ketika siswa sedang mengetik tugas laporan di komputer sekolah lalu tiba-tiba listrik padam tanpa UPS, naskah yang belum disimpan ke SSD langsung hilang, sedangkan program booting BIOS tetap tersimpan utuh di motherboard. Perbedaan kedua jenis memori tersebut adalah ....",
    "options": {
      "A": "RAM bersifat permanen, ROM hanya sementara",
      "B": "RAM bersifat sementara, ROM bersifat permanen",
      "C": "RAM menyimpan BIOS, ROM menyimpan game",
      "D": "RAM tidak butuh listrik, ROM butuh"
    },
    "correctAnswer": "B",
    "explanation": "RAM bersifat volatile (sementara, data hilang saat listrik padam) untuk menjalankan aplikasi aktif, sedangkan ROM bersifat non-volatile (permanen) penyimpan firmware BIOS."
  },
  {
    "id": 109,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "Perawatan Perangkat Komputer",
    "difficulty": "HOTS",
    "text": "Sebelum mencabut flashdisk dari port USB komputer setelah menyalin tugas, langkah yang benar sesuai praktik baik sistem komputer adalah mengeklik ikon Safely Remove Hardware / Eject terlebih dahulu agar ....",
    "options": {
      "A": "Warna layar monitor menjadi cerah",
      "B": "Ukuran file di flashdisk mengecil",
      "C": "Proses baca-tulis data berhenti aman",
      "D": "Password akun media sosial tersimpan"
    },
    "correctAnswer": "C",
    "explanation": "Safely Remove Hardware memastikan proses baca-tulis data selesai sempurna sehingga flashdisk tidak korup."
  },
  {
    "id": 110,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "Keamanan Siber & Phishing",
    "difficulty": "HOTS",
    "text": "Seorang pengguna media sosial menerima pesan berantai berisi tautan hadiah undian pulsa gratis yang memintanya mengisi Nomor Induk Kependudukan (NIK), nama ibu kandung, dan kode OTP perbankan. Upaya kejahatan siber dengan menyamar sebagai pihak resmi untuk mencuri data sensitif tersebut dikenal sebagai ....",
    "options": {
      "A": "Debugging pencarian kesalahan kode program",
      "B": "Blogging penulisan artikel jurnal harian",
      "C": "Rendering pengolahan grafik video akhir",
      "D": "Phishing penipuan pencurian data sensitif"
    },
    "correctAnswer": "D",
    "explanation": "Phishing adalah teknik penipuan daring untuk mencuri data pribadi/perbankan korban melalui tautan palsu."
  },
  {
    "id": 111,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
    "difficulty": "Sedang",
    "text": "Untuk melindungi akun surel (email) dan media sosial dari peretasan meskipun kata sandi (password) berhasil ditebak orang lain, fitur keamanan berlapis yang mengirimkan kode verifikasi tambahan ke ponsel pemilik akun disebut ....",
    "options": {
      "A": "Autentikasi dua faktor atau 2FA",
      "B": "Mode penyamaran atau incognito browser",
      "C": "Riwayat penjelajahan atau browsing history",
      "D": "Simpan otomatis atau auto-save password"
    },
    "correctAnswer": "A",
    "explanation": "Autentikasi dua faktor (2FA) menambah lapisan keamanan verifikasi kode kedua selain kata sandi."
  },
  {
    "id": 112,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
    "difficulty": "Mudah",
    "text": "Salah satu hal penting yang wajib diingat saat berinteraksi di internet adalah menjaga jejak digital (digital footprint). Alasan utama kita harus berhati-hati sebelum mengunggah komentar atau foto ke internet adalah ....",
    "options": {
      "A": "Internet otomatis menghapus data harian",
      "B": "Jejak digital sulit dihapus permanen",
      "C": "Komentar hanya terbaca satu detik",
      "D": "Foto unggahan tidak bisa diunduh"
    },
    "correctAnswer": "B",
    "explanation": "Jejak digital (digital footprint) terekam permanen di server internet dan memengaruhi reputasi masa depan."
  },
  {
    "id": 113,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Data vs Informasi",
    "difficulty": "Mudah",
    "text": "Perhatikan dua hal berikut: (1) Daftar harga satuan 15 jenis buku tulis di koperasi sekolah yang belum diolah. (2) Grafik perbandingan rata-rata penjualan buku tulis tertinggi dan terendah selama satu semester yang digunakan pengurus untuk menentukan stok barang. Perbedaan yang tepat antara (1) dan (2) dalam konsep analisis data adalah ....",
    "options": {
      "A": "Keduanya merupakan perangkat keras masukan",
      "B": "Nomor satu informasi, nomor dua data",
      "C": "Nomor satu data, nomor dua informasi",
      "D": "Keduanya merupakan contoh perundungan siber"
    },
    "correctAnswer": "C",
    "explanation": "Daftar harga mentah adalah data, sedangkan grafik hasil olahan untuk mengambil keputusan adalah informasi."
  },
  {
    "id": 114,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Tahapan Analisis Data",
    "difficulty": "Sedang",
    "text": "Dalam proses analisis data sehari-hari, langkah pertama yang harus dilakukan sebelum mengumpulkan angka-angka dari berbagai sumber adalah ....",
    "options": {
      "A": "Cetak laporan ke kertas ukuran",
      "B": "Langsung menggambar diagram lingkaran warna",
      "C": "Menghapus seluruh tabel yang ada",
      "D": "Menentukan kriteria dan tujuan kebutuhan"
    },
    "correctAnswer": "D",
    "explanation": "Langkah awal analisis data adalah menetapkan kriteria/tujuan kebutuhan informasi."
  },
  {
    "id": 115,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Visualisasi Pie Chart",
    "difficulty": "Mudah",
    "text": "Seorang bendahara kelas ingin menyajikan persentase pembagian alokasi dana kas kelas (konsumsi 40%, perlengkapan 35%, sosial 15%, cadangan 10%) agar proporsi setiap bagian terhadap keseluruhan mudah terlihat secara visual. Jenis diagram yang paling tepat dipilih adalah ....",
    "options": {
      "A": "Diagram lingkaran atau pie chart",
      "B": "Diagram garis atau line chart",
      "C": "Peta jaringan jalan atau graph",
      "D": "Bagan struktur organisasi atau tree"
    },
    "correctAnswer": "A",
    "explanation": "Diagram lingkaran (pie chart) paling efektif menunjukkan proporsi/persentase bagian terhadap keseluruhan (100%)."
  },
  {
    "id": 116,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Fungsi Spreadsheet & Keamanan",
    "difficulty": "Mudah",
    "text": "Dalam aplikasi pengolah lembar kerja (spreadsheet), rumus atau fungsi yang digunakan untuk menghitung nilai rata-rata dari sekumpulan data numerik pada rentang sel B2 sampai B20 adalah ....",
    "table": {
      "title": "Perbandingan Jenis Ancaman Siber & Langkah Mitigasi",
      "headers": [
        "Jenis Ancaman",
        "Modus Operandi",
        "Tindakan Mitigasi yang Tepat"
      ],
      "rows": [
        [
          "Phishing",
          "Tautan/web tiruan meminta NIK, OTP, password",
          "Verifikasi URL resmi & jangan pernah bagi kode OTP"
        ],
        [
          "Malware / Ransomware",
          "Perangkat lunak berbahaya mengunci data",
          "Pasang antivirus berkala & backup offline"
        ],
        [
          "Cyberbullying",
          "Perundungan, teror, atau pelecehan di medsos",
          "Blokir akun penyusup, simpan bukti, lapor guru/ortu"
        ],
        [
          "Pencurian Akun",
          "Tebak kata sandi / kebocoran database",
          "Gunakan sandi kombinasi kuat & aktifkan 2FA"
        ]
      ]
    },
    "options": {
      "A": "=SUM(B2:B20) menjumlahkan seluruh sel",
      "B": "=AVERAGE(B2:B20) menghitung rata-rata sel",
      "C": "=MAX(B2:B20) mencari nilai tertinggi",
      "D": "=COUNT(B2:B20) menghitung banyak data"
    },
    "correctAnswer": "B",
    "explanation": "=AVERAGE(B2:B20) digunakan untuk menghitung rata-rata aritmatika rentang sel."
  },
  {
    "id": 117,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Fungsi Logika IF Spreadsheet",
    "difficulty": "Sedang",
    "text": "Fungsi logika pada spreadsheet =IF(C2>=75;\"Tuntas\";\"Remedial\") akan menghasilkan keluaran teks \"Tuntas\" apabila kondisi yang terpenuhi adalah ....",
    "options": {
      "A": "Nilai di sel C2 tepat nol",
      "B": "Nilai di sel C2 kurang 75",
      "C": "Nilai di sel C2 minimal 75",
      "D": "Sel C2 berisi huruf abjad"
    },
    "correctAnswer": "C",
    "explanation": "Syarat C2>=75 bernilai benar jika nilai C2 lebih besar atau sama dengan 75 (minimal 75)."
  },
  {
    "id": 118,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "Konversi Sistem Bilangan Biner ke Desimal",
    "difficulty": "HOTS",
    "text": "Komputer memproses seluruh instruksi dalam sistem bilangan biner berbasis 2 (angka 0 dan 1). Apabila sebuah sandi digital terbaca sebagai bilangan biner 10110, maka nilai bilangan desimal (basis 10) yang setara dengan kode biner tersebut adalah ....",
    "options": {
      "A": "Bilangan desimal bernilai delapan belas",
      "B": "Bilangan desimal bernilai empat belas",
      "C": "Bilangan desimal bernilai dua puluh",
      "D": "Bilangan desimal bernilai dua dua"
    },
    "correctAnswer": "D",
    "explanation": "Nilai posisi biner 5 digit dari kiri adalah 16-8-4-2-1. Untuk 10110 = (1x16) + (0x8) + (1x4) + (1x2) + (0x1) = 16 + 0 + 4 + 2 + 0 = 22."
  },
  {
    "id": 119,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
    "difficulty": "HOTS",
    "text": "Jaringan komputer berskala lokal yang menghubungkan puluhan unit komputer di dalam satu gedung sekolah atau laboratorium menggunakan kabel UTP maupun Wi-Fi disebut ....",
    "options": {
      "A": "Local Area Network atau LAN",
      "B": "Wide Area Network atau WAN",
      "C": "Metropolitan Area Network atau MAN",
      "D": "Personal Area Network atau PAN"
    },
    "correctAnswer": "A",
    "explanation": "Jaringan dalam lingkup satu gedung/sekolah disebut LAN (Local Area Network)."
  },
  {
    "id": 120,
    "subjectId": "informatics",
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
    "difficulty": "HOTS",
    "text": "Perilaku mengirim pesan hinaan, mengejek fisik teman di kolom komentar media sosial, atau menyebarkan foto memalukan orang lain tanpa izin termasuk pelanggaran etika digital yang disebut ....",
    "options": {
      "A": "Crowdfunding atau penggalangan dana sosial",
      "B": "Cyberbullying atau perundungan dunia maya",
      "C": "Cloud computing atau komputasi awan",
      "D": "E-learning atau pembelajaran jarak jauh"
    },
    "correctAnswer": "B",
    "explanation": "Mengejek atau mempermalukan orang lain melalui media digital disebut cyberbullying."
  },
  {
    "id": 121,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Sedang",
    "text": "Perubahan sistem mata pencaharian masyarakat manusia dari masa berburu dan meramu menuju masa bercocok tanam berlangsung secara bertahap dalam rentang waktu ratusan tahun tanpa perencanaan khusus. Bentuk perubahan sosial tersebut berdasarkan waktunya digolongkan sebagai ....",
    "options": {
      "A": "Planned change direncanakan agen perubahan",
      "B": "Revolusi perubahan cepat sendi pokok",
      "C": "Evolusi perubahan lambat bertahap alami",
      "D": "Regress kemunduran kualitas kehidupan warga"
    },
    "correctAnswer": "C",
    "explanation": "Perubahan yang berlangsung sangat lambat dalam waktu lama disebut Evolusi."
  },
  {
    "id": 122,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Mudah",
    "text": "Pembangunan jaringan jalan tol serta program wajib belajar dua belas tahun yang dirancang oleh pemerintah untuk meningkatkan kesejahteraan dan kualitas sumber daya manusia merupakan contoh nyata dari bentuk perubahan sosial ....",
    "options": {
      "A": "Perubahan regress membawa kemunduran sosial",
      "B": "Perubahan tidak direncanakan akibat bencana",
      "C": "Perubahan berpengaruh kecil sekadar mode",
      "D": "Perubahan direncanakan oleh agen perubahan"
    },
    "correctAnswer": "D",
    "explanation": "Pembangunan terprogram oleh pemerintah merupakan perubahan yang direncanakan (planned change)."
  },
  {
    "id": 123,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Mudah",
    "text": "Seorang peneliti menemukan teknologi baterai ramah lingkungan berbahan limbah pertanian di laboratorium (discovery). Ketika temuan tersebut diakui masyarakat, diproduksi massal, dan diterapkan dalam kendaraan listrik sehari-hari, tahapan penemuan baru tersebut telah mencapai tingkat ....",
    "options": {
      "A": "Invention pengakuan dan penerapan masyarakat",
      "B": "Discovery penemuan ide awal saja",
      "C": "Difusi penyebaran unsur antar wilayah",
      "D": "Asimilasi peleburan dua kebudayaan berbeda"
    },
    "correctAnswer": "A",
    "explanation": "Discovery adalah penemuan baru; apabila sudah diakui dan diterapkan masyarakat disebut Invention."
  },
  {
    "id": 124,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Sedang",
    "text": "Masuknya teknologi informasi secara sangat cepat ke suatu daerah pedesaan membuat sebagian warga mengalami keguncangan batin dan kebingungan menghadapi nilai-nilai baru yang berbeda dari tradisi lama. Fenomena sosial tersebut dikenal sebagai ....",
    "options": {
      "A": "Cultural lag atau ketertinggalan aturan",
      "B": "Cultural shock atau gegar budaya",
      "C": "Disorganisasi sosial akibat konflik perang",
      "D": "Westernisasi peniruan gaya hidup Barat"
    },
    "correctAnswer": "B",
    "explanation": "Cultural shock adalah keguncangan/kebingungan budaya saat menghadapi nilai baru secara tiba-tiba."
  },
  {
    "id": 125,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Mudah",
    "text": "Saat ini fasilitas jalan raya dan kendaraan bermotor semakin modern dan cepat, namun kesadaran masyarakat dalam mematuhi rambu lalu lintas dan aturan berkendara masih tertinggal jauh sehingga sering terjadi kecelakaan. Ketimpangan antara kemajuan aspek budaya materiil dengan budaya nonmateriil tersebut disebut ....",
    "options": {
      "A": "Akulturasi perpaduan dua unsur budaya",
      "B": "Cultural shock atau gegar budaya",
      "C": "Cultural lag atau ketertinggalan budaya",
      "D": "Amalgamasi perkawinan campuran antar suku"
    },
    "correctAnswer": "C",
    "explanation": "Cultural lag adalah ketimpangan laju perkembangan budaya materiil (teknologi) dan nonmateriil (aturan/kesadaran)."
  },
  {
    "id": 126,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Mudah",
    "text": "Perbedaan mendasar antara konsep modernisasi dengan westernisasi dalam kajian perubahan sosial adalah ....",
    "table": {
      "title": "Klasifikasi Bentuk Perubahan Sosial Berdasarkan Kategori",
      "headers": [
        "Kategori Pembeda",
        "Bentuk Perubahan",
        "Ciri & Contoh Nyata"
      ],
      "rows": [
        [
          "Waktu Terjadinya",
          "Evolusi (Lambat)",
          "Membutuhkan ratusan tahun (misal: berburu → bertani)"
        ],
        [
          "Waktu Terjadinya",
          "Revolusi (Cepat)",
          "Mengubah sendi dasar masyarakat (misal: Revolusi Industri)"
        ],
        [
          "Perencanaan",
          "Planned (Direncanakan)",
          "Diprogram pemerintah (misal: tol laut, wajib belajar)"
        ],
        [
          "Pengaruh",
          "Besar vs Kecil",
          "Besar = industrialisasi desa; Kecil = tren potongan rambut"
        ]
      ]
    },
    "options": {
      "A": "Keduanya memiliki arti sama persis",
      "B": "Modernisasi meniru mutlak budaya Barat",
      "C": "Westernisasi mengembangkan kearifan lokal daerah",
      "D": "Modernisasi berorientasi rasionalitas dan IPTEK"
    },
    "correctAnswer": "D",
    "explanation": "Modernisasi berorientasi pada rasionalitas dan kemajuan IPTEK tanpa meninggalkan jati diri, berbeda dengan westernisasi."
  },
  {
    "id": 127,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "Sedang",
    "text": "Menurut sosiolog Alex Inkeles, salah satu ciri utama manusia modern yang mendukung kemajuan pembangunan bangsa adalah ....",
    "options": {
      "A": "Terbuka pengalaman baru menghargai waktu",
      "B": "Menutup diri dari ilmu pengetahuan",
      "C": "Pasrah sepenuhnya pada nasib lama",
      "D": "Menolak perubahan teknologi tepat guna"
    },
    "correctAnswer": "A",
    "explanation": "Manusia modern menurut Alex Inkeles bersifat terbuka pada hal baru, berorientasi masa depan, dan menghargai waktu."
  },
  {
    "id": 128,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "HOTS",
    "text": "Munculnya perusahaan multinasional, berkembangnya perdagangan bebas antarnegara, serta meningkatnya kegiatan ekspor-impor produk unggulan UMKM Sidoarjo ke pasar luar negeri merupakan wujud nyata globalisasi di bidang ....",
    "options": {
      "A": "Olahraga dan pertandingan antar benua",
      "B": "Ekonomi dan perdagangan lintas negara",
      "C": "Kesenian tradisional daerah pedesaan lokal",
      "D": "Kehutanan dan konservasi satwa langka"
    },
    "correctAnswer": "B",
    "explanation": "Perusahaan multinasional dan ekspor-impor merupakan globalisasi di bidang ekonomi."
  },
  {
    "id": 129,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "HOTS",
    "text": "Di masyarakat pesisir Sidoarjo terdapat tradisi tahunan \"Nyadran\" atau sedekah laut sebagai wujud rasa syukur nelayan atas hasil tangkapan ikan sekaligus menjaga kerukunan warga. Tradisi turun-temurun yang berfungsi menjawab persoalan hidup masyarakat setempat tersebut disebut ....",
    "options": {
      "A": "Hukum pidana internasional lintas negara",
      "B": "Budaya pop komersial luar negeri",
      "C": "Kearifan lokal warisan nilai leluhur",
      "D": "Teknologi industri otomatis berbiaya tinggi"
    },
    "correctAnswer": "C",
    "explanation": "Nyadran/sedekah laut merupakan kearifan lokal masyarakat pesisir Sidoarjo."
  },
  {
    "id": 130,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
    "difficulty": "HOTS",
    "text": "Generasi muda dapat melestarikan kearifan lokal di era globalisasi melalui metode \"culture experience\", yaitu dengan cara ....",
    "options": {
      "A": "Mengganti bahasa daerah dengan asing",
      "B": "Membaca buku sejarah di perpustakaan",
      "C": "Menyimpan benda pusaka di gudang",
      "D": "Terjun langsung mempraktikkan kesenian daerah"
    },
    "correctAnswer": "D",
    "explanation": "Culture experience dilakukan dengan mengalami/mempraktikkan langsung kesenian atau tradisi lokal."
  },
  {
    "id": 131,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Sejarah Uang & Sistem Barter",
    "difficulty": "Sedang",
    "text": "Pada masa sebelum mengenal uang, masyarakat melakukan pertukaran barang dengan barang secara langsung (barter). Kesulitan utama yang sering menghambat sistem barter adalah ....",
    "options": {
      "A": "Sulit menemukan kesesuaian kebutuhan ganda",
      "B": "Barang mudah dibawa ke mana-mana",
      "C": "Nilai tukar barang selalu tetap",
      "D": "Semua orang membutuhkan barang sama"
    },
    "correctAnswer": "A",
    "explanation": "Barter sulit dilakukan karena membutuhkan double coincidence of wants (kesesuaian kebutuhan ganda)."
  },
  {
    "id": 132,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Syarat & Fungsi Uang",
    "difficulty": "Mudah",
    "text": "Agar dapat berfungsi secara efektif sebagai alat tukar dalam kegiatan ekonomi modern, uang harus memenuhi beberapa syarat teknis. Syarat uang yang mengharuskan uang memiliki berbagai pecahan nominal (seperti Rp1.000, Rp5.000, Rp50.000) tanpa mengurangi nilai keseluruhannya disebut ....",
    "options": {
      "A": "Durability atau tahan lama fisik",
      "B": "Divisibility atau mudah dibagi pecahannya",
      "C": "Portability atau mudah dibawa pergi",
      "D": "Acceptability atau diterima secara umum"
    },
    "correctAnswer": "B",
    "explanation": "Divisibility berarti uang mudah dibagi ke dalam berbagai satuan pecahan tanpa mengurangi nilainya."
  },
  {
    "id": 133,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Syarat & Fungsi Uang",
    "difficulty": "Mudah",
    "text": "Rani melihat label harga sepasang sepatu olahraga di toko tertulis Rp350.000,00 sehingga ia dapat membandingkan nilainya dengan harga tas sekolah sebesar Rp175.000,00. Fungsi asli uang yang tampak pada peristiwa tersebut adalah ....",
    "options": {
      "A": "Alat penimbun kekayaan masa depan",
      "B": "Alat tukar transaksi jual beli",
      "C": "Satuan hitung pengukur nilai barang",
      "D": "Alat pembayaran utang jangka panjang"
    },
    "correctAnswer": "C",
    "explanation": "Menentukan nilai harga barang (Rp350.000 vs Rp175.000) menunjukkan fungsi asli uang sebagai satuan hitung."
  },
  {
    "id": 134,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Bank Sentral Indonesia",
    "difficulty": "Sedang",
    "text": "Lembaga negara independen di Indonesia yang bertindak sebagai Bank Sentral dengan tugas utama mencapai dan memelihara kestabilan nilai rupiah, mengatur kelancaran sistem pembayaran (seperti QRIS dan BI-FAST), serta mengedarkan uang rupiah adalah ....",
    "options": {
      "A": "Koperasi simpan pinjam milik anggota",
      "B": "Bank Perkreditan Rakyat di kecamatan",
      "C": "Pegadaian penyalur pinjaman barang jaminan",
      "D": "Bank Indonesia sebagai bank sentral"
    },
    "correctAnswer": "D",
    "explanation": "Bank Indonesia (BI) adalah Bank Sentral Republik Indonesia."
  },
  {
    "id": 135,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Lembaga Keuangan Bukan Bank",
    "difficulty": "Mudah",
    "text": "Pak Rahmat membutuhkan tambahan modal usaha dalam waktu cepat dengan menjaminkan perhiasan emas miliknya tanpa harus menjualnya, serta dapat menebusnya kembali setelah usahanya lancar. Lembaga Keuangan Bukan Bank (LKBB) yang paling tepat didatangi Pak Rahmat adalah ....",
    "options": {
      "A": "Pegadaian penyalur kredit jaminan barang",
      "B": "Dana pensiun pengelola jaminan hari",
      "C": "Perusahaan asuransi pelindung risiko sakit",
      "D": "Bursa efek tempat jual saham"
    },
    "correctAnswer": "A",
    "explanation": "Pegadaian menyalurkan pinjaman dengan jaminan barang bergerak/emas (hukum gadai)."
  },
  {
    "id": 136,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Mudah",
    "text": "Keluarga Bu Sari rutin membayar iuran premi setiap bulan kepada suatu lembaga keuangan agar memperoleh jaminan perlindungan pembiayaan apabila salah satu anggota keluarga mengalami sakit atau musibah kecelakaan. Lembaga keuangan tersebut adalah ....",
    "table": {
      "title": "Matriks Klasifikasi Fungsi Uang (Asli vs Turunan)",
      "headers": [
        "Klasifikasi Fungsi",
        "Nama Fungsi",
        "Uraian Contoh Nyata di Lapangan"
      ],
      "rows": [
        [
          "Fungsi Asli",
          "Alat Tukar (Medium of Exchange)",
          "Membeli perlengkapan sekolah dengan uang tunai"
        ],
        [
          "Fungsi Asli",
          "Satuan Hitung (Unit of Account)",
          "Label harga barang di supermarket (misal: Rp15.000)"
        ],
        [
          "Fungsi Turunan",
          "Alat Pembayaran Sah",
          "Membayar pajak, tagihan listrik, dan iuran"
        ],
        [
          "Fungsi Turunan",
          "Penyimpan Nilai (Kekayaan)",
          "Menyimpan uang tabungan untuk kebutuhan masa depan"
        ]
      ]
    },
    "options": {
      "A": "Perusahaan pembiayaan kredit kendaraan bermotor",
      "B": "Perusahaan asuransi penanggung risiko kerugian",
      "C": "Koperasi produksi pengolah hasil pertanian",
      "D": "Bank sentral pengatur kebijakan moneter"
    },
    "correctAnswer": "B",
    "explanation": "Perusahaan asuransi menghimpun premi untuk memberikan perlindungan atas risiko kesehatan/jiwa/kerugian."
  },
  {
    "id": 137,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Sedang",
    "text": "Dalam kajian sosiologi kontemporer menurut Manuel Castells, masyarakat abad ke-21 disebut sebagai Masyarakat Jaringan (Network Society) karena ....",
    "options": {
      "A": "Komunikasi hanya memakai surat kertas",
      "B": "Seluruh warga hidup terisolasi desa",
      "C": "Struktur interaksi terhubung jaringan digital",
      "D": "Perdagangan kembali menggunakan sistem barter"
    },
    "correctAnswer": "C",
    "explanation": "Network society (Manuel Castells) ditandai struktur sosial yang terhubung melalui jaringan teknologi informasi digital."
  },
  {
    "id": 138,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "HOTS",
    "text": "Perbedaan karakteristik utama antara interaksi sosial di dunia nyata dengan interaksi di ruang digital (network society) adalah interaksi di ruang digital bersifat ....",
    "options": {
      "A": "Hilang otomatis tanpa bekas data",
      "B": "Tatap muka langsung tanpa perangkat",
      "C": "Terbatas pada satu desa saja",
      "D": "Lintas ruang waktu berjejak permanen"
    },
    "correctAnswer": "D",
    "explanation": "Interaksi digital berlangsung real-time lintas ruang/waktu dan meninggalkan jejak digital permanen."
  },
  {
    "id": 139,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "HOTS",
    "text": "Dalam prinsip kewarganegaraan digital (REP: Respect, Educate, Protect), tindakan seorang pelajar yang selalu mengecek kebenaran berita sebelum membagikannya di grup percakapan keluarga (saring sebelum sharing) merupakan penerapan dari prinsip ....",
    "options": {
      "A": "Educate meningkatkan literasi anti-hoaks digital",
      "B": "Protect menyembunyikan identitas diri palsu",
      "C": "Respect menghapus semua akun media",
      "D": "Consume membeli barang secara impulsif"
    },
    "correctAnswer": "A",
    "explanation": "Prinsip Educate mencakup peningkatan literasi digital dan verifikasi kebenaran berita (anti-hoaks)."
  },
  {
    "id": 140,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "HOTS",
    "text": "Prinsip \"Protect\" (Melindungi) dalam etika berinteraksi di masyarakat jaringan dapat diwujudkan oleh pelajar SMP dengan cara ....",
    "options": {
      "A": "Membagikan kata sandi kepada teman",
      "B": "Menjaga kerahasiaan NIK dan OTP",
      "C": "Mengunggah foto kartu pelajar lengkap",
      "D": "Mengejek penampilan orang di komentar"
    },
    "correctAnswer": "B",
    "explanation": "Prinsip Protect dilakukan dengan melindungi data pribadi seperti NIK, kata sandi, dan kode OTP."
  },
  {
    "id": 141,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Sedang",
    "text": "Seorang pelaku UMKM kerupuk udang di Sidoarjo memasarkan produknya melalui aplikasi lokapasar (marketplace) sehingga pembeli dari luar Pulau Jawa dapat memesan dan membayar langsung secara daring. Bentuk kegiatan ekonomi digital tersebut termasuk kategori ....",
    "options": {
      "A": "Pasar lelang komoditas tambang dunia",
      "B": "Barter tradisional antar warga desa",
      "C": "E-commerce atau perdagangan elektronik daring",
      "D": "Perbankan konvensional tanpa jaringan internet"
    },
    "correctAnswer": "C",
    "explanation": "Jual beli barang/jasa melalui platform lokapasar daring disebut e-commerce."
  },
  {
    "id": 142,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Mudah",
    "text": "Layanan inovasi keuangan berbasis teknologi digital yang memudahkan masyarakat melakukan pembayaran non-tunai menggunakan pemindaian kode standar nasional (QRIS) melalui dompet digital dikenal sebagai ....",
    "options": {
      "A": "Agroteknologi peningkatan hasil panen padi",
      "B": "Bioteknologi pengolahan pangan hasil fermentasi",
      "C": "Nanoteknologi rekayasa partikel ukuran mikro",
      "D": "Financial Technology atau disingkat Fintech"
    },
    "correctAnswer": "D",
    "explanation": "Fintech (Financial Technology) mencakup dompet digital dan pembayaran QRIS."
  },
  {
    "id": 143,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Mudah",
    "text": "Di balik kemudahan berbelanja melalui lokapasar daring dengan berbagai promo gratis ongkir dan potongan harga, dampak negatif ekonomi digital yang perlu diwaspadai pelajar adalah ....",
    "options": {
      "A": "Perilaku konsumtif atau impulsive buying",
      "B": "Efisiensi waktu berbelanja dari rumah",
      "C": "Kemudahan membandingkan harga antar toko",
      "D": "Peluang pemasaran produk lokal daerah"
    },
    "correctAnswer": "A",
    "explanation": "Kemudahan transaksi daring dapat memicu perilaku konsumtif / belanja impulsif (impulsive buying)."
  },
  {
    "id": 144,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Perbedaan Bank Umum vs BPR",
    "difficulty": "Sedang",
    "text": "Ibu Ratna pemilik toko sembako di Sidoarjo hendak membuka layanan rekening cek dan bilyet giro untuk pembayaran grosir barang dagangan, namun pegawai bank kecamatan menjelaskan bahwa BPR tidak dapat memberikannya. Perbedaan mendasar antara Bank Umum dan BPR adalah ....",
    "options": {
      "A": "BPR mencetak uang kertas, Bank Umum tidak",
      "B": "Bank Umum layani giro, BPR tidak boleh",
      "C": "Bank Umum khusus desa, BPR berskala global",
      "D": "BPR diawasi BI, Bank Umum bebas izin"
    },
    "correctAnswer": "B",
    "explanation": "Bank Umum dapat menghimpun simpanan giro serta memberikan jasa lalu lintas pembayaran lengkap, sedangkan BPR hanya melayani tabungan, deposito, dan kredit usaha kecil tanpa jasa lalu lintas giro."
  },
  {
    "id": 145,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Mudah",
    "text": "Pada pengelolaan anggaran keuangan pribadi yang sehat menggunakan pedoman 50-30-20, alokasi sebesar 20% dari pendapatan atau uang saku sebaiknya diarahkan untuk ....",
    "options": {
      "A": "Kebutuhan makan dan transportasi harian",
      "B": "Keinginan hiburan dan gaya hidup",
      "C": "Tabungan, dana darurat, dan investasi",
      "D": "Pembayaran cicilan pinjaman daring ilegal"
    },
    "correctAnswer": "C",
    "explanation": "Dalam aturan 50-30-20: 50% kebutuhan, 30% keinginan, dan 20% tabungan/dana darurat/investasi."
  },
  {
    "id": 146,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Mudah",
    "text": "Otoritas Jasa Keuangan (OJK) mengimbau masyarakat agar selalu menerapkan prinsip \"2L\" sebelum memilih produk investasi maupun layanan pinjaman daring agar terhindar dari penipuan investasi bodong. Kepanjangan prinsip \"2L\" tersebut adalah ....",
    "table": {
      "title": "Perbandingan Lembaga Keuangan Bank vs Non-Bank (LKBB)",
      "headers": [
        "Lembaga",
        "Kategori",
        "Peran & Produk Utama"
      ],
      "rows": [
        [
          "Bank Indonesia (BI)",
          "Bank Sentral",
          "Menjaga stabilitas rupiah & mengatur regulasi QRIS / BI-FAST"
        ],
        [
          "Bank Umum / BPR",
          "Bank Komersial",
          "Menghimpun simpanan (tabungan/deposito) & menyalurkan kredit"
        ],
        [
          "Pegadaian",
          "Lembaga Non-Bank",
          "Penyaluran pinjaman tunai cepat dengan jaminan emas/barang bergerak"
        ],
        [
          "Perusahaan Asuransi",
          "Lembaga Non-Bank",
          "Menerima premi untuk perlindungan risiko kesehatan/kecelakaan"
        ]
      ]
    },
    "options": {
      "A": "Lancar aplikasinya dan Laris peminatnya",
      "B": "Lengkap syaratnya dan Langsung cair",
      "C": "Luas jaringannya dan Laba besar",
      "D": "Legal berizin dan Logis keuntungannya"
    },
    "correctAnswer": "D",
    "explanation": "Prinsip 2L OJK adalah Legal (berizin resmi) dan Logis (imbal hasil masuk akal)."
  },
  {
    "id": 147,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Jenis Uang (Kartal, Giral, Elektronik)",
    "difficulty": "Sedang",
    "text": "Pengusaha pabrik sandal di Wedoro Sidoarjo menerima pembayaran dari pelanggan melalui tiga cara: uang kertas Rp100.000, lembar cek bank, dan saldo dompet digital QRIS. Berdasarkan lembaga penerbit serta wujudnya, uang kertas dan uang logam yang diedarkan sah oleh Bank Indonesia tergolong sebagai ....",
    "options": {
      "A": "Uang kartal sah sebagai alat bayar",
      "B": "Uang giral berwujud cek atau giro",
      "C": "Uang barang berupa komoditas hasil bumi",
      "D": "Uang elektronik berbasis cip atau server"
    },
    "correctAnswer": "A",
    "explanation": "Uang kertas dan uang logam yang diterbitkan oleh Bank Indonesia sebagai alat bayar sah sehari-hari disebut Uang Kartal, sedangkan cek/bilyet giro tergolong Uang Giral."
  },
  {
    "id": 148,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Faktor Internal Perubahan Sosial",
    "difficulty": "HOTS",
    "text": "Faktor internal yang berasal dari dalam masyarakat sendiri dan dapat mendorong terjadinya perubahan sosial adalah ....",
    "options": {
      "A": "Bencana alam gempa dan banjir",
      "B": "Pertambahan jumlah penduduk dan penemuan",
      "C": "Peperangan dengan negara tetangga luar",
      "D": "Pengaruh kebudayaan asing lewat internet"
    },
    "correctAnswer": "B",
    "explanation": "Perubahan jumlah penduduk, penemuan baru, konflik internal, dan pemberontakan merupakan faktor internal perubahan sosial."
  },
  {
    "id": 149,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Faktor Penghambat Perubahan Sosial",
    "difficulty": "HOTS",
    "text": "Sikap masyarakat yang terlalu mengagungkan tradisi lama secara kaku dan berprasangka buruk terhadap setiap hal baru yang datang dari luar dapat menjadi faktor ....",
    "options": {
      "A": "Penyebab utama terjadinya bonus demografi",
      "B": "Pendorong percepatan modernisasi teknologi desa",
      "C": "Penghambat terjadinya perubahan sosial masyarakat",
      "D": "Penggerak kemajuan perdagangan bebas dunia"
    },
    "correctAnswer": "C",
    "explanation": "Sikap tradisional yang kaku dan prasangka terhadap hal baru menghambat perubahan sosial."
  },
  {
    "id": 150,
    "subjectId": "ips",
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Akulturasi Kebudayaan Nusantara",
    "difficulty": "HOTS",
    "text": "Perpaduan dua kebudayaan berbeda yang menghasilkan unsur kebudayaan baru tanpa menghilangkan kepribadian atau ciri khas kebudayaan asli setempat (seperti seni musik campursari atau arsitektur masjid kuno Jawa) disebut ....",
    "options": {
      "A": "Isolasi pemisahan wilayah dari luar",
      "B": "Asimilasi peleburan menghilangkan budaya lama",
      "C": "Konflik pertentangan antarkelompok masyarakat adat",
      "D": "Akulturasi budaya mempertahankan ciri asli"
    },
    "correctAnswer": "D",
    "explanation": "Akulturasi memadukan dua unsur budaya tanpa menghilangkan kepribadian budaya asli."
  },
  {
    "id": 151,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Sedang",
    "text": "Dalam Q.S. Al-Mujadilah [58] ayat 11 ditegaskan bahwa Allah Swt. akan mengangkat derajat orang-orang yang beriman di antara kalian dan orang-orang yang diberi ilmu pengetahuan beberapa derajat. Pesan utama ayat tersebut bagi pelajar muslim adalah ....",
    "options": {
      "A": "Memadukan keimanan dengan semangat menuntut ilmu",
      "B": "Mengutamakan kekayaan harta daripada belajar agama",
      "C": "Menuntut ilmu hanya ketika menjelang ujian",
      "D": "Membanggakan kepandaian di hadapan teman sebaya"
    },
    "correctAnswer": "A",
    "explanation": "Q.S. Al-Mujadilah: 11 menegaskan keutamaan orang beriman dan berilmu yang diangkat derajatnya."
  },
  {
    "id": 152,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Mudah",
    "text": "Perhatikan kutipan Q.S. Az-Zumar [39] ayat 9: \"Qul hal yastawil-ladziina ya'lamuuna wal-ladziina laa ya'lamuun, innamaa yatadzakkaru ulul-albaab.\" Istilah \"ulul albab\" pada ayat tersebut memiliki arti ....",
    "options": {
      "A": "Orang-orang yang memiliki harta berlimpah ruah",
      "B": "Orang-orang yang berakal sehat dan berpikir",
      "C": "Orang-orang yang gemar berdebat tanpa ilmu",
      "D": "Orang-orang yang meninggalkan kehidupan duniawi sama"
    },
    "correctAnswer": "B",
    "explanation": "Ulul albab berarti orang-orang yang berakal sehat, jernih berpikir, dan mengambil pelajaran."
  },
  {
    "id": 153,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Mudah",
    "text": "Rasulullah saw. bersabda dalam H.R. Ibnu Abdil Barri: \"Thalabul-'ilmi fariidhatun 'alaa kulli muslimin wa muslimah.\" Hukum menuntut ilmu agama dan ilmu yang bermanfaat bagi kehidupan berdasarkan hadis tersebut adalah ....",
    "options": {
      "A": "Sunah muakkad bagi kaum laki-laki dewasa",
      "B": "Fardu kifayah bagi sebagian ulama saja",
      "C": "Fardu ain bagi setiap muslim muslimah",
      "D": "Mubah bagi pelajar yang memiliki waktu"
    },
    "correctAnswer": "C",
    "explanation": "Menuntut ilmu hukumnya fardu ain bagi setiap muslim dan muslimah."
  },
  {
    "id": 154,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Sedang",
    "text": "Dalam ilmu tajwid, ketika membaca Al-Qur'an dan menemukan tanda waqaf huruf Mim kecil (مـ) di atas kata, maka ketentuan cara membacanya yang benar adalah ....",
    "options": {
      "A": "Berhenti pada salah satu titik tiga",
      "B": "Dilarang berhenti (waqaf mamnu') terus lanjut",
      "C": "Lebih utama menyambung bacaan (al-waslu aula)",
      "D": "Wajib berhenti (waqaf lazim) pada tanda"
    },
    "correctAnswer": "D",
    "explanation": "Tanda waqaf Mim (مـ) adalah Waqaf Lazim yang berarti wajib berhenti."
  },
  {
    "id": 155,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Tanda Waqaf Laa Washal & Mu'anaqah",
    "difficulty": "Mudah",
    "text": "Ketika membaca Al-Qur'an, siswa menemukan tanda waqaf Laa Washal (لا) di tengah ayat dan tanda titik tiga berpasangan Waqaf Mu'anaqah (∴ ... ∴) pada ayat lain. Hukum cara membaca kedua tanda waqaf tersebut secara berturut-turut adalah ....",
    "options": {
      "A": "Dilarang berhenti dan berhenti salah satu",
      "B": "Wajib berhenti dan wajib terus lanjut",
      "C": "Lebih utama berhenti dan wajib mengulang",
      "D": "Boleh berhenti bebas dan berhenti keduanya"
    },
    "correctAnswer": "A",
    "explanation": "Waqaf Laa Washal (لا) berarti dilarang berhenti (harus disambung) di tengah ayat, sedangkan Waqaf Mu'anaqah (∴ ... ∴) berarti wajib berhenti di salah satu dari dua tanda titik tiga tersebut saja."
  },
  {
    "id": 156,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Mudah",
    "text": "Pada masa keemasan Daulah Abbasiyah di Baghdad berdiri pusat ilmu pengetahuan \"Baitul Hikmah\" yang melahirkan banyak cendekiawan muslim. Ilmuwan muslim yang dijuluki Bapak Aljabar dan menulis kitab \"Al-Jabr wal Muqabalah\" adalah ....",
    "table": {
      "title": "Tanda Waqaf Tajwid Al-Qur'an dan Hukum Bacaannya",
      "headers": [
        "Simbol Tanda",
        "Nama Waqaf",
        "Hukum Cara Membaca yang Tepat"
      ],
      "rows": [
        [
          "مـ",
          "Waqaf Lazim",
          "WAJIB BERHENTI pada tanda tersebut"
        ],
        [
          "صلى",
          "Al-Waslu Aula",
          "LEBIH UTAMA MELANJUTKAN (wasal) bacaan"
        ],
        [
          "قلى",
          "Al-Waqfu Aula",
          "LEBIH UTAMA BERHENTI (waqaf) pada tanda tersebut"
        ],
        [
          "ج",
          "Waqaf Jaiz",
          "Boleh berhenti dan boleh melanjutkan bacaan"
        ]
      ]
    },
    "options": {
      "A": "Ibnu Sina ahli kedokteran dan filsafat",
      "B": "Al-Khawarizmi ahli matematika dan aljabar",
      "C": "Al-Biruni ahli astronomi dan geografi",
      "D": "Imam Syafi'i ahli fikih dan usul"
    },
    "correctAnswer": "B",
    "explanation": "Al-Khawarizmi adalah ilmuwan muslim penemu konsep aljabar dan algoritma."
  },
  {
    "id": 157,
    "subjectId": "pai",
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Sedang",
    "text": "Salah satu perilaku terpuji penuntut ilmu dalam keseharian agar ilmu yang dipelajari membawa keberkahan dan bermanfaat bagi sesama adalah ....",
    "options": {
      "A": "Bersikap sombong ketika meraih nilai tertinggi",
      "B": "Menyembunyikan catatan pelajaran dari teman sekelas",
      "C": "Menghormati guru dan mengamalkan ilmu",
      "D": "Malas bertanya saat belum memahami materi"
    },
    "correctAnswer": "C",
    "explanation": "Penuntut ilmu wajib menghormati guru, rendah hati, serta mengamalkan dan mengajarkan ilmunya."
  },
  {
    "id": 158,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Iman kepada Hari Akhir",
    "difficulty": "HOTS",
    "text": "Meyakini dengan sepenuh hati bahwa seluruh alam semesta ini suatu saat pasti akan hancur binasa dan seluruh manusia akan dibangkitkan kembali untuk mempertanggungjawabkan amalnya merupakan rukun iman yang ke ....",
    "options": {
      "A": "Tiga dalam urutan rukun iman Islam",
      "B": "Empat dalam urutan rukun iman Islam",
      "C": "Enam dalam urutan rukun iman Islam",
      "D": "Lima dalam urutan rukun iman Islam"
    },
    "correctAnswer": "D",
    "explanation": "Iman kepada Hari Akhir merupakan rukun iman ke-5."
  },
  {
    "id": 159,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Kiamat Sugra vs Kiamat Kubra",
    "difficulty": "HOTS",
    "text": "Terjadinya peristiwa wafatnya seseorang, gempa bumi dahsyat, tsunami, maupun banjir bandang yang membinasakan sebagian makhluk di bumi termasuk ke dalam kategori ....",
    "options": {
      "A": "Kiamat sugra atau kiamat kecil",
      "B": "Kiamat kubra atau kiamat besar",
      "C": "Yaumul Ba'ats hari kebangkitan kubur",
      "D": "Yaumul Mizan hari penimbangan amal"
    },
    "correctAnswer": "A",
    "explanation": "Kematian dan bencana alam merupakan contoh kiamat sugra (kiamat kecil)."
  },
  {
    "id": 160,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Kiamat Kubra & Q.S. Al-Qari'ah",
    "difficulty": "HOTS",
    "text": "Peristiwa hancurnya seluruh alam semesta secara serentak setelah Malaikat Israfil meniup sangkakala pertama sehingga langit terbelah, gunung-gunung beterbangan seperti bulu yang dihambur-hamburkan, dan bintang-bintang berjatuhan digambarkan di dalam ....",
    "options": {
      "A": "Surah Al-Kautsar dan perintah berkurban",
      "B": "Surah Al-Qari'ah dan Kiamat Kubra",
      "C": "Surah Al-Fil dan pasukan gajah",
      "D": "Surah Al-Ma'un dan penyantunan yatim"
    },
    "correctAnswer": "B",
    "explanation": "Hancurnya seluruh alam semesta secara serentak disebut Kiamat Kubra (digambarkan dalam Q.S. Al-Qari'ah)."
  },
  {
    "id": 161,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Sedang",
    "text": "Menurut ajaran Islam berdasarkan Q.S. Al-A'raf [7] ayat 187, pihak yang mengetahui secara pasti waktu terjadinya Hari Kiamat Kubra adalah ....",
    "options": {
      "A": "Nabi Muhammad saw. dan para rasul",
      "B": "Para malaikat pemikul Arasy di langit",
      "C": "Hanya Allah Swt. semata tanpa sekutu",
      "D": "Para ilmuwan astronomi dengan teleskop modern"
    },
    "correctAnswer": "C",
    "explanation": "Q.S. Al-A'raf: 187 menegaskan bahwa pengetahuan tentang waktu kiamat hanya ada di sisi Allah Swt."
  },
  {
    "id": 162,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Mudah",
    "text": "Para ilmuwan astronomi memprediksi berdasarkan perhitungan fisika bahwa matahari akan kehabisan bahan bakar hidrogennya sehingga menghancurkan bumi dan tata surya sekitar ....",
    "options": {
      "A": "Lima puluh ribu tahun yang lalu",
      "B": "Seratus juta tahun yang akan datang",
      "C": "Satu miliar tahun yang akan datang",
      "D": "Enam koma lima miliar tahun lagi"
    },
    "correctAnswer": "D",
    "explanation": "Ilmuwan memperkirakan matahari kehabisan bahan bakar hidrogen dan menghancurkan tata surya sekitar 6,5 miliar tahun lagi."
  },
  {
    "id": 163,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Mudah",
    "text": "Setelah seluruh manusia dibangkitkan dari alam kubur pada Yaumul Ba'ats, mereka akan digiring dan dikumpulkan di suatu tempat yang sangat luas untuk menunggu pengadilan Allah Swt. Tahapan kehidupan akhirat tersebut dinamakan ....",
    "options": {
      "A": "Yaumul Mahsyar tempat berkumpulnya manusia",
      "B": "Yaumul Barzakh alam penantian di kubur",
      "C": "Yaumul Hisab hari perhitungan amal manusia",
      "D": "Yaumul Jaza' hari pembalasan surga neraka"
    },
    "correctAnswer": "A",
    "explanation": "Yaumul Mahsyar adalah hari dikumpulkannya manusia di Padang Mahsyar."
  },
  {
    "id": 164,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Sedang",
    "text": "Urutan peristiwa kehidupan manusia di akhirat setelah kematian yang benar sesuai akidah Islam adalah ....",
    "options": {
      "A": "Ba'ats, Barzakh, Mahsyar, Mizan, Hisab, Jaza'",
      "B": "Barzakh, Ba'ats, Mahsyar, Hisab, Mizan, Jaza'",
      "C": "Mahsyar, Barzakh, Ba'ats, Hisab, Jaza', Mizan",
      "D": "Barzakh, Mahsyar, Ba'ats, Jaza', Hisab, Mizan"
    },
    "correctAnswer": "B",
    "explanation": "Urutan tahapan akhirat: Barzakh -> Ba'ats -> Mahsyar -> Hisab -> Mizan -> Jaza'."
  },
  {
    "id": 165,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Mudah",
    "text": "Nama lain Hari Akhir yang bermakna \"Hari Penimbangan\" seluruh amal kebaikan dan amal keburukan manusia dengan neraca keadilan Allah Swt. tanpa dizalimi sedikit pun adalah ....",
    "options": {
      "A": "Yaumul Zalzalah hari keguncangan bumi dahsyat",
      "B": "Yaumul Hasrah hari penyesalan orang kafir",
      "C": "Yaumul Mizan penimbangan amal perbuatan",
      "D": "Yaumut Taghabun hari ditampakkannya kesalahan"
    },
    "correctAnswer": "C",
    "explanation": "Yaumul Mizan adalah hari penimbangan seluruh amal kebaikan dan keburukan manusia."
  },
  {
    "id": 166,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Mudah",
    "text": "Dalam prinsip komunikasi Islami (Qaulan Sadida), apabila seorang muslim menerima informasi atau berita di media sosial yang belum jelas kebenarannya, langkah pertama yang wajib dilakukan adalah ....",
    "table": {
      "title": "Urutan Kronologis 6 Tahapan Alam Kehidupan Akhirat",
      "headers": [
        "Urutan",
        "Nama Tahapan Akhirat",
        "Makna & Peristiwa yang Terjadi"
      ],
      "rows": [
        [
          "Tahap 1",
          "Alam Barzakh",
          "Alam kubur pemisah dunia dan akhirat, menanti kiamat"
        ],
        [
          "Tahap 2",
          "Yaumul Ba'ats",
          "Hari dibangkitkannya seluruh manusia dari alam kubur"
        ],
        [
          "Tahap 3",
          "Yaumul Mahsyar",
          "Hari dikumpulkannya seluruh umat manusia di Padang Mahsyar"
        ],
        [
          "Tahap 4 & 5",
          "Yaumul Hisab & Mizan",
          "Perhitungan amal perbuatan dan penimbangan amal kebajikan"
        ],
        [
          "Tahap 6",
          "Yaumul Jaza'",
          "Hari pembalasan surga bagi yang bertakwa atau neraka"
        ]
      ]
    },
    "options": {
      "A": "Mempercayai tanpa memeriksa fakta sebenarnya",
      "B": "Langsung membagikan ke seluruh grup percakapan",
      "C": "Memberikan komentar pedas dan menghujat",
      "D": "Tabayyun meneliti kebenaran sumber berita"
    },
    "correctAnswer": "D",
    "explanation": "Prinsip komunikasi Islami mewajibkan tabayyun (klarifikasi kebenaran berita) sebelum menyebarkannya."
  },
  {
    "id": 167,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "Sedang",
    "text": "Ketika bergaul dengan teman sebaya di sekolah, adab Islami yang harus dijaga agar persahabatan tetap harmonis dan terhindar dari permusuhan adalah ....",
    "options": {
      "A": "Saling menghormati privasi dan berempati",
      "B": "Memotong pembicaraan teman saat berdiskusi",
      "C": "Menyebarkan aib teman kepada orang lain",
      "D": "Mengolok-olok kekurangan fisik teman sekelas"
    },
    "correctAnswer": "A",
    "explanation": "Sesama teman sebaya hendaknya saling menghormati privasi, berempati, dan tidak memutus pembicaraan."
  },
  {
    "id": 168,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "HOTS",
    "text": "Sikap yang tepat dalam bergaul dengan orang yang lebih tua seperti orang tua, guru, dan tetangga sesuai etika pergaulan Islami adalah ....",
    "options": {
      "A": "Berbicara dengan nada tinggi dan kasar",
      "B": "Bertutur kata lemah lembut dan santun",
      "C": "Mengabaikan nasihat baik yang disampaikan",
      "D": "Berjalan mendahului tanpa mengucapkan salam"
    },
    "correctAnswer": "B",
    "explanation": "Terhadap orang yang lebih tua wajib bertutur kata lemah lembut, sopan, dan menghormati mereka."
  },
  {
    "id": 169,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "HOTS",
    "text": "Saat berinteraksi dengan adik kelas atau anak-anak yang lebih muda usianya, seorang pelajar muslim hendaknya meneladani akhlak Rasulullah saw. dengan cara ....",
    "options": {
      "A": "Memaksa adik kelas mengerjakan tugas pribadi",
      "B": "Melakukan perundungan karena merasa lebih senior",
      "C": "Menyayangi dan memberi keteladanan yang baik",
      "D": "Memanggil dengan julukan yang merendahkan"
    },
    "correctAnswer": "C",
    "explanation": "Terhadap yang lebih muda wajib bersikap kasih sayang, tidak merundung, dan memberi keteladanan baik."
  },
  {
    "id": 170,
    "subjectId": "pai",
    "bab": "Bab 2 & 3 · Iman Hari Akhir & Adab Pergaulan",
    "topic": "Tahapan Akhirat & Etika Pergaulan Islami",
    "difficulty": "HOTS",
    "text": "Dalam pergaulan dengan lawan jenis yang bukan mahram, Islam menetapkan batasan tegas demi menjaga kehormatan diri dan mencegah perbuatan maksiat, salah satunya adalah larangan berkhalwat yang artinya ....",
    "options": {
      "A": "Bekerja sama dalam kepanitiaan acara sekolah",
      "B": "Saling mengucapkan salam di depan umum",
      "C": "Belajar kelompok bersama di perpustakaan terbuka",
      "D": "Berdua-duaan di tempat sepi tersembunyi"
    },
    "correctAnswer": "D",
    "explanation": "Khalwat adalah berdua-duaan antara laki-laki dan perempuan bukan mahram di tempat sepi/tersembunyi."
  },
  {
    "id": 171,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Sedang",
    "text": "Dalam syariat Islam, penyembelihan hewan ternak dinyatakan sah dan halal apabila memenuhi rukun penyembelihan. Alat yang dilarang keras digunakan untuk menyembelih hewan menurut hadis Nabi saw. adalah ....",
    "options": {
      "A": "Tulang, kuku, dan gigi makhluk hidup",
      "B": "Pisau besi baja yang diasah tajam",
      "C": "Sembilu bambu yang tajam dan bersih",
      "D": "Batu tajam yang mampu memutus urat"
    },
    "correctAnswer": "A",
    "explanation": "Berdasarkan hadis Nabi saw., alat penyembelihan tidak boleh terbuat dari tulang, kuku, dan gigi."
  },
  {
    "id": 172,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Mudah",
    "text": "Agar hewan yang disembelih cepat mati tanpa mengalami penyiksaan yang lama, penyembelih wajib memutus tiga saluran utama pada bagian leher hewan, yaitu ....",
    "options": {
      "A": "Tulang leher belakang hingga putus kepala",
      "B": "Saluran napas, makanan, dua urat nadi",
      "C": "Kulit bagian punggung dan kedua telinga",
      "D": "Ekor bagian belakang dan keempat kaki"
    },
    "correctAnswer": "B",
    "explanation": "Tiga saluran leher yang wajib putus: saluran napas (hulqum), saluran makanan (mari'), dan dua urat nadi (wadajain)."
  },
  {
    "id": 173,
    "subjectId": "pai",
    "bab": "Bab 5 · Mengapresiasi Peradaban Daulah Usmani",
    "topic": "Berdirinya Kekhalifahan Daulah Usmani",
    "difficulty": "Mudah",
    "text": "Daulah Usmani (Kesultanan Turki Usmani) merupakan kekhalifahan Islam besar yang tumbuh di wilayah Anatolia (Turki sekarang) pada tahun 1299 M dan berhasil menyatukan Asia Barat, Afrika Utara, hingga Eropa Timur. Pendiri sekaligus sultan pertama Daulah Usmani tersebut adalah ....",
    "options": {
      "A": "Muawiyah bin Abi Sufyan di Damaskus",
      "B": "Abu Abbas As-Saffah di Kufah",
      "C": "Usman bin Ertugrul atau Usman I",
      "D": "Salahuddin Al-Ayyubi di wilayah Mesir"
    },
    "correctAnswer": "C",
    "explanation": "Daulah Usmani didirikan sekitar tahun 1299 M oleh Usman I (Usman bin Ertugrul) di wilayah Anatolia."
  },
  {
    "id": 174,
    "subjectId": "pai",
    "bab": "Bab 5 · Mengapresiasi Peradaban Daulah Usmani",
    "topic": "Penaklukan Konstantinopel 1453 M",
    "difficulty": "Sedang",
    "text": "Pada tahun 1453 M terjadi peristiwa bersejarah yang membuktikan bisyarah (kabar gembira) Rasulullah saw., yakni penaklukan benteng kokoh Konstantinopel dan pengalihan namanya menjadi Istanbul. Sultan Daulah Usmani yang dijuluki Al-Fatih atas keberhasilan tersebut adalah ....",
    "options": {
      "A": "Sultan Murad I pemimpin perang Kosovo",
      "B": "Sultan Bayezid I pemimpin pasukan cepat",
      "C": "Sultan Abdul Hamid II penguasa akhir",
      "D": "Sultan Muhammad II sang penakluk kota"
    },
    "correctAnswer": "D",
    "explanation": "Sultan Muhammad II (Mehmed II) bergelar Al-Fatih karena berhasil menaklukkan Konstantinopel pada tahun 1453 M di usia 21 tahun."
  },
  {
    "id": 175,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Mudah",
    "text": "Pak Hasan dikaruniai Allah Swt. seorang bayi laki-laki dan seorang bayi perempuan kembar. Jumlah hewan kambing yang disunahkan untuk disembelih Pak Hasan dalam rangka akikah kedua anaknya tersebut adalah ....",
    "options": {
      "A": "Tiga ekor kambing sehat cukup umur",
      "B": "Dua ekor kambing sehat cukup umur",
      "C": "Empat ekor kambing sehat cukup umur",
      "D": "Satu ekor kambing sehat cukup umur"
    },
    "correctAnswer": "A",
    "explanation": "Anak laki-laki = 2 ekor kambing; anak perempuan = 1 ekor kambing; total = 3 ekor kambing."
  },
  {
    "id": 176,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Mudah",
    "text": "Waktu yang paling utama (afdhal) untuk melaksanakan penyembelihan hewan akikah menurut sunah Rasulullah saw. adalah pada hari ke ....",
    "table": {
      "title": "Tabel Komparasi Ibadah Akikah vs Ibadah Kurban",
      "headers": [
        "Ketentuan",
        "Ibadah Akikah",
        "Ibadah Kurban"
      ],
      "rows": [
        [
          "Tujuan / Sebab",
          "Rasa syukur atas kelahiran bayi",
          "Mendekatkan diri pada Allah & teladan Nabi Ibrahim"
        ],
        [
          "Waktu Pelaksanaan",
          "Paling afdhal hari ke-7 setelah lahir",
          "Hari Raya Iduladha (10 Zulhijah) + Hari Tasyrik (11-13)"
        ],
        [
          "Jumlah Hewan",
          "Laki-laki 2 kambing, perempuan 1 kambing",
          "1 kambing untuk 1 orang / 1 sapi untuk maks 7 orang"
        ],
        [
          "Kondisi Daging Dibagi",
          "Disunahkan dibagikan dalam keadaan MATANG",
          "Wajib dibagikan dalam keadaan MENTAH / segar"
        ]
      ]
    },
    "options": {
      "A": "Sepuluh pada bulan Zulhijah Iduladha",
      "B": "Tujuh setelah hari kelahiran bayi tersebut",
      "C": "Tiga setelah hari raya Idulfitri",
      "D": "Empat puluh setelah kelahiran bayi tersebut"
    },
    "correctAnswer": "B",
    "explanation": "Waktu paling utama akikah adalah hari ke-7 setelah kelahiran (H.R. Ibnu Majah)."
  },
  {
    "id": 177,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Ketentuan Waktu & Pembagian Daging Kurban",
    "difficulty": "Sedang",
    "text": "Sesuai Q.S. Al-Kautsar [108]: 1-3, panitia masjid di Sidoarjo melaksanakan penyembelihan hewan kurban pada tanggal 10 hingga 13 Zulhijah dengan ketentuan satu ekor sapi maksimal untuk 7 orang. Pembagian daging kurban mentah yang dianjurkan menurut syariat Islam adalah ....",
    "options": {
      "A": "Seluruh daging kurban wajib dijual panitia",
      "B": "Dibagikan matang hanya kepada keluarga kaya",
      "C": "Sepertiga shohibul kurban, sepertiga kerabat, fakir",
      "D": "Dimasak gulai habis di dalam masjid"
    },
    "correctAnswer": "C",
    "explanation": "Daging kurban dibagikan dalam keadaan mentah dengan pembagian 1/3 untuk shohibul kurban dan keluarganya, 1/3 untuk tetangga/kerabat, serta 1/3 untuk fakir miskin."
  },
  {
    "id": 178,
    "subjectId": "pai",
    "bab": "Bab 5 · Mengapresiasi Peradaban Daulah Usmani",
    "topic": "Tokoh & Puncak Kejayaan Daulah Usmani",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel tokoh penting peradaban Daulah Usmani berikut ini! Sultan yang dijuluki Al-Qanuni (Pembuat Undang-Undang) atau The Magnificent karena membawa Daulah Usmani ke puncak keemasan bidang hukum, militer, serta arsitektur ditunjukkan oleh nomor ....",
    "table": {
      "title": "Tokoh Utama Peradaban & Kejayaan Daulah Usmani",
      "headers": [
        "No.",
        "Nama Tokoh / Sultan",
        "Peran & Jasa Utama bagi Peradaban"
      ],
      "rows": [
        [
          "1",
          "Usman I (1299 M)",
          "Pendiri Dinasti Usmani pertama di Anatolia"
        ],
        [
          "2",
          "Muhammad II Al-Fatih (1453 M)",
          "Penakluk Konstantinopel dan pengubah Hagia Sophia jadi masjid"
        ],
        [
          "3",
          "Mimar Sinan",
          "Kepala arsitek agung perancang Masjid Sulaimaniyah & Selimiye"
        ],
        [
          "4",
          "Sulaiman I (1520-1566 M)",
          "Penyusun hukum Kanun, puncak keemasan wilayah dan ilmu"
        ]
      ]
    },
    "options": {
      "A": "Nomor satu sebagai pendiri awal dinasti",
      "B": "Nomor dua sebagai penakluk kota Konstantinopel",
      "C": "Nomor tiga sebagai kepala arsitek masjid",
      "D": "Nomor empat sebagai penyusun hukum Kanun"
    },
    "correctAnswer": "D",
    "explanation": "Sultan Sulaiman I (nomor 4) memerintah pada 1520-1566 M dan digelari Al-Qanuni (penyusun hukum Kanun) atau Sulaiman The Magnificent sebagai puncak kejayaan Daulah Usmani."
  },
  {
    "id": 179,
    "subjectId": "pai",
    "bab": "Bab 5 · Mengapresiasi Peradaban Daulah Usmani",
    "topic": "Kemajuan Arsitektur & Budaya Islam Usmani",
    "difficulty": "HOTS",
    "text": "Pada masa keemasan Daulah Usmani, bidang seni arsitektur masjid berkubah besar, seni kaligrafi Khat Diwani, keramik Iznik, serta perpustakaan istana berkembang sangat pesat. Kepala arsitek jenius yang merancang Masjid Sulaimaniyah di Istanbul dan Masjid Selimiye di Edirne adalah ....",
    "options": {
      "A": "Mimar Sinan arsitek agung Daulah Usmani",
      "B": "Ibnu Khaldun penulis kitab sejarah Muqaddimah",
      "C": "Al-Khawarizmi penemu ilmu aljabar di Baghdad",
      "D": "Tariq bin Ziyad panglima pembuka Andalusia"
    },
    "correctAnswer": "A",
    "explanation": "Mimar Sinan adalah kepala arsitek agung Daulah Usmani yang merancang mahakarya Masjid Sulaimaniyah (Istanbul) dan Masjid Selimiye (Edirne)."
  },
  {
    "id": 180,
    "subjectId": "pai",
    "bab": "Bab 5 · Mengapresiasi Peradaban Daulah Usmani",
    "topic": "Faktor Kemunduran Daulah Usmani",
    "difficulty": "HOTS",
    "text": "Memasuki abad ke-19 hingga awal abad ke-20 sebelum berakhir pada tahun 1924, kekuasaan Daulah Usmani melemah hingga mendapat julukan \"The Sick Man of Europe\". Pelajaran berharga dari faktor internal penyebab kemunduran tersebut adalah ....",
    "options": {
      "A": "Meningkatnya semangat musyawarah dan literasi sains",
      "B": "Korupsi birokrasi, gaya hidup mewah, tertinggal IPTEK",
      "C": "Pemberlakuan hukum adil dan disiplin militer",
      "D": "Pembangunan pesat perguruan tinggi dan industri"
    },
    "correctAnswer": "B",
    "explanation": "Kemunduran Daulah Usmani disebabkan oleh melemahnya kepemimpinan sultan, korupsi birokrasi, perebutan kekuasaan, kemewahan istana, serta ketertinggalan penguasaan IPTEK dibandingkan Eropa."
  },
  {
    "id": 181,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Sedang",
    "text": "Permainan olahraga beregu seperti sepak bola, bola basket, dan bola tangan dikelompokkan sebagai permainan invasi (invasion games) karena tujuan utamanya adalah ....",
    "options": {
      "A": "Melompati mistar setinggi mungkin lurus",
      "B": "Memukul bola melambung ke luar",
      "C": "Menyerang daerah lawan mencetak poin",
      "D": "Mempertahankan bola di daerah sendiri"
    },
    "correctAnswer": "C",
    "explanation": "Permainan invasi bertujuan menyerang daerah lawan untuk mencetak angka dan mempertahankan daerah sendiri."
  },
  {
    "id": 182,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Mudah",
    "text": "Dalam permainan sepak bola, ketika seorang pemain ingin memberikan umpan datar jarak pendek hingga menengah dengan tingkat ketepatan (akurasi) paling tinggi kepada rekan setimnya, bagian kaki yang digunakan untuk menendang adalah ....",
    "options": {
      "A": "Tumit kaki bagian belakang bawah",
      "B": "Punggung kaki penuh tenaga keras",
      "C": "Ujung jari kaki mengarah atas",
      "D": "Kaki bagian dalam dengan ayunan"
    },
    "correctAnswer": "D",
    "explanation": "Menendang dengan kaki bagian dalam menghasilkan umpan datar paling akurat."
  },
  {
    "id": 183,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Mudah",
    "text": "Saat melakukan lemparan ke dalam (throw in) dalam pertandingan sepak bola setelah bola keluar melewati garis samping lapangan, ketentuan gerak yang sah menurut peraturan FIFA adalah ....",
    "options": {
      "A": "Kedua kaki menapak tanah lempar atas",
      "B": "Melompat tinggi sambil melempar satu tangan",
      "C": "Satu kaki diangkat masuk ke lapangan",
      "D": "Menggelindingkan bola menyusur permukaan rumput"
    },
    "correctAnswer": "A",
    "explanation": "Throw in sah jika kedua kaki menapak tanah di luar garis samping dan bola dilempar dua tangan dari belakang atas kepala."
  },
  {
    "id": 184,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Sedang",
    "text": "Dalam permainan bola basket, gerakan berputar ke segala arah dengan bertumpu pada satu kaki sebagai poros sementara kaki lainnya melangkah untuk melindungi bola dari rebutan lawan disebut ....",
    "options": {
      "A": "Dribbling memantulkan bola ke lantai lapangan",
      "B": "Pivot melindungi penguasaan bola dari lawan",
      "C": "Rebound menangkap bola pantul dari ring",
      "D": "Intercepting memotong jalur operan pemain lawan"
    },
    "correctAnswer": "B",
    "explanation": "Pivot adalah gerakan berputar dengan satu kaki poros untuk melindungi bola."
  },
  {
    "id": 185,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Mudah",
    "text": "Seorang pemain bola basket berlari cepat menggiring bola menuju keranjang lawan, kemudian melakukan dua langkah lebar (kanan-kiri) tanpa memantulkan bola lalu melompat tinggi memasukkan bola ke dalam ring dari jarak dekat. Teknik tembakan tersebut adalah ....",
    "options": {
      "A": "Overhead pass operan atas kepala",
      "B": "Set shoot berdiri diam garis bebas",
      "C": "Lay-up shoot dengan dua langkah lompat",
      "D": "Bounce pass operan pantul ke lantai"
    },
    "correctAnswer": "C",
    "explanation": "Lay-up shoot dilakukan dengan dua langkah teratur lalu melompat memasukkan bola dekat ring."
  },
  {
    "id": 186,
    "subjectId": "pjok",
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
    "difficulty": "Mudah",
    "text": "Pada cabang olahraga bola tangan (handball), pemain yang sedang menguasai bola diperbolehkan melangkah sambil memegang bola tanpa memantulkannya ke lantai paling banyak sebanyak ....",
    "table": {
      "title": "Klasifikasi Kategori Permainan Beregu dalam Olahraga",
      "headers": [
        "Kategori Permainan",
        "Ciri Karakteristik",
        "Contoh Cabang Olahraga"
      ],
      "rows": [
        [
          "Permainan Invasi",
          "Menyerang daerah lawan untuk memasukkan bola",
          "Sepak Bola, Bola Basket, Bola Tangan, Futsal"
        ],
        [
          "Permainan Net",
          "Dipisahkan jaring/net tanpa kontak fisik langsung",
          "Bola Voli, Bulu Tangkis, Tenis Meja, Tenis Lapangan"
        ],
        [
          "Permainan Lapangan",
          "Memukul bola lalu berlari menuju base/tiang hinggap",
          "Bola Bakar, Kasti, Rounders, Sofbol, Bisbol"
        ]
      ]
    },
    "options": {
      "A": "Satu langkah saja tanpa boleh berputar",
      "B": "Lima langkah bebas di area tengah",
      "C": "Sepuluh langkah menuju garis kiper lawan",
      "D": "Tiga langkah sebelum memantul atau mengoper"
    },
    "correctAnswer": "D",
    "explanation": "Dalam bola tangan (handball), pemain maksimal melangkah 3 langkah sambil memegang bola."
  },
  {
    "id": 187,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Karakteristik Permainan Net",
    "difficulty": "Sedang",
    "text": "Permainan bola voli, bulu tangkis, dan tenis meja memiliki kesamaan karakteristik sehingga dikelompokkan dalam kategori permainan net, yaitu ....",
    "options": {
      "A": "Dipisahkan jaring tanpa kontak fisik",
      "B": "Memperebutkan satu bola secara berebut",
      "C": "Berlari mengelilingi tiang hinggap lapangan",
      "D": "Menembakkan bola ke keranjang tinggi"
    },
    "correctAnswer": "A",
    "explanation": "Permainan net dipisahkan oleh jaring di tengah lapangan sehingga tidak ada kontak fisik langsung antarpemain."
  },
  {
    "id": 188,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Teknik Smash Bola Voli",
    "difficulty": "HOTS",
    "text": "Dalam pertandingan bola voli, kombinasi gerak menyerang paling mematikan dilakukan dengan cara melompat tinggi di depan net dan memukul bola keras menukik tajam ke area kosong lapangan lawan. Urutan empat tahapan teknik smash (spike) yang benar adalah ....",
    "options": {
      "A": "Tolakan, awalan, mendarat, pukulan melayang",
      "B": "Awalan, tolakan, pukulan melayang, mendarat",
      "C": "Mendarat, pukulan melayang, tolakan, awalan",
      "D": "Awalan, mendarat, tolakan, pukulan melayang"
    },
    "correctAnswer": "B",
    "explanation": "Tahapan smash bola voli: Awalan -> Tolakan -> Pukulan saat melayang -> Mendarat."
  },
  {
    "id": 189,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Teknik Blocking Bola Voli",
    "difficulty": "HOTS",
    "text": "Teknik bertahan dalam permainan bola voli yang dilakukan oleh satu atau dua pemain baris depan dengan cara melompat tegak lurus di dekat net sambil menjulurkan kedua tangan lurus ke atas untuk membendung serangan smash lawan disebut ....",
    "options": {
      "A": "Tosser mengumpan bola tinggi kepada teman",
      "B": "Passing bawah menerima bola servis keras",
      "C": "Blocking atau bendungan di depan net",
      "D": "Libero bertahan di area garis belakang"
    },
    "correctAnswer": "C",
    "explanation": "Blocking (bendungan) dilakukan di dekat net untuk menahan smash lawan."
  },
  {
    "id": 190,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Pegangan Raket Bulu Tangkis",
    "difficulty": "HOTS",
    "text": "Dalam permainan bulu tangkis, pegangan raket yang dilakukan seperti posisi orang berjabat tangan dengan ibu jari dan jari telunjuk membentuk huruf \"V\" pada sisi pegangan raket disebut ....",
    "options": {
      "A": "Shakehand grip khusus cabang tenis meja",
      "B": "Backhand grip ibu jari menempel lebar",
      "C": "Penhold grip seperti memegang alat pena",
      "D": "Forehand grip seperti orang berjabat tangan"
    },
    "correctAnswer": "D",
    "explanation": "Forehand grip dipegang seperti orang berjabat tangan."
  },
  {
    "id": 191,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Sedang",
    "text": "Jenis pukulan dalam permainan bulu tangkis yang mengarahkan kok melambung tinggi jauh ke arah garis belakang lapangan lawan untuk memaksa lawan mundur dan mengatur kembali posisi bertahan disebut ....",
    "options": {
      "A": "Pukulan lob melambung tinggi ke belakang",
      "B": "Pukulan smash keras menukik tajam",
      "C": "Pukulan dropshot tipis jatuh dekat net",
      "D": "Pukulan netting tipis di depan jaring"
    },
    "correctAnswer": "A",
    "explanation": "Pukulan lob melambung tinggi jauh ke belakang lapangan lawan."
  },
  {
    "id": 192,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Mudah",
    "text": "Pada permainan tenis meja berstandar internasional ITTF, saat melakukan servis yang sah pemain wajib melambungkan bola secara vertikal dari telapak tangan terbuka yang diam setinggi minimal ....",
    "options": {
      "A": "Lima sentimeter dari permukaan meja pingpong",
      "B": "Enam belas sentimeter sebelum dipukul bet",
      "C": "Lima puluh sentimeter di bawah meja",
      "D": "Satu meter dengan tangan mengepal rapat"
    },
    "correctAnswer": "B",
    "explanation": "Bola servis tenis meja wajib dilambungkan vertikal minimal 16 cm dari telapak tangan terbuka."
  },
  {
    "id": 193,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Mudah",
    "text": "Jenis pukulan bertahan dalam permainan tenis meja yang dilakukan dengan gerakan mengiris bola dari atas ke bawah sehingga menghasilkan putaran balik (backspin) disebut ....",
    "options": {
      "A": "Pukulan drive memukul datar cepat",
      "B": "Pukulan smash memukul keras mematikan",
      "C": "Pukulan chop mengiris bola bertahan",
      "D": "Pukulan service membuka awal permainan"
    },
    "correctAnswer": "C",
    "explanation": "Chop adalah pukulan mengiris bola dari atas ke bawah untuk menghasilkan backspin."
  },
  {
    "id": 194,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Sedang",
    "text": "Permainan bola bakar, kasti, dan rounders termasuk ke dalam kategori permainan lapangan (striking and fielding games) karena keterampilan gerak utamanya meliputi ....",
    "options": {
      "A": "Menangkis pukulan, mengelak, dan menendang sabit",
      "B": "Menggiring bola, menyundul, menendang, dan menjaga",
      "C": "Melompat jauh, melempar lembing, dan lari",
      "D": "Memukul bola, berlari, melempar, dan menangkap"
    },
    "correctAnswer": "D",
    "explanation": "Gerak spesifik permainan lapangan meliputi memukul, berlari, melempar, dan menangkap bola."
  },
  {
    "id": 195,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Mudah",
    "text": "Dalam permainan bola bakar (slagball), regu pemukul akan memperoleh nilai sebanyak dua poin sekaligus dalam satu giliran apabila pemukul berhasil ....",
    "options": {
      "A": "Berlari melewati semua tiang langsung pulang",
      "B": "Berhenti di tiang hinggap pertama saja",
      "C": "Menangkap bola lambung dari pelambung lawan",
      "D": "Memukul bola melambung keluar garis batas"
    },
    "correctAnswer": "A",
    "explanation": "Dalam bola bakar, lari langsung melewati semua tiang kembali ke ruang bakar (home run) bernilai 2 poin."
  },
  {
    "id": 196,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Mudah",
    "text": "Pada permainan kasti tradisional, salah satu cara regu penjaga untuk mematikan pelari dari regu pemukul yang sedang berlari menuju tiang hinggap adalah dengan ....",
    "table": {
      "title": "Induk Organisasi & Asal Usul Tiga Seni Beladiri Resmi",
      "headers": [
        "Cabang Beladiri",
        "Negara Asal",
        "Induk Nasional (Indonesia)",
        "Induk Internasional"
      ],
      "rows": [
        [
          "Pencak Silat",
          "Nusantara / Indonesia",
          "IPSI (Ikatan Pencak Silat Indonesia)",
          "PERSILAT"
        ],
        [
          "Taekwondo",
          "Korea",
          "PBTI (Pengurus Besar Taekwondo Indonesia)",
          "World Taekwondo (WT)"
        ],
        [
          "Karate",
          "Okinawa, Jepang",
          "FORKI (Federasi Olahraga Karate-Do Indonesia)",
          "WKF (World Karate Federation)"
        ]
      ]
    },
    "options": {
      "A": "Membakar alat pembakar di ruang bebas",
      "B": "Melempar bola mengenai tubuh pelari bawah",
      "C": "Menangkap bola setelah memantul tanah",
      "D": "Menghalangi jalan pelari dengan badan"
    },
    "correctAnswer": "B",
    "explanation": "Dalam kasti, pelari dimatikan dengan melempar bola mengenai bagian tubuh (kecuali kepala)."
  },
  {
    "id": 197,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "Sedang",
    "text": "Babak permainan dalam cabang olahraga rounders di mana setiap regu mendapat kesempatan satu kali menjadi regu pemukul dan satu kali menjadi regu penjaga secara bergantian disebut ....",
    "options": {
      "A": "Satu kuarter dalam pertandingan bola basket",
      "B": "Satu set dalam pertandingan bola voli",
      "C": "Satu inning dalam pertandingan rounders",
      "D": "Satu ronde dalam pertandingan pencak silat"
    },
    "correctAnswer": "C",
    "explanation": "Satu babak bergantian menjadi regu pemukul dan penjaga dalam rounders disebut 1 Inning."
  },
  {
    "id": 198,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "HOTS",
    "text": "Dalam permainan rounders, tindakan penjaga mematikan pelari dengan cara menyentuhkan bola yang dipegang langsung ke tubuh pelari sebelum pelari menyentuh base disebut ....",
    "options": {
      "A": "Memukul home run melewati batas luar",
      "B": "Membakar base tempat tujuan pelari",
      "C": "Melambungkan bola oleh pitcher ke batter",
      "D": "Mengetik atau menyentuhkan bola ke pelari"
    },
    "correctAnswer": "D",
    "explanation": "Menyentuhkan bola langsung ke tubuh pelari sebelum menyentuh base disebut mengetik (tik)."
  },
  {
    "id": 199,
    "subjectId": "pjok",
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
    "difficulty": "HOTS",
    "text": "Untuk mengoper bola kepada teman penjaga yang berjarak jauh dalam permainan kasti maupun rounders agar bola melambung tinggi dan mudah ditangkap, jenis lemparan yang paling tepat digunakan adalah ....",
    "options": {
      "A": "Lemparan melambung dengan ayunan atas",
      "B": "Lemparan menyusur tanah dengan membungkuk",
      "C": "Lemparan mendatar setinggi dada lurus",
      "D": "Lemparan pantul ke permukaan rumput"
    },
    "correctAnswer": "A",
    "explanation": "Lemparan melambung digunakan untuk jarak jauh agar bola mencapai sasaran dengan baik."
  },
  {
    "id": 200,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat & Induk Organisasi IPSI",
    "difficulty": "HOTS",
    "text": "Cabang olahraga beladiri asli budaya rumpun Melayu Nusantara yang memadukan unsur mental spiritual, seni budaya, beladiri, dan olahraga dengan induk organisasi nasional IPSI adalah ....",
    "options": {
      "A": "Taekwondo beladiri asal negara Korea",
      "B": "Pencak silat warisan budaya Nusantara",
      "C": "Karate beladiri asal negara Jepang",
      "D": "Judo beladiri bantingan asal Jepang"
    },
    "correctAnswer": "B",
    "explanation": "Pencak silat adalah beladiri asli Nusantara dengan induk organisasi IPSI."
  },
  {
    "id": 201,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Sedang",
    "text": "Dalam pencak silat, usaha pembelaan diri yang dilakukan tanpa mengadakan kontak fisik langsung dengan serangan lawan, melainkan dengan cara memindahkan bagian tubuh yang menjadi sasaran pukulan atau tendangan disebut ....",
    "options": {
      "A": "Kuda-kuda memperkuat tumpuan kaki bawah",
      "B": "Tangkisan menahan serangan dengan lengan",
      "C": "Elakan atau hindaran tanpa kontak fisik",
      "D": "Pukulan bandul mengarah dagu lawan"
    },
    "correctAnswer": "C",
    "explanation": "Elakan (hindaran) menghindari serangan tanpa kontak fisik langsung."
  },
  {
    "id": 202,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Mudah",
    "text": "Seorang pesilat melakukan variasi kombinasi gerak dengan cara mengelak ke samping kanan saat lawan memukul lurus, kemudian membalas dengan tangkisan dalam dan diakhiri serangan kaki melengkung menggunakan punggung kaki. Serangan kaki penutup tersebut adalah ....",
    "options": {
      "A": "Tendangan belakang memutar tubuh penuh",
      "B": "Tendangan lurus menggunakan pangkal jari",
      "C": "Tendangan T menggunakan sisi telapak",
      "D": "Tendangan sabit menggunakan punggung kaki"
    },
    "correctAnswer": "D",
    "explanation": "Tendangan sabit memiliki lintasan melengkung dengan perkenaan punggung kaki."
  },
  {
    "id": 203,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Mudah",
    "text": "Seni beladiri tradisional asal negara Korea yang memiliki arti harfiah \"seni membela diri menggunakan kaki dan tangan\" (Tae = kaki, Kwon = tangan, Do = seni/jalan) adalah ....",
    "options": {
      "A": "Taekwondo dengan induk organisasi PBTI",
      "B": "Karate dengan induk organisasi FORKI",
      "C": "Pencak silat dengan induk organisasi IPSI",
      "D": "Wushu dengan induk organisasi WI"
    },
    "correctAnswer": "A",
    "explanation": "Taekwondo berasal dari Korea (Tae = kaki, Kwon = tangan, Do = seni/jalan)."
  },
  {
    "id": 204,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Sedang",
    "text": "Dalam cabang beladiri Taekwondo, istilah teknik tendangan ke arah depan lurus menggunakan bagian depan telapak kaki (ap chuk) atau punggung kaki disebut ....",
    "options": {
      "A": "Dollyo chagi tendangan memutar samping",
      "B": "Ap chagi tendangan lurus ke depan",
      "C": "Yeop chagi tendangan menyamping pisau kaki",
      "D": "Dwit chagi tendangan lurus ke belakang"
    },
    "correctAnswer": "B",
    "explanation": "Ap chagi adalah tendangan lurus ke depan dalam Taekwondo."
  },
  {
    "id": 205,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Mudah",
    "text": "Teknik tangkisan bawah dalam Taekwondo yang dilakukan dengan mengayunkan lengan dari atas ke bawah di depan paha untuk melindungi tubuh bagian bawah dari tendangan lawan disebut ....",
    "options": {
      "A": "Olgul makki tangkisan melindungi bagian atas",
      "B": "Momtong makki tangkisan melindungi bagian tengah",
      "C": "Arae makki tangkisan melindungi bagian bawah",
      "D": "Juchum seogi sikap kuda-kuda duduk"
    },
    "correctAnswer": "C",
    "explanation": "Arae makki adalah tangkisan bawah dalam Taekwondo."
  },
  {
    "id": 206,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Mudah",
    "text": "Seni beladiri asal Okinawa, Jepang yang secara harfiah berarti \"tangan kosong\" (Kara = kosong, Te = tangan) dan memiliki dua nomor pertandingan utama yaitu Kata dan Kumite adalah ....",
    "table": {
      "title": "Teknik Dasar Serangan & Hindaran pada Tiga Beladiri",
      "headers": [
        "Cabang Beladiri",
        "Teknik Tendangan Lurus Depan",
        "Teknik Tangkisan Khas",
        "Kategori Nomor Tanding"
      ],
      "rows": [
        [
          "Pencak Silat",
          "Tendangan Lurus / Sabit Melengkung",
          "Tangkisan Dalam / Luar / Atas",
          "Tanding & TGR (Tunggal Ganda Regu)"
        ],
        [
          "Taekwondo",
          "Ap Chagi (tendangan lurus depan)",
          "Arae Makki (tangkisan arah bawah)",
          "Kyorugi (tarung) & Poomsae (jurus)"
        ],
        [
          "Karate",
          "Mae Geri (tendangan pangkal jari koshi)",
          "Age Uke (tangkisan atas)",
          "Kumite (tanding) & Kata (jurus)"
        ]
      ]
    },
    "options": {
      "A": "Gulat dengan induk organisasi PGSI",
      "B": "Taekwondo dengan induk organisasi PBTI",
      "C": "Pencak silat dengan induk organisasi IPSI",
      "D": "Karate dengan induk organisasi FORKI"
    },
    "correctAnswer": "D",
    "explanation": "Karate berasal dari Jepang (Kara = kosong, Te = tangan) dengan induk FORKI."
  },
  {
    "id": 207,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "Sedang",
    "text": "Perbedaan antara nomor pertandingan \"Kata\" dan \"Kumite\" dalam cabang olahraga beladiri Karate adalah ....",
    "options": {
      "A": "Kata rangkaian jurus, Kumite pertarungan bebas",
      "B": "Kata pertarungan bebas, Kumite rangkaian jurus",
      "C": "Kata memakai pedang, Kumite memakai tongkat",
      "D": "Kata dilakukan beregu, Kumite tanpa aturan"
    },
    "correctAnswer": "A",
    "explanation": "Kata adalah peragaan jurus keindahan gerak, sedangkan Kumite adalah pertandingan pertarungan."
  },
  {
    "id": 208,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "HOTS",
    "text": "Dalam beladiri Karate, teknik pukulan lurus ke depan yang dilakukan bersamaan dengan melangkahkan kaki ke depan (kaki dan tangan yang memukul berada pada sisi yang sama) disebut ....",
    "options": {
      "A": "Gyaku tsuki pukulan berlawanan sisi kaki",
      "B": "Oi tsuki pukulan lurus sambil melangkah",
      "C": "Age uke tangkisan melindungi bagian kepala",
      "D": "Mawashi geri tendangan melingkar dari samping"
    },
    "correctAnswer": "B",
    "explanation": "Oi tsuki adalah pukulan lurus sambil melangkah dengan sisi tangan dan kaki searah."
  },
  {
    "id": 209,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "HOTS",
    "text": "Teknik tendangan depan dalam beladiri Karate yang dilakukan dengan mengangkat lutut terlebih dahulu lalu meluruskan tungkai ke depan menggunakan pangkal jari kaki (koshi) disebut ....",
    "options": {
      "A": "Mawashi geri tendangan melingkar ke samping",
      "B": "Yoko geri tendangan menyamping ke samping",
      "C": "Mae geri tendangan lurus ke depan",
      "D": "Gedan barai tangkisan sapuan bagian bawah"
    },
    "correctAnswer": "C",
    "explanation": "Mae geri adalah tendangan depan lurus dalam Karate."
  },
  {
    "id": 210,
    "subjectId": "pjok",
    "bab": "Unit 4 · Seni Beladiri & Kebugaran Jasmani",
    "topic": "Komponen & Tes Kebugaran Jasmani",
    "difficulty": "HOTS",
    "text": "Untuk mengukur kebugaran jasmani siswa kelas IX pada ujian praktik di SMP Sidoarjo, guru meminta siswa berlari bolak-balik secepat mungkin melewati dua garis berjarak 5 meter (shuttle run) serta mengikuti tes lari multitahap (bleep test). Kedua bentuk tes tersebut secara berurutan melatih dan mengukur komponen ....",
    "options": {
      "A": "Kelentukan otot dan keseimbangan berdiri satu kaki",
      "B": "Kekuatan otot perut dan kecepatan reaksi tangan",
      "C": "Kecepatan melempar bola dan ketepatan menendang jauh",
      "D": "Kelincahan gerak arah dan daya tahan jantung-paru"
    },
    "correctAnswer": "D",
    "explanation": "Lari bolak-balik (shuttle run) mengukur kelincahan (agility) mengubah arah dengan cepat, sedangkan bleep test / lari 12 menit mengukur daya tahan kardiorespirasi (VO2max)."
  },
  {
    "id": 211,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Sedang",
    "text": "Bahan fleksibel yang dibuat dari hasil tenunan, rajutan, atau kempaan benang yang berasal dari pemintalan serat alam maupun serat buatan disebut ....",
    "options": {
      "A": "Tekstil bahan dasar karya kerajinan",
      "B": "Keramik berbahan dasar tanah liat",
      "C": "Logam berbahan dasar bijih tambang",
      "D": "Kaca berbahan dasar pasir silika"
    },
    "correctAnswer": "A",
    "explanation": "Tekstil adalah bahan fleksibel hasil tenunan, rajutan, atau kempaan benang dari pemintalan serat."
  },
  {
    "id": 212,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Serat alam yang berasal dari tumbuhan umumnya tersusun atas senyawa selulosa, sedangkan serat alam yang berasal dari hewan tersusun atas protein. Pasangan serat alam tumbuhan dan serat alam hewan berikut ini yang tepat adalah ....",
    "options": {
      "A": "Nilon dan sutra kepompong ulat",
      "B": "Kapas dan wol bulu domba",
      "C": "Poliester dan rami batang tanaman",
      "D": "Akrilik dan eceng gondok rawa"
    },
    "correctAnswer": "B",
    "explanation": "Kapas berasal dari tumbuhan (selulosa), sedangkan wol berasal dari bulu domba/hewan (protein)."
  },
  {
    "id": 213,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Kain sutra dikenal memiliki tekstur sangat halus, lembut, berkilau alami, dan bernilai jual tinggi. Bahan baku utama serat sutra berasal dari ....",
    "options": {
      "A": "Serat batang tanaman rami kering",
      "B": "Bulu domba merino dataran tinggi",
      "C": "Kepompong ulat sutra Bombyx mori",
      "D": "Buah tanaman kapas yang mekar"
    },
    "correctAnswer": "C",
    "explanation": "Serat sutra dihasilkan dari kepompong ulat sutra (Bombyx mori)."
  },
  {
    "id": 214,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Sedang",
    "text": "Dalam teknik pengolahan kerajinan tekstil, kegiatan menghias permukaan kain yang sudah jadi tanpa mengubah struktur dasar kainnya—seperti membatik tulis, menyulam, sablon, dan ecoprint—dikelompokkan ke dalam teknik ....",
    "options": {
      "A": "Carving memahat kayu keras balok",
      "B": "Structural design membentuk struktur serat",
      "C": "Casting mengecor logam cair cetakan",
      "D": "Surface design mengolah permukaan bahan"
    },
    "correctAnswer": "D",
    "explanation": "Surface design mengolah/menghias permukaan kain yang sudah jadi (batik, sulam, sablon, ecoprint)."
  },
  {
    "id": 215,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Berbeda dengan surface design, teknik mengolah serat atau benang secara langsung dari awal hingga membentuk wujud lembaran kain atau produk utuh seperti menenun, merajut, dan makrame disebut ....",
    "options": {
      "A": "Structural design membangun struktur produk",
      "B": "Surface design melukis permukaan kain",
      "C": "Finishing merapikan sisa benang jahit",
      "D": "Packaging mengemas produk siap jual"
    },
    "correctAnswer": "A",
    "explanation": "Structural design menyusun serat/benang menjadi struktur produk utuh (tenun, rajut, makrame)."
  },
  {
    "id": 216,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Alat tradisional khas Nusantara yang digerakkan menggunakan tenaga tangan dan kaki pengrajin untuk menyilangkan benang lungsin dan benang pakan menjadi lembaran kain tenun ikat atau songket disebut ....",
    "table": {
      "title": "Klasifikasi Serat Alam Tekstil (Selulosa vs Protein)",
      "headers": [
        "Kategori Serat Alam",
        "Sumber Asal Bahan",
        "Ciri Karakteristik Fisik",
        "Contoh Bahan"
      ],
      "rows": [
        [
          "Selulosa (Nabati)",
          "Tumbuhan (biji, batang, daun)",
          "Menyerap air, sejuk, tahan panas setrika",
          "Kapas (katun), rami, eceng gondok, pelepah pisang"
        ],
        [
          "Protein (Hewani)",
          "Hewan (bulu mamalia, kepompong)",
          "Hangat, lembut, berkilau alami, higroskopis",
          "Wol (bulu domba), Sutra (kepompong Bombyx mori)"
        ]
      ]
    },
    "options": {
      "A": "Canting tembaga penoreh malam panas",
      "B": "Alat Tenun Bukan Mesin (ATBM)",
      "C": "Hakpen jarum kait rajutan benang",
      "D": "Pemidangan lingkaran kayu penyulam kain"
    },
    "correctAnswer": "B",
    "explanation": "ATBM (Alat Tenun Bukan Mesin) digerakkan secara manual untuk menenun benang lungsin dan pakan."
  },
  {
    "id": 217,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Sedang",
    "text": "Sebuah tas selempang dari anyaman serat pandan dan kain batik dirancang dengan tali bahu yang empuk, ukuran pas untuk membawa buku, resleting aman, serta motif estetis. Perancangan produk yang mengutamakan kenyamanan dan keamanan pengguna tersebut menerapkan prinsip ....",
    "options": {
      "A": "Ekologis memanfaatkan limbah plastik pabrik",
      "B": "Ekonomis menekan harga serendah mungkin",
      "C": "Ergonomis mencakup kenyamanan dan keamanan",
      "D": "Eksperimental menguji zat kimia berbahaya"
    },
    "correctAnswer": "C",
    "explanation": "Prinsip ergonomis meliputi kegunaan, kenyamanan, keluwesan, keamanan, dan keindahan."
  },
  {
    "id": 218,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "HOTS",
    "text": "Kabupaten Sidoarjo memiliki warisan kerajinan tekstil unggulan yang terkenal sejak lama dengan motif burung merak, beras wutah, dan tebu-bandeng yang diproduksi oleh para perajin di sentra ....",
    "options": {
      "A": "Sentra Kain Tapis Provinsi Lampung",
      "B": "Sentra Tenun Ulos Sumatera Utara",
      "C": "Sentra Sulam Karawo Provinsi Gorontalo",
      "D": "Kampung Batik Jetis Kabupaten Sidoarjo"
    },
    "correctAnswer": "D",
    "explanation": "Kampung Batik Jetis merupakan sentra kerajinan batik legendaris khas Kabupaten Sidoarjo."
  },
  {
    "id": 219,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "HOTS",
    "text": "Sebelum merancang produk kerajinan tekstil berbasis kearifan lokal daerah, siswa membuat kumpulan dokumentasi berupa sketsa motif, foto sampel kain, dan catatan karakteristik bahan alam sekitar. Media dokumentasi ide perancangan tersebut disebut ....",
    "options": {
      "A": "Jurnal visual pemetaan potensi daerah",
      "B": "Laporan keuangan neraca laba rugi",
      "C": "Surat jalan pengiriman barang ekspedisi",
      "D": "Kartu garansi kerusakan mesin jahit"
    },
    "correctAnswer": "A",
    "explanation": "Jurnal visual berisi sketsa, foto sampel, dan catatan potensi bahan/motif daerah sebagai dasar desain."
  },
  {
    "id": 220,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "HOTS",
    "text": "Pada tahap pengolahan bahan serat alam tumbuhan seperti pelepah pisang atau eceng gondok sebelum dianyam atau ditenun, proses penjemuran di bawah sinar matahari hingga kadar airnya sangat rendah bertujuan untuk ....",
    "options": {
      "A": "Melunturkan seluruh warna alami serat",
      "B": "Mencegah pertumbuhan jamur dan pembusukan",
      "C": "Membuat serat menjadi rapuh patah",
      "D": "Menambah berat timbangan bahan baku"
    },
    "correctAnswer": "B",
    "explanation": "Penjemuran menurunkan kadar air agar serat alam tidak berjamur dan tidak membusuk."
  },
  {
    "id": 221,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Sedang",
    "text": "Dalam teknik pewarnaan tekstil menggunakan zat warna alam (seperti daun indigofera, kayu secang, dan kunyit), proses pencelupan kain ke dalam larutan tawas, kapur tohor, atau tunjung agar warna terkunci kuat dan tidak mudah luntur disebut ....",
    "options": {
      "A": "Spinning atau proses pemintalan serat",
      "B": "Bleaching atau proses pemutihan kain",
      "C": "Mordanting atau proses penguncian warna",
      "D": "Quilting atau proses jahit tindas"
    },
    "correctAnswer": "C",
    "explanation": "Mordanting/fiksasi adalah proses mengunci zat warna alam pada serat kain menggunakan tawas, kapur, atau tunjung."
  },
  {
    "id": 222,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Jika pengrajin menginginkan hasil warna alami yang cerah dan terang pada kain katun setelah dicelup ekstrak kunyit atau kayu secang, jenis bahan fiksasi (mordan) yang paling tepat digunakan adalah ....",
    "options": {
      "A": "Cairan pemutih menghilangkan seluruh warna",
      "B": "Larutan tunjung menghasilkan warna gelap",
      "C": "Minyak tanah menghasilkan bau menyengat",
      "D": "Larutan tawas menghasilkan warna cerah"
    },
    "correctAnswer": "D",
    "explanation": "Tawas menghasilkan arah warna cerah/terang, kapur warna sedang/kecokelatan, dan tunjung warna tua/gelap."
  },
  {
    "id": 223,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Urutan empat tahapan utama dalam proses pembuatan produk kerajinan tekstil bahan alam mulai dari awal gagasan hingga siap dipasarkan yang benar adalah ....",
    "options": {
      "A": "Perencanaan, pelaksanaan, penyelesaian akhir, penyajian",
      "B": "Pelaksanaan, perencanaan, penyajian, penyelesaian akhir",
      "C": "Penyajian, penyelesaian akhir, pelaksanaan, perencanaan",
      "D": "Perencanaan, penyajian, pelaksanaan, penyelesaian akhir"
    },
    "correctAnswer": "A",
    "explanation": "Tahapan pembuatan karya: Perencanaan -> Pelaksanaan -> Penyelesaian Akhir (Finishing) -> Penyajian/Kemasan."
  },
  {
    "id": 224,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Sedang",
    "text": "Pada tahap penyelesaian akhir (finishing) pembuatan produk tas kain sulam tangan, tindakan yang wajib dilakukan pengrajin sebelum produk dimasukkan ke dalam kemasan adalah ....",
    "options": {
      "A": "Membuat sketsa desain awal produk",
      "B": "Menggunting sisa benang dan quality control",
      "C": "Memanen batang tanaman serat di rawa",
      "D": "Menghitung modal awal pembelian mesin"
    },
    "correctAnswer": "B",
    "explanation": "Tahap finishing meliputi perapian sisa benang, penyetrikaan, dan pemeriksaan kualitas (quality control)."
  },
  {
    "id": 225,
    "subjectId": "prakarya",
    "bab": "Unit 1 · Kerajinan Tekstil Bahan Alam",
    "topic": "Serat Alam, Surface-Structural Design, & Fiksasi",
    "difficulty": "Mudah",
    "text": "Kemasan produk kerajinan tekstil bahan alam sebaiknya menggunakan material ramah lingkungan seperti kotak karton kraft atau tas kain blacu yang dilengkapi label merek dan cara perawatan produk. Fungsi utama kemasan tersebut adalah ....",
    "options": {
      "A": "Menambah harga jual tanpa mutu",
      "B": " Menyembunyikan cacat robekan pada kain",
      "C": "Melindungi produk dan meningkatkan estetika",
      "D": "Menggantikan fungsi utama tas pakaian"
    },
    "correctAnswer": "C",
    "explanation": "Kemasan melindungi produk dari kerusakan/debu sekaligus meningkatkan daya tarik estetika dan identitas merek."
  },
  {
    "id": 226,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Mudah",
    "text": "Serat tekstil yang dibuat oleh manusia melalui proses sintesis kimiawi (polimerisasi) dari bahan turunan minyak bumi dan batu bara—seperti poliester, nilon, dan akrilik—digolongkan sebagai ....",
    "table": {
      "title": "Bahan Pengunci Warna Alami (Mordanting / Fiksasi)",
      "headers": [
        "Bahan Fiksasi",
        "Senyawa Kimia / Alami",
        "Arah Efek Warna pada Kain",
        "Aplikasi Kerajinan"
      ],
      "rows": [
        [
          "Tawas",
          "Aluminium sulfat",
          "Mengunci warna menjadi lebih CERAH / TERANG",
          "Batik warna pastel, ecoprint daun jati muda"
        ],
        [
          "Kapur Sirih",
          "Kalsium hidroksida",
          "Warna stabil sesuai aslinya (SEDANG)",
          "Batik klasik warna soga cokelat normal"
        ],
        [
          "Tunjung",
          "Ferro sulfat",
          "Mengunci warna menjadi lebih GELAP / TUA / PEKAT",
          "Batik sogan pekat, nuansa cokelat kehitaman"
        ]
      ]
    },
    "options": {
      "A": "Serat mineral alami dari batuan",
      "B": "Serat tekstil bahan alam tumbuhan",
      "C": "Serat tekstil bahan alam hewan",
      "D": "Serat tekstil bahan sintetis buatan"
    },
    "correctAnswer": "D",
    "explanation": "Poliester, nilon, dan akrilik dibuat melalui polimerisasi bahan kimia turunan minyak bumi/batu bara (serat sintetis)."
  },
  {
    "id": 227,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Sedang",
    "text": "Serat rayon (viskosa) sering disebut sebagai serat semisintetis (regenerasi) karena bahan bakunya berasal dari selulosa bubur kayu atau bambu yang diolah secara kimiawi, sehingga memiliki sifat unggulan berupa ....",
    "options": {
      "A": "Lembut, dingin, dan menyerap keringat",
      "B": "Sangat kaku seperti kawat baja",
      "C": "Tidak bisa menyerap zat warna",
      "D": "Mudah meleleh pada suhu ruangan"
    },
    "correctAnswer": "A",
    "explanation": "Rayon/viskosa adalah serat semisintetis berbahan selulosa kayu yang lembut, dingin, dan menyerap keringat."
  },
  {
    "id": 228,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Pakaian olahraga, baju renang, dan kaos kaki membutuhkan bahan tekstil yang sangat elastis sehingga mampu meregang mengikuti gerakan tubuh dan kembali ke bentuk semula. Jenis serat sintetis yang paling tepat digunakan adalah ....",
    "options": {
      "A": "Rami atau linen bertekstur kaku",
      "B": "Spandeks atau lycra berdaya lentur",
      "C": "Sabut kelapa bertekstur kasar keras",
      "D": "Eceng gondok berbatang tebal berongga"
    },
    "correctAnswer": "B",
    "explanation": "Spandeks/lycra memiliki elastisitas sangat tinggi sehingga cocok untuk pakaian olahraga dan baju renang."
  },
  {
    "id": 229,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Keuntungan utama kain berbahan serat sintetis seperti poliester dan nilon dibandingkan kain berbahan serat alam katun dalam kehidupan sehari-hari adalah ....",
    "options": {
      "A": "Tahan terhadap panas setrika tinggi",
      "B": "Sangat mudah menyerap keringat berlebih",
      "C": "Kuat, tidak mudah kusut, cepat kering",
      "D": "Mudah terurai alami oleh mikroba"
    },
    "correctAnswer": "C",
    "explanation": "Keunggulan poliester/nilon: kuat, tahan gesekan, tidak mudah kusut, dan cepat kering."
  },
  {
    "id": 230,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Di balik kepraktisannya, penggunaan limbah tekstil berbahan sintetis murni dalam jumlah besar menimbulkan tantangan lingkungan karena bersifat non-biodegradable, yang artinya ....",
    "options": {
      "A": "Berubah menjadi pupuk kompos subur",
      "B": "Mudah larut dalam air hujan",
      "C": "Cepat dimakan oleh ulat dan",
      "D": "Sangat sulit terurai alami tanah"
    },
    "correctAnswer": "D",
    "explanation": "Non-biodegradable berarti sulit terurai secara alami oleh mikroorganisme di dalam tanah."
  },
  {
    "id": 231,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Sedang",
    "text": "Sebagai solusi ramah lingkungan terhadap limbah plastik botol minuman (PET), industri tekstil modern mengembangkan inovasi pengolahan botol plastik bekas menjadi ....",
    "options": {
      "A": "Serat poliester daur ulang (recycled)",
      "B": "Serat sutra alami kepompong ulat",
      "C": "Serat kapas murni dari biji",
      "D": "Serat wol halus bulu domba"
    },
    "correctAnswer": "A",
    "explanation": "Botol plastik PET bekas didaur ulang menjadi serat poliester daur ulang (recycled polyester)."
  },
  {
    "id": 232,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Mudah",
    "text": "Teknik menghias permukaan kain poliester berwarna putih dengan mencetak gambar penuh warna menggunakan tinta khusus yang dipanaskan melalui mesin heat press sehingga tinta menyatu permanen ke dalam serat kain disebut ....",
    "options": {
      "A": "Batik tulis menggunakan canting malam",
      "B": "Sablon sublimasi digital heat press",
      "C": "Tenun ikat menggunakan alat ATBM",
      "D": "Makrame menyimpul tali dengan tangan"
    },
    "correctAnswer": "B",
    "explanation": "Sublimasi digital menggunakan tinta khusus dan mesin heat press agar motif menyatu pada serat poliester."
  },
  {
    "id": 233,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Mudah",
    "text": "Teknik mengolah permukaan tekstil dengan cara menyatukan dua lapisan kain yang di bagian tengahnya diisi lembaran dakron (kapas sintetis) lalu dijahit tindas mengikuti pola tertentu hingga menghasilkan efek timbul dan empuk disebut ....",
    "options": {
      "A": "Teknik ecoprint pukul daun alami",
      "B": "Teknik tie-dye ikat celup warna",
      "C": "Teknik quilting jahit tindas timbul",
      "D": "Teknik tenun gedog tradisional desa"
    },
    "correctAnswer": "C",
    "explanation": "Quilting adalah teknik menjahit tindas dua lapis kain berisi dakron sehingga bertekstur timbul dan empuk."
  },
  {
    "id": 234,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Sedang",
    "text": "Sisa potongan kain perca berbahan katun maupun sintetis bermotif dapat dimanfaatkan kembali menjadi sarung bantal hias, selimut, atau keset yang bernilai jual tinggi dengan cara menyambung atau menempelkan potongan kain tersebut. Teknik ini dikenal sebagai ....",
    "options": {
      "A": "Carving dan teknik ukir kayu",
      "B": "Mordanting dan teknik fiksasi warna",
      "C": "Spinning dan teknik pemintalan benang",
      "D": "Patchwork dan teknik aplikasi perca"
    },
    "correctAnswer": "D",
    "explanation": "Patchwork (menyambung kain perca) dan aplikasi (menempel kain perca) memanfaatkan potongan kain sisa menjadi karya indah."
  },
  {
    "id": 235,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Mudah",
    "text": "Seorang siswa membuat kerajinan gantungan kunci dan bros berbentuk bunga warna-warni menggunakan bahan kain flanel (felt sintetis), benang sulam, dan dakron isian. Jenis karya yang dibuat siswa tersebut termasuk kerajinan tekstil bahan sintetis dengan fungsi ....",
    "options": {
      "A": "Benda hias pelengkap aksesori penampilan",
      "B": "Kelengkapan upacara adat pernikahan keraton",
      "C": "Konstruksi bangunan penahan beban berat",
      "D": "Alat transportasi pengangkut barang tambang"
    },
    "correctAnswer": "A",
    "explanation": "Bros dan gantungan kunci kain flanel berfungsi sebagai benda hias/aksesori."
  },
  {
    "id": 236,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Mudah",
    "text": "Teknik kerajinan tangan membuat tas jinjing, ikat pinggang, atau hiasan dinding dengan cara menyimpul tali nilon atau tali kur secara berulang tanpa menggunakan jarum maupun mesin disebut ....",
    "table": {
      "title": "Perbandingan Surface Design vs Structural Design Tekstil",
      "headers": [
        "Aspek Pembeda",
        "Surface Design (Desain Permukaan)",
        "Structural Design (Desain Struktur)"
      ],
      "rows": [
        [
          "Titik Awal Bahan",
          "Kain lembaran yang SUDAH JADI",
          "Mulai dari SERAT MENTAH atau BENANG"
        ],
        [
          "Proses Utama",
          "Menghias, mencetak, menggambar di permukaan kain",
          "Menjalin, menyilangkan, menyimpul benang jadi bentuk"
        ],
        [
          "Contoh Teknik",
          "Batik tulis/cap, sablon, sulam bordir, ecoprint",
          "Menenun (ATBM), merajut, makrame (simpul tali)"
        ]
      ]
    },
    "options": {
      "A": "Teknik bordir komputer otomatis cepat",
      "B": "Teknik makrame seni simpul tali",
      "C": "Teknik sablon screen printing warna",
      "D": "Teknik batik cap stempel tembaga"
    },
    "correctAnswer": "B",
    "explanation": "Teknik makrame adalah kerajinan tangan membuat produk melalui teknik menyimpul tali nilon/kur/katun."
  },
  {
    "id": 237,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "Sedang",
    "text": "Saat menyetrika pakaian atau produk kerajinan berbahan kain sintetis seperti nilon, satin, atau poliester, pengaturan suhu setrika harus diperhatikan dengan cermat karena kain sintetis memiliki sifat ....",
    "options": {
      "A": "Susut menjadi setengah ukuran asli",
      "B": "Tidak bisa dirapikan dengan setrika",
      "C": "Mudah meleleh terkena panas tinggi",
      "D": "Berubah warna menjadi hitam pekat"
    },
    "correctAnswer": "C",
    "explanation": "Serat sintetis sensitif terhadap panas berlebih dan mudah meleleh jika suhu setrika terlalu tinggi."
  },
  {
    "id": 238,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Perhitungan HPP & Harga Jual Wirausaha",
    "difficulty": "HOTS",
    "text": "Kelompok wirausaha kelas IX memproduksi 24 buah tas totebag kanvas dengan rincian biaya bahan baku Rp260.000,00, biaya benang serta kemasan Rp64.000,00, dan biaya listrik mesin jahit Rp36.000,00. Jika mereka menargetkan laba bersih sebesar Rp5.000,00 per buah, harga jual tiap tas totebag tersebut adalah ....",
    "options": {
      "A": "Harga jual Rp15.000,00 per tas",
      "B": "Harga jual Rp18.000,00 per tas",
      "C": "Harga jual Rp22.000,00 per tas",
      "D": "Harga jual Rp20.000,00 per tas"
    },
    "correctAnswer": "D",
    "explanation": "Total biaya produksi = 260.000 + 64.000 + 36.000 = Rp360.000,00. HPP per tas = 360.000 / 24 = Rp15.000,00. Harga Jual = HPP + Laba = Rp15.000 + Rp5.000 = Rp20.000,00 per tas."
  },
  {
    "id": 239,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Kegiatan memajang dan menata hasil karya kerajinan tekstil siswa di ruang pameran kelas dengan pencahayaan yang baik, keterangan deskripsi produk, dan penataan estetis disebut tahap ....",
    "options": {
      "A": "Penyajian atau display karya kerajinan",
      "B": "Pengolahan serat mentah dari alam",
      "C": "Penyortiran limbah kain sisa potongan",
      "D": "Pembongkaran kembali jahitan tas jadi"
    },
    "correctAnswer": "A",
    "explanation": "Display adalah penataan/pemajangan karya kerajinan agar menarik perhatian pengunjung pameran."
  },
  {
    "id": 240,
    "subjectId": "prakarya",
    "bab": "Unit 2 · Kerajinan Tekstil Bahan Buatan & Wirausaha",
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Tujuan utama pembelajaran Prakarya Kerajinan di kelas IX yang memadukan pengolahan tekstil bahan alam dan bahan sintetis adalah menumbuhkan jiwa kewirausahaan serta kesadaran untuk ....",
    "options": {
      "A": "Membuang seluruh sisa kain perca",
      "B": "Menumbuhkan kreativitas dan produk ramah lingkungan",
      "C": "Meniru merek luar negeri ilegal",
      "D": "Mengabaikan potensi kerajinan lokal daerah"
    },
    "correctAnswer": "B",
    "explanation": "Prakarya melatih kreativitas, jiwa wirausaha, pelestarian kearifan lokal, serta kepedulian lingkungan."
  },
  {
    "id": 241,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Model Matematika & Penyelesaian SPLDV",
    "difficulty": "Mudah",
    "text": "Di toko alat tulis dekat sekolah di Sidoarjo, harga 3 buku tulis dan 2 pensil adalah Rp19.000,00. Jika harga 2 buku tulis dan 1 pensil yang sama adalah Rp11.500,00, harga 1 buku tulis dan 1 pensil tersebut berturut-turut adalah ....",
    "options": {
      "A": "Rp3.500,00 dan Rp4.000,00",
      "B": "Rp4.000,00 dan Rp3.500,00",
      "C": "Rp4.500,00 dan Rp2.500,00",
      "D": "Rp5.000,00 dan Rp2.000,00"
    },
    "correctAnswer": "B",
    "explanation": "Misal buku = x dan pensil = y. Persamaan: 3x + 2y = 19.000 dan 2x + y = 11.500. Dari y = 11.500 - 2x disubstitusi: 3x + 2(11.500 - 2x) = 19.000 => -x = -4.000 => x = 4.000, sehingga y = 11.500 - 8.000 = 3.500."
  },
  {
    "id": 242,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Metode Grafik & Titik Potong",
    "difficulty": "Mudah",
    "text": "Dua buah persamaan garis lurus dinyatakan dengan x + y = 8 dan x - y = 2. Jika kedua persamaan tersebut digambarkan pada bidang koordinat Kartesius, titik potong kedua garis sebagai penyelesaian SPLDV tersebut adalah ....",
    "options": {
      "A": "Titik koordinat (3, 5)",
      "B": "Titik koordinat (4, 4)",
      "C": "Titik koordinat (6, 2)",
      "D": "Titik koordinat (5, 3)"
    },
    "correctAnswer": "D",
    "explanation": "Jumlahkan kedua persamaan: (x + y) + (x - y) = 8 + 2 => 2x = 10 => x = 5. Substitusi ke x + y = 8 menghasilkan y = 3, sehingga titik potongnya (5, 3)."
  },
  {
    "id": 243,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Metode Eliminasi-Substitusi",
    "difficulty": "Sedang",
    "text": "Rina membeli 4 pulpen dan 3 buku catatan di koperasi sekolah seharga Rp29.000,00, sedangkan Bagas membeli 2 pulpen dan 5 buku catatan jenis yang sama seharga Rp39.000,00. Jumlah uang yang harus dibayar jika membeli 1 pulpen dan 1 buku adalah ....",
    "options": {
      "A": "Total bayar Rp9.000,00 saja",
      "B": "Total bayar Rp8.500,00 saja",
      "C": "Total bayar Rp9.500,00 saja",
      "D": "Total bayar Rp10.000,00 saja"
    },
    "correctAnswer": "A",
    "explanation": "4p + 3b = 29.000 dan 2p + 5b = 39.000 (x2 -> 4p + 10b = 78.000). Eliminasi p: 7b = 49.000 => b = 7.000. Substitusi: 4p + 21.000 = 29.000 => p = 2.000. Maka p + b = Rp9.000,00."
  },
  {
    "id": 244,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Metode Substitusi Aljabar",
    "difficulty": "Sedang",
    "text": "Diketahui sistem persamaan linear dua variabel berbentuk y = 2x - 3 dan 3x + 2y = 22. Nilai dari bentuk aljabar 4x - y yang tepat berdasarkan himpunan penyelesaian tersebut adalah ....",
    "options": {
      "A": "Bilangan bulat positif 9",
      "B": "Bilangan bulat positif 10",
      "C": "Bilangan bulat positif 11",
      "D": "Bilangan bulat positif 12"
    },
    "correctAnswer": "C",
    "explanation": "Substitusi y = 2x - 3 ke 3x + 2y = 22: 3x + 2(2x - 3) = 22 => 7x - 6 = 22 => 7x = 28 => x = 4. Diperoleh y = 2(4) - 3 = 5. Jadi 4x - y = 4(4) - 5 = 11."
  },
  {
    "id": 245,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Soal Cerita Paket Belanja UMKM",
    "difficulty": "HOTS",
    "text": "Sebuah sentra oleh-oleh khas Sidoarjo menjual paket kemasan bandeng presto dan kerupuk udang tanpa potongan harga tambahan seperti rincian pada tabel berikut. Jika Ibu ingin membeli Paket Spesial berisi 1 bandeng presto dan 2 kerupuk udang, total harga yang harus dibayar adalah ....",
    "table": {
      "title": "Daftar Paket Oleh-Oleh Khas Sidoarjo",
      "headers": [
        "Nama Paket",
        "Isi Kemasan Bandeng & Kerupuk",
        "Harga Total Paket"
      ],
      "rows": [
        [
          "Paket Hemat",
          "2 Bandeng Presto + 3 Kerupuk Udang",
          "Rp130.000,00"
        ],
        [
          "Paket Keluarga",
          "4 Bandeng Presto + 2 Kerupuk Udang",
          "Rp180.000,00"
        ],
        [
          "Paket Spesial",
          "1 Bandeng Presto + 2 Kerupuk Udang",
          "Ditanyakan (?)"
        ]
      ]
    },
    "options": {
      "A": "Harga total sebesar Rp75.000,00",
      "B": "Harga total sebesar Rp70.000,00",
      "C": "Harga total sebesar Rp80.000,00",
      "D": "Harga total sebesar Rp85.000,00"
    },
    "correctAnswer": "A",
    "explanation": "2B + 3K = 130.000 (x2 -> 4B + 6K = 260.000) dan 4B + 2K = 180.000. Eliminasi B menghasilkan 4K = 80.000 => K = 20.000, lalu 2B + 60.000 = 130.000 => B = 35.000. Paket Spesial (1B + 2K) = 35.000 + 2(20.000) = Rp75.000,00."
  },
  {
    "id": 246,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Soal Cerita Jumlah & Selisih Bilangan",
    "difficulty": "Sedang",
    "text": "Jumlah dua buah bilangan cacah yang sedang dianalisis siswa dalam praktikum matematika adalah 42, sedangkan selisih antara bilangan terbesar dan terkecil tersebut adalah 14. Hasil kali kedua bilangan cacah tersebut adalah ....",
    "options": {
      "A": "Hasil kali bernilai 364",
      "B": "Hasil kali bernilai 378",
      "C": "Hasil kali bernilai 406",
      "D": "Hasil kali bernilai 392"
    },
    "correctAnswer": "D",
    "explanation": "x + y = 42 dan x - y = 14. Dijumlahkan: 2x = 56 => x = 28, lalu y = 42 - 28 = 14. Hasil kalinya 28 x 14 = 392."
  },
  {
    "id": 247,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Aplikasi Geometri pada SPLDV",
    "difficulty": "HOTS",
    "text": "Kebun apotek hidup SMP di Sidoarjo berbentuk persegi panjang dengan keliling 64 meter. Diketahui selisih ukuran panjang dan lebar kebun tersebut adalah 8 meter. Luas kebun apotek hidup sekolah itu adalah ....",
    "options": {
      "A": "Luas kebun 220 meter persegi",
      "B": "Luas kebun 240 meter persegi",
      "C": "Luas kebun 256 meter persegi",
      "D": "Luas kebun 260 meter persegi"
    },
    "correctAnswer": "B",
    "explanation": "Keliling 2(p + l) = 64 => p + l = 32. Bersama p - l = 8 diperoleh 2p = 40 => p = 20 m dan l = 12 m. Luas = p x l = 20 x 12 = 240 m^2."
  },
  {
    "id": 248,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "SPLDV Bentuk Pecahan",
    "difficulty": "Sedang",
    "text": "Diketahui sistem persamaan bentuk pecahan 6/x + 6/y = 5 dan 4/x - 3/y = 1 dengan syarat x dan y tidak bernilai nol. Nilai dari penjumlahan x + y berdasarkan sistem persamaan tersebut adalah ....",
    "options": {
      "A": "Hasil penjumlahan bernilai 4",
      "B": "Hasil penjumlahan bernilai 6",
      "C": "Hasil penjumlahan bernilai 5",
      "D": "Hasil penjumlahan bernilai 7"
    },
    "correctAnswer": "C",
    "explanation": "Misal a = 1/x dan b = 1/y: 6a + 6b = 5 dan 4a - 3b = 1 (x2 -> 8a - 6b = 2). Dijumlahkan: 14a = 7 => a = 1/2 sehingga x = 2. Substitusi: 6(1/2) + 6b = 5 => 6b = 2 => b = 1/3 sehingga y = 3. Jadi x + y = 2 + 3 = 5."
  },
  {
    "id": 249,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Soal Cerita Tarif Parkir Kendaraan",
    "difficulty": "HOTS",
    "text": "Area parkir Alun-Alun Sidoarjo menampung tepat 60 kendaraan yang terdiri atas sepeda motor beroda dua dan mobil beroda empat. Petugas menghitung terdapat 164 roda kendaraan seluruhnya. Jika tarif parkir motor Rp2.000,00 dan mobil Rp5.000,00, total uang parkir yang terkumpul saat itu adalah ....",
    "options": {
      "A": "Pendapatan sebesar Rp186.000,00",
      "B": "Pendapatan sebesar Rp180.000,00",
      "C": "Pendapatan sebesar Rp192.000,00",
      "D": "Pendapatan sebesar Rp176.000,00"
    },
    "correctAnswer": "A",
    "explanation": "x + y = 60 dan 2x + 4y = 164 (sederhanakan: x + 2y = 82). Kurangkan: y = 22 mobil dan x = 38 motor. Total pendapatan = 38(2.000) + 22(5.000) = 76.000 + 110.000 = Rp186.000,00."
  },
  {
    "id": 250,
    "subjectId": "matematika",
    "bab": "Bab 1 · Sistem Persamaan Linear Dua Variabel",
    "topic": "Analisis Kedudukan Garis SPLDV",
    "difficulty": "HOTS",
    "text": "Sekelompok siswa mengamati empat sistem persamaan linear dua variabel berbeda pada bidang koordinat Kartesius seperti dirangkum dalam tabel berikut. Sistem persamaan yang grafiknya berupa dua garis sejajar sehingga tidak memiliki penyelesaian sama sekali adalah ....",
    "table": {
      "title": "Pengamatan Kedudukan Dua Garis SPLDV",
      "headers": [
        "Kode Sistem",
        "Persamaan Pertama",
        "Persamaan Kedua"
      ],
      "rows": [
        [
          "Sistem I",
          "2x + y = 6",
          "4x + 2y = 12"
        ],
        [
          "Sistem II",
          "x + 2y = 5",
          "2x + 4y = 14"
        ],
        [
          "Sistem III",
          "x + y = 5",
          "x - y = 1"
        ],
        [
          "Sistem IV",
          "3x - y = 4",
          "6x - 2y = 8"
        ]
      ]
    },
    "options": {
      "A": "Sistem I karena garis berimpit",
      "B": "Sistem II karena gradiennya sama",
      "C": "Sistem III karena titik potong satu",
      "D": "Sistem IV karena konstanta kelipatan"
    },
    "correctAnswer": "B",
    "explanation": "Pada Sistem II, persamaan kedua merupakan kelipatan 2 pada ruas kiri (2x + 4y), namun ruas kanannya bukan 2 x 5 = 10 melainkan 14. Artinya gradien sama tetapi konstanta berbeda (sejajar), sehingga tidak ada titik potong."
  },
  {
    "id": 251,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Volume Prisma Tegak Segitiga",
    "difficulty": "Mudah",
    "text": "Sebuah kotak kemasan kue kering UMKM berbentuk prisma tegak dengan alas segitiga siku-siku berukuran panjang sisi siku-siku 6 cm dan 8 cm. Jika tinggi kotak prisma tersebut 15 cm, volume maksimal ruang kotak kemasan itu adalah ....",
    "options": {
      "A": "Volume sebesar 320 cm³",
      "B": "Volume sebesar 340 cm³",
      "C": "Volume sebesar 380 cm³",
      "D": "Volume sebesar 360 cm³"
    },
    "correctAnswer": "D",
    "explanation": "Luas alas segitiga siku-siku = 1/2 x 6 x 8 = 24 cm^2. Volume prisma = Luas alas x tinggi = 24 x 15 = 360 cm^3."
  },
  {
    "id": 252,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Luas Permukaan Limas Persegi",
    "difficulty": "Sedang",
    "text": "Sebuah miniatur atap pendopo berbentuk limas segiempat beraturan dengan panjang sisi alas persegi 10 cm dan tinggi tegak lurus limas 12 cm. Total luas seluruh permukaan miniatur limas tersebut termasuk alasnya adalah ....",
    "options": {
      "A": "Luas permukaan sebesar 320 cm²",
      "B": "Luas permukaan sebesar 340 cm²",
      "C": "Luas permukaan sebesar 360 cm²",
      "D": "Luas permukaan sebesar 380 cm²"
    },
    "correctAnswer": "C",
    "explanation": "Tinggi sisi tegak segitiga dicari memakai Pythagoras: akar(12^2 + 5^2) = 13 cm. Luas alas = 10 x 10 = 100 cm^2, dan luas 4 sisi tegak = 4 x (1/2 x 10 x 13) = 260 cm^2. Total luas = 100 + 260 = 360 cm^2."
  },
  {
    "id": 253,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Volume Tabung",
    "difficulty": "Mudah",
    "text": "Sebuah wadah kaleng berbentuk tabung memiliki panjang jari-jari alas 7 cm dan tinggi 20 cm. Jika digunakan nilai pendekatan pi = 22/7, volume penuh air yang dapat ditampung wadah tabung tersebut adalah ....",
    "options": {
      "A": "Volume sebesar 3.080 cm³",
      "B": "Volume sebesar 2.980 cm³",
      "C": "Volume sebesar 3.180 cm³",
      "D": "Volume sebesar 3.240 cm³"
    },
    "correctAnswer": "A",
    "explanation": "Volume tabung = pi x r^2 x t = (22/7) x 7 x 7 x 20 = 154 x 20 = 3.080 cm^3."
  },
  {
    "id": 254,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Luas Permukaan Tabung Tanpa Tutup",
    "difficulty": "Sedang",
    "text": "Siswa kelas IX membuat pot daur ulang dari kaleng silinder terbuka tanpa tutup atas dengan diameter alas 14 cm dan tinggi 25 cm (pi = 22/7). Luas permukaan bagian luar pot tabung tanpa tutup tersebut adalah ....",
    "options": {
      "A": "Luas permukaan 1.154 cm²",
      "B": "Luas permukaan 1.244 cm²",
      "C": "Luas permukaan 1.308 cm²",
      "D": "Luas permukaan 1.254 cm²"
    },
    "correctAnswer": "D",
    "explanation": "Jari-jari r = 14/2 = 7 cm. Luas tabung tanpa tutup = pi x r^2 + 2 x pi x r x t = (22/7 x 49) + (2 x 22/7 x 7 x 25) = 154 + 1.100 = 1.254 cm^2."
  },
  {
    "id": 255,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Luas Selimut Kerucut",
    "difficulty": "Sedang",
    "text": "Untuk membuat topi ulang tahun siswa, panitia membandingkan ukuran empat model kerucut kertas tanpa alas pada tabel berikut. Model kerucut yang membutuhkan luas kertas selimut (L = pi x r x s) paling luas adalah ....",
    "table": {
      "title": "Spesifikasi Ukuran Empat Model Kerucut",
      "headers": [
        "Model Kerucut",
        "Jari-Jari (r)",
        "Tinggi Kerucut (t)"
      ],
      "rows": [
        [
          "Kerucut K",
          "6 cm",
          "8 cm"
        ],
        [
          "Kerucut L",
          "5 cm",
          "12 cm"
        ],
        [
          "Kerucut M",
          "8 cm",
          "15 cm"
        ],
        [
          "Kerucut N",
          "9 cm",
          "12 cm"
        ]
      ]
    },
    "options": {
      "A": "Kerucut K luas selimut 60π",
      "B": "Kerucut M luas selimut 136π",
      "C": "Kerucut L luas selimut 65π",
      "D": "Kerucut N luas selimut 135π"
    },
    "correctAnswer": "B",
    "explanation": "Garis pelukis s = akar(r^2 + t^2). K: s=10 => Ls=60pi; L: s=13 => Ls=65pi; M: s=akar(64+225)=17 => Ls=8x17pi=136pi; N: s=akar(81+144)=15 => Ls=9x15pi=135pi. Terbesar adalah Kerucut M (136 pi cm^2)."
  },
  {
    "id": 256,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Volume Kerucut",
    "difficulty": "Sedang",
    "text": "Dalam acara syukuran sekolah, ibu guru menyiapkan nasi tumpeng berbentuk kerucut sempurna berjari-jari alas 14 cm dan tinggi 24 cm (pi = 22/7). Volume nasi tumpeng kerucut tersebut adalah ....",
    "options": {
      "A": "Volume sebesar 4.628 cm³",
      "B": "Volume sebesar 4.828 cm³",
      "C": "Volume sebesar 4.928 cm³",
      "D": "Volume sebesar 5.128 cm³"
    },
    "correctAnswer": "C",
    "explanation": "Volume kerucut = 1/3 x pi x r^2 x t = 1/3 x (22/7) x 14 x 14 x 24 = 22 x 2 x 14 x 8 = 4.928 cm^3."
  },
  {
    "id": 257,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Luas Permukaan Belahan Bola Padat",
    "difficulty": "Sedang",
    "text": "Sebuah benda dekorasi taman berbentuk setengah bola padat (pejal) memiliki panjang jari-jari 14 cm (pi = 22/7). Total luas seluruh permukaan benda belahan bola padat tersebut termasuk bidang lingkaran penampangnya adalah ....",
    "options": {
      "A": "Luas permukaan 1.232 cm²",
      "B": "Luas permukaan 1.848 cm²",
      "C": "Luas permukaan 2.464 cm²",
      "D": "Luas permukaan 1.540 cm²"
    },
    "correctAnswer": "B",
    "explanation": "Luas permukaan setengah bola padat = luas kulit lengkung (2 x pi x r^2) + luas alas lingkaran (pi x r^2) = 3 x pi x r^2 = 3 x (22/7) x 14 x 14 = 3 x 616 = 1.848 cm^2."
  },
  {
    "id": 258,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Volume Bangun Ruang Gabungan",
    "difficulty": "HOTS",
    "text": "Sebuah silo penyimpanan gabah petani Sidoarjo terdiri atas tabung berjari-jari 7 dm dan tinggi 10 dm yang bagian atasnya ditutup tepat oleh kerucut berjari-jari 7 dm dan tinggi 12 dm (pi = 22/7). Volume gabah maksimal yang dapat ditampung silo tersebut adalah ....",
    "options": {
      "A": "Volume total 2.156 liter",
      "B": "Volume total 2.056 liter",
      "C": "Volume total 2.256 liter",
      "D": "Volume total 2.356 liter"
    },
    "correctAnswer": "A",
    "explanation": "1 dm^3 = 1 liter. V tabung = (22/7) x 49 x 10 = 1.540 dm^3. V kerucut = 1/3 x (22/7) x 49 x 12 = 616 dm^3. Volume total = 1.540 + 616 = 2.156 liter."
  },
  {
    "id": 259,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Perubahan Proporsional Skala Bangun",
    "difficulty": "HOTS",
    "text": "Sebuah akuarium kaca berbentuk balok memiliki volume tepat 24 liter. Jika seluruh ukuran panjang, lebar, dan tinggi akuarium tersebut diperbesar menjadi 3 kali ukuran semula, volume akuarium baru menjadi ....",
    "options": {
      "A": "Volume baru 72 liter",
      "B": "Volume baru 216 liter",
      "C": "Volume baru 432 liter",
      "D": "Volume baru 648 liter"
    },
    "correctAnswer": "D",
    "explanation": "Jika semua dimensi panjang diperbesar dengan faktor skala k, volume berubah menjadi k^3 kali semula. Maka V_baru = 3^3 x 24 = 27 x 24 = 648 liter."
  },
  {
    "id": 260,
    "subjectId": "matematika",
    "bab": "Bab 2 · Bangun Ruang & Perubahan Proporsional",
    "topic": "Perbandingan Perubahan Ukuran Tabung",
    "difficulty": "HOTS",
    "text": "Sebuah tangki air silinder awal bervolume 150 liter dimodifikasi ukurannya oleh teknisi sekolah sesuai empat skenario pada tabel berikut. Skenario modifikasi yang menghasilkan volume baru tepat sebesar 1.800 liter adalah ....",
    "table": {
      "title": "Skenario Modifikasi Jari-Jari (r) dan Tinggi (t) Tabung",
      "headers": [
        "Skenario",
        "Perubahan Jari-Jari",
        "Perubahan Tinggi"
      ],
      "rows": [
        [
          "Skenario P",
          "2 kali semula",
          "1/2 kali semula"
        ],
        [
          "Skenario Q",
          "3 kali semula",
          "1 kali semula"
        ],
        [
          "Skenario R",
          "2 kali semula",
          "3 kali semula"
        ],
        [
          "Skenario S",
          "1/2 kali semula",
          "4 kali semula"
        ]
      ]
    },
    "options": {
      "A": "Skenario P menjadi 300 liter",
      "B": "Skenario Q menjadi 1.350 liter",
      "C": "Skenario R menjadi 1.800 liter",
      "D": "Skenario S menjadi 150 liter"
    },
    "correctAnswer": "C",
    "explanation": "Volume tabung sebanding dengan r^2 x t. Pada Skenario R: (2r)^2 x (3t) = 4 x 3 x (r^2 t) = 12 kali semula = 12 x 150 = 1.800 liter."
  },
  {
    "id": 261,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Translasi (Pergeseran) Titik",
    "difficulty": "Mudah",
    "text": "Sebuah titik koordinat P(4, -7) pada peta rancangan taman Minecraft siswa digeser oleh vektor translasi T(-6, 9). Letak koordinat bayangan titik P' setelah pergeseran tersebut adalah ....",
    "options": {
      "A": "Koordinat bayangan (-2, 16)",
      "B": "Koordinat bayangan (-2, 2)",
      "C": "Koordinat bayangan (10, 2)",
      "D": "Koordinat bayangan (-10, -2)"
    },
    "correctAnswer": "B",
    "explanation": "Translasi menambahkan komponen vektor: P'(4 + (-6), -7 + 9) = (-2, 2)."
  },
  {
    "id": 262,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Translasi Berurutan",
    "difficulty": "Sedang",
    "text": "Sebuah drone pemetaan wilayah tambak Sidoarjo terbang dari posisi koordinat A(-3, 5), lalu bergeser sejauh T1(5, -2) dan dilanjutkan kembali dengan pergeseran T2(-4, 6). Koordinat posisi akhir drone tersebut berada pada titik ....",
    "options": {
      "A": "Posisi akhir titik (2, 9)",
      "B": "Posisi akhir titik (-2, 3)",
      "C": "Posisi akhir titik (-6, 9)",
      "D": "Posisi akhir titik (-2, 9)"
    },
    "correctAnswer": "D",
    "explanation": "Jumlahkan pergeseran berurutan: x' = -3 + 5 + (-4) = -2 dan y' = 5 + (-2) + 6 = 9. Posisi akhir (-2, 9)."
  },
  {
    "id": 263,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Refleksi Terhadap Sumbu Koordinat",
    "difficulty": "Mudah",
    "text": "Titik sudut Q(-5, 8) pada sebuah segiempat di bidang Kartesius dicerminkan secara tepat terhadap sumbu-Y. Koordinat bayangan Q' hasil pencerminan tersebut adalah ....",
    "options": {
      "A": "Koordinat bayangan (5, 8)",
      "B": "Koordinat bayangan (-5, -8)",
      "C": "Koordinat bayangan (5, -8)",
      "D": "Koordinat bayangan (8, -5)"
    },
    "correctAnswer": "A",
    "explanation": "Pencerminan titik (x, y) terhadap sumbu-Y mengubah tanda absis x menjadi (-x, y), sehingga (-(-5), 8) = (5, 8)."
  },
  {
    "id": 264,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Komposisi Refleksi Garis & Sumbu",
    "difficulty": "Sedang",
    "text": "Titik K(6, -2) dicerminkan terlebih dahulu terhadap garis vertikal x = 4, kemudian bayangannya dicerminkan lagi terhadap sumbu-X. Koordinat bayangan akhir K'' setelah dua kali pencerminan tersebut adalah ....",
    "options": {
      "A": "Koordinat akhir (2, -2)",
      "B": "Koordinat akhir (-2, 2)",
      "C": "Koordinat akhir (2, 2)",
      "D": "Koordinat akhir (6, 2)"
    },
    "correctAnswer": "C",
    "explanation": "Cermin x = 4 mengubah (x, y) menjadi (2h - x, y) = (2(4) - 6, -2) = (2, -2). Dilanjutkan cermin sumbu-X -> (x, -y) = (2, 2)."
  },
  {
    "id": 265,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Rotasi Pusat O(0,0)",
    "difficulty": "Sedang",
    "text": "Titik M(3, -5) diputar dengan pusat perputaran titik asal O(0, 0) sebesar sudut +90 derajat (berlawanan arah jarum jam). Koordinat bayangan titik M' setelah rotasi tersebut adalah ....",
    "options": {
      "A": "Koordinat bayangan (-5, -3)",
      "B": "Koordinat bayangan (5, 3)",
      "C": "Koordinat bayangan (-3, 5)",
      "D": "Koordinat bayangan (5, -3)"
    },
    "correctAnswer": "B",
    "explanation": "Rumus rotasi pusat O(0,0) sejauh +90 derajat (berlawanan jarum jam) adalah (x, y) -> (-y, x). Maka (-(-5), 3) = (5, 3)."
  },
  {
    "id": 266,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Verifikasi Hasil Transformasi Titik",
    "difficulty": "HOTS",
    "text": "Seorang siswa mencatat hasil empat percobaan transformasi terhadap titik awal A(2, -4) seperti tertera pada tabel berikut. Catatan hasil transformasi siswa yang masih KELIRU perhitungannya terdapat pada nomor ....",
    "table": {
      "title": "Catatan Eksperimen Transformasi Titik A(2, -4)",
      "headers": [
        "No.",
        "Jenis Transformasi",
        "Hasil Catatan Siswa"
      ],
      "rows": [
        [
          "1",
          "Translasi T(3, -1)",
          "A'(5, -5)"
        ],
        [
          "2",
          "Refleksi terhadap Sumbu-X",
          "A'(2, 4)"
        ],
        [
          "3",
          "Refleksi terhadap Garis y = x",
          "A'(-4, 2)"
        ],
        [
          "4",
          "Rotasi [O, -90° searah jarum jam]",
          "A'(4, 2)"
        ]
      ]
    },
    "options": {
      "A": "Catatan nomor 1 keliru",
      "B": "Catatan nomor 2 keliru",
      "C": "Catatan nomor 3 keliru",
      "D": "Catatan nomor 4 keliru"
    },
    "correctAnswer": "D",
    "explanation": "Rotasi -90 derajat (searah jarum jam) terhadap O(0,0) memenuhi (x, y) -> (y, -x), sehingga A(2, -4) seharusnya menjadi (-4, -2), bukan (4, 2). Catatan 1, 2, dan 3 sudah benar."
  },
  {
    "id": 267,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Dilatasi Pusat O(0,0)",
    "difficulty": "Mudah",
    "text": "Salah satu titik sudut segitiga ABC terletak di koordinat A(2, 4). Jika segitiga tersebut mengalami dilatasi terhadap titik pusat O(0, 0) dengan faktor skala k = 3, koordinat bayangan A' adalah ....",
    "options": {
      "A": "Koordinat bayangan (6, 12)",
      "B": "Koordinat bayangan (5, 7)",
      "C": "Koordinat bayangan (6, 7)",
      "D": "Koordinat bayangan (12, 6)"
    },
    "correctAnswer": "A",
    "explanation": "Dilatasi terhadap pusat O(0,0) dengan skala k mengalikan setiap koordinat dengan k: A'(3 x 2, 3 x 4) = (6, 12)."
  },
  {
    "id": 268,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Dilatasi Pusat P(a, b) Bukan Titik Asal",
    "difficulty": "Sedang",
    "text": "Sebuah titik koordinat B(5, -1) pada desain batik digital didilatasikan dengan titik pusat P(2, 3) dan faktor skala k = 3. Koordinat bayangan titik B' hasil dilatasi terhadap pusat P(2, 3) tersebut adalah ....",
    "options": {
      "A": "Koordinat bayangan (15, -3)",
      "B": "Koordinat bayangan (11, -9)",
      "C": "Koordinat bayangan (9, -12)",
      "D": "Koordinat bayangan (11, 15)"
    },
    "correctAnswer": "B",
    "explanation": "Rumus dilatasi pusat P(a, b): x' = a + k(x - a) = 2 + 3(5 - 2) = 11, dan y' = b + k(y - b) = 3 + 3(-1 - 3) = 3 - 12 = -9. Bayangan B'(11, -9)."
  },
  {
    "id": 269,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Luas Bangun Hasil Dilatasi",
    "difficulty": "HOTS",
    "text": "Sebuah persegi panjang PQRS memiliki panjang 6 cm dan lebar 4 cm. Jika bangun tersebut diperbesar melalui dilatasi dengan pusat O(0, 0) dan faktor skala k = 2,5, luas bangun bayangan P'Q'R'S' adalah ....",
    "options": {
      "A": "Luas bayangan 60 cm²",
      "B": "Luas bayangan 120 cm²",
      "C": "Luas bayangan 150 cm²",
      "D": "Luas bayangan 180 cm²"
    },
    "correctAnswer": "C",
    "explanation": "Luas awal = 6 x 4 = 24 cm^2. Setelah dilatasi faktor skala k = 2,5, luas bayangan menjadi k^2 x Luas awal = (2,5)^2 x 24 = 6,25 x 24 = 150 cm^2."
  },
  {
    "id": 270,
    "subjectId": "matematika",
    "bab": "Bab 3 · Transformasi Geometri",
    "topic": "Menentukan Koordinat Asal Sebelum Translasi",
    "difficulty": "HOTS",
    "text": "Setelah digeser oleh translasi T(4, -5), suatu titik Z berhenti di posisi bayangan Z'(7, -1). Koordinat posisi awal titik Z sebelum dilakukan translasi adalah ....",
    "options": {
      "A": "Titik awal (11, -6)",
      "B": "Titik awal (3, -6)",
      "C": "Titik awal (11, 4)",
      "D": "Titik awal (3, 4)"
    },
    "correctAnswer": "D",
    "explanation": "Diketahui x + 4 = 7 => x = 3 dan y + (-5) = -1 => y = 4. Jadi koordinat asal titik Z adalah (3, 4)."
  },
  {
    "id": 271,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Kedudukan Pancasila & UUD 1945",
    "difficulty": "Mudah",
    "text": "Sebagai dasar negara sekaligus sumber dari segala sumber hukum di Indonesia, kedudukan rumusan resmi Pancasila secara tertulis tercantum sah di dalam naskah konstitusi negara kita tepatnya pada ....",
    "options": {
      "A": "Bagian penjelas aturan pemerintah pusat",
      "B": "Alinea pertama pembuka naskah proklamasi",
      "C": "Alinea keempat Pembukaan UUD 1945",
      "D": "Pasal penutup batang tubuh negara"
    },
    "correctAnswer": "C",
    "explanation": "Secara formal konstitusional, lima sila Pancasila tercantum resmi dalam Alinea IV Pembukaan UUD NRI Tahun 1945."
  },
  {
    "id": 272,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Hierarki Peraturan Perundang-undangan UU 12/2011",
    "difficulty": "Sedang",
    "text": "Undang-Undang Nomor 12 Tahun 2011 mengatur hierarki tata urutan peraturan perundang-undangan di Indonesia di mana peraturan lebih rendah tidak boleh bertentangan dengan aturan di atasnya. Urutan tata hukum dari tingkat tertinggi ke tingkat lebih rendah yang benar adalah ....",
    "options": {
      "A": "UUD 1945, Tap MPR, UU, PP",
      "B": "UUD 1945, UU, Tap MPR, Perpres",
      "C": "Tap MPR, UUD 1945, PP, Perda",
      "D": "Pancasila, Perpres, Perda, UUD 1945"
    },
    "correctAnswer": "A",
    "explanation": "Berdasarkan Pasal 7 UU No. 12 Tahun 2011, tata urutan peraturan perundang-undangan RI secara berjenjang adalah: UUD NRI Tahun 1945 -> Ketetapan MPR -> UU/Perppu -> Peraturan Pemerintah (PP) -> Perpres -> Perda Provinsi -> Perda Kab/Kota."
  },
  {
    "id": 273,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Pokok Pikiran Pembukaan UUD 1945",
    "difficulty": "Sedang",
    "text": "Dalam Musyawarah Perencanaan Pembangunan Daerah di Kabupaten Sidoarjo, aspirasi masyarakat disepakati lewat perwakilan rakyat dan hikmat kebijaksanaan. Hal ini selaras dengan Pokok Pikiran Ketiga Pembukaan UUD 1945, yakni pokok pikiran ....",
    "options": {
      "A": "Persatuan seluruh wilayah negara Indonesia",
      "B": "Keadilan sosial bagi seluruh rakyat",
      "C": "Ketuhanan menurut dasar kemanusiaan luhur",
      "D": "Kedaulatan rakyat berdasar kerakyatan musyawarah"
    },
    "correctAnswer": "D",
    "explanation": "Pokok Pikiran Ketiga Pembukaan UUD 1945 menegaskan negara yang berkedaulatan rakyat berdasar atas kerakyatan dan permusyawaratan/perwakilan (penjelmaan Sila ke-4)."
  },
  {
    "id": 274,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Sifat Tetap Pembukaan UUD 1945",
    "difficulty": "Sedang",
    "text": "Walaupun pasal-pasal UUD NRI Tahun 1945 telah mengalami empat kali amendemen oleh MPR, bagian Pembukaan UUD NRI Tahun 1945 tetap tidak boleh diubah oleh siapa pun karena mengubah Pembukaan berarti ....",
    "options": {
      "A": "Mempermudah proses pembuatan aturan daerah",
      "B": "Membubarkan negara hasil Proklamasi 1945",
      "C": "Mempercepat masa jabatan anggota dewan",
      "D": "Mengurangi jumlah pasal batang tubuh"
    },
    "correctAnswer": "B",
    "explanation": "Pembukaan UUD 1945 memuat dasar negara Pancasila dan tujuan bernegara; mengubahnya berarti membubarkan NKRI hasil Proklamasi 17 Agustus 1945."
  },
  {
    "id": 275,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Empat Pilar Kebangsaan Indonesia",
    "difficulty": "HOTS",
    "text": "Siswa kelas IX merangkum keterkaitan empat pilar utama ketatanegaraan Indonesia dalam bentuk tabel analisis berikut. Pernyataan pada baris tabel yang menunjukkan peran tepat dari keempat pilar tersebut terdapat pada nomor ....",
    "table": {
      "title": "Pemetaan Empat Pilar Kebangsaan Indonesia",
      "headers": [
        "No.",
        "Pilar Kebangsaan",
        "Fungsi Utama dalam Negara"
      ],
      "rows": [
        [
          "1",
          "Pancasila",
          "Hukum tertulis tertinggi pengatur lembaga negara"
        ],
        [
          "2",
          "UUD NRI 1945",
          "Semboyan pemersatu keberagaman antarsuku"
        ],
        [
          "3",
          "NKRI",
          "Ideologi dan pandangan hidup pribadi"
        ],
        [
          "4",
          "Bhinneka Tunggal Ika",
          "Perekat persatuan dalam keberagaman bangsa"
        ]
      ]
    },
    "options": {
      "A": "Nomor 1 fungsi Pancasila tertulis",
      "B": "Nomor 2 fungsi konstitusi keberagaman",
      "C": "Nomor 3 fungsi wadah ideologi",
      "D": "Nomor 4 fungsi perekat keberagaman"
    },
    "correctAnswer": "D",
    "explanation": "Pancasila adalah dasar negara/sumber nilai, UUD 1945 adalah konstitusi hukum tertulis tertinggi, NKRI adalah wadah bentuk negara, dan Bhinneka Tunggal Ika adalah perekat sosial persatuan dalam keberagaman."
  },
  {
    "id": 276,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Makna Semboyan Bhinneka Tunggal Ika",
    "difficulty": "Mudah",
    "text": "Semboyan Bhinneka Tunggal Ika yang tertera pada pita cengkeraman burung Garuda Pancasila berasal dari Kitab Sutasoma karya Mpu Tantular pada masa Majapahit yang mengandung arti penting bagi bangsa kita, yaitu ....",
    "options": {
      "A": "Berbeda-beda tetapi tetap satu jua",
      "B": "Bersatu hanya dalam satu adat",
      "C": "Menyeragamkan semua logat bahasa lokal",
      "D": "Mengutamakan budaya daerah tertentu saja"
    },
    "correctAnswer": "A",
    "explanation": "Bhinneka Tunggal Ika berarti berbeda-beda (suku, agama, ras, budaya) namun tetap satu kesatuan bangsa Indonesia."
  },
  {
    "id": 277,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Dinamika Penerapan Pancasila dari Masa ke Masa",
    "difficulty": "Sedang",
    "text": "Dalam sejarah dinamika penerapan Pancasila pada awal kemerdekaan periode 1945-1959, pernah terjadi berbagai pemberontakan bersenjata yang berupaya mengganti dasar negara Pancasila dengan ideologi lain, antara lain peristiwa ....",
    "options": {
      "A": "Penetapan asas tunggal pada Orde Baru",
      "B": "Pemberontakan PKI Madiun 1948 dan DI/TII",
      "C": "Pelaksanaan pemilu langsung di Era Reformasi",
      "D": "Amendemen empat kali oleh MPR tahun 1999"
    },
    "correctAnswer": "B",
    "explanation": "Pada periode 1945-1959, Pancasila menghadapi tantangan pemberontakan PKI Madiun 1948 (ingin mengganti Pancasila dengan paham komunis) dan gerakan DI/TII."
  },
  {
    "id": 278,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Penerapan Persatuan di Lingkungan Sekolah",
    "difficulty": "HOTS",
    "text": "Saat kerja kelompok di kelas IX, dua siswa mengejek logat bicara seorang siswa pindahan dari luar Pulau Jawa sehingga memicu perdebatan. Sikap paling tepat sesuai semangat Bhinneka Tunggal Ika dan Sila Ketiga adalah ....",
    "options": {
      "A": "Menegur lembut dan menghargai perbedaan",
      "B": "Membiarkan ejekan agar menjadi hiburan",
      "C": "Meminta siswa pindahan mengganti kelompok",
      "D": "Membalas ejekan dengan lelucon daerah"
    },
    "correctAnswer": "A",
    "explanation": "Menegur secara santun dan mengajak saling menghargai logat daerah merupakan cerminan nyata Sila ke-3 dan Bhinneka Tunggal Ika."
  },
  {
    "id": 279,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Pancasila sebagai Ideologi Terbuka",
    "difficulty": "Sedang",
    "text": "Sebagai ideologi terbuka, Pancasila memiliki tiga tingkatan dimensi nilai yang memungkinkannya menyesuaikan diri dengan perkembangan zaman tanpa mengubah nilai luhur kelima silanya. Nilai yang berupa penjabaran ke dalam pasal UUD, undang-undang, dan peraturan operasional pemerintah disebut ....",
    "options": {
      "A": "Nilai dasar yang bersifat tetap abadi",
      "B": "Nilai praksis dalam tindakan warga harian",
      "C": "Nilai radikal yang mengganti dasar negara",
      "D": "Nilai instrumental berupa peraturan perundang-undangan"
    },
    "correctAnswer": "D",
    "explanation": "Ideologi terbuka Pancasila memiliki: (1) Nilai Dasar (hakikat kelima sila), (2) Nilai Instrumental (penjabaran lewat UUD 1945, UU, peraturan), dan (3) Nilai Praksis (realisasi sehari-hari)."
  },
  {
    "id": 280,
    "subjectId": "pkn",
    "bab": "Bab 1 · Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "topic": "Integrasi Nilai Pancasila di Masyarakat",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel hubungan nilai sila Pancasila dengan implementasinya di tingkat kabupaten dan sekolah berikut. Pasangan antara pokok pikiran, nilai sila Pancasila, dan contoh nyata di lingkungan siswa yang paling tepat adalah baris ....",
    "table": {
      "title": "Implementasi Nilai Pancasila dan Pokok Pikiran UUD 1945",
      "headers": [
        "Baris",
        "Pokok Pikiran / Sila",
        "Contoh Sikap Nyata Siswa"
      ],
      "rows": [
        [
          "Baris A",
          "Persatuan (Sila ke-3)",
          "Mengikuti kerja bakti lintas kelas tanpa membedakan teman"
        ],
        [
          "Baris B",
          "Keadilan Sosial (Sila ke-5)",
          "Memilih ketua OSIS secara rahasia saja tanpa musyawarah"
        ],
        [
          "Baris C",
          "Kedaulatan Rakyat (Sila ke-4)",
          "Menolak hasil rapat kelas karena berbeda dengan usulan sendiri"
        ],
        [
          "Baris D",
          "Ketuhanan (Sila ke-1)",
          "Memaksa teman seagama lain ikut kegiatan doa kelompok kita"
        ]
      ]
    },
    "options": {
      "A": "Baris B nilai keadilan sosial",
      "B": "Baris C nilai kedaulatan rakyat",
      "C": "Baris A nilai persatuan bangsa",
      "D": "Baris D nilai toleransi agama"
    },
    "correctAnswer": "C",
    "explanation": "Mengikuti kerja bakti tanpa membeda-bedakan latar belakang adalah wujud persatuan (Sila ke-3). Baris B keliru contohnya, Baris C menentang mufakat, dan Baris D melanggar kebebasan beragama."
  },
  {
    "id": 281,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Keseimbangan Hak dan Kewajiban",
    "difficulty": "Mudah",
    "text": "Setiap warga negara memiliki hak dan kewajiban yang diatur dalam undang-undang agar kehidupan bermasyarakat berjalan tertib. Prinsip utama dalam melaksanakan hak dan kewajiban warga negara yang baik adalah ....",
    "options": {
      "A": "Menuntut hak pribadi tanpa kewajiban",
      "B": "Menjalankan kewajiban dan hak seimbang",
      "C": "Mendahulukan kepentingan kelompok atas negara",
      "D": "Menunda kewajiban sampai hak terpenuhi"
    },
    "correctAnswer": "B",
    "explanation": "Hak dan kewajiban bersifat timbal balik sehingga wajib dilaksanakan secara selaras dan seimbang tanpa mengabaikan hak orang lain."
  },
  {
    "id": 282,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Persamaan Kedudukan dalam Hukum",
    "difficulty": "Mudah",
    "text": "Setiap warga negara memiliki kedudukan yang sama di hadapan hukum tanpa memandang jabatan atau status ekonomi, serta wajib menaati aturan lalu lintas di jalan raya. Prinsip ini ditegaskan dalam UUD 1945 ....",
    "options": {
      "A": "Pasal 27 ayat (1) hukum",
      "B": "Pasal 27 ayat (2) kerja",
      "C": "Pasal 29 ayat (2) ibadah",
      "D": "Pasal 31 ayat (1) belajar"
    },
    "correctAnswer": "A",
    "explanation": "Pasal 27 ayat (1) UUD NRI 1945 berbunyi segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum itu dengan tidak ada kecualinya."
  },
  {
    "id": 283,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Hak Pekerjaan & Bela Negara",
    "difficulty": "Sedang",
    "text": "Pelajar kelas IX turut berpartisipasi mengharumkan nama daerah melalui lomba sains nasional serta disiplin menjaga keamanan lingkungan sekolah sebagai bentuk upaya pembelaan negara sesuai amanat konstitusi pada ....",
    "options": {
      "A": "Pasal 26 ayat (1) penduduk",
      "B": "Pasal 28 ayat (1) kumpul",
      "C": "Pasal 27 ayat (3) bela",
      "D": "Pasal 34 ayat (1) sosial"
    },
    "correctAnswer": "C",
    "explanation": "Pasal 27 ayat (3) UUD NRI 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
  },
  {
    "id": 284,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Hak dan Kewajiban Pendidikan",
    "difficulty": "Sedang",
    "text": "Pemerintah Kabupaten Sidoarjo menyediakan fasilitas sekolah negeri dan program bantuan pendidikan bagi siswa agar seluruh anak dapat mengikuti pendidikan dasar dengan baik. Hal ini memenuhi kewajiban negara dalam UUD 1945 ....",
    "options": {
      "A": "Pasal 28B ayat (1) keluarga",
      "B": "Pasal 30 ayat (2) pertahanan",
      "C": "Pasal 33 ayat (1) koperasi",
      "D": "Pasal 31 ayat (2) pendidikan"
    },
    "correctAnswer": "D",
    "explanation": "Pasal 31 ayat (1) menjamin hak pendidikan, sedangkan Pasal 31 ayat (2) menegaskan setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya."
  },
  {
    "id": 285,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Pemetaan Pasal Hak & Kewajiban UUD 1945",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel pasangan pasal UUD NRI Tahun 1945 dan contoh wujud pelaksanaannya oleh warga negara berikut. Pasangan pasal serta perwujudan hak atau kewajiban warga negara yang tepat terdapat pada baris ....",
    "table": {
      "title": "Pemetaan Pasal UUD NRI 1945 & Contoh Pelaksanaan",
      "headers": [
        "Kode",
        "Pasal UUD NRI 1945",
        "Contoh Wujud Pelaksanaan"
      ],
      "rows": [
        [
          "1",
          "Pasal 23A",
          "Warga taat membayar pajak daerah tepat waktu untuk pembangunan jalan"
        ],
        [
          "2",
          "Pasal 27 ayat (2)",
          "Warga mengikuti pendidikan wajib belajar sembilan tahun"
        ],
        [
          "3",
          "Pasal 30 ayat (1)",
          "Warga berhak memilih tempat tinggal di luar negeri secara bebas"
        ],
        [
          "4",
          "Pasal 28E ayat (1)",
          "Warga wajib mengikuti wajib militer tanpa pengecualian"
        ]
      ]
    },
    "options": {
      "A": "Kode 1 kewajiban membayar pajak",
      "B": "Kode 2 kewajiban belajar dasar",
      "C": "Kode 3 kebebasan pindah negara",
      "D": "Kode 4 kewajiban bela militer"
    },
    "correctAnswer": "A",
    "explanation": "Pasal 23A mengatur pajak dan pungutan bersifat memaksa untuk keperluan negara. Kode 2 seharusnya tentang pekerjaan/penghidupan layak, Kode 3 pertahanan keamanan, dan Kode 4 kebebasan memeluk agama."
  },
  {
    "id": 286,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Harmonisasi Hak-Kewajiban di Sekolah",
    "difficulty": "Mudah",
    "text": "Sebagai pelajar SMP kelas IX, siswa berhak menerima penjelasan materi dari guru secara jelas serta menikmati lingkungan belajar yang nyaman. Kewajiban siswa yang seimbang dengan hak tersebut adalah ....",
    "options": {
      "A": "Membebankan jadwal piket kepada petugas",
      "B": "Mematuhi tata tertib menjaga kebersihan",
      "C": "Mengabaikan tugas proyek kelompok kelas",
      "D": "Menggunakan ponsel saat ulangan harian"
    },
    "correctAnswer": "B",
    "explanation": "Menjaga kebersihan kelas dan mematuhi tata tertib sekolah adalah kewajiban siswa agar hak mendapat lingkungan belajar yang nyaman terwujud bersama."
  },
  {
    "id": 287,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Manfaat Ketaatan Membayar Pajak",
    "difficulty": "Sedang",
    "text": "Ketaatan warga negara dalam membayar pajak kendaraan bermotor serta pajak bumi dan bangunan merupakan kewajiban konstitusional yang manfaat nyatanya kembali kepada masyarakat dalam bentuk ....",
    "options": {
      "A": "Keuntungan pribadi pejabat pemungut pajak",
      "B": "Penghapusan seluruh peraturan lalu lintas",
      "C": "Pembangunan fasilitas kesehatan dan sekolah",
      "D": "Pembagian hadiah barang elektronik warga"
    },
    "correctAnswer": "C",
    "explanation": "Pajak merupakan sumber pendapatan negara untuk membiayai fasilitas publik seperti gedung sekolah, rumah sakit, jembatan, dan jalan raya."
  },
  {
    "id": 288,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Studi Kasus Ketidakseimbangan Hak-Kewajiban",
    "difficulty": "HOTS",
    "text": "Sekelompok remaja menuntut pemerintah menyediakan taman kota dengan fasilitas Wi-Fi gratis, namun saat fasilitas tersebut tersedia mereka justru mencoret-coret bangku taman dan membuang sampah sembarangan. Tindakan remaja tersebut menunjukkan ....",
    "options": {
      "A": "Kepedulian menjaga ruang publik bersama",
      "B": "Pelaksanaan bela negara bidang seni",
      "C": "Pemenuhan hak asasi secara bertanggung jawab",
      "D": "Ketidakseimbangan antara hak dan kewajiban"
    },
    "correctAnswer": "D",
    "explanation": "Menikmati fasilitas publik adalah hak warga negara, sedangkan merawat dan menjaga kebersihannya adalah kewajiban. Merusak taman menunjukkan pengingkaran kewajiban."
  },
  {
    "id": 289,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Pembatasan Hak Asasi oleh UU",
    "difficulty": "Sedang",
    "text": "Dalam menjalankan hak dan kebebasannya, setiap warga negara wajib menghormati hak asasi orang lain serta tunduk pada pembatasan yang ditetapkan undang-undang demi ketertiban umum. Ketentuan ini tercantum dalam UUD 1945 ....",
    "options": {
      "A": "Pasal 28J ayat (1) dan (2)",
      "B": "Pasal 28A ayat (1) hidup",
      "C": "Pasal 28C ayat (2) maju",
      "D": "Pasal 28G ayat (1) diri"
    },
    "correctAnswer": "A",
    "explanation": "Pasal 28J ayat (1) mewajibkan penghormatan HAM orang lain, dan ayat (2) mengatur pembatasan undang-undang demi moral, agama, keamanan, dan ketertiban umum."
  },
  {
    "id": 290,
    "subjectId": "pkn",
    "bab": "Bab 2 · Hak dan Kewajiban Warga Negara",
    "topic": "Solusi Kasus Pengingkaran Kewajiban",
    "difficulty": "HOTS",
    "text": "Data pengamatan lingkungan warga Sidoarjo mencatat berbagai kasus pengingkaran kewajiban yang berujung pada terganggunya hak masyarakat lain seperti pada tabel berikut. Solusi pencegahan yang paling adil dan berkesinambungan untuk kasus nomor 2 adalah ....",
    "table": {
      "title": "Matriks Kasus Pengingkaran Kewajiban & Dampaknya",
      "headers": [
        "No.",
        "Bentuk Pengingkaran Kewajiban",
        "Hak Warga yang Terganggu"
      ],
      "rows": [
        [
          "1",
          "Mengendarai motor melawan arus jalan",
          "Hak keselamatan pengguna jalan lain"
        ],
        [
          "2",
          "Membuang limbah plastik ke saluran sungai",
          "Hak warga atas lingkungan bersih & bebas banjir"
        ],
        [
          "3",
          "Menghindari kewajiban pajak usaha besar",
          "Hak warga atas fasilitas layanan publik"
        ]
      ]
    },
    "options": {
      "A": "Menutup saluran irigasi sungai warga",
      "B": "Edukasi bank sampah serta sanksi",
      "C": "Menyalahkan petugas kebersihan tingkat desa",
      "D": "Membiarkan limbah hanyut menuju laut"
    },
    "correctAnswer": "B",
    "explanation": "Penanganan tepat terhadap pembuangan sampah ke sungai menggabungkan edukasi pemilahan/bank sampah dan penegakan sanksi peraturan daerah agar menimbulkan efek jera."
  },
  {
    "id": 291,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Landasan Konstitusi Kemerdekaan Berpendapat",
    "difficulty": "Mudah",
    "text": "Setiap warga negara Indonesia memiliki kebebasan untuk berserikat, berkumpul, dan mengeluarkan pendapat secara lisan maupun tulisan. Jaminan konstitusional utama kemerdekaan berpendapat tersebut tercantum di dalam UUD 1945 ....",
    "options": {
      "A": "Pasal 28E ayat (3) UUD",
      "B": "Pasal 29 ayat (1) negara",
      "C": "Pasal 34 ayat (2) jaminan",
      "D": "Pasal 36A lambang negara"
    },
    "correctAnswer": "A",
    "explanation": "Pasal 28E ayat (3) UUD NRI 1945 secara tegas menyatakan bahwa setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat."
  },
  {
    "id": 292,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "UU No. 9 Tahun 1998",
    "difficulty": "Mudah",
    "text": "Tata cara, hak, kewajiban, serta bentuk-bentuk penyampaian pendapat di muka umum seperti unjuk rasa, pawai, rapat umum, dan mimbar bebas di Indonesia diatur secara khusus dalam peraturan perundang-undangan, yaitu ....",
    "options": {
      "A": "Undang-Undang Nomor 20 Tahun 2003",
      "B": "Undang-Undang Nomor 22 Tahun 2009",
      "C": "Undang-Undang Nomor 9 Tahun 1998",
      "D": "Undang-Undang Nomor 32 Tahun 2009"
    },
    "correctAnswer": "C",
    "explanation": "UU Nomor 9 Tahun 1998 mengatur tentang Kemerdekaan Menyampaikan Pendapat di Muka Umum beserta asas, tujuan, bentuk, dan tata caranya."
  },
  {
    "id": 293,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Asas UU Kemerdekaan Berpendapat",
    "difficulty": "Sedang",
    "text": "Berdasarkan UU Nomor 9 Tahun 1998, warga negara yang menyampaikan aspirasi di muka umum harus mematuhi lima asas utama. Asas yang menekankan pentingnya kesesuaian antara alasan penyampaian aspirasi dan cara melakukannya adalah asas ....",
    "options": {
      "A": "Keseimbangan hak dengan kewajiban bersama",
      "B": "Musyawarah dan mufakat seluruh warga",
      "C": "Kepastian hukum serta keadilan sosial",
      "D": "Proporsionalitas dalam menyampaikan pendapat"
    },
    "correctAnswer": "D",
    "explanation": "Lima asas UU No. 9 Tahun 1998: keseimbangan hak-kewajiban, musyawarah-mufakat, kepastian hukum-keadilan, proporsionalitas (kesesuaian cara dan tujuan tanpa berlebihan), serta manfaat."
  },
  {
    "id": 294,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Prosedur Pemberitahuan Unjuk Rasa",
    "difficulty": "Sedang",
    "text": "Sebelum melaksanakan kegiatan unjuk rasa atau pawai secara tertib di tempat terbuka, penanggung jawab kegiatan wajib menyampaikan surat pemberitahuan tertulis kepada pihak Kepolisian (Polri) selambat-lambatnya dalam jangka waktu ....",
    "options": {
      "A": "1 x 24 jam sebelumnya",
      "B": "3 x 24 jam sebelumnya",
      "C": "7 x 24 jam sebelumnya",
      "D": "14 x 24 jam sebelumnya"
    },
    "correctAnswer": "B",
    "explanation": "Pasal 10 ayat (3) UU No. 9 Tahun 1998 mensyaratkan pemberitahuan tertulis disampaikan selambat-lambatnya 3 x 24 jam sebelum kegiatan dimulai agar polisi dapat memberi pengamanan."
  },
  {
    "id": 295,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Payung Hukum Era Keterbukaan Informasi",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel perbandingan tiga regulasi penting terkait penyampaian pendapat dan informasi publik berikut. Berdasarkan tabel tersebut, kombinasi regulasi yang paling relevan ketika seorang warga ingin meminta rincian penggunaan anggaran desa secara transparan adalah ....",
    "table": {
      "title": "Regulasi Kebebasan Berpendapat & Keterbukaan Informasi",
      "headers": [
        "Regulasi Hukum",
        "Fokus Pengaturan Utama",
        "Contoh Penerapan Warga"
      ],
      "rows": [
        [
          "UU No. 9 Tahun 1998",
          "Pendapat di muka umum (fisik/lapangan)",
          "Audiensi, rapat umum, dan unjuk rasa damai"
        ],
        [
          "UU No. 14 Tahun 2008",
          "Keterbukaan Informasi Publik (KIP)",
          "Mengajukan permohonan data anggaran ke PPID"
        ],
        [
          "Pasal 28F UUD 1945",
          "Hak berkomunikasi dan memperoleh informasi",
          "Mengakses berita serta layanan data resmi"
        ]
      ]
    },
    "options": {
      "A": "UU Nomor 9 Tahun 1998",
      "B": "Pasal 29 tentang ibadah",
      "C": "UU KIP Nomor 14 Tahun 2008",
      "D": "Aturan lalu lintas jalan raya"
    },
    "correctAnswer": "C",
    "explanation": "UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (KIP) menjamin hak warga negara memperoleh informasi terbuka dari badan publik melalui Pejabat Pengelola Informasi dan Dokumentasi (PPID)."
  },
  {
    "id": 296,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Pemilihan Kanal Aspirasi Resmi",
    "difficulty": "HOTS",
    "text": "Seorang warga Kabupaten Sidoarjo menemukan jalan berlubang di depan sekolah yang membahayakan siswa dan ingin melaporkannya agar segera diperbaiki pemerintah daerah secara resmi. Merujuk tabel kanal berikut, saluran pengaduan terintegrasi nasional yang paling tepat adalah ....",
    "table": {
      "title": "Kanal Resmi Penyampaian Aspirasi & Pengaduan Publik",
      "headers": [
        "Nama Kanal",
        "Pengelola Resmi",
        "Kegunaan Utama"
      ],
      "rows": [
        [
          "SP4N-LAPOR!",
          "Pemerintah Pusat & Pemda Terintegrasi",
          "Pengaduan layanan publik & infrastruktur daerah"
        ],
        [
          "PPID Instansi",
          "Pejabat Informasi Publik Sekolah/Dinas",
          "Permohonan salinan dokumen & informasi publik"
        ],
        [
          "Forum OSIS / MPK",
          "Organisasi Kesiswaan Sekolah",
          "Penyaluran ide kegiatan dan tata tertib siswa"
        ]
      ]
    },
    "options": {
      "A": "Aplikasi resmi layanan SP4N-LAPOR!",
      "B": "Komentar anonim pada akun hiburan",
      "C": "Grup jual beli barang bekas",
      "D": "Forum diskusi tugas kelompok kelas"
    },
    "correctAnswer": "A",
    "explanation": "SP4N-LAPOR! (lapor.go.id) adalah Sistem Pengelolaan Pengaduan Pelayanan Publik Nasional resmi yang diteruskan langsung kepada instansi pemerintah daerah terkait."
  },
  {
    "id": 297,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Informasi Publik yang Dikecualikan",
    "difficulty": "Sedang",
    "text": "Meskipun UU Nomor 14 Tahun 2008 menjamin keterbukaan informasi publik, tidak semua data boleh disebarkan ke masyarakat luas. Contoh informasi yang wajib dirahasiakan (dikecualikan) demi melindungi warga dan negara adalah ....",
    "options": {
      "A": "Jadwal layanan puskesmas kecamatan setempat",
      "B": "Daftar nama pemenang lomba kebersihan",
      "C": "Data pribadi dan rahasia pertahanan",
      "D": "Laporan tahunan kegiatan perpustakaan sekolah"
    },
    "correctAnswer": "C",
    "explanation": "Menurut Pasal 17 UU KIP, informasi mengenai pertahanan keamanan negara, rahasia pribadi/rekam medis, dan hak kekayaan intelektual termasuk informasi yang dikecualikan."
  },
  {
    "id": 298,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Etika Kritik di Media Sosial",
    "difficulty": "HOTS",
    "text": "Seorang pelajar ingin mengkritik jadwal keterlambatan bus sekolah melalui akun media sosial resmi milik dinas terkait. Bentuk penyampaian kritik digital yang beretika dan efektif sesuai kaidah berpendapat adalah ....",
    "options": {
      "A": "Menuliskan cacian kasar tanpa fakta",
      "B": "Menyampaikan data jam beserta usulan",
      "C": "Menyebarkan foto pribadi sopir bus",
      "D": "Membuat akun palsu untuk provokasi"
    },
    "correctAnswer": "B",
    "explanation": "Kritik yang baik dan bertanggung jawab harus disertai data nyata, bahasa santun, serta solusi perbaikan, bukan cacian atau penyebaran data pribadi (doxing)."
  },
  {
    "id": 299,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Nilai Pancasila dalam Diskusi Digital",
    "difficulty": "Sedang",
    "text": "Ketika muncul perbedaan pendapat tajam di kolom komentar diskusi kelas daring mengenai pemilihan tema pentas seni, sikap siswa yang mencerminkan penerapan nilai Sila Keempat Pancasila adalah ....",
    "options": {
      "A": "Mengajak musyawarah mencari mufakat bersama",
      "B": "Memblokir teman yang berbeda pendapat",
      "C": "Memaksakan usulan sendiri secara sepihak",
      "D": "Menghapus komentar teman tanpa izin"
    },
    "correctAnswer": "A",
    "explanation": "Sila Keempat menuntun warga negara mengutamakan musyawarah dengan kepala dingin dan menghormati pendapat orang lain demi mufakat bersama."
  },
  {
    "id": 300,
    "subjectId": "pkn",
    "bab": "Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi",
    "topic": "Pencegahan Hoaks & Doxing Digital",
    "difficulty": "HOTS",
    "text": "Kebebasan berpendapat pada era keterbukaan informasi bukan berarti bebas melakukan ujaran kebencian, menyebar hoaks, atau membocorkan alamat rumah seseorang tanpa izin (doxing). Langkah awal terbaik sebelum membagikan berita viral di grup keluarga adalah ....",
    "options": {
      "A": "Langsung meneruskan ke seluruh grup",
      "B": "Mengubah judul berita agar ramai",
      "C": "Menambahkan komentar yang memancing emosi",
      "D": "Memeriksa kebenaran sumber berita resmi"
    },
    "correctAnswer": "D",
    "explanation": "Prinsip saring sebelum sharing mewajibkan verifikasi kebenaran berita melalui media tepercaya atau kanal resmi pemerintah agar tidak ikut menyebarkan hoaks yang merugikan publik."
  },
  {
    "id": 301,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Konsep Pertumbuhan vs Perkembangan",
    "difficulty": "Mudah",
    "text": "Seorang siswa kelas IX mencatat bahwa tinggi badannya bertambah 14 cm selama dua tahun terakhir, disertai suara yang mulai berubah menjadi lebih berat saat memasuki masa pubertas. Pernyataan yang tepat mengenai kedua fenomena biologis tersebut adalah ....",
    "options": {
      "A": "Bertambahnya tinggi bersifat kuantitatif, sedangkan perubahan suara merupakan perkembangan",
      "B": "Bertambahnya tinggi bersifat kualitatif, sedangkan perubahan suara bersifat sementara",
      "C": "Kedua perubahan tubuh tersebut tergolong pertumbuhan karena mudah diukur",
      "D": "Bertambahnya tinggi termasuk perkembangan, sedangkan perubahan suara merupakan pertumbuhan"
    },
    "correctAnswer": "A",
    "explanation": "Pertambahan tinggi badan dapat diukur dengan angka (kuantitatif) dan tidak kembali seperti semula (irreversible), sedangkan suara membesar menandai pematangan fungsi organ tubuh (perkembangan)."
  },
  {
    "id": 302,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Metamorfosis Hewan",
    "difficulty": "Mudah",
    "text": "Di kebun sekolah SMP di Sidoarjo, siswa mengamati daur hidup dua serangga berbeda: kupu-kupu melewati fase ulat dan kepompong, sedangkan belalang langsung menetas menjadi bentuk kecil yang mirip induknya tanpa sayap. Perbedaan tahapan daur hidup keduanya adalah ....",
    "options": {
      "A": "Belalang mengalami fase pupa sebelum menjadi serangga dewasa bersayap",
      "B": "Kupu-kupu melewati metamorfosis sempurna karena memiliki tahap larva dan pupa",
      "C": "Kupu-kupu melewati metamorfosis tidak sempurna tanpa mengalami pergantian kulit",
      "D": "Belalang dan kupu-kupu sama-sama melewati tahap kepompong sebelum bertelur"
    },
    "correctAnswer": "B",
    "explanation": "Metamorfosis sempurna ditandai adanya fase larva (ulat) dan pupa (kepompong) yang bentuknya berbeda jauh dari dewasa, sedangkan belalang bermetamorfosis tidak sempurna (telur-nimfa-imago)."
  },
  {
    "id": 303,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Perkembangan Embrio Ovovivipar",
    "difficulty": "Sedang",
    "text": "Beberapa jenis ular boa, bunglon, dan ikan hiu menyimpan telurnya di dalam tubuh induk hingga menetas, lalu anak tersebut keluar seolah-olah dilahirkan tanpa memperoleh nutrisi melalui plasenta induk. Pola perkembangbiakan embrio pada hewan tersebut tergolong ....",
    "options": {
      "A": "Ovipar karena telur langsung dierami di sarang luar",
      "B": "Vivipar karena janin memperoleh sari makanan melalui plasenta",
      "C": "Ovovivipar karena embrio tumbuh dalam telur di tubuh induk",
      "D": "Partenogenesis karena sel telur berkembang tanpa proses pembuahan"
    },
    "correctAnswer": "C",
    "explanation": "Pada ovovivipar, embrio berkembang di dalam telur yang mendapat cadangan makanan dari kuning telur sambil tetap berada dalam tubuh induk hingga menetas dan keluar."
  },
  {
    "id": 304,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Perkecambahan Epigeal vs Hipogeal",
    "difficulty": "Sedang",
    "text": "Dalam praktik laboratorium Buku Paket IPA Kelas IX, Rina menanam biji kacang hijau dan biji jagung pada gelas kapas basah. Setelah lima hari, kotiledon kacang hijau terangkat ke permukaan kapas, sedangkan kotiledon jagung tetap berada di bawah permukaan. Peristiwa pada kacang hijau disebut ....",
    "options": {
      "A": "Perkecambahan hipogeal akibat pemanjangan cepat bagian epikotil tanaman",
      "B": "Perkecambahan epigeal akibat pertumbuhan memanjang pada bagian akar serabut",
      "C": "Perkecambahan hipogeal karena kotiledon tertarik ke bawah oleh akar",
      "D": "Perkecambahan epigeal akibat pemanjangan cepat bagian hipokotil biji"
    },
    "correctAnswer": "D",
    "explanation": "Perkecambahan epigeal terjadi ketika ruas batang di bawah kotiledon (hipokotil) tumbuh memanjang sehingga mengangkat kotiledon ke atas permukaan tanah, seperti pada kacang hijau."
  },
  {
    "id": 305,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Fitohormon Tumbuhan",
    "difficulty": "HOTS",
    "text": "Seorang pedagang buah di Pasar Larangan Sidoarjo menyimpan pisang yang masih hijau di dalam peti tertutup bersama beberapa buah apel matang agar pisang tersebut cepat menguning serempak. Berdasarkan tabel hormon tumbuhan berikut, gas pemicu pematangan tersebut adalah ....",
    "table": {
      "title": "Daftar Hormon Tumbuhan dan Fungsi Utamanya",
      "headers": ["Kode", "Jenis Hormon", "Peran Fisiologis pada Tumbuhan"],
      "rows": [
        ["H1", "Auksin", "Memacu pemanjangan sel pucuk & menghambat tunas samping"],
        ["H2", "Giberelin", "Mengakhiri dormansi biji & memacu batang cepat memanjang"],
        ["H3", "Gas Etilen", "Mengubah pati menjadi gula & mempercepat pematangan buah"],
        ["H4", "Asam Absisat", "Menghambat pertumbuhan saat kekeringan & menggugurkan daun"]
      ]
    },
    "options": {
      "A": "Gas Etilen (H3) yang dilepaskan oleh apel matang",
      "B": "Hormon Auksin (H1) yang dihasilkan ujung akar apel",
      "C": "Asam Absisat (H4) yang menyerap kelembapan peti buah",
      "D": "Hormon Giberelin (H2) yang mengubah kulit menjadi hijau"
    },
    "correctAnswer": "A",
    "explanation": "Buah yang sudah matang melepaskan hormon berbentuk gas yaitu gas etilen (H3) yang merangsang buah lain di ruang tertutup untuk memecah pati menjadi gula dan cepat matang."
  },
  {
    "id": 306,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Meristem Primer & Sekunder",
    "difficulty": "Mudah",
    "text": "Batang pohon mangga di halaman sekolah terus bertambah besar lingkar diameternya setiap tahun dan membentuk lingkaran tahun pada penampang kayunya, sementara batang jagung tidak mengalami pembesaran kayu serupa. Jaringan tumbuhan yang menyebabkan batang mangga melebar adalah ....",
    "options": {
      "A": "Meristem apikal yang terletak di ujung pucuk batang",
      "B": "Jaringan kambium sebagai meristem sekunder pada tumbuhan dikotil",
      "C": "Epidermis batang yang terus membelah membentuk sel rambut",
      "D": "Meristem interkalar yang berada di antara ruas batang"
    },
    "correctAnswer": "B",
    "explanation": "Pertumbuhan sekunder (pelebaran diameter batang) terjadi berkat aktivitas pembelahan meristem lateral yaitu kambium yang dimiliki oleh tumbuhan dikotil seperti mangga."
  },
  {
    "id": 307,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Pengaruh Cahaya & Etiolasi",
    "difficulty": "HOTS",
    "text": "Siswa membandingkan dua pot kecambah kacang tanah: Pot A diletakkan di lemari gelap dan Pot B diletakkan di teras kelas yang terkena cahaya matahari pagi. Setelah tujuh hari, kecambah Pot A lebih tinggi tetapi batangnya lemah dan berdaun kuning pucat karena ....",
    "options": {
      "A": "Cahaya matahari mempercepat pembentukan klorofil serta mengaktifkan akar serabut",
      "B": "Ketiadaan cahaya membuat akar menyerap mineral lebih lambat sehingga layu",
      "C": "Hormon auksin tidak terurai di tempat gelap sehingga memicu etiolasi",
      "D": "Suhu di tempat gelap menaikkan laju penguapan air dari permukaan daun"
    },
    "correctAnswer": "C",
    "explanation": "Cahaya matahari menguraikan aktivitas auksin; di tempat gelap auksin bekerja sangat aktif memanjangkan sel batang dengan cepat namun klorofil gagal terbentuk (gejala etiolasi)."
  },
  {
    "id": 308,
    "subjectId": "ipa",
    "bab": "Bab 1 · Pertumbuhan dan Perkembangan",
    "topic": "Faktor Eksternal Perkecambahan",
    "difficulty": "HOTS",
    "text": "Kelompok belajar IPA melakukan penyelidikan pengaruh kondisi lingkungan terhadap pertumbuhan panjang batang kecambah kedelai selama 6 hari seperti tercatat pada tabel di bawah. Kesimpulan paling tepat mengenai faktor penunjang pertumbuhan batang sehat adalah ....",
    "table": {
      "title": "Data Rata-Rata Tinggi & Kondisi Kecambah Hari ke-6",
      "headers": ["Perlakuan Pot", "Media & Kondisi Lingkungan", "Tinggi (cm)", "Keadaan Batang & Daun"],
      "rows": [
        ["Pot K", "Kapas kering, cahaya terang", "0,0", "Biji tidak berkecambah"],
        ["Pot L", "Kapas lembap, cahaya terang", "9,4", "Batang kokoh, daun hijau segar"],
        ["Pot M", "Kapas terendam penuh air, terang", "1,8", "Biji cepat membusuk"],
        ["Pot N", "Kapas lembap + pupuk cair, terang", "11,6", "Batang sangat kokoh, daun hijau lebat"]
      ]
    },
    "options": {
      "A": "Biji berkecambah paling cepat apabila terendam penuh air",
      "B": "Cahaya terang saja cukup menumbuhkan biji pada kapas kering",
      "C": "Pupuk cair menghambat penyerapan air sehingga batang menjadi pendek",
      "D": "Kelembapan cukup, nutrisi, dan cahaya menghasilkan tanaman sehat"
    },
    "correctAnswer": "D",
    "explanation": "Pot K gagal karena tanpa air enzim tidak aktif, Pot M terendam menyebabkan kekurangan oksigen sehingga busuk, sedangkan Pot N dengan air cukup, nutrisi pupuk, dan cahaya tumbuh paling optimal dan sehat."
  },
  {
    "id": 309,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Kelenjar & Hormon Endokrin Manusia",
    "difficulty": "Sedang",
    "text": "Selain kelenjar adrenalin, sistem endokrin manusia juga mengatur metabolisme sel tubuh serta keseimbangan kadar gula dalam darah. Hormon pengatur kecepatan metabolisme yang memerlukan asupan mineral iodium agar tidak memicu pembengkakan gondok, serta hormon penurun kadar glukosa darah setelah makan berturut-turut adalah ....",
    "options": {
      "A": "Hormon tiroksin dari tiroid dan insulin dari pankreas",
      "B": "Hormon glukagon dari pankreas dan estrogen dari ovarium",
      "C": "Hormon testosteron dari testis dan antidiuretik dari ginjal",
      "D": "Hormon melatonin dari pineal dan progesteron dari rahim"
    },
    "correctAnswer": "A",
    "explanation": "Kelenjar tiroid menghasilkan hormon tiroksin (membutuhkan iodium) untuk mengatur laju metabolisme, sedangkan pankreas mensekresikan hormon insulin untuk menurunkan kadar gula darah (dan glukagon untuk menaikkannya)."
  },
  {
    "id": 310,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Zat Adiktif & Psikotropika vs Zat Aditif",
    "difficulty": "Sedang",
    "text": "Petugas BNN dan Dinas Kesehatan Sidoarjo memberikan penyuluhan bahaya penyalahgunaan zat adiktif bagi pelajar SMP. Berbeda dengan zat aditif makanan (seperti pewarna dan pengawet kue), penggunaan rokok (nikotin) dan minuman berkafein tinggi termasuk zat adiktif bukan narkotika karena ....",
    "options": {
      "A": "Berfungsi menambah rasa manis dan warna cerah pada kue",
      "B": "Menimbulkan efek ketagihan dan ketergantungan pada sistem saraf",
      "C": "Menyembuhkan seluruh gangguan penyakit pada sistem peredaran darah",
      "D": "Membantu mempercepat pembentukan sel otot saat masa pertumbuhan"
    },
    "correctAnswer": "B",
    "explanation": "Zat adiktif (nikotin, kafein, alkohol, narkotika, psikotropika) bekerja memengaruhi kerja saraf pusat dan memicu ketergantungan (adiksi), berbeda dengan zat aditif yang merupakan bahan tambahan pangan."
  },
  {
    "id": 311,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Struktur dan Fungsi Sel Saraf",
    "difficulty": "Mudah",
    "text": "Setiap neuron tersusun atas bagian-bagian khusus yang bekerja menghantarkan impuls listrik secara berurutan dari reseptor menuju neuron berikutnya. Bagian sel saraf yang berfungsi menerima impuls dari ujung saraf lain serta bagian berlemak yang mempercepat hantaran impuls berturut-turut adalah ....",
    "options": {
      "A": "Akson sebagai penerima rangsang dan dendrit sebagai pelindung sel",
      "B": "Badan sel sebagai penerima rangsang dan sinapsis sebagai isolator",
      "C": "Dendrit sebagai penerima impuls dan selubung mielin sebagai pemercepat",
      "D": "Nodus Ranvier sebagai penerima impuls dan inti sel sebagai pemercepat"
    },
    "correctAnswer": "C",
    "explanation": "Dendrit menjulur pendek untuk menerima rangsangan dari luar atau neuron lain ke badan sel, sedangkan selubung mielin membungkus akson sebagai isolator agar impuls meloncat cepat lewat nodus Ranvier."
  },
  {
    "id": 312,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Biolistrik pada Saraf vs Kabel",
    "difficulty": "HOTS",
    "text": "Meskipun sel saraf manusia mampu menghantarkan sinyal listrik berkecepatan tinggi, mekanisme kelistrikan pada tubuh manusia (biolistrik) berbeda mendasar dibandingkan kabel tembaga di rumah karena penghantaran impuls saraf terjadi melalui ....",
    "options": {
      "A": "Aliran elektron bebas logam tembaga di dalam pembuluh darah",
      "B": "Gesekan muatan statis antara selubung mielin dengan jaringan otot",
      "C": "Gelombang elektromagnetik yang dipancarkan oleh otak besar manusia",
      "D": "Perpindahan ion natrium dan kalium bermuatan dengan energi ATP"
    },
    "correctAnswer": "D",
    "explanation": "Berbeda dengan kabel listrik yang menghantarkan aliran elektron, sel saraf menghantarkan impuls melalui keluar-masuknya ion bermuatan (Na+, K+, Cl-) melintasi membran sel dengan energi ATP dari mitokondria."
  },
  {
    "id": 313,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Fungsi Bagian Otak Manusia",
    "difficulty": "Mudah",
    "text": "Ketika seorang pesenam berjalan menjaga keseimbangan tubuh di atas balok titian sempit tanpa terjatuh, koordinasi gerakan otot halus dan keseimbangan posisi tubuhnya terutama dikendalikan oleh pusat saraf yang disebut ....",
    "options": {
      "A": "Otak kecil (serebelum) sebagai pusat keseimbangan tubuh",
      "B": "Otak besar (serebrum) sebagai pusat ingatan hafalan",
      "C": "Sumsum lanjutan (medula oblongata) pengatur gerak sadar",
      "D": "Kelenjar hipofisis yang memacu pertumbuhan tulang kaki"
    },
    "correctAnswer": "A",
    "explanation": "Otak kecil (serebelum) berfungsi mengoordinasikan gerakan otot secara halus, menjaga postur, dan mempertahankan keseimbangan tubuh, sedangkan medula oblongata mengatur detak jantung dan pernapasan."
  },
  {
    "id": 314,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Lintasan Gerak Refleks",
    "difficulty": "Sedang",
    "text": "Saat tidak sengaja menyentuh tutup panci panas di dapur, tangan Edo langsung tertarik menjauh sebelum ia sempat memikirkan rasa sakitnya secara sadar. Urutan jalur impuls gerak refleks yang benar dari awal rangsangan adalah ....",
    "options": {
      "A": "Reseptor kulit -> saraf motorik -> otak besar -> saraf sensorik -> otot",
      "B": "Reseptor kulit -> saraf sensorik -> sumsum tulang belakang -> saraf motorik -> otot",
      "C": "Otak besar -> saraf sensorik -> sumsum lanjutan -> saraf motorik -> kulit",
      "D": "Reseptor kulit -> sumsum tulang belakang -> otak kecil -> saraf sensorik -> otot"
    },
    "correctAnswer": "B",
    "explanation": "Gerak refleks adalah respon cepat pelindung tubuh yang memotong jalur kesadaran otak dengan langsung melewati saraf penghubung di sumsum tulang belakang menuju saraf motorik dan otot efektor."
  },
  {
    "id": 315,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Kelainan Indra & Hormon",
    "difficulty": "Sedang",
    "text": "Perhatikan tabel hasil pemeriksaan siswa di UKS SMP Sidoarjo berikut! Pasangan nama kelainan atau fungsi hormon yang tepat untuk melengkapi baris nomor 1 dan nomor 3 secara berturut-turut adalah ....",
    "table": {
      "title": "Catatan Pemeriksaan Indra Penglihatan dan Sistem Hormon",
      "headers": ["No", "Ciri Keluhan atau Kondisi Tubuh", "Nama Gangguan / Hormon Terkait"],
      "rows": [
        ["1", "Tidak dapat melihat tulisan papan tulis dari jauh; bayangan jatuh di depan retina", "( ... ) - dibantu kacamata lensa cekung"],
        ["2", "Pankreas gagal mengatur kelebihan kadar glukosa darah", "Defisiensi hormon Insulin (Diabetes melitus)"],
        ["3", "Detak jantung mendadak berdebar cepat saat menghadapi situasi berbahaya", "Peningkatan sekresi hormon ( ... )"]
      ]
    },
    "options": {
      "A": "Hipermetropi dan hormon tiroksin",
      "B": "Presbiopi dan hormon estrogen",
      "C": "Miopi dan hormon adrenalin",
      "D": "Astigmatisma dan hormon oksitosin"
    },
    "correctAnswer": "C",
    "explanation": "Miopi (rabun jauh) terjadi ketika bayangan jatuh di depan retina sehingga dikoreksi dengan lensa cekung (-), sedangkan hormon adrenalin memacu detak jantung dan kewaspadaan saat kondisi tegang."
  },
  {
    "id": 316,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Organ Reproduksi Pria",
    "difficulty": "Sedang",
    "text": "Di dalam sistem reproduksi pria, sel sperma dan hormon testosteron diproduksi oleh testis, namun sel sperma belum mampu bergerak aktif dan membuahi sebelum disimpan serta mengalami proses pematangan sementara di dalam saluran ....",
    "options": {
      "A": "Uretra yang juga menyalurkan urine keluar",
      "B": "Kelenjar prostat penghasil cairan bersifat basa",
      "C": "Vesikula seminalis penyimpan cadangan gula fruktosa",
      "D": "Epididimis sebagai tempat penyimpanan pematangan sperma"
    },
    "correctAnswer": "D",
    "explanation": "Setelah diproduksi dalam tubulus seminiferus testis, sel sperma dialirkan menuju epididimis untuk dimatangkan hingga memiliki kemampuan bergerak aktif sebelum melewati vas deferens."
  },
  {
    "id": 317,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Organ Reproduksi Wanita & Fertilisasi",
    "difficulty": "Mudah",
    "text": "Setelah sel telur matang dilepaskan dari ovarium, peristiwa bertemunya inti sel sperma dengan inti sel telur (fertilisasi) yang membentuk zigot secara normal berlangsung di dalam saluran bernama ....",
    "options": {
      "A": "Tuba fallopi atau oviduk",
      "B": "Dinding endometrium pada rahim",
      "C": "Serviks di bagian leher rahim",
      "D": "Kelenjar ovarium sebelah kiri"
    },
    "correctAnswer": "A",
    "explanation": "Fertilisasi terjadi di tuba fallopi (oviduk), kemudian zigot mengalami pembelahan sambil bergerak menuju uterus (rahim) untuk tertanam dan berkembang menjadi janin."
  },
  {
    "id": 318,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Siklus Menstruasi & Penyakit Reproduksi",
    "difficulty": "Sedang",
    "text": "Pada siklus menstruasi normal 28 hari, pelepasan sel telur matang dari ovarium (ovulasi) terjadi sekitar hari ke-14 akibat lonjakan hormon LH, lalu dinding rahim menebal guna persiapan kehamilan. Sementara itu, infeksi menular yang menyerang sistem kekebalan tubuh manusia disebabkan oleh ....",
    "options": {
      "A": "Bakteri Neisseria gonorrhoeae yang menyebabkan keputihan bernanah",
      "B": "Virus HIV yang merusak sel darah putih limfosit T",
      "C": "Bakteri Treponema pallidum penyebab luka borok penyakit sifilis",
      "D": "Jamur Candida albicans yang tumbuh pada area lembap"
    },
    "correctAnswer": "B",
    "explanation": "HIV (Human Immunodeficiency Virus) menyerang sistem imun (sel T-helper) sehingga penderita rentan terhadap infeksi penyerta (AIDS); sementara gonore dan sifilis disebabkan oleh bakteri."
  },
  {
    "id": 319,
    "subjectId": "ipa",
    "bab": "Bab 2 · Sistem Koordinasi, Reproduksi, dan Homeostasis",
    "topic": "Homeostasis Osmoregulasi Ginjal",
    "difficulty": "HOTS",
    "text": "Berdasarkan tabel hasil pengamatan homeostasis pengeluaran urine oleh ginjal di bawah ini, alasan biologis yang paling tepat menjelaskan kondisi urine Relawan B pada hari panas tanpa minum air yang cukup adalah ....",
    "table": {
      "title": "Perbandingan Pengaturan Cairan Tubuh (Osmoregulasi) Selama 4 Jam",
      "headers": ["Subjek", "Asupan Air & Aktivitas", "Volume Urine", "Warna & Kepekatan Urine"],
      "rows": [
        ["Relawan A", "Minum 1.200 mL air, duduk di ruang ber-AC", "680 mL", "Jernih pucat, sangat encer"],
        ["Relawan B", "Minum 150 mL air, lari di lapangan siang hari", "95 mL", "Kuning tua pekat"]
      ]
    },
    "options": {
      "A": "Kelenjar keringat berhenti bekerja agar air seluruhnya masuk ginjal",
      "B": "Hipotalamus menurunkan hormon ADH sehingga penyaringan air dibuang bebas",
      "C": "Hipotalamus memicu hormon ADH agar ginjal menyerap air kembali",
      "D": "Ginjal menghentikan seluruh penyaringan darah selama tubuh sedang berkeringat"
    },
    "correctAnswer": "C",
    "explanation": "Saat tubuh kekurangan cairan akibat berkeringat, hipotalamus meningkatkan sekresi hormon ADH (antidiuretik) yang memerintahkan tubulus ginjal menyerap kembali lebih banyak air sehingga urine sedikit dan pekat."
  },
  {
    "id": 320,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Tekanan Udara & Ketinggian Tempat",
    "difficulty": "Sedang",
    "text": "Sekelompok siswa SMP Sidoarjo melakukan pendakian edukatif ke kawasan pegunungan di Jawa Timur dengan membawa barometer raksa. Jika tekanan udara di permukaan laut adalah 76 cmHg dan di suatu pos pendakian barometer terbaca 70 cmHg, maka perkiraan ketinggian pos tersebut di atas permukaan laut adalah ....",
    "options": {
      "A": "Ketinggian sekitar 400 meter dpl",
      "B": "Ketinggian sekitar 500 meter dpl",
      "C": "Ketinggian sekitar 700 meter dpl",
      "D": "Ketinggian sekitar 600 meter dpl"
    },
    "correctAnswer": "D",
    "explanation": "Setiap naik 100 meter, tekanan udara turun 1 cmHg. Rumus ketinggian h = (76 - P) x 100 m = (76 - 70) x 100 m = 6 x 100 m = 600 meter di atas permukaan laut."
  },
  {
    "id": 321,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Perhitungan Tekanan Zat Padat",
    "difficulty": "Sedang",
    "text": "Sebuah peti kayu berisi peralatan laboratorium bermassa 60 kg (g = 10 m/s², sehingga gaya beratnya 600 N) diletakkan di atas lantai ubin dengan luas bidang alas kontak sebesar 0,15 m². Besar tekanan yang dikerjakan peti tersebut terhadap lantai adalah ....",
    "options": {
      "A": "4.000 Pa",
      "B": "900 Pa",
      "C": "400 Pa",
      "D": "90 Pa"
    },
    "correctAnswer": "A",
    "explanation": "Tekanan zat padat dihitung dengan rumus P = F / A = 600 N / 0,15 m² = 4.000 N/m² atau 4.000 Pa."
  },
  {
    "id": 322,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Perhitungan Tekanan Hidrostatis",
    "difficulty": "Sedang",
    "text": "Seekor ikan bandeng berenang tenang pada kedalaman 4 meter dari permukaan air di sebuah kolam budidaya air tawar (massa jenis air 1.000 kg/m³ dan percepatan gravitasi 10 m/s²). Besar tekanan hidrostatis yang dialami ikan tersebut adalah ....",
    "options": {
      "A": "4.000 Pa",
      "B": "40.000 Pa",
      "C": "2.500 Pa",
      "D": "250 Pa"
    },
    "correctAnswer": "B",
    "explanation": "Tekanan hidrostatis P_h = ρ × g × h = 1.000 kg/m³ × 10 m/s² × 4 m = 40.000 Pa."
  },
  {
    "id": 323,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Aplikasi Tekanan Hidrostatis",
    "difficulty": "Mudah",
    "text": "Bagian dinding bawah konstruksi bendungan penahan air selalu dibangun jauh lebih tebal dan kokoh dibandingkan bagian dinding atasnya. Rancangan teknik sipil tersebut bertujuan utama untuk ....",
    "options": {
      "A": "Menghemat pemakaian semen pada bagian atas dekat permukaan sungai",
      "B": "Menurunkan massa jenis air sungai agar bendungan tidak meluap",
      "C": "Menahan tekanan hidrostatis air yang paling besar di dasar",
      "D": "Mempercepat aliran penguapan air permukaan saat musim hujan deras"
    },
    "correctAnswer": "C",
    "explanation": "Karena tekanan hidrostatis P_h = ρ × g × h berbanding lurus dengan kedalaman h dari permukaan air, tekanan air pada bagian dasar bendungan adalah yang paling besar."
  },
  {
    "id": 324,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Perhitungan Hukum Pascal Dongkrak Hidrolik",
    "difficulty": "HOTS",
    "text": "Sebuah dongkrak hidrolik di bengkel mobil Sidoarjo memiliki penampang pengisap kecil seluas 20 cm² dan penampang pengisap besar seluas 1.000 cm². Jika mobil yang akan diangkat memiliki berat total 15.000 N, gaya tekan minimal yang harus diberikan pada pengisap kecil adalah ....",
    "options": {
      "A": "750 N",
      "B": "150 N",
      "C": "3.000 N",
      "D": "300 N"
    },
    "correctAnswer": "D",
    "explanation": "Menurut Hukum Pascal, F1 / A1 = F2 / A2 -> F1 = (20 cm² / 1.000 cm²) × 15.000 N = 0,02 × 15.000 N = 300 N."
  },
  {
    "id": 325,
    "subjectId": "ipa",
    "bab": "Bab 3 · Tekanan Zat dan Aplikasinya",
    "topic": "Hukum Archimedes & Massa Jenis",
    "difficulty": "HOTS",
    "text": "Empat benda padat bervolume sama dimasukkan ke dalam tangki berisi air murni (massa jenis air = 1.000 kg/m³) seperti terlihat pada tabel hasil pengukuran berikut. Kombinasi posisi keempat benda tersebut di dalam tangki air yang benar adalah ....",
    "table": {
      "title": "Data Massa Jenis Empat Benda Uji dalam Air (1.000 kg/m³)",
      "headers": ["Nama Benda", "Bahan Pembuat", "Massa Jenis Benda (kg/m³)"],
      "rows": [
        ["Benda P", "Kayu jati kering", "800"],
        ["Benda Q", "Plastik khusus", "1.000"],
        ["Benda R", "Batu kali padat", "2.700"],
        ["Benda S", "Es batu murni", "920"]
      ]
    },
    "options": {
      "A": "P dan S terapung, Q melayang, sedangkan R tenggelam",
      "B": "P terapung, Q dan S melayang, sedangkan R tenggelam",
      "C": "P dan Q melayang, R tenggelam, sedangkan S terapung",
      "D": "Q dan R tenggelam, P terapung, sedangkan S melayang"
    },
    "correctAnswer": "A",
    "explanation": "Benda P (800) dan S (920) memiliki massa jenis lebih kecil daripada air (1.000) sehingga terapung; Q sama dengan air (1.000) sehingga melayang; sedangkan R lebih besar (2.700) sehingga tenggelam."
  },
  {
    "id": 326,
    "subjectId": "ipa",
    "bab": "Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif",
    "topic": "Hukum Ohm & Arus Listrik",
    "difficulty": "Sedang",
    "text": "Dalam percobaan rangkaian listrik di laboratorium IPA, sebuah hambatan lampu sebesar 24 ohm dihubungkan langsung pada sumber baterai dengan beda potensial tegangan 12 volt. Besar kuat arus listrik yang mengalir melalui lampu sesuai Hukum Ohm adalah ....",
    "options": {
      "A": "Kuat arus sebesar 2,0 A",
      "B": "Kuat arus sebesar 0,5 A",
      "C": "Kuat arus sebesar 1,5 A",
      "D": "Kuat arus sebesar 3,0 A"
    },
    "correctAnswer": "B",
    "explanation": "Menurut Hukum Ohm, V = I x R sehingga I = V / R = 12 volt / 24 ohm = 0,5 ampere."
  },
  {
    "id": 327,
    "subjectId": "ipa",
    "bab": "Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif",
    "topic": "Rangkaian Listrik Seri vs Paralel",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel perbandingan karakteristik rangkaian listrik Seri dan Paralel di bawah ini! Alasan utama instalasi penerangan lampu di rumah tinggal dan sekolah selalu dipasang secara paralel adalah ....",
    "table": {
      "title": "Perbandingan Karakteristik Rangkaian Seri vs Paralel",
      "headers": ["Aspek Pembanding", "Rangkaian Seri", "Rangkaian Paralel"],
      "rows": [
        ["Jalur Aliran Arus", "Satu jalur tunggal berurutan", "Memiliki cabang lebih dari satu"],
        ["Besar Arus & Tegangan", "Arus I sama; Tegangan V terbagi", "Tegangan V sama; Arus I terbagi"],
        ["Hambatan Pengganti", "R_s = R1 + R2 (makin besar)", "1/R_p = 1/R1 + 1/R2 (makin kecil)"],
        ["Jika 1 Lampu Putus", "Semua lampu lainnya ikut padam", "Lampu cabang lain tetap menyala"]
      ]
    },
    "options": {
      "A": "Hambatan total rangkaian menjadi sangat besar sehingga hemat baterai",
      "B": "Seluruh lampu di rumah otomatis padam serempak saat satu putus",
      "C": "Tegangan tiap cabang sama dan lampu lain tetap menyala normal",
      "D": "Kabel yang digunakan jauh lebih sedikit tanpa percabangan sakelar"
    },
    "correctAnswer": "C",
    "explanation": "Pada rangkaian paralel, setiap cabang menerima tegangan penuh yang sama dari sumber (220 V) dan dapat dinyalakan atau dipadamkan secara mandiri tanpa mematikan lampu ruangan lain."
  },
  {
    "id": 328,
    "subjectId": "ipa",
    "bab": "Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif",
    "topic": "Daya, Energi, & Biaya Rekening Listrik",
    "difficulty": "HOTS",
    "text": "Rumah keluarga Pak Budi di Sidoarjo menggunakan 4 buah lampu LED masing-masing berdaya 25 watt serta 1 unit televisi berdaya 100 watt yang seluruhnya menyala rata-rata 5 jam setiap hari. Jika tarif dasar listrik sebesar Rp1.500,00 per kWh, biaya rekening listrik peralatan tersebut selama 30 hari adalah ....",
    "options": {
      "A": "Biaya tagihan Rp30.000,00 per bulan",
      "B": "Biaya tagihan Rp60.000,00 per bulan",
      "C": "Biaya tagihan Rp75.000,00 per bulan",
      "D": "Biaya tagihan Rp45.000,00 per bulan"
    },
    "correctAnswer": "D",
    "explanation": "Daya total = (4 x 25 W) + 100 W = 200 W. Energi harian = 200 W x 5 jam = 1.000 Wh = 1 kWh. Energi 30 hari = 30 x 1 kWh = 30 kWh. Biaya = 30 kWh x Rp1.500 = Rp45.000,00."
  },
  {
    "id": 329,
    "subjectId": "ipa",
    "bab": "Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif",
    "topic": "Induksi Elektromagnetik & Transformator",
    "difficulty": "HOTS",
    "text": "Adaptor pengisi daya (charger) laptop menggunakan transformator step-down untuk menurunkan tegangan listrik rumah. Jika kumparan primer memiliki 1.200 lilitan pada tegangan 220 volt dan kumparan sekunder memiliki 300 lilitan, besar tegangan keluaran sekunder adalah ....",
    "options": {
      "A": "Tegangan keluaran sebesar 55 volt",
      "B": "Tegangan keluaran sebesar 110 volt",
      "C": "Tegangan keluaran sebesar 440 volt",
      "D": "Tegangan keluaran sebesar 880 volt"
    },
    "correctAnswer": "A",
    "explanation": "Berdasarkan persamaan transformator ideal Vp / Vs = Np / Ns, diperoleh Vs = (Ns / Np) x Vp = (300 / 1.200) x 220 volt = 1/4 x 220 = 55 volt."
  },
  {
    "id": 330,
    "subjectId": "ipa",
    "bab": "Bab 4 · Listrik, Magnet, dan Sumber Energi Alternatif",
    "topic": "Sumber Energi Alternatif Ramah Lingkungan",
    "difficulty": "Mudah",
    "text": "Untuk mengurangi ketergantungan pada pembangkit listrik berbahan bakar fosil batu bara yang menghasilkan emisi gas karbon tinggi, sekolah di pesisir Sidoarjo memasang panel sel fotovoltaik di atap gedung. Sumber energi terbarukan yang dimanfaatkan teknologi tersebut adalah ....",
    "options": {
      "A": "Energi panas bumi dari kawah gunung berapi",
      "B": "Energi cahaya matahari menjadi listrik langsung",
      "C": "Energi nuklir dari pemecahan inti atom uranium",
      "D": "Energi gas alam dari tambang lepas pantai"
    },
    "correctAnswer": "B",
    "explanation": "Panel surya (sel fotovoltaik / PLTS) mengubah energi cahaya matahari secara langsung menjadi energi listrik ramah lingkungan."
  },
  {
    "id": 331,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Menggambar Perspektif Titik Lenyap",
    "difficulty": "Mudah",
    "text": "Dalam pelajaran Unit 1 Seni Rupa Kelas IX, siswa menggambar suasana lorong koridor sekolah atau rel kereta api yang tampak menyempit jauh di bagian tengah garis cakrawala. Teknik menggambar konstruksi ruang tiga dimensi yang tepat digunakan adalah ....",
    "options": {
      "A": "Perspektif satu titik lenyap sejajar pandangan mata",
      "B": "Perspektif tiga titik lenyap dari sudut udara tinggi",
      "C": "Gambar siluet datar tanpa garis horizon mendatar",
      "D": "Dekorasi mozaik geometris tanpa perbandingan ukuran ruang"
    },
    "correctAnswer": "A",
    "explanation": "Perspektif satu titik lenyap digunakan ketika bidang depan objek sejajar dengan bidang pandang pengamat, sehingga seluruh garis kedalaman mengarah memusat ke satu titik hilang di garis horizon."
  },
  {
    "id": 332,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Pencahayaan & Kesan Volume Benda",
    "difficulty": "Sedang",
    "text": "Agar sketsa kendi tanah liat dan kotak kubus pada kertas gambar tampak memiliki volume tiga dimensi serta tidak terlihat datar, siswa menambahkan gradasi arsiran gelap-terang dan bayangan jatuh. Unsur penting yang harus ditentukan pertama kali sebelum mengarsir adalah ....",
    "options": {
      "A": "Harga bingkai kayu yang cocok untuk ruang pameran",
      "B": "Arah datangnya sumber cahaya menuju permukaan objek",
      "C": "Jumlah pengunjung pameran saat hari pembukaan sekolah",
      "D": "Berat jenis pensil warna tanpa memperhatikan arah sinar"
    },
    "correctAnswer": "B",
    "explanation": "Menentukan arah datangnya cahaya menjadi patokan utama menetapkan sisi mana yang paling terang (highlight), sisi gelap, dan letak bayangan jatuh di permukaan bidang."
  },
  {
    "id": 333,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Prinsip Desain Poster Kampanye",
    "difficulty": "Sedang",
    "text": "Sebuah kelompok siswa membuat poster kampanye kebersihan sungai di Sidoarjo, tetapi pesan utamanya sulit terbaca dari jarak dua meter karena semua huruf berukuran sama kecil dan latar terlalu ramai. Prinsip desain poster yang harus diperbaiki kelompok tersebut adalah ....",
    "options": {
      "A": "Mengganti kertas gambar menjadi ukuran lebih kecil",
      "B": "Menambahkan lebih banyak paragraf cerita di sudut bawah",
      "C": "Menerapkan penekanan focal point dan hierarki tipografi kontras",
      "D": "Menghapus judul utama agar pembaca bebas menafsirkan gambar"
    },
    "correctAnswer": "C",
    "explanation": "Poster efektif membutuhkan penekanan (focal point) serta hierarki ukuran huruf (judul besar kontras, subjudul, dan informasi ringkas) agar pesan cepat ditangkap pembaca dalam hitungan detik."
  },
  {
    "id": 334,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Teknik Seni Grafis (Cetak Tinggi & Saring)",
    "difficulty": "Mudah",
    "text": "Dalam berkarya seni grafis dua dimensi untuk menggandakan gambar secara berulang, siswa kelas IX mencetak kaos bertuliskan tema pameran memakai kain kasa (screen) berpori dan rakel karet, sementara kelompok lain membuat stempel cukil kayu berpermukaan menonjol. Kedua teknik cetak tersebut secara berurutan adalah ....",
    "options": {
      "A": "Cetak dalam (intaglio) dan cetak datar (litografi)",
      "B": "Cetak datar (litografi) dan cetak dalam (etsa)",
      "C": "Cetak tinggi (relief) dan cetak datar (stempel)",
      "D": "Cetak saring (sablon) dan cetak tinggi (relief)"
    },
    "correctAnswer": "D",
    "explanation": "Sablon menggunakan screen kasa dan rakel disebut cetak saring (serigrafi), sedangkan cukil kayu di mana bagian menonjol mengantarkan tinta disebut cetak tinggi."
  },
  {
    "id": 335,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Aliran-Aliran Seni Lukis",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel pengamatan empat karya lukisan pada kegiatan apresiasi seni kelas IX di bawah ini! Berdasarkan ciri visualnya, pasangan lukisan yang menganut aliran Kubisme dan Ekspresionisme secara berurutan ditunjukkan oleh kode karya ....",
    "table": {
      "title": "Karakteristik Visual Karya Lukisan Pameran Sekolah",
      "headers": ["Kode", "Gaya Penggambaran Objek pada Kanvas", "Ciri Warna & Sapuan Kuas"],
      "rows": [
        ["L1", "Pemandangan sawah persis memotret alam sangat indah", "Halus, proporsional, warna alami lembut"],
        ["L2", "Wajah manusia disusun dari bidang kubus, segitiga, dan silinder", "Tegas, terfragmentasi dalam sudut geometris"],
        ["L3", "Pohon berputar liar meluapkan kegelisahan batin pelukis", "Sapuan kuas ekspresif tebal, warna kontras emosi"],
        ["L4", "Hanya berupa garis bebas dan cipratan warna tanpa bentuk benda", "Non-figuratif, murni susunan garis dan bidang"]
      ]
    },
    "options": {
      "A": "L1 (Naturalisme) dan L4 (Abstrak)",
      "B": "L2 (Kubisme) dan L3 (Ekspresionisme)",
      "C": "L3 (Realisme) dan L2 (Impresionisme)",
      "D": "L2 (Romantisme) dan L1 (Kubisme)"
    },
    "correctAnswer": "B",
    "explanation": "Aliran Kubisme menyederhanakan/memecah objek menjadi bidang geometris seperti kubus dan silinder (L2), sedangkan Ekspresionisme mengutamakan luapan perasaan batin secara spontan dan ekspresif (L3)."
  },
  {
    "id": 336,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Teknik Berkarya Seni Lukis",
    "difficulty": "Mudah",
    "text": "Seorang pelukis menggunakan media cat air di atas kertas khusus dengan sapuan tipis berulang sehingga warna dasar kertas masih sedikit membayang transparan. Teknik melukis yang digunakan pada karya tersebut dikenal sebagai teknik ....",
    "options": {
      "A": "Aquarel karena memakai sapuan cat transparan tipis",
      "B": "Plakat karena menumpuk cat tebal menutup seluruh permukaan",
      "C": "Pointilis karena membentuk objek dari susunan titik warna",
      "D": "Spray karena menyemprotkan cat menggunakan alat khusus"
    },
    "correctAnswer": "A",
    "explanation": "Teknik aquarel memanfaatkan cat air atau cat berpelarut air dengan sapuan tipis bersifat transparan sehingga efek gradasi ringan terbentuk alami."
  },
  {
    "id": 337,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Teknik Pembuatan Patung 3 Dimensi",
    "difficulty": "Sedang",
    "text": "Berdasarkan tabel daftar bahan dan alat berkarya seni patung tiga dimensi berikut, teknik yang paling sesuai diterapkan untuk membuat patung menggunakan bahan kayu jati keras serta bahan logam perunggu cair berturut-turut adalah ....",
    "table": {
      "title": "Identifikasi Bahan, Alat, dan Teknik Seni Patung",
      "headers": ["Bahan Patung", "Sifat Fisik Bahan", "Alat Utama yang Dipakai"],
      "rows": [
        ["Tanah liat / Plastisin", "Lunak dan mudah dibentuk", "Sudip kayu / kawat butsir"],
        ["Kayu jati / Batu andesit", "Keras dan padat", "Tatah / pahat dan palu"],
        ["Logam perunggu / Gips", "Dicairkan lalu didinginkan", "Cetakan negatif (mold)"],
        ["Besi bekas / Karton tebal", "Potongan terpisah yang digabung", "Lem kuat / las rakit"]
      ]
    },
    "options": {
      "A": "Teknik cetak cor untuk kayu dan pahat untuk logam",
      "B": "Teknik butsir untuk kayu dan merakit untuk logam cair",
      "C": "Teknik pahat untuk kayu jati dan teknik cor untuk perunggu",
      "D": "Teknik pilin untuk kayu jati dan butsir untuk perunggu"
    },
    "correctAnswer": "C",
    "explanation": "Bahan keras seperti batu dan kayu dibentuk dengan mengurangi bagian bahan menggunakan pahat (teknik pahat), sedangkan perunggu cair dituangkan ke dalam cetakan menggunakan teknik cor/cetak."
  },
  {
    "id": 338,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Fungsi Jurnal Visual (Visual Journal)",
    "difficulty": "Sedang",
    "text": "Dalam Kurikulum Merdeka Buku Seni Rupa Kelas IX Unit 3, setiap siswa dianjurkan memiliki buku Jurnal Visual (Visual Journal). Manfaat utama jurnal visual selama proses penciptaan karya seni rupa adalah ....",
    "options": {
      "A": "Menjadi tiket masuk wajib bagi pengunjung pameran akhir tahun",
      "B": "Menggantikan seluruh karya lukisan dan patung yang akan dipamerkan",
      "C": "Mencatat daftar nilai rapor harian yang dikumpulkan oleh guru",
      "D": "Mendokumentasikan sketsa ide, kliping referensi, dan refleksi proses"
    },
    "correctAnswer": "D",
    "explanation": "Jurnal visual berfungsi sebagai buku rekam proses kreatif tempat siswa menuliskan gagasan, menggambar sketsa eksperimen, menempel kliping inspirasi, dan merefleksikan perkembangan karyanya."
  },
  {
    "id": 339,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Visible Thinking Routines (See-Think-Wonder)",
    "difficulty": "Sedang",
    "text": "Guru mengajak siswa mengamati sebuah karya instalasi sampah plastik di halaman sekolah menggunakan metode See, Think, Wonder. Pertanyaan siswa: \"Mengapa seniman memilih membungkus botol plastik menjadi bentuk ikan besar, apakah sebagai sindiran pencemaran laut?\" mencerminkan tahapan ....",
    "options": {
      "A": "Think dan Wonder karena menafsirkan makna dan bertanya lanjut",
      "B": "See karena sekadar menyebutkan warna dan jumlah botol",
      "C": "Pelaksanaan pameran karena sudah memajang karya di ruang",
      "D": "Teknik cetak tinggi karena membentuk cetakan relief"
    },
    "correctAnswer": "A",
    "explanation": "Tahap See berfokus pada apa yang terlihat nyata secara fisik, Think menafsirkan ide/maksud di balik karya, dan Wonder memunculkan pertanyaan rasa ingin tahu lebih dalam."
  },
  {
    "id": 340,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Tangga Umpan Balik (Ladder of Feedback)",
    "difficulty": "HOTS",
    "text": "Agar kritik dan masukan antarteman tetap santun sekaligus membangun mutu karya seni, Buku Panduan Seni Rupa Kelas IX menggunakan kerangka Tangga Umpan Balik (Ladder of Feedback). Berdasarkan tabel di bawah, langkah kedua setelah tahap Klarifikasi adalah ....",
    "table": {
      "title": "Urutan Langkah Tangga Umpan Balik Apresiasi Karya",
      "headers": ["Tahap", "Fokus Utama saat Berdiskusi dengan Pembuat Karya"],
      "rows": [
        ["Langkah 1", "Klarifikasi: mengajukan pertanyaan untuk memahami maksud bagian karya yang belum jelas"],
        ["Langkah 2", "( ... )"],
        ["Langkah 3", "Perhatian: menyampaikan bagian yang kurang selaras dengan bahasa santun"],
        ["Langkah 4", "Saran: mengusulkan ide konkret untuk menyempurnakan karya selanjutnya"]
      ]
    },
    "options": {
      "A": "Mengkritik keras kelemahan teknis warna sejak menit awal",
      "B": "Menyampaikan apresiasi positif atas kelebihan dan kekuatan karya",
      "C": "Langsung memberi nilai angka lulus atau tidak lulus",
      "D": "Mengubah gambar teman memakai kuas tanpa persetujuan pembuat"
    },
    "correctAnswer": "B",
    "explanation": "Urutan Tangga Umpan Balik yang benar adalah: (1) Klarifikasi, (2) Penilaian/Apresiasi positif atas kekuatan karya, (3) Perhatian/kekhawatiran konstruktif, dan (4) Saran perbaikan."
  },
  {
    "id": 341,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Tahapan Kritik Karya Seni",
    "difficulty": "Sedang",
    "text": "Ketika menulis ulasan kritik seni secara lengkap dan objektif terhadap lukisan pameran sekolah, pengulas terlebih dahulu mendeskripsikan wujud objek yang tampak sebelum menganalisis tata letak unsur rupanya. Tahap lanjutan setelah analisis formal yang membahas pesan dan makna karya adalah ....",
    "options": {
      "A": "Tahap sketsa awal di atas kertas gambar polos",
      "B": "Tahap kurasi pengumpulan seluruh karya dari gudang penyimpanan",
      "C": "Tahap interpretasi untuk menafsirkan makna dan gagasan seniman",
      "D": "Tahap penyusunan proposal dana konsumsi pembukaan pameran"
    },
    "correctAnswer": "C",
    "explanation": "Empat tahapan kritik seni rupa secara berurutan adalah: (1) Deskripsi, (2) Analisis formal, (3) Interpretasi makna/pesan karya, dan (4) Evaluasi atau penilaian mutu."
  },
  {
    "id": 342,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Perencanaan Pameran Seni Rupa",
    "difficulty": "Mudah",
    "text": "Panitia OSIS di sebuah SMP negeri di Sidoarjo berencana mengadakan pameran seni rupa akhir semester di aula. Kegiatan menyeleksi dan mengelompokkan karya siswa terbaik agar selaras dengan tema pameran sebelum dipajang disebut tahap ....",
    "options": {
      "A": "Publikasi brosur undangan untuk orang tua",
      "B": "Pembubaran panitia sekaligus laporan keuangan akhir",
      "C": "Dokumentasi foto setelah acara resmi berakhir",
      "D": "Kurasi atau seleksi karya sebelum penataan display"
    },
    "correctAnswer": "D",
    "explanation": "Kurasi karya adalah proses memilih, meninjau mutu, serta mengelompokkan karya seni berdasarkan tema agar tampilan pameran rapi, terarah, dan komunikatif."
  },
  {
    "id": 343,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Klasifikasi Jenis Pameran Seni Rupa",
    "difficulty": "Sedang",
    "text": "Panitia pameran kelas IX hanya memajang karya seni lukis dari seluruh 32 siswa di dalam gedung aula sekolah tanpa menyertakan karya patung atau kriya. Berdasarkan tabel klasifikasi pameran berikut, penyelenggaraan acara tersebut termasuk kategori ....",
    "table": {
      "title": "Klasifikasi Pameran Seni Rupa Berdasarkan Aspek Penyelenggaraan",
      "headers": ["Aspek Peninjauan", "Jenis A", "Jenis B"],
      "rows": [
        ["Jumlah Seniman", "Tunggal (1 seniman)", "Kelompok (>1 seniman)"],
        ["Ragam Jenis Karya", "Homogen (1 jenis karya)", "Heterogen (beragam jenis karya)"],
        ["Lokasi Pameran", "Indoor (dalam ruangan)", "Outdoor (ruang terbuka)"]
      ]
    },
    "options": {
      "A": "Pameran kelompok, homogen, dan indoor",
      "B": "Pameran tunggal, heterogen, dan indoor",
      "C": "Pameran kelompok, heterogen, dan outdoor",
      "D": "Pameran tunggal, homogen, dan outdoor"
    },
    "correctAnswer": "A",
    "explanation": "Peserta terdiri dari 32 siswa (kelompok), hanya menampilkan satu jenis karya yaitu lukisan (homogen), dan bertempat di dalam aula sekolah (indoor)."
  },
  {
    "id": 344,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Teori Warna Primer & Sekunder",
    "difficulty": "Mudah",
    "text": "Ketika melukis pemandangan alam dengan cat akrilik, seorang siswa kehabisan stok cat warna sekunder hijau dan jingga. Agar tetap dapat mewarnai dedaunan serta matahari senja menggunakan tiga warna primer murni, pasangan warna yang harus dicampur siswa tersebut secara berurutan adalah ....",
    "options": {
      "A": "Merah dicampur biru, dan kuning dicampur biru",
      "B": "Biru dicampur kuning, dan merah dicampur kuning",
      "C": "Hitam dicampur putih, dan hijau dicampur ungu",
      "D": "Ungu dicampur kuning, dan jingga dicampur merah"
    },
    "correctAnswer": "B",
    "explanation": "Tiga warna primer murni adalah Merah, Kuning, Biru. Campuran Biru + Kuning menghasilkan warna sekunder Hijau, sedangkan Merah + Kuning menghasilkan warna sekunder Jingga."
  },
  {
    "id": 345,
    "subjectId": "seni",
    "bab": "Bagian 1 · Seni Rupa",
    "topic": "Solusi Masalah Tata Ruang Pameran",
    "difficulty": "HOTS",
    "text": "Saat simulasi penataan pameran di aula sekolah, panitia menemukan pengunjung saling berdesakan di pintu masuk dan sulit melihat karya kecil yang diletakkan terlalu rendah. Solusi tata letak pameran yang paling efektif dilakukan sebelum pembukaan adalah ....",
    "options": {
      "A": "Menumpuk semua lukisan bertingkat rapat di dekat pintu keluar",
      "B": "Mematikan lampu utama ruangan agar terlihat lebih gelap dramatis",
      "C": "Mengatur alur sirkulasi satu arah dan ketinggian sejajar mata",
      "D": "Melarang pengunjung membawa catatan ulasan atau buku apresiasi"
    },
    "correctAnswer": "C",
    "explanation": "Penataan display profesional mengatur jalur sirkulasi pengunjung satu arah agar tidak macet, menempatkan pusat karya setinggi pandangan mata rata-rata, dan memberi jarak aman antar-karya."
  },
  {
    "id": 346,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Teknik Pernapasan Diafragma Vokal",
    "difficulty": "Mudah",
    "text": "Guru seni musik melatih siswa bernyanyi menggunakan teknik pernapasan diafragma dibandingkan pernapasan dada maupun bahu. Alasan teknik pernapasan diafragma dinilai paling ideal untuk menghasilkan kualitas suara vokal terbaik adalah ....",
    "options": {
      "A": "Bahu terangkat tinggi sehingga membuat suara terdengar makin cepat",
      "B": "Suara dapat dinyanyikan tanpa perlu membuka mulut saat menyanyi",
      "C": "Volume napas sedikit sehingga penyanyi mudah berhenti di tengah kata",
      "D": "Kapasitas udara lebih banyak serta aliran napas terkontrol stabil"
    },
    "correctAnswer": "D",
    "explanation": "Pernapasan diafragma mengoptimalkan turunnya sekat diafragma antara rongga dada dan perut sehingga paru-paru menampung udara maksimal dan mampu menyalurkan napas secara stabil tanpa menegangkan pita suara."
  },
  {
    "id": 347,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Artikulasi, Intonasi, & Phrasering",
    "difficulty": "Sedang",
    "text": "Seorang siswa tampil bernyanyi solo dengan ketepatan tinggi-rendah nada yang sangat akurat, namun lirik lagunya terdengar kabur tidak jelas dan pemenggalan napasnya memutus arti kalimat lagu. Dua aspek teknik vokal yang perlu dilatih lebih baik oleh siswa tersebut adalah ....",
    "options": {
      "A": "Artikulasi pengucapan lirik dan phrasering pemenggalan kalimat",
      "B": "Intonasi tinggi-rendah nada dan pemilihan kostum panggung",
      "C": "Tempo permainan gitar pengiring dan jumlah anggota paduan suara",
      "D": "Tangga nada pentatonis daerah dan ukuran mikrofon suara"
    },
    "correctAnswer": "A",
    "explanation": "Kejelasan pengucapan huruf vokal dan konsonan disebut artikulasi, sedangkan pemenggalan kalimat musik dan lirik sesuai makna dan tarikan napas disebut phrasering (intonasi siswa sudah tepat)."
  },
  {
    "id": 348,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Resonansi Suara dalam Bernyanyi",
    "difficulty": "Sedang",
    "text": "Untuk memantulkan getaran pita suara sehingga terdengar nyaring, jernih, dan bulat saat menyanyikan nada-nada tinggi tanpa berteriak memaksakan tenggorokan, penyanyi mengarahkan getaran suaranya ke ruang rongga ....",
    "options": {
      "A": "Perut bagian bawah dekat otot pinggang belakang",
      "B": "Kepala bagian atas (head voice) dan rongga sinus",
      "C": "Dada bagian tengah yang khusus untuk nada paling rendah",
      "D": "Leher bagian bawah dekat tulang bahu depan"
    },
    "correctAnswer": "B",
    "explanation": "Resonansi kepala mengoptimalkan ruang gema di rongga atas wajah/kepala sehingga nada-nada tinggi terdengar jernih, ringan, dan tidak melukai pita suara."
  },
  {
    "id": 349,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Vokal Grup Kanon dan Akapela",
    "difficulty": "Sedang",
    "text": "Pada pentas perpisahan kelas IX, kelompok paduan suara menyanyikan lagu daerah dengan harmonisasi empat suara secara langsung tanpa diiringi satu pun alat musik pengiring. Format sajian vokal tanpa iringan instrumen tersebut disebut ....",
    "options": {
      "A": "Kanon karena menyanyikan melodi yang sama secara bersahut-sahutan",
      "B": "Resital solo karena hanya diiringi oleh satu piano klasik",
      "C": "Akapela karena memadukan harmonisasi vokal tanpa iringan instrumen",
      "D": "Unisono karena seluruh penyanyi membawakan satu jalur nada rata"
    },
    "correctAnswer": "C",
    "explanation": "Akapela (a cappella) adalah bernyanyi kelompok tanpa iringan alat musik, di mana peran melodi, harmoni, hingga efek ritmis dilakukan sepenuhnya oleh suara manusia."
  },
  {
    "id": 350,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Wilayah Nada Suara Manusia (Ambitus)",
    "difficulty": "Mudah",
    "text": "Setiap penyanyi memiliki batas jangkauan nada tertinggi hingga terendah (ambitus) yang berbeda sesuai jenis kelamin dan pita suaranya. Urutan wilayah suara manusia untuk jenis suara wanita tinggi dan jenis suara pria rendah berturut-turut adalah ....",
    "options": {
      "A": "Alto untuk wanita tinggi dan Tenor untuk pria rendah",
      "B": "Mezosopran untuk wanita tinggi dan Bariton untuk pria rendah",
      "C": "Tenor untuk wanita tinggi dan Sopran untuk pria rendah",
      "D": "Sopran untuk wanita tinggi dan Bas untuk pria rendah"
    },
    "correctAnswer": "D",
    "explanation": "Wilayah suara wanita dari tinggi ke rendah adalah Sopran, Mezosopran, Alto; sedangkan wilayah suara pria dari tinggi ke rendah adalah Tenor, Bariton, Bas."
  },
  {
    "id": 351,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Pengelompokan Fungsi Alat Musik Ansambel",
    "difficulty": "Sedang",
    "text": "Dalam latihan musik ansambel sekolah, siswa memainkan beberapa instrumen sesuai pembagian fungsinya pada tabel berikut. Pasangan alat musik yang berperan membawakan akor pengiring (harmonis) dan pengatur ketukan (ritmis) secara berurutan adalah ....",
    "table": {
      "title": "Pembagian Alat Musik Ansambel Kelas IX",
      "headers": ["No", "Nama Alat Musik", "Cara Memainkan", "Karakter Bunyi yang Dihasilkan"],
      "rows": [
        ["1", "Rekorder & Pianika", "Ditiup sambil menekan lubang / tuts", "Menghasilkan rangkaian nada melodi utama"],
        ["2", "Gitar Akustik", "Dipetik beberapa senar sekaligus", "Menghasilkan paduan nada akor pengiring"],
        ["3", "Tamborin & Triangle", "Digoyangkan / dipukul teratur", "Menghasilkan ketukan irama tanpa tangga nada"]
      ]
    },
    "options": {
      "A": "Gitar akustik sebagai harmonis dan tamborin sebagai ritmis",
      "B": "Rekorder sebagai harmonis dan gitar sebagai alat ritmis",
      "C": "Tamborin sebagai harmonis dan pianika sebagai alat ritmis",
      "D": "Pianika sebagai harmonis dan gitar sebagai alat melodis"
    },
    "correctAnswer": "A",
    "explanation": "Gitar dapat dibunyikan beberapa senar serempak membentuk akor (harmonis), sedangkan tamborin dan triangle tidak memiliki nada berjenjang dan bertugas menjaga irama/ketukan (ritmis)."
  },
  {
    "id": 352,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Ansambel Sejenis vs Ansambel Campuran",
    "difficulty": "Mudah",
    "text": "Sebanyak dua puluh siswa bermain bersama membawakan lagu 'Gundul-Gundul Pacul' dengan memadukan alat musik rekorder, pianika, gitar, dan kendang secara harmonis. Bentuk penyajian permainan musik bersama tersebut termasuk kategori ....",
    "options": {
      "A": "Ansambel sejenis karena semua siswa memainkan lagu yang sama",
      "B": "Ansambel campuran karena menggabungkan beragam jenis alat musik",
      "C": "Vokal grup akapela karena memadukan empat jenis suara manusia",
      "D": "Orkestra solo karena lagu berasal dari daerah Nusantara"
    },
    "correctAnswer": "B",
    "explanation": "Ansambel campuran memadukan berbagai jenis alat musik yang berbeda cara main dan fungsinya (melodis, harmonis, ritmis), sedangkan ansambel sejenis hanya memakai satu jenis instrumen saja."
  },
  {
    "id": 353,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Unsur Melodi, Ritme, & Harmoni",
    "difficulty": "Sedang",
    "text": "Saat seorang pencipta lagu menyusun rangkaian nada naik-turun secara berurutan yang enak dinyanyikan sehingga menjadi ciri khas mudah diingat pendengar dalam suatu lagu, unsur dasar musik yang ia ciptakan disebut ....",
    "options": {
      "A": "Dinamika karena mengatur volume lembut dan keras lagu",
      "B": "Ritme karena hanya menentukan lambat cepatnya suatu ketukan",
      "C": "Melodi karena merupakan rangkaian nada berurutan yang bermakna",
      "D": "Timbre karena membedakan warna bunyi antaralat musik"
    },
    "correctAnswer": "C",
    "explanation": "Melodi adalah rangkaian tinggi-rendah dan panjang-pendek nada yang tersusun berurutan membentuk kalimat lagu, sedangkan harmoni merupakan paduan keselarasan bunyi beberapa nada serempak."
  },
  {
    "id": 354,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Istilah Tempo & Dinamika Partitur",
    "difficulty": "HOTS",
    "text": "Pada partitur aransemen lagu perjuangan yang akan ditampilkan siswa di aula, tertulis tanda perintah tempo serta dinamika seperti tercantum pada tabel di bawah. Makna perubahan penyajian musik pada bagian tengah menuju puncak reffrein yang ditandai crescendo dan Allegro adalah ....",
    "table": {
      "title": "Penanda Ekspresi pada Partitur Lagu Kelas IX",
      "headers": ["Bagian Lagu", "Tanda Tempo", "Tanda Dinamika"],
      "rows": [
        ["Bait Pembuka", "Andante / Moderato", "Piano (p) -> Mezzo forte (mf)"],
        ["Puncak Reffrein", "Allegro", "Crescendo (<) menuju Forte (f)"]
      ]
    },
    "options": {
      "A": "Dimainkan sangat lambat dan makin melembut hingga hilang",
      "B": "Dimainkan cepat bersemangat sambil berangsur menjadi makin lambat",
      "C": "Dimainkan sedang beraturan dengan volume sangat pelan konstan",
      "D": "Dimainkan cepat bersemangat dengan volume yang berangsur mengeras"
    },
    "correctAnswer": "D",
    "explanation": "Tempo Allegro berarti cepat dan riang bersemangat, sedangkan tanda dinamika crescendo (<) bermakna volume suara berangsur-angsur makin keras hingga mencapai titik forte (f)."
  },
  {
    "id": 355,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Tangga Nada Pentatonis & Tanda Birama",
    "difficulty": "Sedang",
    "text": "Berbeda dengan tangga nada diatonis yang memiliki tujuh nada pokok, musik gamelan tradisional Jawa dan Bali menggunakan tangga nada pentatonis yang hanya terdiri atas lima nada utama (Pelog dan Slendro). Sementara itu, makna angka tanda birama 3/4 di awal partitur sebuah lagu waltz adalah ....",
    "options": {
      "A": "Setiap satu birama terdiri atas tiga ketukan seperempat",
      "B": "Setiap satu lagu dimainkan dalam waktu tiga menit",
      "C": "Penyanyi wajib mengulang bagian reffrein sebanyak empat kali",
      "D": "Lagu hanya boleh diiringi oleh empat instrumen tradisional"
    },
    "correctAnswer": "A",
    "explanation": "Pada tanda birama 3/4, angka atas (3) menunjukkan terdapat 3 ketukan dalam setiap ruas birama, sedangkan angka bawah (4) menunjukkan tiap ketukan bernilai not seperempat."
  },
  {
    "id": 356,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Modifikasi & Aransemen Lagu Sederhana",
    "difficulty": "Sedang",
    "text": "Kelompok musik kelas IX bertugas memodifikasi (mengaransemen) lagu daerah sederhana agar terdengar lebih segar saat pentas seni sekolah. Batasan utama yang wajib dijaga saat membuat aransemen baru atas lagu yang sudah ada adalah ....",
    "options": {
      "A": "Mengganti seluruh lirik asli menjadi syair bahasa asing baru",
      "B": "Mempertahankan melodi pokok sehingga identitas lagu tetap dikenali",
      "C": "Menghilangkan seluruh ketukan ritmis agar dimainkan sesuka hati",
      "D": "Mengubah setiap tangga nada asli secara acak di tiap bait"
    },
    "correctAnswer": "B",
    "explanation": "Aransemen atau modifikasi musik mengubah iringan, dinamika, tempo, atau pembagian suara agar lebih kaya dan ekspresif, tetapi tetap mempertahankan karakter melodi pokok aslinya."
  },
  {
    "id": 357,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Alat Musik Tradisional Nusantara",
    "difficulty": "Mudah",
    "text": "Dalam proyek pengenalan musik tradisi Nusantara untuk kelas IX, alat musik tradisional berbahan bambu dari Jawa Barat yang dimainkan dengan cara digoyangkan sehingga berpadu membentuk harmoni akor secara gotong royong adalah ....",
    "options": {
      "A": "Sasando yang berasal dari Pulau Rote Nusa Tenggara Timur",
      "B": "Kolintang yang berasal dari wilayah Sulawesi Utara",
      "C": "Angklung yang dimainkan berkelompok secara saling bergantian",
      "D": "Tifa yang dipukul sebagai pengiring tarian daerah Papua"
    },
    "correctAnswer": "C",
    "explanation": "Angklung dari Jawa Barat terdiri atas tabung bambu bernada tertentu; karena satu alat biasanya hanya berbunyi satu nada, memainkannya harus kompak dalam kelompok."
  },
  {
    "id": 358,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Klasifikasi Sumber Bunyi Alat Musik",
    "difficulty": "Sedang",
    "text": "Berdasarkan sumber getaran pembentuk bunyinya, kelompok alat musik Nusantara seperti kendang dan tifa bergetar melalui selaput kulit yang dibentangkan, sedangkan sasando dan gitar menghasilkan nada melalui getaran senar/dawai yang dipetik. Klasifikasi sumber bunyi kedua kelompok instrumen tersebut secara berurutan adalah ....",
    "options": {
      "A": "Idiofon dan aerofon berdasarkan getaran badan serta udara",
      "B": "Aerofon dan elektrofon berdasarkan hembusan udara serta listrik",
      "C": "Kordofon dan idiofon berdasarkan getaran dawai serta logam",
      "D": "Membranofon dan kordofon berdasarkan getaran kulit serta dawai"
    },
    "correctAnswer": "D",
    "explanation": "Membranofon menghasilkan bunyi dari selaput membran/kulit (kendang, tifa, drum), sedangkan kordofon menghasilkan bunyi dari getaran dawai/senar (sasando, gitar, biola)."
  },
  {
    "id": 359,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Menyusun Ulasan Kritis Pertunjukan Musik",
    "difficulty": "HOTS",
    "text": "Sesuai capaian akhir Buku Panduan Seni Musik Kelas IX, siswa diminta menonton konser ansambel lalu menulis ulasan kritis pertunjukan musik. Susunan komponen penulisan resensi pertunjukan musik yang objektif dan runtut adalah ....",
    "options": {
      "A": "Identitas konser, deskripsi sajian, analisis teknik musik, dan kesimpulan",
      "B": "Daftar harga karcis masuk dan jumlah penonton yang terlambat datang",
      "C": "Komentar pribadi mengenai warna pakaian panitia tanpa bahas lagu",
      "D": "Lirik lengkap seluruh lagu konser tanpa mengulas teknik penyajiannya"
    },
    "correctAnswer": "A",
    "explanation": "Ulasan kritis musik memaparkan identitas pertunjukan (judul, penampil, waktu), deskripsi instrumen & tata panggung, analisis musikal (tempo, dinamika, harmoni), serta simpulan apresiatif."
  },
  {
    "id": 360,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik",
    "topic": "Evaluasi Pemecahan Masalah Ansambel",
    "difficulty": "HOTS",
    "text": "Pada gladi bersih pentas seni di SMP Sidoarjo, permainan ansambel campuran kelas IX terdengar berantakan: kelompok pianika mempercepat tempo pada bagian reffrein, sedangkan pemain gitar tertinggal dua ketukan di belakang kendang. Langkah perbaikan latihan paling tepat adalah ....",
    "options": {
      "A": "Menghapus semua instrumen gitar agar tidak terdengar tertinggal lagi",
      "B": "Berlatih kompak memakai metronom serta menunjuk dirigen pemandu tempo",
      "C": "Meminta tiap pemain berlatih terpisah di rumah masing-masing sampai tampil",
      "D": "Menaikkan volume pengeras suara mikrofon di atas panggung secara maksimal"
    },
    "correctAnswer": "B",
    "explanation": "Ketidakkompakan tempo antar-kelompok instrumen diatasi dengan latihan bersama menggunakan ketukan patokan (metronom) secara perlahan lalu menunjuk dirigen pemberi aba-aba ketukan dan masuknya lagu."
  }
];

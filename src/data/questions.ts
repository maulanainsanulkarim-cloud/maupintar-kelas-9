import { Question, SubjectInfo, SubjectId } from '../types';

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  indonesia: {
    id: 'indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    blockColor: 'bg-[#3b8526]',
    accentHex: '#3b8526',
    description: 'Bab I Teks Diskusi & Argumentasi, Bab II Pantun-Syair-Gurindam, Bab III Artikel Ilmiah Populer (Fakta-Opini-Asumsi & EYD V), Bab IV Legenda & Makna Kata',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Indonesia Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas IX Edisi Revisi — Kemendikdasmen (SIBI 2025/2026) & MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Indonesia_BS_KLS_IX_Rev.pdf'
    },
    materiSections: [
      {
        title: 'Bab I & Bab II · Teks Diskusi Argumentatif & Puisi Rakyat (Pantun, Syair, Gurindam)',
        summary: 'Tabel hafalan cepat Bab I-II: struktur & kredibilitas teks diskusi serta perbedaan ciri pantun, syair, dan gurindam.',
        tables: [
          {
            title: 'Tabel 1.1: Teks Diskusi, Evaluasi Kredibilitas, & Puisi Rakyat',
            headers: ['Materi / Konsep', 'Pengertian (1 Tarikan Napas)', 'Ciri / Struktur / Kaidah Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Teks Diskusi & Struktur',
                'Pengertian:\n1. Ulasan berimbang mengenai isu aktual.\n2. Menyajikan dua sudut pandang berbeda secara objektif.',
                'Struktur Teks:\n1. Isu (latar belakang masalah).\n2. Argumen Mendukung (Pro) & Menentang (Kontra) + bukti.\n3. Simpulan / Rekomendasi jalan tengah.',
                'Isu tentang penggunaan AI di kelas -> uraikan manfaat (Pro) sekaligus risiko (Kontra) secara adil.'
              ],
              [
                'Kualitas & Kredibilitas Diskusi',
                'Pengertian:\n1. Tingkat keandalan dan kepercayaan informasi dalam teks.\n2. Ukuran sahih tidaknya argumen penulis.',
                'Kaidah & Ciri Kredibilitas:\n1. Menggunakan sumber referensi tepercaya dan data riset relevan.\n2. Bebas dari bias emosional.\n3. Menggunakan konjungsi perlawanan (namun, sebaliknya).',
                'Diskusi yang hanya mengandalkan rumor tanpa rujukan data riset dinilai berkredibilitas rendah.'
              ],
              [
                'Pantun (4 Baris a-b-a-b)',
                'Pengertian:\n1. Puisi rakyat bertutur lisan warisan leluhur.\n2. Berisi pesan moral, nasihat, jenaka, atau teka-teki.',
                'Ciri-ciri:\n1. Terdiri atas 1 bait dengan 4 larik.\n2. Berisi 8-12 suku kata per barik.\n3. Rima akhir berselang a-b-a-b.\n4. Baris 1-2 = Sampiran; Baris 3-4 = Isi/pesan utama.',
                'Larik 1-2 pengantar rima (sampiran), inti amanat pantun berada di larik 3-4.'
              ],
              [
                'Syair & Gurindam',
                'Pengertian:\n1. Syair: Puisi lama bercerita panjang.\n2. Gurindam: Puisi dua baris sebab-akibat.',
                'Perbedaan Ciri:\n1. Syair: 4 baris/bait, rima a-a-a-a, SEMUA baris berupa isi.\n2. Gurindam: 2 baris/bait, rima a-a, baris 1 sebab/syarat, baris 2 akibat.',
                'Syair "Negeri Barbari" seluruh lariknya bercerita; Gurindam baris 1 syarat, baris 2 jawaban.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Pantun = a-b-a-b (2 sampiran + 2 isi); Syair = a-a-a-a (4 isi semua); Gurindam = a-a (2 baris sebab-akibat).',
        sources: [
          {
            title: 'Buku Bahasa Indonesia Kelas IX Edisi Revisi PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Indonesia_BS_KLS_IX_Rev.pdf'
          },
          {
            title: 'Ruangguru — Contoh Teks Diskusi',
            url: 'https://www.ruangguru.com/blog/contoh-teks-diskusi'
          },
          {
            title: 'Ruangguru — Mengenal Pantun',
            url: 'https://www.ruangguru.com/blog/mengenal-pantun-puisi-lama-dari-indonesia'
          },
          {
            title: 'Ruangguru — Syair & Gurindam',
            url: 'https://www.ruangguru.com/blog/pengertian-dan-ciri-ciri-gurindam'
          }
        ]
      },
      {
        title: 'Bab III · Artikel Ilmiah Populer, Fakta-Opini-Asumsi, EYD V, & Blog',
        summary: 'Tabel hafalan cepat Bab III: ciri, struktur artikel ilmiah populer, pembeda fakta-opini-asumsi, ejaan EYD V, dan blog.',
        tables: [
          {
            title: 'Tabel 1.2: Artikel Ilmiah Populer, Fakta-Opini-Asumsi, & EYD V',
            headers: ['Materi / Konsep', 'Pengertian (1 Tarikan Napas)', 'Ciri / Struktur / Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Artikel Ilmiah Populer',
                'Tulisan ilmiah media massa/blog dengan bahasa santai komunikatif.',
                'Ciri: pendapat penulis + bukti fakta/data + alasan rasional + bahasa populer. Struktur: Judul-Nama-Pembuka-Isi-Penutup.',
                'Topik adat Suku Tengger/kesehatan gizi ditulis populer agar mudah dipahami pembaca awam.'
              ],
              [
                'Fakta vs Opini vs Asumsi',
                'Tiga jenis pernyataan berdasar bukti empiris kebenarannya.',
                'Fakta = data/angka teruji; Opini = penilaian subjektif ("sebaiknya/menurut saya"); Asumsi = dugaan ("mungkin/diperkirakan").',
                '"Kadar gula naik 12%" = Fakta; "Sebaiknya kurangi teh manis" = Opini; "Mungkin besok hujan" = Asumsi.'
              ],
              [
                'EYD V & Kata Baku KBBI',
                'Pedoman resmi ejaan, tanda baca, dan kata serapan baku Indonesia.',
                '"di" tempat PISAH ("di Sidoarjo"); "di-" pasif SAMBUNG ("ditulis"). Antarkalimat ("Namun,") pakai koma. Serapan: apotek, praktik, analisis.',
                'Salah: "diapotek mempraktekan" -> Benar: "di apotek mempraktikkan" (EYD V & KBBI).'
              ],
              [
                'Presentasi & Publikasi Blog',
                'Menyajikan gagasan artikel secara lisan atau melalui blog daring.',
                'Blog: artikel berkala masuk ke Posts; profil/kontak masuk ke Pages. Cantumkan sumber rujukan tepercaya.',
                'Tampilkan poin ringkas saat presentasi, bukan membaca seluruh paragraf panjang.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Ilmiah populer = Opini + Bukti Fakta + Alasan Logis + Bahasa Santai; "di" tempat pisah, pasif sambung; Asumsi = dugaan.',
        sources: [
          {
            title: 'Ruangguru — Karya Tulis & Artikel Ilmiah Populer',
            url: 'https://www.ruangguru.com/blog/jenis-jenis-karya-tulis-ilmiah'
          },
          {
            title: 'Zenius — Perbedaan Fakta dan Opini',
            url: 'https://www.zenius.net/blog/perbedaan-fakta-dan-opini/'
          },
          {
            title: 'EYD V & KBBI Daring Kemendikdasmen',
            url: 'https://ejaan.kemendikdasmen.go.id/'
          },
          {
            title: 'KBBI Daring Kemendikdasmen',
            url: 'https://kbbi.kemendikdasmen.go.id/'
          }
        ]
      },
      {
        title: 'Bab IV · Meneladani Pesan Moral dalam Legenda & Ragam Makna Kata',
        summary: 'Tabel hafalan cepat Bab IV: unsur intrinsik legenda, informasi tersurat vs tersirat, ungkapan kepedulian, dan makna kata.',
        tables: [
          {
            title: 'Tabel 1.3: Unsur Intrinsik Legenda, Tersurat-Tersirat, & Makna Kata',
            headers: ['Konsep / Unsur', 'Pengertian (1 Tarikan Napas)', 'Ciri / Pembagian Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Legenda & Unsur Intrinsik',
                'Cerita rakyat prosa lama asal-usul tempat, alam, atau tokoh lokal.',
                'Tema, Tokoh-Penokohan (Protagonis/Antagonis/Tritagonis), Latar (tempat/waktu/suasana), Alur, Sudut Pandang, Amanat.',
                'Legenda Jawa Timur: Asal-usul Banyuwangi, Tangkuban Perahu, Rawa Pening.'
              ],
              [
                'Tersurat vs Tersirat',
                'Makna tertulis eksplisit vs pesan tersembunyi di balik teks.',
                'Tersurat = tercantum langsung pada kalimat; Tersirat = disimpulkan dari watak, dialog, & akibat peristiwa tokoh.',
                'Sifat serakah tokoh yang berujung petaka menyiratkan amanat agar rendah hati.'
              ],
              [
                'Ungkapan Kepedulian',
                'Tanggapan empati/pro-kontra santun atas konflik pada legenda.',
                'Mengaitkan pesan moral kisah dengan kepedulian lingkungan, keluarga, & sesama memakai kalimat efektif.',
                'Pernyataan lisan/tulis menyayangkan perusakan hutan tokoh cerita = ungkapan kepedulian.'
              ],
              [
                'Denotatif, Konotatif, Kiasan',
                'Tiga ragam makna kosakata pembentuk gaya bahasa legenda.',
                'Denotatif = makna kamus lugas; Konotatif = nilai rasa tambahan; Kiasan = ungkapan perbandingan/majas.',
                '"Tangan kanan" (konotatif = orang kepercayaan); "berhati batu" (kiasan = keras kepala); "meja kayu" (denotatif).'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Makna kamus apa adanya = Denotatif; bernilai rasa/idiom = Konotatif; perumpamaan = Kiasan; pesan tak tertulis = Tersirat.',
        sources: [
          {
            title: 'Ruangguru — Mengenal Cerita Legenda',
            url: 'https://www.ruangguru.com/blog/cerita-legenda'
          },
          {
            title: 'Ruangguru — Syair sebagai Puisi Lama',
            url: 'https://www.ruangguru.com/blog/bahasa-indonesia-kelas-9-mengenal-syair-si-puisi-lama'
          },
          {
            title: 'Katalog Bahasa Indonesia IX Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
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
    description: 'Ch 1 Exploring Fauna (Report, Noun Groups, Passive), Ch 2 Taking Trips (Recount, Past Continuous, Reported Speech), Ch 3 Journey to Fantasy Worlds (Narrative), Ch 4 Upcycling & Ch 5 Digital Life',
    materiTitle: 'Materi Inti Wajib Paham: English for Nusantara Kelas IX (SIBI TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa English for Nusantara SMP/MTs Kelas IX — Kemendikdasmen (SIBI) & Modul MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Chapter 1 · Exploring Fauna of Indonesia (Report, Noun Groups, Passive, Opinions)',
        summary: 'Tabel hafalan cepat Ch 1: Report Text, Noun Groups, Passive Present, dan Asking/Giving Opinions.',
        tables: [
          {
            title: 'Table 2.1: Report Text, Noun Groups, Passive Voice, & Opinions',
            headers: ['Topic / Grammar', 'Meaning (1-Breath)', 'Structure & Pattern', 'Example & SAS Clue'],
            rows: [
              [
                'Report Text (Fauna)',
                'Meaning:\n1. Describes a general animal species using factual science.\n2. Based on systematic factual research.',
                'Structure:\n1. General Classification (introduction of species).\n2. Description (habitat, diet, body features). Uses Simple Present Tense.',
                'Title "Bekantan" (general species) = Report, NOT Descriptive (1 specific landmark).'
              ],
              [
                'Noun Groups & Has/Have',
                'Meaning:\n1. Modifies a noun with descriptive adjectives to detail animal traits.',
                'Pattern:\n1. Determiner + Adjectives + Noun.\n2. Singular subject takes "has"; Plural subject takes "have".',
                '"Bekantan has a reddish-brown long-nosed face." "Orangutans have strong arms."'
              ],
              [
                'Passive Voice (Present)',
                'Meaning:\n1. Focuses on the object receiving an action rather than the doer.',
                'Pattern:\n1. Subject + is / am / are + Verb 3 (+ by agent).\n2. Match singular (is) vs plural (are).',
                '"Bekantan habitats are protected..." vs "Bekantan is categorized..."'
              ],
              [
                'Asking & Giving Opinions',
                'Meaning:\n1. Expressing personal views, agreeing, or disagreeing politely.',
                'Expressions:\n1. Ask/Give: "In my opinion...", "What do you think?"\n2. Agree: "I couldn\'t agree more!"\n3. Disagree: "I\'m afraid I disagree."',
                'Trap: "I couldn\'t agree more!" means 100% AGREE, not disagree!'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'General species = Report Text; Passive Present = is/are + V3; "couldn\'t agree more" = 100% Setuju.',
        sources: [
          {
            title: 'Buku Siswa English for Nusantara Kelas IX PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BS_KLS_IX.pdf'
          },
          {
            title: 'Ruangguru — Kaidah Report Text',
            url: 'https://www.ruangguru.com/blog/kupas-tuntas-kaidah-bahasa-report-text-berbahasa-inggris'
          },
          {
            title: 'Zenius — Pengertian & Rumus Passive Voice',
            url: 'https://www.zenius.net/blog/pengertian-rumus-passive-voice-ciri-contoh/'
          }
        ]
      },
      {
        title: 'Chapter 2 · Taking Trips (Recount, Past Continuous, & Reported Speech)',
        summary: 'Tabel hafalan cepat Ch 2: Recount Text, Past Continuous vs Simple Past, dan aturan Reported Speech.',
        tables: [
          {
            title: 'Table 2.2: Recount, Past Continuous + Simple Past, & Reported Speech',
            headers: ['Topic / Grammar', 'Meaning (1-Breath)', 'Structure & Pattern', 'Example & SAS Shift'],
            rows: [
              [
                'Recount & Connectors',
                'Meaning:\n1. Retells personal past experiences and trips in chronological order.',
                'Structure:\n1. Orientation -> Events -> Re-orientation.\n2. Connectors: first, then, after that, finally.',
                '"First we boarded... After that we walked... Finally we went home."'
              ],
              [
                'Past Continuous + Past',
                'Meaning:\n1. Long ongoing past activity interrupted by a sudden action.',
                'Pattern:\n1. Ongoing: S + was/were + V-ing (after "while").\n2. Interruption: V2 (after "when").',
                '"While we were taking photos, the boat arrived." (I/he/she + was; you/we/they + were).'
              ],
              [
                'Reported Statements',
                'Meaning:\n1. Retells someone else\'s statement indirectly without quotation marks.',
                'Rules (Past reporting verb said/told):\n1. Backshift tenses (V1->V2, will->would).\n2. Shift pronouns and time markers.',
                '"I will go tomorrow" -> She said that she would go the next day.'
              ],
              [
                'Reported Commands & Qs',
                'Meaning:\n1. Converts direct prohibitions and past Yes/No questions indirectly.',
                'Rules:\n1. "Don\'t + V1" -> told [obj] not to + V1.\n2. "Did S + V1?" -> asked if S + had + V3.',
                '"Don\'t litter!" -> told them not to litter. "yesterday" -> "the day before".'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Spot "while" -> was/were + V-ing; "when" -> V2; Reported Speech backshifts V1->V2, will->would, yesterday->the day before.',
        sources: [
          {
            title: 'Ruangguru — Past Continuous Tense',
            url: 'https://www.ruangguru.com/blog/past-continuous-tense-dan-fungsinya'
          },
          {
            title: 'Ruangguru — Recount Text',
            url: 'https://www.ruangguru.com/blog/aspects-of-recount-text'
          },
          {
            title: 'Zenius — Recount Text & Past Continuous',
            url: 'https://www.zenius.net/blog/recount-text/'
          }
        ]
      },
      {
        title: 'Chapter 3 & Pengayaan · Narrative Fantasy, Descriptive (Lusi), & Present Perfect',
        summary: 'Tabel hafalan cepat Ch 3: Narrative Text, Descriptive Text spesifik, Present Perfect, for/since/yet, dan V3.',
        tables: [
          {
            title: 'Table 2.3: Narrative Fantasy, Descriptive Text, Present Perfect, & V3',
            headers: ['Topic / Grammar', 'Meaning (1-Breath)', 'Structure & Pattern', 'Example & SAS Clue'],
            rows: [
              [
                'Narrative Text & Simple Past',
                'Meaning:\n1. Folk or fantasy story featuring conflict and moral lessons.',
                'Structure:\n1. Orientation -> Complication -> Resolution -> Re-orientation.\n2. Simple Past: V2 / did not + V1 / was-were.',
                'Swim->swam; (-) did not build; saying verbs (said/asked). "Villagers were...", "hero was...".'
              ],
              [
                'Descriptive Text',
                'Meaning:\n1. Vividly describes one specific landmark or place (e.g. Lusi Island).',
                'Structure:\n1. Identification -> 2. Description.\n2. Simple Present (singular V1-s/es; linking verb is/are).',
                'Question: "Does the boat trip take...?" -> Short answer: "Yes, it does."'
              ],
              [
                'Present Perfect & Markers',
                'Meaning:\n1. States life experiences without an exact past time reference.',
                'Pattern:\n1. (+) S + have/has + V3; (-) have/has not + V3.\n2. For + duration; Since + starting point; Yet at end of (-)/(?).',
                '"Nadia has visited..." | "for fifty years"; "since morning"; "haven\'t arrived yet".'
              ],
              [
                'Past vs Present Perfect',
                'Meaning:\n1. Comparing exact finished past time vs open life experience.',
                'Perbedaan:\n1. Exact past time (last Sunday, yesterday) -> Simple Past (V2).\n2. No exact time / ever / for / since -> Present Perfect (have/has + V3).',
                '"I visited Lusi last Sunday" (V2) vs "I have visited Lusi twice" (Perfect).'
              ],
              [
                'Irregular Verbs (V1-V2-V3)',
                'Meaning:\n1. High-frequency irregular verb forms required for Perfect & Passive tenses.',
                'List Utama:\n1. sing-sang-sung\n2. win-won-won\n3. wear-wore-worn\n4. write-wrote-written\n5. go-went-gone\n6. see-saw-seen.',
                'Memorize these core exam irregular forms instead of adding -ed.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Scan for "last Sunday/yesterday" -> V2; if missing (or "ever/for/since/yet") -> have/has + V3! Narrative = Complication-Resolution.',
        sources: [
          {
            title: 'Kompas Skola — Descriptive Text',
            url: 'https://www.kompas.com/skola/read/2020/10/26/163000569/descriptive-text--pengertian-tujuan-struktur-dan-contohnya?page=all'
          },
          {
            title: 'Ruangguru — Present Perfect Tense',
            url: 'https://www.ruangguru.com/blog/rumus-kalimat-present-perfect-tense'
          },
          {
            title: 'Zenius — Present Perfect Tense',
            url: 'https://www.zenius.net/blog/present-perfect-tense/'
          },
          {
            title: 'Ruangguru — Narrative Text',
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
    description: 'Wulangan 1 Upacara Adat Mantu, Wulangan 2 Macapat Dhandhanggula, Basa Rinengga & Cangkriman, Wulangan 3 Aksara Jawa Lanjutan & Ramayana (ATP Jatim 2026-2027)',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Jawa Kelas IX (Kirtya Basa & ATP Jatim 2026-2027)',
    textbookReference: {
      title: 'Buku Kirtya Basa SMP/MTs Kelas IX — Dispendik Jatim & ATP Fase D Bahasa Jawa Kab. Sidoarjo TA 2026-2027',
      url: 'https://galerimedia.bbgtkjateng.org/koleksi-media/aksara-jawa-lanjutan-penggunaan-aksara-murda-aksara-rekan-atau-aksara-swara'
    },
    materiSections: [
      {
        title: 'Wulangan 1 · Teks Dheskripsi Upacara Adat Penganten Jawa',
        summary: 'Tabel hafalan cepat Wulangan 1: struktur teks deskripsi adat, ubarampe tarub, lan urutan adicara mantu.',
        tables: [
          {
            title: 'Tabel 3.1: Struktur Teks, Ubarampe Tarub, & Prosesi Mantu',
            headers: ['Bagian / Adicara', 'Tegese (1 Tarikan Napas)', 'Makna / Urutan Baku', 'Tuladha & Kunci SAS'],
            rows: [
              [
                'Struktur Dheskripsi',
                'Tegese:\n1. Urutan karangan panyerat deskripsi adat mantu Jawa.\n2. Menggambarkan objek secara rinci.',
                'Struktur Teks:\n1. Idhentifikasi (jeneng lan papan obyek).\n2. Dheskripsi Bagean (rinci ubarampe lan adicara).\n3. Dudutan (kesimpulan / amanat).',
                'Paragraf sing maringi katerangan rinci ubarampe tarub kalebu bagean Dheskripsi Bagean.'
              ],
              [
                'Ubarampe Tarub & Krobongan',
                'Tegese:\n1. Tetuwuhan pralambang donga pangestu.\n2. Papan panggonan khusus temanten.',
                'Makna Ubarampe:\n1. Tebu Wulung = antebing kalbu.\n2. Gedhang Raja = watak luhur mulya.\n3. Cengkir Gading = tekad suci.\n4. Krobongan = senthong tengah omah.',
                'Gedhang raja setandan nglambangake pangajab watak utama lan mulya tumrap temanten.'
              ],
              [
                'Siraman & Midodareni',
                'Tegese:\n1. Tata cara suci batin sadurunge akad nikah utawa upacara panggih.',
                'Urutan Prosesi:\n1. Pasang Tarub & Bleketepe.\n2. Siraman (nyuwun pangestu sepuh).\n3. Midodareni (wengi sadurunge ijab).\n4. Akad Nikah.',
                'Wengi sadurunge ijab supaya calon penganten putri ayu kados widodari diarani Midodareni.'
              ],
              [
                'Balangan Gantal & Wiji Dadi',
                'Tegese:\n1. Wiwitane prosesi Upacara Panggih temanten kakung lan putri.',
                'Urutan Makna:\n1. Balangan Gantal = uncalan suruh pratandha sih katresnan.\n2. Wiji Dadi = kakung ngidak endhog pitik nganti pecah banjur putri mijiki sikil kakung.',
                'Ciri khas adicara Wiji Dadi yaiku ngidak endhog pitik nganti pecah.'
              ],
              [
                'Sinduran, Kacar-Kucur, Dulangan',
                'Tegese:\n1. Puncak adicara Panggih kanggo nyuwun berkah lan kerukunan.',
                'Urutan Adicara:\n1. Sinduran (slendhang kabungkus pundhak).\n2. Kacar-Kucur / Tampa Kaya (nuang beras kuning lan dhuwit).\n3. Dulangan (suap-suapan).\n4. Sungkeman.',
                'Kacar-Kucur nglambangake tanggung jawab kakung marang kulawarga.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Ngidak endhog = Wiji Dadi; nuang beras kuning/dhuwit = Kacar-Kucur; wengi sadurunge ijab = Midodareni.',
        sources: [
          {
            title: 'Kompas Stori — Prosesi Adat Jawa',
            url: 'https://www.kompas.com/stori/read/2022/08/25/140000879/urutan-prosesi-pernikahan-adat-jawa-dan-maknanya'
          }
        ]
      },
      {
        title: 'Wulangan 2 · Dhandhanggula, Serat Tripama, Basa Rinengga, & Cangkriman',
        summary: 'Tabel hafalan cepat Wulangan 2: paugeran Dhandhanggula, Serat Tripama, Basa Rinengga, dan 4 jenis Cangkriman.',
        tables: [
          {
            title: 'Tabel 3.2: Dhandhanggula, Serat Tripama, Basa Rinengga, & Cangkriman',
            headers: ['Materi / Konsep', 'Tegese (1 Tarikan Napas)', 'Paugeran / Jenis', 'Tuladha & Kunci SAS'],
            rows: [
              [
                'Tembang Dhandhanggula',
                'Tegese:\n1. Tembang macapat kanthi watak luwes, manis, lan nyenengake ati.\n2. Digunakake kanggo medhar pitutur.',
                'Paugeran Macapat:\n1. Cacah gatra: 10 gatra saben bait.\n2. Guru Wilangan & Lagu: 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a.\n3. Sandi Asma = jeneng ing awal.',
                'Gatra ka-1 tembang Dhandhanggula nduweni guru wilangan 10 lan guru lagu "i" (10i).'
              ],
              [
                'Serat Tripama (Mangkunegara IV)',
                'Tegese:\n1. Piwulang telung patuladhan kaprajuritan lan setya bela negara kinarya sesembahan.',
                'Telung Tokoh Tripama:\n1. Patih Suwanda (Guna - Kaya - Purun).\n2. Kumbakarna (bela tanah air mbelani praja).\n3. Adipati Karna (setya janji marang sing mbarwemi).',
                'Mbela negara dudu mbela ratu angkara = watak lan piwulang Kumbakarna.'
              ],
              [
                'Basa Rinengga: Saroja & Entar',
                'Tegese:\n1. Basa kang dipun-rengga utawa dipun-paesan supados endah lan ngresepake.',
                'Jinise Basa Rinengga:\n1. Tembung Saroja = 2 tembung padha tegese digabung kanggo mbangetake.\n2. Tembung Entar = tembung kiasan (dudu teges salugune).',
                'Saroja: andhap asor, babak bundhas. Entar: dawa tangane (nyolong).'
              ],
              [
                'Pepindhan, Paribasan, Purwakanthi',
                'Tegese:\n1. Ukuran perumpamaan, unen-unen ajeg, lan rima swara basa Jawa.',
                'Kaidah:\n1. Pepindhan = nganggo "kaya/lir/pindha".\n2. Paribasan = teges lugas tanpa pepindhan.\n3. Purwakanthi = runtute swara (vokal/sastra/lumaksita).',
                'Pepindhan: "Polahe kaya gabah diinteri" (tegese obah ora tau mandheg).'
              ],
              [
                '4 Jenis Cangkriman',
                'Tegese:\n1. Unen-unen sing wujud batangan utawa teka-teki sing kudu dibatang.',
                'Sekawan Jinise Cangkriman:\n1. Wancahan (wujud singkatan utawa wanda diwangkas).\n2. Pepindhan (ngumpamakake barang).\n3. Blenderan (plesetan sing ngapusi).\n4. Sinawung Tembang (dilagokake ing macapat Pocung).',
                'Pakboletus (tapak kebo lelene satus) = Wancahan; sega sekepel dirubung tinggi = Pepindhan (salak).'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: '2 kata mirip = Saroja; kiasan = Entar; "kaya/pindha" = Pepindhan; singkatan = Cangkriman Wancahan.',
        sources: [
          {
            title: 'Kompas Skola — Dhandhanggula',
            url: 'https://www.kompas.com/skola/read/2021/10/18/140000169/tembang-dhandhanggula--watak-aturan-dan-contohnya'
          },
          {
            title: 'Kompas Skola — Tembung Pepindhan',
            url: 'https://www.kompas.com/skola/read/2024/03/19/170000569/tembung-pepindhan--contoh-dan-artinya'
          }
        ]
      },
      {
        title: 'Wulangan 3 · Aksara Jawa Lanjutan, Sandhangan, Ramayana, & Krama Alus',
        summary: 'Tabel hafalan cepat Wulangan 3: Aksara Swara-Rekan-Murda-Angka, Sandhangan, Ramayana, lan Krama Alus.',
        tables: [
          {
            title: 'Tabel 3.3: Aksara Lanjutan, Sandhangan, Ramayana, & Krama Alus',
            headers: ['Materi / Aksara', 'Tegese (1 Tarikan Napas)', 'Aturan / Wujud Penulisan', 'Tuladha & Kunci SAS'],
            rows: [
              [
                'Aksara Swara (A I U E O)',
                'Tegese:\n1. Aksara vokal mandhiri kanggo nulisake tembung manca utawa sasi.',
                'Aturan Penulisan:\n1. ORA kena dadi pasangan.\n2. ORA kena sandhangan swara.',
                'Agustus = ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀, Oktober = ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ.'
              ],
              [
                'Aksara Rekan (Cecak 3)',
                'Tegese:\n1. Aksara kang dienggo nyerat tembung serapan basa Arab utawa asing.',
                'Aturan Penulisan:\n1. Kha, Dza, Fa/Va, Za, Gha.\n2. Diwenehi tandha cecak telu ing ndhuwur aksara dasare.',
                'zakat (ꦗ꦳ꦏꦠ꧀) lan fitrah (ꦥ꦳ꦶꦠꦿꦃ) nggunakake Aksara Rekan Za lan Fa.'
              ],
              [
                'Aksara Murda (8 Huruf)',
                'Tegese:\n1. Aksara khusus kanggo ngajeni (kaya huruf kapital) nulis jeneng kutha, gelar, tokoh.',
                'Aturan Penulisan:\n1. Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba.\n2. Cukup ditulis siji ing ngarep dhewe saben tembung.',
                'Surabaya = ꦯꦸꦫꦧꦪ, Sidoarjo = ꦯꦶꦢꦺꦴꦲꦂꦗ (nggunakake Sa Murda).'
              ],
              [
                'Angka & Sandhangan',
                'Tegese:\n1. Angka Jawa lan sandhangan panyigeg wanda sarta swara.',
                'Aturan Baku:\n1. Angka Jawa wajib diapit Pada Pangkat (꧇...꧇).\n2. Sandhangan Swara: wulu(i), suku(u), taling(e), pepet(e), taling tarung(o).\n3. Panyigeg: wignyan(-h), layar(-r), cecak(-ng), pangkon.',
                '17 Agustus 1945 diapit Pada Pangkat. Mati "-ng"=Cecak; "-r"=Layar; "-h"=Wignyan.'
              ],
              [
                'Ramayana & Krama Alus',
                'Tegese:\n1. Wiracarita agung karya Empu Walmiki lan unggah-ungguh basa.',
                'Kaidah Kunci:\n1. Ramayana (Walmiki) vs Mahabharata (Wiyasa).\n2. Krama Alus digunakake marang wong sing luwih tuwa utawa kinurmatan.',
                'Krama Alus: lunga->tindak, teka->rawuh, mangan->dhahar, ngomong->dhawuh, turu->sare.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Sigeg "-ng"=Cecak, "-r"=Layar, "-h"=Wignyan; Arab=Rekan; kutha/gelar=Murda; angka=diapit Pada Pangkat.',
        sources: [
          {
            title: 'BBGTK Kemendikdasmen — Aksara Lanjutan',
            url: 'https://galerimedia.bbgtkjateng.org/koleksi-media/aksara-jawa-lanjutan-penggunaan-aksara-murda-aksara-rekan-atau-aksara-swara'
          },
          {
            title: 'Roboguru Ruangguru — Bahasa Daerah SMP',
            url: 'https://roboguru.ruangguru.com/smp/bahasa-daerah'
          },
          {
            title: 'Zenius — Mengenal Budaya Wayang',
            url: 'https://www.zenius.net/blog/infografis-jenis-wayang/'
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
    description: 'Bab I BK Analisis Data (Tree-Graph-Visualisasi), Bab II Algoritma-Library-Transisi Tekstual-Pseudocode, Bab III Literasi Digital & Kecerdasan Artifisial (KA), Bab IV Keamanan Digital',
    materiTitle: 'Materi Inti Wajib Paham: Informatika Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa Informatika SMP/MTs Kelas IX Edisi Revisi — Kemendikdasmen (SIBI 2025/2026) & MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_IX_Rev.pdf'
    },
    materiSections: [
      {
        title: 'Bab I · Berpikir Komputasional dalam Analisis Data & Visualisasi',
        summary: 'Tabel hafalan cepat Bab I: 4 pilar BK, struktur Tree vs Graph, Boolean, dan 5 tahapan analisis serta visualisasi data.',
        tables: [
          {
            title: 'Tabel 4.1: Berpikir Komputasional, Tree vs Graph, Boolean, & Analisis Data',
            headers: ['Konsep / Topik', 'Pengertian (1 Tarikan Napas)', 'Ciri / Tahapan / Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                '4 Pilar BK & Boolean',
                'Pola pikir sistematis pemecah masalah & logika benar-salah.',
                'Dekomposisi (pecah), Pola (kemiripan), Abstraksi (ambil inti), Algoritma (urut). AND=semua TRUE; OR=min 1 TRUE; NOT=balik.',
                'Peta buang detail rumah = Abstraksi. (TRUE AND FALSE) OR TRUE = TRUE.'
              ],
              [
                'Struktur Data Tree',
                'Model data hierarkis bercabang tanpa lintasan memutar.',
                'Hierarkis & acyclic (tanpa siklus); simpul atas = Root, ujung tanpa anak = Leaf.',
                'Struktur folder komputer atau bagan silsilah keluarga berbentuk Tree.'
              ],
              [
                'Struktur Data Graph',
                'Model jaringan hubungan antarsimpul bebas & boleh bersiklus.',
                'Non-hierarkis, boleh siklus; tersusun dari Vertex (simpul) & Edge (sisi berarah/berbobot).',
                'Peta rute jalan raya atau jaringan transportasi Sidoarjo = Graph berbobot.'
              ],
              [
                '5 Tahap Analisis & Grafik',
                'Siklus olah data mentah jadi grafik informasi siap keputusan.',
                '1. Tujuan -> 2. Kumpulkan -> 3. Siapkan & bersihkan -> 4. Eksplorasi -> 5. Visualisasi (Pie=%, Line=tren, Bar=kategori).',
                'Persentase kas kelas 100% memakai Pie Chart; data mentah diolah jadi Informasi.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Hierarki tanpa siklus = Tree; peta rute bersiklus = Graph; % proporsi = Pie Chart; 5 tahap diawali Tujuan Analisis.',
        sources: [
          {
            title: 'Buku Siswa Informatika Kelas IX Edisi Revisi PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_IX_Rev.pdf'
          },
          {
            title: 'Katalog Informatika Kelas IX Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab II & Bab III · Pemrograman Modular-Tekstual, Produktivitas, & Kecerdasan Artifisial',
        summary: 'Tabel hafalan cepat Bab II-III: Function & Library, transisi Scratch ke Python & Pseudocode, integrasi Office, & Prompt KA.',
        tables: [
          {
            title: 'Tabel 4.2: Library, Transisi Blok->Tekstual, Pseudocode, & Produktivitas KA',
            headers: ['Konsep / Topik', 'Pengertian (1 Tarikan Napas)', 'Aturan / Fitur / Tahap Kunci', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Modularisasi & Library',
                'Pemecahan program ke fungsi terpisah & pustaka kode siap pakai.',
                'Function/Procedure mencegah kode berulang; Library menghimpun fungsi teruji agar mudah diimpor ulang.',
                'Scratch: My Blocks; Python: import math / import random sebagai Library.'
              ],
              [
                'Transisi Blok -> Tekstual',
                'Peralihan pemrograman blok visual (Scratch) ke kode teks (Python).',
                'Konsep tetap sama (variabel, if-else, loop), berbeda pada ketelitian sintaks, titik dua (:), & indentasi baris.',
                'Pseudocode menuliskan algoritma ringkas bahasa alami terstruktur sebelum kode asli.'
              ],
              [
                'Produktivitas & Integrasi',
                'Olah data beragam format (.csv/.xlsx/.docx) antaraplikasi.',
                'CSV pisahkan data dengan koma; Paste Special Link = update otomatis; Excel: =AVERAGE, =SUM, =IF.',
                '=IF(C2>=75;"Tuntas";"Remedial") evaluasi KKM; Blog artikel = Posts, statis = Pages.'
              ],
              [
                'Konten Digital & Prompt KA',
                'Merancang konten pakai mesin pencari & Kecerdasan Artifisial (KA).',
                'Prompt efektif berisi Konteks + Perintah + Format/Batasan jelas. Output KA wajib diverifikasi kebenarannya!',
                'Jangan masukkan data rahasia/privasi ke prompt KA & selalu cek fakta rujukan.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Library = himpunan fungsi siap pakai; Pseudocode = kode semu terstruktur; Output KA wajib diverifikasi & bebas data privat!',
        sources: [
          {
            title: 'Ruangguru — Pengenalan Kecerdasan Artifisial (AI)',
            url: 'https://www.ruangguru.com/blog/apa-itu-artificial-intelligence'
          },
          {
            title: 'Ruangguru — Latihan Informatika & Analisis Data SMP',
            url: 'https://www.ruangguru.com/blog/latihan-soal-pas-kelas-9-smp-semester-ganjil'
          }
        ]
      },
      {
        title: 'Bab IV · Keamanan Digital (Data Pribadi, Serangan Siber, Enkripsi, & Mindfulness)',
        summary: 'Tabel hafalan cepat Bab IV: Data Pribadi Umum vs Spesifik, serangan siber, Wi-Fi publik, Caesar Cipher & 2FA, serta Mindfulness.',
        tables: [
          {
            title: 'Tabel 4.3: Data Pribadi, Serangan Siber, Wi-Fi Publik, Enkripsi, & Mindfulness',
            headers: ['Materi Keamanan', 'Pengertian (1 Tarikan Napas)', 'Jenis / Mekanisme / Risiko', 'Perlindungan & Kunci SAS'],
            rows: [
              [
                'Data Pribadi Umum vs Spesifik',
                'Klasifikasi data identitas dasar vs data sensitif berisiko tinggi.',
                'Umum: nama, jenis kelamin, agama, status nikah. Spesifik: rekam medis/kesehatan, biometrik (sidik jari/wajah), keuangan, data anak.',
                'Kebocoran Data Spesifik (medis/biometrik) memicu penipuan finansial & stigma serius.'
              ],
              [
                'Serangan Siber & Wi-Fi Publik',
                'Ancaman pencurian akun/data serta bahaya hotspot tanpa sandi.',
                'Phishing (tautan palsu curi OTP/sandi), Malware/Ransomware (kunci file), Social Engineering. Wi-Fi publik rentan penyadapan data.',
                'Hindari transaksi bank/login sensitif di Wi-Fi gratis ruang publik; selalu perbarui software.'
              ],
              [
                'Sandi Kuat, 2FA, & Caesar Cipher',
                'Lapisan pelindung akun dan metode sandi geser huruf klasik.',
                'Sandi kuat (>=8 huruf besar-kecil-angka-simbol) + 2FA (OTP lapis kedua). Enkripsi: Plaintext->Ciphertext; Caesar geser posisi huruf.',
                'Caesar geser +3: "A"->"D", "B"->"E", "DATA"->"GDWD". Dekripsi membalik Ciphertext.'
              ],
              [
                'Perilaku & Mindfulness Digital',
                'Kesadaran penuh mengontrol emosi, privasi, & jejak di internet.',
                'Jejak digital permanen; atur lokasi sebelum unggah foto; cegah FOMO, kecemasan medsos, & cyberbullying.',
                'Saring sebelum sharing, blokir/laporkan pengganggu, & batasi waktu layar secara sadar.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Medis/biometrik/keuangan = Data Spesifik; Wi-Fi publik rawan sadap; Caesar geser +n (Enkripsi) / -n (Dekripsi).',
        sources: [
          {
            title: 'Badan Siber dan Sandi Negara (BSSN)',
            url: 'https://bssn.go.id'
          },
          {
            title: 'Ruangguru — Ancaman Pencurian Data Pribadi',
            url: 'https://www.ruangguru.com/blog/pencurian-data'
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
    description: 'Bab 1 Nenek Moyang, Jalur Rempah, Perdagangan Internasional & Integrasi; Bab 2 Mitigasi Bencana (SDGs) & Perubahan Sosial Budaya; Bab 3 Ekonomi Digital & Penelitian Sejarah',
    materiTitle: 'Materi Inti Wajib Paham: IPS Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa IPS SMP/MTs Kelas IX Edisi Revisi PDF — Kemendikdasmen (SIBI 2025/2026) & MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_IX_Rev_.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Nenek Moyang, Jalur Rempah, Perdagangan Internasional, & Integrasi',
        summary: 'Tabel hafalan cepat Bab 1: teori Out of Taiwan, Jalur Rempah, faktor-kebijakan perdagangan internasional, dan masyarakat majemuk.',
        tables: [
          {
            title: 'Tabel 5.1: Nenek Moyang, Jalur Rempah, Perdagangan Internasional, & Integrasi',
            headers: ['Konsep / Topik', 'Pengertian (1 Tarikan Napas)', 'Ciri / Teori / Kebijakan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Asal-Usul Nenek Moyang',
                'Jejak migrasi leluhur pembentuk keragaman etnis Nusantara.',
                'Out of Taiwan (Peter Bellwood): migrasi lewat Filipina bawa bahasa Austronesia, tembikar Lapita, bukti DNA. Ada pula teori Out of Afrika & Yunan.',
                'Proto Melayu (Toraja/Dayak) datang lebih awal lalu Deutero Melayu (Jawa/Bugis/Melayu).'
              ],
              [
                'Jalur Rempah Nusantara',
                'Jaringan niaga maritim dunia berpusat komoditas rempah RI.',
                'Pala-cengkih Maluku, lada Sumatra-Banten; menghubungkan pelabuhan Nusantara (Sriwijaya, Majapahit, Gresik) hingga Tiongkok-India-Eropa.',
                'Menjadi bukti posisi strategis Indonesia & pertukaran budaya lintas bangsa.'
              ],
              [
                'Perdagangan Internasional',
                'Jual beli barang/jasa lintas negara berdasar keunggulan komparatif.',
                'Pendorong: beda SDA, teknologi, harga, & selera. Kebijakan lindung industri lokal: Tarif (pajak impor), Kuota (batas jumlah), Subsidi, Larangan Impor, Dumping.',
                'Ekspor kerupuk/tas Tanggulangin Sidoarjo tambah devisa; kuota batasi volume impor.'
              ],
              [
                'Masyarakat Majemuk & Integrasi',
                'Beragam suku-agama-budaya bersatu dalam prinsip kebhinekaan.',
                'Ciri majemuk: segmentasi budaya, beragam struktur; Integrasi terwujud lewat toleransi, asimilasi, akulturasi, & Bhinneka Tunggal Ika.',
                'Kerja bakti antarumat beragama atau dialog antarbudaya cegah konflik horizontal.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Out of Taiwan = Bellwood (Austronesia & Lapita); Tarif = pajak impor, Kuota = batas jumlah; Rempah = niaga maritim.',
        sources: [
          {
            title: 'Buku Siswa IPS Kelas IX Edisi Revisi PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_IX_Rev_.pdf'
          },
          {
            title: 'Ruangguru — Nenek Moyang Bangsa Indonesia',
            url: 'https://www.ruangguru.com/blog/sejarah-nenek-moyang-bangsa-indonesia'
          },
          {
            title: 'Ruangguru — Jalur Rempah Nusantara',
            url: 'https://www.ruangguru.com/blog/jalur-rempah'
          },
          {
            title: 'Ruangguru — Kebijakan Perdagangan Internasional',
            url: 'https://www.ruangguru.com/blog/kebijakan-perdagangan-internasional'
          }
        ]
      },
      {
        title: 'Bab 2 · Mitigasi Bencana (SDGs) & Perubahan Sosial Budaya',
        summary: 'Tabel hafalan cepat Bab 2: bencana Cincin Api Pasifik, mitigasi struktural vs nonstruktural, SDGs, dan perubahan sosial.',
        tables: [
          {
            title: 'Tabel 5.2: Mitigasi Bencana, SDGs, Bentuk Perubahan Sosial, & Kearifan Lokal',
            headers: ['Konsep / Topik', 'Pengertian (1 Tarikan Napas)', 'Jenis / Faktor / Lembaga Kunci', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Ragam Bencana & Lembaga',
                'Risiko geologis-hidrometeorologis RI di Cincin Api Pasifik.',
                'Geologis: gempa, tsunami, letusan gunung (pertemuan 3 lempeng). Hidrometeorologis: banjir/longsor. BMKG = pantau gempa/cuaca; BNPB/BPBD = tanggulangi bencana.',
                'Sirine peringatan tsunami & jalur evakuasi penting sebelum bencana terjadi.'
              ],
              [
                'Mitigasi Struktural vs Non & SDGs',
                'Upaya kurangi risiko bencana demi capai 17 tujuan SDGs 2030.',
                'Struktural = bangun fisik (tanggul, bangunan tahan gempa). Nonstruktural = edukasi, simulasi, peta rawan, peraturan tata ruang. Terkait SDGs 11 (Kota Tangguh) & 13 (Iklim).',
                'Pelatihan simulasi gempa di sekolah = Nonstruktural; bangun tanggul sungai = Struktural.'
              ],
              [
                'Bentuk & Faktor Perubahan Sosial',
                'Transformasi pola perilaku akibat pemicu internal & eksternal.',
                'Evolusi (lambat) vs Revolusi (cepat); Planned (tol) vs Unplanned (gempa). Internal: penduduk, penemuan, konflik; Eksternal: alam, perang, budaya luar. Penghambat: kolot/prasangka.',
                'Discovery (temuan awal) -> Invention (diakui & dipakai massal masyarakat).'
              ],
              [
                'Akulturasi, Lag, & Kearifan Lokal',
                'Respon budaya saat bertemu globalisasi dan modernisasi.',
                'Akulturasi (padu tanpa hilang jati diri asli); Cultural Shock (kaget budaya baru); Cultural Lag (aturan/sikap tertinggal dari alat); Westernisasi (tiru Barat).',
                'Nyadran pesisir Sidoarjo dilestarikan lewat Culture Experience (praktik langsung).'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Fisik/tanggul = Mitigasi Struktural; Edukasi/simulasi/regulasi = Nonstruktural; Sikap tertinggal alat = Cultural Lag.',
        sources: [
          {
            title: 'Ruangguru — Mitigasi Bencana Alam di Indonesia',
            url: 'https://www.ruangguru.com/blog/mitigasi-bencana-alam-di-indonesia'
          },
          {
            title: 'Zenius — Materi Perubahan Sosial',
            url: 'https://www.zenius.net/blog/materi-perubahan-sosial/'
          },
          {
            title: 'Ruangguru — Perdagangan Internasional',
            url: 'https://www.ruangguru.com/blog/pengertian-tujuan-faktor-perdagangan-internasional'
          }
        ]
      },
      {
        title: 'Bab 3 · Perdagangan Era Digital & Metode Penelitian Sejarah',
        summary: 'Tabel hafalan cepat Bab 3: masyarakat jaringan, e-commerce & fintech, literasi finansial 50-30-20 & 2L, dan 4 tahap penelitian sejarah.',
        tables: [
          {
            title: 'Tabel 5.3: Perdagangan Era Digital, Literasi Finansial, & Penelitian Sejarah',
            headers: ['Materi / Konsep', 'Pengertian (1 Tarikan Napas)', 'Tahap / Ciri / Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Network Society & E-Commerce',
                'Masyarakat terhubung internet bertransaksi lewat platform digital.',
                'Kelebihan: pasar luas, 24 jam, efisien. Tantangan: penipuan, persaingan global, kesenjangan akses, & perilaku konsumtif (impulsive buying).',
                'Fintech (QRIS/e-wallet) memudahkan pembayaran; prinsip REP = Respect, Educate, Protect.'
              ],
              [
                'Literasi Finansial & 2L OJK',
                'Kelola uang bijak & lindungi diri dari investasi bodong.',
                'Anggaran 50% Kebutuhan Pokok - 30% Keinginan - 20% Tabungan/Investasi. Cek 2L: Legal (izin resmi OJK) & Logis (hasil wajar).',
                'Janji untung 50% per minggu tanpa risiko melanggar prinsip Logis OJK.'
              ],
              [
                'Tahap 1-2: Heuristik & Verifikasi',
                'Mengumpulkan jejak lalu menguji keaslian-kebenaran sumber sejarah.',
                '1. Heuristik = kumpulkan sumber primer (arsip/wawancara pelaku) & sekunder (buku/jurnal); 2. Verifikasi = kritik eksternal (keaslian fisik) & internal (kredibilitas isi).',
                'Mewawancarai saksi perjuangan lokal di Sidoarjo termasuk pengumpulan data primer (Heuristik).'
              ],
              [
                'Tahap 3-4: Interpretasi & Historiografi',
                'Menafsirkan makna fakta sejarah lalu menuliskannya utuh.',
                '3. Interpretasi = analisis sebab-akibat & hubungkan fakta lokal-nasional-global secara objektif; 4. Historiografi = penulisan kisah sejarah kronologis & sistematis.',
                'Urutan WAJIB penelitian sejarah: Heuristik -> Verifikasi -> Interpretasi -> Historiografi.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Urut Sejarah: Heuristik (cari) -> Verifikasi (uji) -> Interpretasi (tafsir) -> Historiografi (tulis); OJK = 2L Legal-Logis.',
        sources: [
          {
            title: 'Ruangguru — Pengertian Ekonomi Digital',
            url: 'https://www.ruangguru.com/blog/pengertian-ekonomi-digital'
          },
          {
            title: 'Ruangguru — Literasi Finansial',
            url: 'https://www.ruangguru.com/blog/literasi-finansial'
          },
          {
            title: 'Ruangguru — Tahapan Penelitian Sejarah',
            url: 'https://www.ruangguru.com/blog/bagaimana-melakukan-penelitian-sejarah'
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
        title: 'Bab 1 · Semangat Mencari Ilmu & 6 Tanda Waqaf Al-Qur\'an',
        summary: 'Tabel hafalan cepat Bab 1: dalil menuntut ilmu, Ulul Albab, adab belajar, Al-Khawarizmi, dan 6 tanda waqaf.',
        tables: [
          {
            title: 'Tabel 6.1: Dalil Ilmu, Ilmuwan Muslim, & 6 Tanda Waqaf',
            headers: ['Topik / Waqaf', 'Pengertian & Dalil (1 Napas)', 'Hukum / Cara Membaca', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Ilmu & Ulul Albab',
                'Q.S. Al-Mujadilah:11 (angkat derajat); Az-Zumar:9 (Ulul Albab).',
                'H.R. Ibnu Abdil Barri: tuntut ilmu Fardu Ain. Adab: ikhlas, hormat guru, tawadu\', amalkan.',
                'Ulul Albab = berakal jernih. Al-Khawarizmi (Baitul Hikmah) = penemu Aljabar (Al-Jabr).'
              ],
              [
                'Waqaf Lazim (مـ) & قلى',
                'Tanda berhenti utama pada akhir atau tengah ayat.',
                'Lazim (مـ) = WAJIB berhenti; Al-Waqfu Aula (قلى) = lebih utama berhenti.',
                'Mim kecil (مـ) berarti makna sudah sempurna -> wajib berhenti.'
              ],
              [
                'Waslu Aula (صلى) & Jaiz (ج)',
                'Tanda waqaf yang membolehkan menyambung bacaan.',
                'Al-Waslu Aula (صلى) = lebih utama lanjut; Waqaf Jaiz (ج) = boleh berhenti/lanjut.',
                'Shad-Lam-Ya (صلى) dari kata al-washlu artinya menyambung.'
              ],
              [
                'Laa Washal (لا) & Mu\'anaqah',
                'Larangan berhenti dan tanda titik tiga berpasangan (∴...∴).',
                'Laa Washal (لا) = DILARANG berhenti; Mu\'anaqah (∴...∴) = berhenti di SALAH SATU tanda saja.',
                'Jika berhenti di titik tiga ke-1 Mu\'anaqah, wajib lanjut di tanda ke-2.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Mim (مـ) = Wajib berhenti; La (لا) = Dilarang berhenti; Shad-Lam-Ya (صلى) = Utama lanjut; Qaf-Lam-Ya (قلى) = Utama berhenti.',
        sources: [
          {
            title: 'Buku PAI & Budi Pekerti Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Buku Siswa PAI Kelas IX PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Islam_BS_KLS_IX.pdf'
          },
          {
            title: 'Ruangguru — Macam Tanda Waqaf Al-Qur\'an',
            url: 'https://www.ruangguru.com/blog/macam-macam-tanda-waqaf-dalam-al-quran-dan-contohnya'
          },
          {
            title: 'Qur\'an Kemenag RI',
            url: 'https://quran.kemenag.go.id'
          }
        ]
      },
      {
        title: 'Bab 2 & Bab 3 · Hari Akhir (Rukun Iman ke-5) & Adab Pergaulan Islami',
        summary: 'Tabel hafalan cepat Bab 2-3: Kiamat Sugra vs Kubra, 6 tahapan akhirat berurutan, Tabayyun, dan larangan khalwat.',
        tables: [
          {
            title: 'Tabel 6.2: Hari Akhir, 6 Tahapan Akhirat, Tabayyun, & Khalwat',
            headers: ['Materi / Konsep', 'Pengertian & Dalil (1 Napas)', 'Urutan / Ciri / Ketentuan', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Kiamat Sugra vs Kubra',
                'Kematian sebagian (Sugra) vs hancur seluruh alam (Kubra, Al-Qari\'ah).',
                'Tanda Kubra: matahari terbit barat, Dajjal, Ya\'juj Ma\'juj, Nabi Isa. Al-A\'raf:187 = hanya Allah tahu waktu.',
                'Sains: bahan bakar hidrogen matahari habis ~6,5 miliar tahun lagi.'
              ],
              [
                '6 Tahapan Akhirat',
                'Urutan fase alam manusia setelah wafat hingga balasan.',
                '1. Barzakh (kubur) -> 2. Ba\'ats (bangkit) -> 3. Mahsyar (kumpul) -> 4. Hisab (hitung) -> 5. Mizan (timbang) -> 6. Jaza\' (balas).',
                'Penimbangan amal = Yaumul Mizan; padang kumpul luas = Mahsyar.'
              ],
              [
                'Tabayyun & Etika Medsos',
                'Cek kebenaran berita sebelum sebar (Al-Hujurat [49]:6).',
                'Verifikasi sumber asli, tolak ghibah/fitnah, gunakan kata santun di dunia maya.',
                'Menahan diri menyebar berita belum jelas faktanya = Tabayyun.'
              ],
              [
                'Adab Pergaulan & Khalwat',
                'Tata krama dengan sebaya, orang tua, muda, & lawan jenis.',
                'Sebaya = empati; Tua = hormat; Muda = sayang; Jauhi Khalwat (berdua non-mahram di sepi).',
                'Khalwat dilarang keras karena membuka peluang fitnah/maksiat.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Urutan Akhirat: Barzakh -> Ba\'ats (bangkit) -> Mahsyar (kumpul) -> Hisab (hitung) -> Mizan (timbang) -> Jaza\' (balas).',
        sources: [
          {
            title: 'Ruangguru — Tanda Hari Kiamat',
            url: 'https://www.ruangguru.com/blog/tanda-tanda-hari-kiamat-menurut-ajaran-islam'
          },
          {
            title: 'Qur\'an Kemenag RI — Al-A\'raf: 187 & Al-Hujurat: 6',
            url: 'https://quran.kemenag.go.id'
          }
        ]
      },
      {
        title: 'Bab 4 · Penyembelihan Hewan, Ibadah Akikah, & Ibadah Kurban',
        summary: 'Tabel hafalan cepat Bab 4: syarat sembelih 3 saluran, ketentuan akikah matang, dan kurban mentah.',
        tables: [
          {
            title: 'Tabel 6.3: Syariat Penyembelihan, Akikah, & Kurban',
            headers: ['Ibadah / Aspek', 'Pengertian & Dalil (1 Napas)', 'Syarat, Waktu, & Jumlah', 'Cara Pelaksanaan & Kunci SAS'],
            rows: [
              [
                'Penyembelihan Hewan',
                'Mematikan hewan halal sesuai syariat agar halal dimakan.',
                'Penyembelih muslim berakal; alat tajam HARAM tulang/kuku/gigi; hewan halal masih hidup.',
                'Baca Basmalah, putus 3 saluran: napas (hulqum), makan (mari\'), & 2 nadi (wadajain).'
              ],
              [
                'Ibadah Akikah',
                'Syukur kelahiran anak dengan menyembelih kambing.',
                'Utama: hari ke-7 (H.R. Ibnu Majah). Putra = 2 kambing; Putri = 1 kambing.',
                'Kembar 1 putra + 1 putri = 3 kambing. Daging disunahkan dibagikan MATANG.'
              ],
              [
                'Ibadah Kurban',
                'Sunah muakad Iduladha (Q.S. Al-Kautsar:1-3).',
                '10 Zulhijah usai salat Id s.d. 13 Zulhijah (Tasyrik). 1 kambing=1 org; 1 sapi=maks 7 org.',
                'Daging dibagikan MENTAH: 1/3 shohibul kurban, 1/3 tetangga, 1/3 fakir miskin.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Akikah = hari ke-7, Putra 2/Putri 1, dimasak MATANG; Kurban = 10-13 Zulhijah, 1 sapi 7 org, dibagikan MENTAH.',
        sources: [
          {
            title: 'Kompas Skola — Penyembelihan, Akikah, & Kurban',
            url: 'https://www.kompas.com/skola/read/2026/11/03/200000669/kunci-jawaban-pai-kelas-9-halaman-110--penyembelihan-hewan-akikah-dan?page=all'
          },
          {
            title: 'Roboguru Ruangguru — PAI SMP',
            url: 'https://roboguru.ruangguru.com/smp/agama'
          }
        ]
      },
      {
        title: 'Bab 5 · Mengapresiasi Peradaban Daulah Usmani (Turki Usmani)',
        summary: 'Tabel hafalan cepat Bab 5: tokoh pendiri, penaklukan Konstantinopel, kejayaan hukum-arsitektur, dan kemunduran.',
        tables: [
          {
            title: 'Tabel 6.4: Tokoh Kunci, Kejayaan, & Kemunduran Daulah Usmani',
            headers: ['Tokoh / Periode', 'Tahun / Gelar Kunci', 'Peran & Prestasi Utama', 'Warisan & Ibrah SAS'],
            rows: [
              [
                'Usman I (Pendiri)',
                '1299 M (Usman bin Ertugrul)',
                'Mendirikan Daulah Usmani di Anatolia dan menyatukan kabilah Turki.',
                'Keteguhan membangun pemerintahan adil dari wilayah kecil jadi kekuatan besar.'
              ],
              [
                'Muhammad II Al-Fatih',
                'Al-Fatih (29 Mei 1453 M)',
                'Menaklukkan Konstantinopel (usia 21 thn), menjadikannya Istanbul, Hagia Sophia jadi masjid.',
                'Teladan strategi ilmu, keberanian, & penguasaan teknologi sejak muda.'
              ],
              [
                'Sultan Sulaiman I',
                'Al-Qanuni (1520-1566 M)',
                'Puncak keemasan militer & hukum; menyusun kitab undang-undang Qanun Usmani.',
                'Tertib hukum & birokrasi kuat adalah fondasi kemakmuran negara.'
              ],
              [
                'Mimar Sinan & Seni',
                'Kepala Arsitek Kekhalifahan',
                'Merancang Masjid Agung Suleymaniye (Istanbul) & Selimiye (Edirne) plus kaligrafi-keramik Iznik.',
                'Puncak estetika kubah & menara arsitektur Islam mendunia.'
              ],
              [
                'Kemunduran Usmani',
                'Abad 18-20 (Sick Man of Europe)',
                'Krisis sultan, korupsi, pemberontakan Janissari, & tertinggal IPTEK dari Eropa.',
                'Ibrah: wajib kuasai sains-teknologi modern, jaga persatuan, & jauhi korupsi.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: '1299 Pendiri = Usman I; 1453 Konstantinopel = Al-Fatih; Qanun/Puncak = Sulaiman I; Arsitek = Mimar Sinan.',
        sources: [
          {
            title: 'Ruangguru — Sejarah Turki Usmani',
            url: 'https://www.ruangguru.com/blog/sejarah-turki-usmani'
          },
          {
            title: 'Zenius — Sejarah Peradaban & Ilmu Islam',
            url: 'https://www.zenius.net/blog/sejarah-peradaban-islam-ilmu-pengetahuan/'
          },
          {
            title: 'Kompas Skola — Penaklukan Konstantinopel 1453',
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
    description: 'Bab 1 Optimalkan Gerak, Bab 2 Strategi Liga Kelas, Bab 3 Kepemimpinan & Kolaborasi, Bab 4 Cegah Perilaku Sedenter, Bab 5 Pertolongan Pertama (DRABC & RICE)',
    materiTitle: 'Materi Inti Wajib Paham: PJOK Kelas IX Edisi Terbaru (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa PJOK SMP/MTs Kelas IX PDF — Kemendikdasmen (SIBI 2025/2026) & MGMP Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Mengoptimalkan Gerak dalam Berbagai Situasi Permainan & Beladiri',
        summary: 'Tabel hafalan cepat Bab 1: kombinasi gerak Invasi, Net, Lapangan-Atletik, dan Beladiri-Senam.',
        tables: [
          {
            title: 'Tabel 7.1: Kombinasi & Rangkaian Gerak Olahraga dalam Situasi Nyata',
            headers: ['Cabang / Kategori', 'Pengertian (1 Tarikan Napas)', 'Kombinasi Gerak & Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Sepak Bola, Futsal, Basket, Handball',
                'Permainan invasi menyerang wilayah lawan & jaga daerah sendiri.',
                'Dribble-and-pass (futsal/sepak bola); Catch-and-shoot & Pivot 1 kaki (basket); Handball maks 3 langkah.',
                'Throw-in: 2 kaki nempel tanah + lempar 2 tangan atas kepala.'
              ],
              [
                'Voli, Bulu Tangkis, Tenis Meja',
                'Permainan net tanpa kontak fisik langsung antarpemain.',
                'Smash voli: Awalan-Tolakan-Pukulan Melayang-Mendarat. Bulu tangkis: step-and-hit, forehand grip, lob. Pingpong: lambung servis >=16 cm, chop.',
                'Passing bawah terima servis; blocking bendung di atas net.'
              ],
              [
                'Lapangan, Atletik, & Senam',
                'Gerak pukul-lari, lompat, kontrol tubuh matras, & gerak irama.',
                'Kasti/Rounders: 1 babak = Inning, haram lempar kepala. Lompat jauh: awalan-tolakan-melayang-mendarat. Guling depan tumpu tengkuk.',
                'Gerak berirama menilai keluwesan, kontinuitas, & ketepatan ketukan.'
              ],
              [
                'Beladiri (Silat, Taekwondo, Karate)',
                'Kombinasi tangkis, elak, pukul, tendang berdisiplin sportivitas.',
                'Silat (IPSI): elakan tanpa kontak, tendangan sabit. Taekwondo (PBTI): Ap Chagi/Arae Makki. Karate (FORKI): Kata-Kumite, Tsuki-Geri.',
                'Kuda-kuda kokoh kunci keseimbangan tubuh sebelum menendang.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Invasi=dribble-pass/catch-shoot; Smash=Awalan-Tolak-Pukul-Darat; Silat=IPSI; Taekwondo=PBTI; Karate=FORKI.',
        sources: [
          {
            title: 'Buku Siswa PJOK Kelas IX PDF — SIBI Kemendikdasmen',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
          },
          {
            title: 'Katalog Buku PJOK Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-jasmani-olahraga-dan-kesehatan-untuk-smpmts-kelas-ix'
          }
        ]
      },
      {
        title: 'Bab 2 & Bab 3 · Strategi Tim Melalui Liga Kelas, Kepemimpinan, & Kolaborasi',
        summary: 'Tabel hafalan cepat Bab 2-3: sistem liga kelas, 5 peran tim, empati kolaborasi, dan strategi serang-bertahan.',
        tables: [
          {
            title: 'Tabel 7.2: Peran Liga Kelas, Kepemimpinan, Empati, & Pengambilan Keputusan',
            headers: ['Konsep / Peran', 'Pengertian (1 Tarikan Napas)', 'Tugas Utama & Sikap Kunci', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Liga Kelas & Peran Tim',
                'Kompetisi antarkelas berkelanjutan mengasah beragam peran.',
                'Manajer (kelola jadwal & tim), Pelatih (susun taktik), Kapten (motivator), Wasit (isyarat adil), Skorer (catat skor), Jurnalis (liput).',
                'Pelaksanaan liga melatih sportivitas, fair play, & tanggung jawab.'
              ],
              [
                'Kepemimpinan & Empati',
                'Memandu dan menyemangati tim dengan kepekaan menghargai rekan.',
                'Empati memahami perasaan rekan yang gagal cetak gol; komunikasi positif tanpa menyalahkan anggota tim.',
                'Kapten menyemangati kiper usai kebobolan wujud kepemimpinan empatik.'
              ],
              [
                'Kolaborasi & Pengambilan Keputusan',
                'Kerja sama partisipatif memilih taktik cepat serang/bertahan.',
                'Evaluasi posisi lawan -> pilih operan pendek/serangan balik -> rotasi penjagaan saat bertahan.',
                'Kebugaran penunjang: shuttle run (kelincahan) & bleep test (VO2max).'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Skorer=catat angka; Wasit=tegas & adil; Empati=hargai perasaan teman; Taktik cepat butuh kolaborasi.',
        sources: [
          {
            title: 'Roboguru Ruangguru — Penjaskes SMP',
            url: 'https://roboguru.ruangguru.com/smp/penjaskes'
          },
          {
            title: 'Kompas Skola — Kebugaran Jasmani',
            url: 'https://www.kompas.com/skola/read/2020/01/24/060000769/kebugaran-jasmani-pengertian-dan-manfaat?page=all'
          }
        ]
      },
      {
        title: 'Bab 4 & Bab 5 · Pencegahan Perilaku Sedenter & Pertolongan Pertama (DRABC-RICE)',
        summary: 'Tabel hafalan cepat Bab 4-5: bahaya perilaku sedenter & screen time, gaya hidup aktif, jenis cedera, DRABC, dan prosedur RICE.',
        tables: [
          {
            title: 'Tabel 7.3: Gaya Hidup Aktif, Perilaku Sedenter, & Pertolongan Pertama (DRABC & RICE)',
            headers: ['Materi Kesehatan & P3K', 'Pengertian (1 Tarikan Napas)', 'Risiko / Prosedur Langkah Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Gaya Hidup Aktif vs Sedenter',
                'Rutinitas gerak fisik harian vs kebiasaan duduk/rebahan terlalu lama.',
                'Sedenter (screen time HP/TV berlebih) memicu obesitas, lemah jantung, stres mental, turun prestasi belajar, & isolasi sosial.',
                'Solusi: sisipkan jalan kaki, bersepeda, peregangan tiap 30 menit belajar.'
              ],
              [
                'Jenis Cedera & Prinsip DRABC',
                'Klasifikasi cedera olahraga serta cek keselamatan kondisi darurat.',
                'Akut (mendadak: keseleo/kram/memar) vs Kronis (berulang lama). Cek darurat DRABC: Danger (aman), Response, Airway, Breathing, Circulation.',
                'Sebelum menolong korban jatuh, pastikan lokasi aman dulu (Danger).'
              ],
              [
                'Prosedur RICE (24-72 Jam Awal)',
                'Standar pertolongan pertama cedera jaringan lunak (keseleo/memar).',
                'R=Rest (hentikan gerak), I=Ice (kompres es berbalut kain 10-15 mnt), C=Compression (perban elastis tak kebas), E=Elevation (angkat lebih tinggi dari jantung).',
                'JANGAN langsung pijat bengkak akut & jangan tempel es langsung ke kulit!'
              ],
              [
                'Pencegahan & Kotak P3K',
                'Langkah cegah cedera plus perlengkapan darurat sekolah.',
                'Wajib pemanasan dinamis, sepatu sesuai, & pendinginan; isi P3K: kasa steril, antiseptik, perban elastis, plester, termometer.',
                'Cedera berat (patah tulang/ubah bentuk sendi) wajib dirujuk ke dokter/IGD.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Sedenter = malas gerak + screen time; Cek darurat = DRABC; Keseleo/Memar = RICE (Rest-Ice-Compression-Elevation), HARAM pijat!',
        sources: [
          {
            title: 'Zenius — Panduan Olahraga Kebugaran',
            url: 'https://www.zenius.net/blog/10-rekomendasi-olahraga-di-rumah/'
          },
          {
            title: 'Kompas Skola — Pencak Silat',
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
    description: 'Unit 1–2 Kerajinan Tekstil Bahan Alam & Kearifan Lokal; Unit 3–4 Tekstil Bahan Buatan (Sintetis), HPP, & Kewirausahaan',
    materiTitle: 'Materi Inti Wajib Paham: Prakarya Kerajinan Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan Guru Prakarya: Kerajinan SMP/MTs Kelas IX — Kemendikbudristek (SIBI) & Modul Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Prakarya_Kerajinan_BG_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Unit 1–2 · Kerajinan Tekstil Bahan Alam & Kearifan Lokal Daerah',
        summary: 'Tabel hafalan cepat Unit 1-2: serat tumbuhan/hewan, Surface vs Structural Design, fiksasi warna, ergonomis, dan Batik Jetis.',
        tables: [
          {
            title: 'Tabel 8.1: Serat Alam, Teknik Tekstil, Fiksasi, & Kearifan Lokal',
            headers: ['Konsep / Topik', 'Pengertian (1 Tarikan Napas)', 'Ciri / Klasifikasi / Prinsip', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Serat Alam Tumbuhan',
                'Serat selulosa dari biji, batang, daun, atau buah.',
                'Biji (kapas/kapuk), Batang (rami), Daun (nanas/pandan/mendong), Buah (sabut). Pelepah dijemur kering cegah jamur.',
                'Kain katun berasal dari serat biji kapas yang menyerap keringat.'
              ],
              [
                'Serat Alam Hewan',
                'Serat protein alami dari bulu atau kepompong ulat.',
                'Wol dari bulu domba (hangat/tebal); Sutra dari filamen kepompong ulat Bombyx mori (halus/berkilau).',
                'Kain sutra bernilai jual tinggi karena filamen kepompong sangat halus.'
              ],
              [
                'Surface vs Structural',
                'Dua kategori berkarya tekstil berdasar cara bentuknya.',
                'Surface = hias permukaan kain jadi; Structural = susun serat/benang jadi lembaran/karya.',
                'Surface: batik, sulam, bordir, ecoprint. Structural: tenun lungsin-pakan ATBM, rajut, makrame.'
              ],
              [
                'Mordanting / Fiksasi Warna',
                'Penguncian zat warna alam agar tidak mudah luntur.',
                'Tawas = warna cerah/terang; Kapur = warna sedang/kecokelatan; Tunjung = warna tua/gelap.',
                'Pewarna daun mangga/kunyit dikunci tunjung berubah jadi cokelat tua/kehitaman.'
              ],
              [
                'Ergonomis, Tahap, & Batik Jetis',
                'Standar nyaman produk, 4 tahap buat, & ikon Sidoarjo.',
                '5 Ergonomis: guna, nyaman, luwes, aman, indah. 4 Tahap: Rencana->Buat->Finishing->Kemasan. Jurnal Visual = sketsa & sampel.',
                'Sentra batik tradisional khas Sidoarjo berada di Kampung Batik Jetis.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Ulat = sutra; Domba = wol; Hias kain jadi = Surface; Susun benang = Structural; Tawas=terang, Kapur=sedang, Tunjung=gelap.',
        sources: [
          {
            title: 'Buku Prakarya Kerajinan Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Prakarya_Kerajinan_BG_KLS_IX.pdf'
          },
          {
            title: 'Katalog Prakarya Kerajinan IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-prakarya-kerajinan-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Zenius — Sejarah Batik Indonesia',
            url: 'https://www.zenius.net/blog/sejarah-batik-di-indonesia/'
          },
          {
            title: 'Kompas Skola — Kerajinan Tekstil',
            url: 'https://www.kompas.com/skola/read/2023/06/01/060000369/kerajinan-tekstil--pengertian-fungsi-dan-prinsipnya-?page=all'
          }
        ]
      },
      {
        title: 'Unit 3–4 · Kerajinan Tekstil Bahan Buatan (Sintetis), Teknik Modern, & HPP/RAB',
        summary: 'Tabel hafalan cepat Unit 3-4: serat sintetis/semisintetis, teknik modern, penataan display, serta rumus RAB & HPP.',
        tables: [
          {
            title: 'Tabel 8.2: Serat Buatan, Teknik Modern, RAB, Display, & HPP',
            headers: ['Materi / Teknik', 'Pengertian (1 Tarikan Napas)', 'Ciri / Sifat / Langkah', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Serat Sintetis (Polimer)',
                'Serat buatan kimia dari turunan minyak bumi/batu bara.',
                'Poliester, nilon, akrilik: kuat, cepat kering, non-biodegradable, setrika SUHU RENDAH agar tak meleleh.',
                'Spandeks sangat elastis (baju olahraga). Botol plastik PET didaur ulang jadi recycled polyester.'
              ],
              [
                'Serat Semisintetis (Rayon)',
                'Serat olahan kimia berbahan selulosa alami bubur kayu.',
                'Tekstur lembut, jatuh, terasa adem di kulit, dan menyerap keringat lebih baik dari poliester.',
                'Banyak digunakan untuk bahan busana santai, gamis, maupun batik cap modern.'
              ],
              [
                'Teknik Tekstil Modern',
                'Kreasi olah tekstil pakai heat press, jahit tindas, simpul.',
                'Sublimasi (tinta + heat press di poliester); Quilting (2 kain isi dakron jahit tindas); Patchwork (sambung kain perca).',
                'Makrame = simpul tali nilon/kur; Flanel (felt) = kain kempa non-tenun untuk bros.'
              ],
              [
                'RAB, Display, HPP, & Laba',
                'Anggaran bahan produksi, tata pamer, & hitung harga jual.',
                'RAB bahan langsung = komponen inti (kain, benang, resleting). Display perhatikan cahaya & label. HPP = Total Biaya / Jumlah Unit.',
                'Biaya Rp360.000 untuk 24 tas -> HPP = Rp15.000/tas; + laba Rp5.000 -> Harga Jual = Rp20.000.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Setrika sintetis = SUHU RENDAH; HPP/unit = Total Biaya Produksi : Jumlah Produk; Harga Jual = HPP + Laba.',
        sources: [
          {
            title: 'Ruangguru — Kewirausahaan & Produk',
            url: 'https://www.ruangguru.com/blog/pengertian-tujuan-manfaat-kewirausahaan'
          },
          {
            title: 'Ruangguru — Makna Motif Batik Nusantara',
            url: 'https://www.ruangguru.com/blog/makna-motif-batik'
          },
          {
            title: 'Kompas Skola — Karakteristik Kerajinan Tekstil',
            url: 'https://www.kompas.com/skola/read/2023/04/14/053000269/jenis-dan-karakteristik-kerajinan-tekstil-'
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
    description: 'Bab 1 SPLDV, Bab 2 Bangun Ruang Sisi Datar-Lengkung & Perubahan Proporsional, Bab 3 Transformasi Geometri, Bab 4 Peluang & Sampel',
    materiTitle: 'Materi Inti Wajib Paham: Matematika SMP/MTs Kelas IX (SIBI TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa Matematika SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikdasmen SIBI) & MGMP Matematika Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Matematika_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Sistem Persamaan Linear Dua Variabel (SPLDV)',
        summary: 'Tabel hafalan cepat Bab 1: 4 metode SPLDV, kedudukan dua garis, SPLDV pecahan, dan soal cerita.',
        tables: [
          {
            title: 'Tabel 9.1: Metode, Kedudukan Garis, Pecahan, & Soal Cerita SPLDV',
            headers: ['Subtopik SPLDV', 'Pengertian (1 Tarikan Napas)', 'Langkah / Rumus Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Model Umum & 4 Metode',
                'Dua persamaan garis ax+by=c dan dx+ey=f cari nilai (x, y).',
                '1. Grafik (titik potong); 2. Substitusi; 3. Eliminasi (samakan koefisien); 4. Campuran (eliminasi lalu substitusi).',
                'Eliminasi koefisien paling kecil dahulu agar minim salah tanda +/-.'
              ],
              [
                'Kedudukan Dua Garis',
                'Jumlah solusi ditentukan posisi dua garis di Kartesius.',
                'Berpotongan = 1 solusi; Berimpit (kelipatan penuh, mis. 2x+y=6 & 4x+2y=12) = tak hingga; Sejajar (konstanta beda) = 0 solusi.',
                'Garis 2x + 3y = 6 dan 4x + 6y = 10 sejajar -> tidak punya penyelesaian.'
              ],
              [
                'SPLDV Bentuk Pecahan',
                'Persamaan dengan variabel x, y terletak di penyebut.',
                'Misalkan a = 1/x dan b = 1/y jadi linear biasa -> cari a, b -> wajib balik x = 1/a, y = 1/b.',
                '6/x + 6/y = 5 diubah ke 6a + 6b = 5; jangan lupa balik 1/a di langkah akhir!'
              ],
              [
                'Soal Cerita UMKM & Kebun',
                'Aplikasi belanja, tarif parkir, selisih bilangan, geometri.',
                '1. Misalkan x, y; 2. Buat 2 persamaan; 3. Eliminasi-substitusi; 4. Hitung yang ditanya soal!',
                'Persegi panjang: K = 2(p + l) -> p + l = K/2; Luas: L = p x l; selisih = x - y.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Soal cerita: misalkan x,y -> bentuk 2 persamaan -> eliminasi -> baca ulang pertanyaan akhir; soal pecahan: balik x = 1/a!',
        sources: [
          {
            title: 'Buku Siswa Matematika Kelas IX PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Matematika_BS_KLS_IX.pdf'
          },
          {
            title: 'Katalog Matematika Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/matematika-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Ruangguru — Penyelesaian SPLDV',
            url: 'https://www.ruangguru.com/blog/matematika-kelas-8-cara-menyelesaikan-sistem-persamaan-linear-dua-variabel-spldv'
          },
          {
            title: 'Zenius — Substitusi & Eliminasi SPLDV',
            url: 'https://www.zenius.net/blog/persamaan-linear-2-substitusi-eliminasi/'
          }
        ]
      },
      {
        title: 'Bab 2 · Bangun Ruang Sisi Datar, Lengkung, & Perubahan Skala',
        summary: 'Tabel hafalan cepat Bab 2: rumus L & V kubus-balok-prisma-limas-tabung-kerucut-bola, belahan padat, dan skala k.',
        tables: [
          {
            title: 'Tabel 9.2: Rumus Bangun Ruang, Gabungan, & Perubahan Proporsional',
            headers: ['Bangun / Konsep', 'Ciri Kunci (1 Napas)', 'Rumus Luas (L) & Volume (V)', 'Contoh & Jebakan SAS'],
            rows: [
              [
                'Kubus & Balok',
                '6 sisi datar, 12 rusuk, 8 titik sudut.',
                'Kubus: L = 6s^2, V = s^3, d_bidang = s akar 2, d_ruang = s akar 3. Balok: L = 2(pl+pt+lt), V = p x l x t.',
                'Cek soal apakah kotak/bak tertutup penuh atau tanpa tutup!'
              ],
              [
                'Prisma & Limas',
                'Prisma = alas-tutup sama; Limas = punya 1 titik puncak.',
                'Prisma: V = L_alas x t, L = 2.L_alas + K_alas x t. Limas: V = 1/3 x L_alas x t, L = L_alas + L_sisi_tegak.',
                'Tinggi segitiga tegak limas persegi = Pythagoras akar((s/2)^2 + t_limas^2).'
              ],
              [
                'Tabung',
                '3 sisi (2 lingkaran + 1 selimut), 2 rusuk lengkung.',
                'V = pi.r^2.t | L_lengkap = 2.pi.r(r+t) | L_tanpa_tutup = pi.r^2 + 2.pi.r.t.',
                'Gunakan pi = 22/7 untuk r kelipatan 7; selain itu pakai 3,14.'
              ],
              [
                'Kerucut',
                '2 sisi (alas lingkaran + selimut), 1 puncak, pelukis s.',
                's = akar(r^2+t^2) | V = 1/3.pi.r^2.t | L_selimut = pi.r.s | L_total = pi.r(r+s).',
                'Triple langganan SAS: (6, 8 -> s=10) dan (5, 12 -> s=13).'
              ],
              [
                'Bola & Belahan Padat',
                '1 sisi lengkung berjarak sama dari titik pusat.',
                'V = 4/3.pi.r^3 | L_bola = 4.pi.r^2 | Belahan BERONGGA = 2.pi.r^2 | Belahan PADAT = 3.pi.r^2.',
                'Jebakan: belahan semangka PADAT (r=14) -> L = 3 x 22/7 x 14 x 14 = 1.848 cm^2.'
              ],
              [
                'Gabungan & Faktor Skala k',
                'Bangun ditumpuk atau seluruh ukuran dikali faktor k.',
                'Gabungan: sisi berimpit di dalam TIDAK dihitung! Skala k penuh: L_baru = k^2.L; V_baru = k^3.V.',
                'Jika HANYA r tabung dikali 2 & t tetap -> V jadi 2^2 x 1 = 4 kali!'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Belahan PADAT = 3.pi.r^2 (ada tutup datar!); Gabungan = buang sisi dempet dalam; Skala penuh k -> Luas k^2, Volume k^3.',
        sources: [
          {
            title: 'Ruangguru — Luas & Volume Bangun Ruang',
            url: 'https://www.ruangguru.com/blog/rumus-luas-dan-volume-bangun-ruang'
          },
          {
            title: 'Ruangguru — Luas & Volume Kerucut',
            url: 'https://www.ruangguru.com/blog/rumus-luas-dan-volume-kerucut'
          },
          {
            title: 'Zenius — Rumus Tabung',
            url: 'https://www.zenius.net/blog/rumus-tabung/'
          },
          {
            title: 'Zenius — Rumus Kerucut',
            url: 'https://www.zenius.net/blog/rumus-kerucut/'
          }
        ]
      },
      {
        title: 'Bab 3 · Transformasi Geometri (Translasi, Refleksi, Rotasi, & Dilatasi)',
        summary: 'Tabel hafalan cepat Bab 3: rumus bayangan (x\', y\') pusat O(0,0) maupun pusat P(a,b) serta perubahan luas.',
        tables: [
          {
            title: 'Tabel 9.3: Rumus Lengkap Transformasi Geometri (x, y) -> (x\', y\')',
            headers: ['Transformasi', 'Pengertian & Sifat', 'Rumus Bayangan (x\', y\')', 'Contoh & Soal Balik SAS'],
            rows: [
              [
                'Translasi T(a, b)',
                'Pergeseran mendatar a, tegak b (bentuk & luas tetap).',
                '(x, y) -> (x + a, y + b). Translasi berurutan cukup dijumlahkan.',
                'Cari titik ASAL dari bayangan: (x\' - a, y\' - b).'
              ],
              [
                'Refleksi Sumbu & O(0,0)',
                'Pencerminan jarak sama berlawanan arah (isometri).',
                'sb-X -> (x,-y) | sb-Y -> (-x,y) | O(0,0) -> (-x,-y) | y=x -> (y,x) | y=-x -> (-y,-x).',
                'A(3, -5) cermin sb-X -> (3, 5), lalu cermin sb-Y -> (-3, 5).'
              ],
              [
                'Refleksi x = h & y = k',
                'Pencerminan terhadap garis tegak x=h atau mendatar y=k.',
                'Garis x = h -> (2h - x, y). Garis y = k -> (x, 2k - y).',
                '(4, 1) dicerminkan garis x = 2 -> (2(2) - 4, 1) = (0, 1).'
              ],
              [
                'Rotasi O(0,0) & P(a,b)',
                'Putar +90 (lawan jarum jam) atau -90 (searah jarum jam).',
                'Pusat O: +90 -> (-y, x); -90/+270 -> (y, -x); 180 -> (-x, -y).',
                'Pusat P(a, b): kurangi (x-a, y-b), putar rumus O, lalu tambah lagi (a, b).'
              ],
              [
                'Dilatasi O(0,0) & P(a,b)',
                'Ubah ukuran dengan faktor skala k (luas jadi k^2 kali).',
                'Pusat O -> (kx, ky). Pusat P(a, b) -> (a + k(x - a), b + k(y - b)). Luas baru = k^2 x Luas awal.',
                'B(5, -1) dilatasi P(2, 3) k=3 -> (2+3(3), 3+3(-4)) = (11, -9).'
              ],
              [
                'Bab 4: Peluang & Sampel',
                'Nilai kemungkinan kejadian & cara pilih sampel acak representatif.',
                'P(A) = n(A)/n(S) (0<=P<=1); Peluang Empiris = f(A)/N; Frekuensi Harapan Fh = P(A) x N. Pilih sampel tak bias.',
                'Dadu ganjil P=3/6=1/2; lempar 60x -> Fh = 1/2 x 60 = 30 kali.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Pusat P(a,b) bukan (0,0): pakai jurus "geser ke nol, hitung, kembalikan ke P(a,b)": x\' = a + k(x-a), y\' = b + k(y-b)!',
        sources: [
          {
            title: 'Ruangguru — Transformasi Geometri',
            url: 'https://www.ruangguru.com/blog/pengertian-dan-jenis-jenis-transformasi-geometri'
          },
          {
            title: 'Zenius — Konsep & Rumus Translasi',
            url: 'https://www.zenius.net/blog/konsep-dan-rumus-translasi/'
          },
          {
            title: 'Zenius — Konsep & Rumus Dilatasi',
            url: 'https://www.zenius.net/blog/konsep-dan-rumus-dilatasi/'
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
    description: 'Bab 1 Pancasila-UUD-NKRI, Bab 2 Hak & Kewajiban, Bab 3 Kemerdekaan Berpendapat, Bab 4 Tradisi-Kearifan Lokal, Bab 5 Keutuhan NKRI',
    materiTitle: 'Materi Inti Wajib Paham: Pendidikan Pancasila Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa Pendidikan Pancasila SMP/MTs Kelas IX Edisi Revisi — Kemendikdasmen (SIBI) & MGMP PPKn Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Pendidikan-Pancasila-BS-KLS-IX.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 · Pancasila, Pembukaan UUD 1945, Dinamika, & Hierarki Peraturan',
        summary: 'Tabel hafalan cepat Bab 1: Pokok Pikiran Pembukaan UUD 1945, Hierarki UU 12/2011, Dinamika Sejarah, & Ideologi Terbuka.',
        tables: [
          {
            title: 'Tabel 10.1: Pancasila, Pembukaan UUD 1945, Ideologi, & Hierarki UU',
            headers: ['Konsep / Materi', 'Pengertian (1 Tarikan Napas)', 'Ciri / Pembagian / Urutan', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Formal-Material & 4 Pokok',
                'Pancasila tercantum di Alinea IV UUD 1945 & menjiwai seluruh UU.',
                'Pokok I=Persatuan (Sila 3); II=Keadilan (Sila 5); III=Kedaulatan (Sila 4); IV=Ketuhanan-Kemanusiaan (1&2).',
                'Pembukaan UUD 1945 memuat dasar negara -> sifatnya tetap, tak boleh diubah.'
              ],
              [
                'Hierarki UU No. 12/2011',
                'Tata urutan kekuatan hukum peraturan nasional RI.',
                '1. UUD 1945 -> 2. Tap MPR -> 3. UU/Perppu -> 4. PP -> 5. Perpres -> 6. Perda Prov -> 7. Perda Kab/Kota.',
                'Aturan lebih rendah tak boleh bertentangan dengan yang lebih tinggi (lex superior).'
              ],
              [
                'Dinamika Lintas Masa',
                'Tantangan penerapan Pancasila sejak 1945 hingga Reformasi.',
                '1945-1959: PKI Madiun 1948, DI/TII, RMS; Orla (59-66): Dekrit 5 Juli 1959, G30S; Orba: murni-konsekuen; Reformasi: globalisasi.',
                'Upaya ganti Pancasila awal merdeka (1945-1959) = PKI Madiun 1948 & DI/TII.'
              ],
              [
                'Ideologi Terbuka (3 Nilai)',
                'Nilai dasarnya tetap, penjabaran ikuti perkembangan zaman.',
                'Nilai Dasar = 5 Sila tetap; Nilai Instrumental = pasal UUD/UU/PP; Nilai Praksis = tindakan sehari-hari.',
                'Pasal UU = Nilai Instrumental; gotong royong & toleransi di sekolah = Nilai Praksis.'
              ],
              [
                '4 Pilar & Bhinneka-NKRI',
                '4 Pilar: Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI.',
                'Semboyan dari Kitab Sutasoma (Mpu Tantular); NKRI final di Pasal 1(1) & 37(5) UUD 1945.',
                'Menghargai teman beda suku/agama saat kerja kelompok wujud persatuan di sekolah.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: '5 Sila = Nilai Dasar; UU/PP = Nilai Instrumental; gotong royong = Nilai Praksis; Urut UU: UUD->Tap MPR->UU/Perppu->PP->Perpres->Perda.',
        sources: [
          {
            title: 'Buku Pendidikan Pancasila Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-pancasila-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Ruangguru — Sejarah & Rumusan Pancasila',
            url: 'https://www.ruangguru.com/blog/sejarah-lahirnya-pancasila-pengertian-tokoh-dan-rumusan'
          },
          {
            title: 'Kompas Skola — Penerapan Pancasila Lintas Masa',
            url: 'https://www.kompas.com/skola/read/2021/04/14/152113969/penerapan-pancasila-dari-masa-ke-masa'
          },
          {
            title: 'Kompas Skola — Pancasila & Pembukaan UUD 1945',
            url: 'https://www.kompas.com/skola/read/2021/07/15/132944669/hubungan-pancasila-dengan-pembukaan-uud-1945'
          }
        ]
      },
      {
        title: 'Bab 2 · Hak dan Kewajiban Warga Negara Secara Seimbang',
        summary: 'Tabel hafalan cepat Bab 2: keseimbangan hak-kewajiban serta pasal wajib UUD NRI 1945 (27, 23A, 30, 31, 28J).',
        tables: [
          {
            title: 'Tabel 10.2: Harmonisasi & Pasal Kunci Hak-Kewajiban UUD NRI 1945',
            headers: ['Pasal / Konsep', 'Bunyi Pokok (1 Tarikan Napas)', 'Kewajiban / Batasan Terkait', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Harmonisasi Hak-Kewajiban',
                'Hak sah diterima; kewajiban wajib ditunaikan seimbang.',
                'Tuntut hak tanpa kewajiban picu konflik. Solusi pengingkaran = edukasi hukum + sanksi tegas adil.',
                'Berhak kelas bersih wajib piket; melanggar rambu/buang sampah ke sungai = ingkar kewajiban.'
              ],
              [
                'Pasal 27 Ayat (1), (2), (3)',
                '(1) Sama di hukum; (2) Kerja & hidup layak; (3) Bela negara.',
                'Wajib patuh hukum tanpa kecuali (27:1) & bela negara sesuai profesi (27:3).',
                'Pelajar bela negara lewat belajar tekun, jaga persatuan, & ukir prestasi.'
              ],
              [
                'Pasal 23A & Pasal 30(1)',
                '23A = Pajak diatur UU; 30(1) = Hak-kewajiban Hankam.',
                'Pajak taat untuk bangun sekolah & jalan raya; Pertahanan Sishankamrata (TNI-Polri + rakyat).',
                'Menghindari pajak negara termasuk pengingkaran kewajiban terhadap Pasal 23A.'
              ],
              [
                'Pasal 31(1)-(2) & 28J',
                '31 = Hak & wajib pendidikan dasar; 28J = Pembatasan HAM.',
                '28J: wajib hormati HAM orang lain & tunduk pembatasan UU (moral, agama, keamanan, ketertiban).',
                'Hak berkendara dibatasi wajib helm & SIM demi keselamatan bersama.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: '27(1)=Hukum; 27(2)=Kerja; 27(3)=Bela Negara; 23A=Pajak; 30(1)=Hankam; 31=Pendidikan; 28J=Batasan HAM.',
        sources: [
          {
            title: 'Roboguru Ruangguru — PPKn SMP',
            url: 'https://roboguru.ruangguru.com/smp/ppkn'
          },
          {
            title: 'Kompas Skola — Hak Warga Negara UUD 1945',
            url: 'https://www.kompas.com/skola/read/2021/01/13/135539669/hak-warga-negara-indonesia-dalam-uud-1945'
          },
          {
            title: 'Kompas Skola — Hak & Kewajiban UUD 1945',
            url: 'https://www.kompas.com/skola/read/2022/10/10/123000269/hak-dan-kewajiban-warga-negara-indonesia-sesuai-uud-1945'
          }
        ]
      },
      {
        title: 'Bab 3 · Kemerdekaan Berpendapat pada Era Keterbukaan Informasi',
        summary: 'Tabel hafalan cepat Bab 3: Pasal 28E(3)-28F, UU No. 9/1998, lokasi terlarang unjuk rasa, UU KIP 14/2008, & etika digital.',
        tables: [
          {
            title: 'Tabel 10.3: Konstitusi, UU 9/1998, KIP 14/2008, & Etika Digital',
            headers: ['Dasar Hukum / Konsep', 'Isi Pokok (1 Tarikan Napas)', 'Asas / Prosedur / Pengecualian', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Pasal 28, 28E(3), & 28F',
                'Jaminan bebas berserikat, berpendapat, & akses informasi.',
                '28E(3) = kemerdekaan berpendapat; 28F = hak berkomunikasi & memperoleh informasi.',
                'Bebas berpendapat tetap dibatasi fakta, martabat orang lain, & ketertiban.'
              ],
              [
                'UU No. 9/1998 (5 Asas)',
                'Aturan unjuk rasa, pawai, rapat umum, & mimbar bebas.',
                '5 Asas: seimbang hak-kewajiban, musyawarah, kepastian hukum, proporsionalitas, manfaat.',
                'Surat pemberitahuan ke Polri wajib paling lambat 3 x 24 jam sebelumnya.'
              ],
              [
                'Lokasi Terlarang & Sekolah',
                'Objek vital yang dilarang untuk tempat berdemonstrasi.',
                'Dilarang di istana presiden, tempat ibadah, rumah sakit, instalasi militer, objek vital.',
                'Di sekolah, salurkan aspirasi resmi melalui musyawarah OSIS, MPK, atau kotak saran.'
              ],
              [
                'UU KIP 14/2008 & Etika Medsos',
                'Payung keterbukaan informasi badan publik & diskusi digital.',
                'Akses data lewat PPID; aduan resmi via SP4N-LAPOR!. Dikecualikan: rahasia negara & data privasi.',
                'Kritik medsos wajib faktual & santun sesuai Pancasila; tolak hoaks, hate speech, & doxing.'
              ],
              [
                'Bab 4-5: Budaya & Keutuhan NKRI',
                'Lestarikan kearifan lokal & jaga persatuan wilayah Nusantara.',
                'Bab 4: jaga budaya lokal di era global. Bab 5: Wawasan Nusantara, bela negara, & tolak ancaman pemecah NKRI.',
                'Mengenalkan Batik Jetis Sidoarjo & menolak disinformasi perpecah bangsa.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: '28E(3)=Berpendapat; 28F=Informasi; Lapor Polri=3x24 jam; Aduan resmi=SP4N-LAPOR!/PPID; tolak hoaks & doxing.',
        sources: [
          {
            title: 'Zenius — Sejarah Perkembangan Demokrasi Indonesia',
            url: 'https://www.zenius.net/blog/sejarah-perkembangan-demokrasi-indonesia/'
          },
          {
            title: 'Kompas Skola — Kebebasan Berpendapat UU 9/1998',
            url: 'https://www.kompas.com/skola/read/2020/03/27/200000869/kebebasan-menyampaikan-pendapat'
          },
          {
            title: 'Kompas Skola — Kemerdekaan Berpendapat Kelas 9',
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
    description: 'Bab 1 Koordinasi & Homeostasis, Bab 2 Zat Aditif & Adiktif, Bab 3 Reproduksi Manusia, Bab 4 Pewarisan Sifat & Bioteknologi, Bab 5 Listrik-Magnet-Energi Alternatif, Bab 6 Isu Lingkungan',
    materiTitle: 'Materi Inti Wajib Paham: IPA SMP/MTs Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Siswa IPA SMP/MTs Kelas IX Edisi Revisi — Kemendikdasmen (SIBI 2025/2026) & MGMP IPA Sidoarjo',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPA_BS_KLS_IX_Rev.pdf'
    },
    materiSections: [
      {
        title: 'Bab 1 & Bab 2 · Sistem Koordinasi-Homeostasis serta Zat Aditif & Zat Adiktif',
        summary: 'Tabel hafalan cepat Bab 1-2: neuron & biolistrik, refleks, hormon & mata, homeostasis ADH, zat aditif pangan, dan zat adiktif.',
        tables: [
          {
            title: 'Tabel 11.1: Koordinasi Saraf-Hormon, Homeostasis, Zat Aditif, & Zat Adiktif',
            headers: ['Sistem / Materi', 'Organ / Jenis (1 Napas)', 'Mekanisme / Dampak / Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Saraf, Biolistrik, & Otak',
                'Neuron (dendrit, badan sel, akson bermielin).',
                'Biolistrik = aliran ion Na+/K+ + ATP. Serebrum (pikir), Serebelum (seimbang), Medula Oblongata (napas/jantung).',
                'Refleks: Reseptor -> Sensorik -> Sumsum Tulang Belakang -> Motorik -> Efektor.'
              ],
              [
                'Hormon, Mata, & Homeostasis',
                'Endokrin, indra penglihat, & pengatur suhu-cairan tubuh.',
                'Insulin (turun gula) vs Glukagon (naik); Tiroksin; Adrenalin. Miopi = cekung (-). Suhu tetap 37 C; ADH atur reabsorpsi air ginjal.',
                'Kurang minum -> hipotalamus picu ADH -> ginjal serap air -> urine pekat.'
              ],
              [
                'Zat Aditif Makanan',
                'Bahan tambahan pangan pewarna, pemanis, pengawet, penyedap.',
                'Alami: kunyit (kuning), daun suji (hijau), gula tebu, garam. Buatan: tartrazin, sakarin/aspartam, natrium benzoat, MSG.',
                'Penggunaan pengawet sintetis berlebihan atau bahan berbahaya (boraks/formalin) dilarang.'
              ],
              [
                'Zat Adiktif & Pencegahan',
                'Zat pemicu ketergantungan kerja sistem saraf pusat.',
                'Narkotika (morfin/ganja), Psikotropika (ekstasi/diazepam), Adiktif non-narkotika (nikotin rokok, kafein kopi, alkohol).',
                'Tolak penyalahgunaan NAPZA; kenali batas aman & dampak kerusakan saraf serta hukum.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Refleks lewat Sumsum Tulang Belakang; ADH naik saat haus; Aditif = tambahan pangan vs Adiktif = bikin candu.',
        sources: [
          {
            title: 'Buku IPA Kelas IX Edisi Revisi PDF — SIBI Kemendikdasmen',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPA_BS_KLS_IX_Rev.pdf'
          },
          {
            title: 'Ruangguru — Biolistrik Saraf Kelas 9',
            url: 'https://www.ruangguru.com/blog/ipa-kelas-9-bisakah-kita-memiliki-energi-listrik-seperti-electro'
          },
          {
            title: 'Ruangguru — Zat Aditif Pangan',
            url: 'https://www.ruangguru.com/blog/apa-sih-zat-aditif-itu'
          },
          {
            title: 'Ruangguru — Zat Adiktif & Psikotropika',
            url: 'https://www.ruangguru.com/blog/apa-saja-yang-termasuk-zat-adiktif'
          }
        ]
      },
      {
        title: 'Bab 3 & Bab 4 · Sistem Reproduksi Manusia, Pewarisan Sifat (Mendel), & Bioteknologi',
        summary: 'Tabel hafalan cepat Bab 3-4: organ reproduksi & menstruasi, DNA-kromosom, Hukum Mendel monohibrid-dihibrid, dan bioteknologi.',
        tables: [
          {
            title: 'Tabel 11.2: Reproduksi, Genetika Mendel, & Bioteknologi Konvensional-Modern',
            headers: ['Konsep / Hukum', 'Komponen Kunci (1 Napas)', 'Mekanisme / Rasio / Perbedaan', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Reproduksi Pria-Wanita',
                'Organ penghasil gamet, pematangan, & tempat janin.',
                'Pria: testis, epididimis (matang sperma), vas deferens. Wanita: ovarium, tuba fallopi (fertilisasi), uterus (rahim).',
                'Ovulasi terjadi hari ke-14 siklus 28 hari; HIV serang sel imun limfosit T.'
              ],
              [
                'Kromosom, DNA, & Gen',
                'Materi pembawa informasi genetik pewarisan sifat induk.',
                'Gen = segmen DNA penentu sifat. Alel dominan (huruf kapital, mis. U) menutupi resesif (huruf kecil, u). Homozigot (UU) vs Heterozigot (Uu).',
                'Fenotipe = sifat tampak (bunga ungu); Genotipe = susunan gen pembawanya (UU/Uu).'
              ],
              [
                'Hukum I & II Mendel',
                'Segregasi bebas alel & pengelompokan bebas dua sifat beda.',
                'Monohibrid (1 sifat, Uu x Uu): Rasio Genotipe F2 = 1:2:1 (UU:Uu:uu), Fenotipe = 3:1 (75%:25%). Dihibrid (2 sifat, BbKk x BbKk) = 9:3:3:1.',
                'Persilangan dihibrid 160 tanaman hasilkan sifat dominan penuh ~ (9/16) x 160 = 90 tanaman.'
              ],
              [
                'Bioteknologi Konvensional',
                'Pemanfaatan mikroba langsung lewat fermentasi anaerob sederhana.',
                'Tempe (Rhizopus oryzae), Tape (Saccharomyces cerevisiae), Yogurt (Lactobacillus bulgaricus), Kecap (Aspergillus wentii).',
                'Alat sederhana, tak butuh sterilitas tinggi, mikroba memecah substrat tanpa oksigen.'
              ],
              [
                'Bioteknologi Modern',
                'Rekayasa genetika tingkat DNA/sel dengan peralatan canggih.',
                'Rekayasa genetika/DNA rekombinan (insulin manusia oleh bakteri E. coli), Kultur jaringan tumbuhan, Kloning, Bayi tabung.',
                'Mampu menyisipkan gen unggul spesifik & hasilkan bibit seragam bebas penyakit dalam waktu cepat.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Fertilisasi = Tuba Fallopi; Monohibrid F2 = 3:1; Dihibrid F2 = 9:3:3:1; Fermentasi = Konvensional vs DNA Rekombinan = Modern.',
        sources: [
          {
            title: 'Zenius — Sistem Reproduksi Manusia',
            url: 'https://www.zenius.net/blog/sistem-reproduksi-pria-dan-gangguannya/'
          },
          {
            title: 'Ruangguru — Konsep Pewarisan Sifat',
            url: 'https://www.ruangguru.com/blog/konsep-pewarisan-sifat-pada-makhluk-hidup'
          },
          {
            title: 'Ruangguru — Hukum Mendel I & II',
            url: 'https://www.ruangguru.com/blog/mengenal-hukum-mendel-tentang-pewarisan-sifat-makhluk-hidup'
          },
          {
            title: 'Ruangguru — Bioteknologi Konvensional & Modern',
            url: 'https://www.ruangguru.com/blog/pengertian-penggolongan-dan-penerapan-bioteknologi'
          }
        ]
      },
      {
        title: 'Bab 5 & Bab 6 · Listrik-Magnet-Energi Alternatif serta Isu-Isu Lingkungan',
        summary: 'Tabel hafalan cepat Bab 5-6: Ohm, Seri-Paralel, biaya kWh, Trafo, energi terbarukan, sampah plastik, pemanasan global, & pangan.',
        tables: [
          {
            title: 'Tabel 11.3: Kelistrikan, Transformator, Energi Alternatif, & Isu Lingkungan',
            headers: ['Materi / Topik', 'Konsep Inti (1 Tarikan Napas)', 'Rumus / Dampak / Solusi Kunci', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Statis, Ohm, & Seri-Paralel',
                'Gaya muatan Coulomb serta aliran V-I-R rangkaian.',
                'F = k.q1.q2/r^2 | V = I.R | Seri: I sama, 1 putus mati semua | Paralel: V sama, rumah pakai paralel agar mandiri.',
                'V=12 V, R=24 ohm -> I=0,5 A. Jarak r jadi 2x -> gaya Coulomb turun jadi 1/4x.'
              ],
              [
                'Biaya kWh, Lorentz, & Trafo',
                'Hitung rekening listrik, gaya kawat magnet, & pengubah tegangan.',
                'W(kWh) = (Watt x jam x hari)/1.000 | Trafo: Vp/Vs = Np/Ns. Step-Up (Ns>Np), Step-Down (Ns<Np).',
                '200 W x 5 jam x 30 hr = 30 kWh x Rp1.500 = Rp45.000. Vp=220, Np=1200, Ns=300 -> Vs=55 V.'
              ],
              [
                'Energi Alternatif Terbarukan',
                'Pembangkit bersih ramah lingkungan pengganti fosil batu bara.',
                'PLTS (panel fotovoltaik ubah cahaya surya langsung jadi listrik), PLTB (angin), mikrohidro, geotermal, biogas.',
                'Mengurangi emisi karbon pembangkit fosil & mendukung transisi energi bersih.'
              ],
              [
                'Sampah Plastik & Pemanasan Global',
                'Krisis limbah non-biodegradable serta efek rumah kaca berlebih.',
                'Antropogenik: emisi CO2, metana CH4, NO2 perangkap panas atmosfer (ambang batas 1,5 C) picu leleh es kutub & naik air laut.',
                'Kurangi plastik sekali pakai (3R/daur ulang), hemat listrik, tanam pohon, & energi bersih.'
              ],
              [
                'Krisis Energi & Ketahanan Pangan',
                'Keterkaitan perubahan iklim dengan ketersediaan energi & pangan.',
                'Cuaca ekstrem rusak panen; atasi lewat efisiensi energi, diversifikasi pangan lokal, kompos organik, & cegah food waste.',
                'Siswa berperan lewat bawa botol minum/tumbler ulang pakai & tidak membuang makanan.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Biaya=(Watt.Jam.Hari/1000)xTarif; Trafo Vp/Vs=Np/Ns; Pemanasan global akibat gas CO2/CH4 perangkap panas matahari!',
        sources: [
          {
            title: 'Zenius — Rumus Hukum Ohm',
            url: 'https://www.zenius.net/blog/rumus-hukum-ohm/'
          },
          {
            title: 'Ruangguru — Mengenal Energi Alternatif',
            url: 'https://www.ruangguru.com/blog/mengenal-energi-alternatif'
          },
          {
            title: 'Ruangguru — Menanggulangi Pemanasan Global',
            url: 'https://www.ruangguru.com/blog/ipa-kelas-7-cara-cara-menanggulangi-pemanasan-global'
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
    description: 'Seni Rupa Unit 1–4: Unsur-Prinsip, Perspektif, Grafis, Poster, Lukis-Patung & Pameran; Seni Musik Edisi Revisi Bab I–V: Unsur & Interval, Era Musik, Apresiasi, Menciptakan Lagu & Bermain Alat Musik',
    materiTitle: 'Materi Inti Wajib Paham: Seni Budaya Kelas IX Edisi Revisi (TA 2026-2027)',
    textbookReference: {
      title: 'Buku Panduan Guru Seni Rupa & Seni Musik (Edisi Revisi 2025/2026) Kelas IX — Kemendikdasmen (SIBI)',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Seni_Musik_BG_KLS_IX_Rev.pdf'
    },
    materiSections: [
      {
        title: 'Bagian 1 · Seni Rupa: Unsur, Perspektif, Grafis, Lukis-Patung, & Pameran',
        summary: 'Tabel hafalan cepat Bagian 1: warna, perspektif, poster, aliran lukis, 4 teknik grafis, patung, apresiasi, & pameran.',
        tables: [
          {
            title: 'Tabel 12.1: Unsur, Perspektif, Grafis, Lukis-Patung, & Pameran',
            headers: ['Topik Seni Rupa', 'Pengertian (1 Tarikan Napas)', 'Jenis / Teknik / Tahapan', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Warna, Perspektif, Poster',
                'Campuran warna, ilusi ruang 3D, & media kampanye.',
                'Primer: M-K-B. Sekunder: B+K=Hijau, M+K=Jingga, M+B=Ungu. Perspektif: horizon + 1/2 titik lenyap.',
                'Poster wajib punya focal point & tipografi jelas. Arah cahaya atur highlight-bayangan.'
              ],
              [
                'Aliran & Teknik Lukis',
                'Ekspresi estetis pada bidang datar dua dimensi.',
                'Representatif (realis/naturalis); Deformatif (kubisme=geometris, ekspresionisme); Abstrak. Aquarel (tipis) vs Plakat (tebal).',
                'Wajah dipecah kubus-silinder = Kubisme; cat air transparan = Aquarel.'
              ],
              [
                '4 Teknik Seni Grafis',
                'Karya cetak 2D berulang menggunakan acuan cetak.',
                '1. Cetak Tinggi (bagian timbul: stempel/cukil); 2. Cetak Dalam (gores plat); 3. Cetak Datar (litografi); 4. Cetak Saring (sablon).',
                'Sablon kaos memakai kain screen berpori & rakel = Cetak Saring (serigrafi).'
              ],
              [
                'Teknik Patung (3D)',
                'Karya trimatra bervolume dilihat dari segala arah.',
                'Pahat (kurangi batu/kayu); Butsir (bentuk tanah liat/plastisin); Cor/Cetak (tuang); Merakit.',
                'Membentuk batu padas atau kayu jati keras memakai teknik Pahat.'
              ],
              [
                'Jurnal, Apresiasi, Pameran',
                'Dokumentasi sketsa, kritik santun, & sajian publik.',
                'See-Think-Wonder; Umpan Balik: Klarifikasi->Positif->Perhatian->Saran. Kritik: Deskripsi->Analisis->Interpretasi->Evaluasi.',
                'Pameran 32 siswa khusus lukisan di aula = Kelompok, Homogen, Indoor. Kurasi = seleksi mutu.'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Screen & rakel = Cetak Saring; cukil/stempel = Cetak Tinggi; cat tipis = Aquarel; kotak = Kubisme; 1 jenis = Homogen.',
        sources: [
          {
            title: 'Buku Seni Rupa Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-seni-rupa-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Kompas Skola — 4 Teknik Seni Grafis',
            url: 'https://www.kompas.com/skola/read/2024/04/25/170000169/mengenal-4-jenis-seni-grafis'
          },
          {
            title: 'Kompas Skola — Perencanaan Pameran Seni Rupa',
            url: 'https://www.kompas.com/skola/read/2024/05/27/110000769/6-perencanaan-pameran-seni-rupa-yang-perlu-diketahui?page=all'
          }
        ]
      },
      {
        title: 'Bagian 2 · Seni Musik (Edisi Revisi Bab I–V): Unsur-Interval, Era, Apresiasi, Cipta Lagu, & Instrumen',
        summary: 'Tabel hafalan cepat Bagian 2: teknik vokal, unsur-interval musik, tangga nada-birama, sumber bunyi-ansambel, & cipta lagu metronom.',
        tables: [
          {
            title: 'Tabel 12.2: Unsur & Interval Musik, Vokal, Klasifikasi Instrumen, & Ansambel',
            headers: ['Bab / Topik Musik', 'Pengertian (1 Tarikan Napas)', 'Unsur / Klasifikasi / Aturan Baku', 'Contoh & Kunci SAS'],
            rows: [
              [
                'Bab I: Unsur, Vokal, & Interval',
                'Nada, ritmis, jarak antarnada (interval melodik/harmonik), & vokal.',
                'Melodi, Harmoni, Ritme, Interval Melodik (berurutan) vs Harmonik (serempak). Vokal: Diafragma, Artikulasi, Intonasi, Phrasering, Ambitus.',
                'Wanita: Sopran-Mezosopran-Alto; Pria: Tenor-Bariton-Bas. Resonansi kepala nada tinggi.'
              ],
              [
                'Bab I & II: Tangga Nada, Tempo, Era',
                'Susunan nada, birama, dinamika ekspresi, & perkembangan era musik.',
                'Diatonis 7 nada vs Pentatonis 5 nada (Pelog/Slendro). Birama 3/4 = 3 ketuk not 1/4. Tempo Largo < Moderato < Allegro. Era Klasik-Modern.',
                'Crescendo (<) = berangsur keras menuju forte (f); Decrescendo (>) = melembut.'
              ],
              [
                'Bab III & IV: Apresiasi & Cipta Lagu',
                'Ulasan kritis lagu & proses menyusun melodi bermetronom.',
                'Apresiasi ("Berita kepada Kawan", "Bento") muat identitas-deskripsi-analisis-kesimpulan. Aransemen jaga melodi pokok; Metronom patok tempo.',
                'Struktur lagu: Intro-Verse-Chorus-Bridge-Coda; Kanon = sahut; Akapela = tanpa alat.'
              ],
              [
                'Bab V: Alat Musik & Ansambel',
                'Klasifikasi sumber bunyi dan sajian ansambel sejenis vs campuran.',
                'Idiofon (angklung, gamelan, kolintang); Membranofon (kendang); Kordofon (sasando, gitar); Aerofon (suling, recorder). Fungsi: Melodis/Harmonis/Ritmis.',
                'Angklung dimainkan bergantian gotong royong; gitar = Kordofon pengiring akor (Harmonis).'
              ]
            ]
          }
        ],
        keyPoints: [],
        thinkingPattern: 'Asal getaran = Idiofon/Membranofon/Kordofon/Aerofon; Fungsi ansambel = Melodis/Harmonis/Ritmis; Interval Melodik berurutan, Harmonik serempak!',
        sources: [
          {
            title: 'Buku Seni Musik Kelas IX Edisi Revisi PDF — SIBI',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Seni_Musik_BG_KLS_IX_Rev.pdf'
          },
          {
            title: 'Katalog Seni Musik IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/buku-panduan-guru-seni-musik-untuk-smpmts-kelas-ix'
          },
          {
            title: 'Roboguru Ruangguru — Seni SMP',
            url: 'https://roboguru.ruangguru.com/smp/seni'
          },
          {
            title: 'Zenius — Pengaruh & Unsur Musik',
            url: 'https://www.zenius.net/blog/pengaruh-musik/'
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
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Struktur Teks Diskusi",
    "difficulty": "Mudah",
    "text": "Dalam pembelajaran Bab I Bahasa Indonesia Kelas IX Edisi Revisi, forum OSIS di sebuah SMP Sidoarjo mengangkat topik perdebatan mengenai sistem peringkat kelas di rapor sekolah. Bagian struktur teks diskusi yang memperkenalkan latar belakang persoalan awal tersebut disebut ....",
    "options": {
      "A": "Argumen mendukung berisi data riset",
      "B": "Rekomendasi berisi jalan tengah penulis",
      "C": "Isu berisi pengenalan masalah utama",
      "D": "Argumen menentang berisi kritik tajam"
    },
    "correctAnswer": "C",
    "explanation": "Struktur teks diskusi terdiri atas Isu (pengenalan topik masalah), Argumen Mendukung (pro) dan Menentang (kontra), serta Simpulan/Rekomendasi."
  },
  {
    "id": 2,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Argumen Pro & Kontra Teks Diskusi",
    "difficulty": "Sedang",
    "text": "Bacalah kutipan teks diskusi bertema Kecerdasan Artifisial (AI) berikut: \"Di satu sisi, teknologi AI membantu siswa mencari ringkasan materi belajar dengan cepat. Namun di sisi lain, ketergantungan penuh pada AI dapat melemahkan daya nalar kritis pelajar.\" Kata hubung \"Namun\" pada kutipan tersebut berfungsi menandai ....",
    "options": {
      "A": "Perpindahan menuju argumen menentang isu",
      "B": "Urutan waktu terjadinya peristiwa lampau",
      "C": "Tambahan bukti pendukung gagasan utama",
      "D": "Penegasan ulang kesimpulan akhir diskusi"
    },
    "correctAnswer": "A",
    "explanation": "Konjungsi perlawanan seperti 'namun', 'sebaliknya', atau 'akan tetapi' menghubungkan argumen mendukung (pro) menuju argumen menentang (kontra)."
  },
  {
    "id": 3,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Kualitas dan Kredibilitas Teks Diskusi",
    "difficulty": "HOTS",
    "text": "Saat mengevaluasi kualitas dan kredibilitas dua artikel diskusi mengenai dampak media sosial terhadap kesehatan mental remaja, kriteria paling menentukan agar sebuah teks diskusi dinilai sahih dan dapat dipercaya pembaca adalah ....",
    "options": {
      "A": "Menggunakan bahasa emosional untuk menyerang lawan",
      "B": "Memuat argumen berimbang bersumber data tepercaya",
      "C": "Hanya menuliskan pendapat pribadi tanpa rujukan",
      "D": "Menyembunyikan fakta yang bertentangan dengan penulis"
    },
    "correctAnswer": "B",
    "explanation": "Kredibilitas teks diskusi diukur dari keberimbangan sudut pandang pro-kontra, logika argumen yang rasional, serta dukungan data dari sumber resmi tepercaya."
  },
  {
    "id": 4,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Menyajikan Simpulan/Rekomendasi Diskusi",
    "difficulty": "Sedang",
    "text": "Setelah memaparkan sisi manfaat media sosial bagi kreativitas pelajar dan risiko kecemasan akibat waktu layar berlebih, penulis menutup teks diskusi dengan saran pembatasan waktu gawai serta pendampingan orang tua. Bagian penutup tersebut dinamakan ....",
    "options": {
      "A": "Orientasi pengenalan tokoh dan latar",
      "B": "Identifikasi ciri fisik objek wisata",
      "C": "Argumen pro pendukung pihak penyedia",
      "D": "Simpulan atau rekomendasi jalan tengah"
    },
    "correctAnswer": "D",
    "explanation": "Rekomendasi atau simpulan menyajikan penilaian paling logis serta jalan tengah penyelesaian dari sudut pro dan kontra."
  },
  {
    "id": 5,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Makna Tersurat & Tersirat Diskusi",
    "difficulty": "HOTS",
    "text": "Dalam diskusi kelas mengenai larangan plastik sekali pakai di kantin sekolah, kelompok pembicara menyodorkan data jumlah sampah botol plastik harian serta biaya pengelolaan limbah sekolah. Penyajian fakta kuantitatif dalam forum diskusi tersebut bertujuan untuk ....",
    "options": {
      "A": "Memperkuat objektivitas argumen agar meyakinkan peserta",
      "B": "Mengganti topik diskusi menjadi pelajaran berhitung",
      "C": "Menyindir petugas kantin tanpa alasan jelas",
      "D": "Memperpanjang durasi bicara tanpa isi penting"
    },
    "correctAnswer": "A",
    "explanation": "Data kuantitatif berfungsi memperkuat argumen agar argumentasi bersifat objektif, logis, dan meyakinkan."
  },
  {
    "id": 6,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Kohesi dan Koherensi Teks Diskusi",
    "difficulty": "Sedang",
    "text": "Dalam satu paragraf argumen diskusi tentang sistem peringkat kelas, empat kalimat awal membahas dampak psikologis siswa, tetapi kalimat kelima tiba-tiba menceritakan harga seragam batik baru. Kelemahan paragraf tersebut adalah rusaknya ....",
    "options": {
      "A": "Kohesi akibat kesalahan huruf kapital daerah",
      "B": "Koherensi akibat munculnya satu kalimat sumbang",
      "C": "Rima akhir baris puisi lama Nusantara",
      "D": "Sampiran pengantar pada larik pertama pantun"
    },
    "correctAnswer": "B",
    "explanation": "Kalimat yang menyimpang dari gagasan utama merusak kepaduan makna antarbagian paragraf (koherensi)."
  },
  {
    "id": 7,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Etika Menyampaikan Argumen Lisan",
    "difficulty": "Mudah",
    "text": "Ketika mempresentasikan pendapat kontra dalam forum diskusi kelas IX, sikap santun yang mencerminkan etika berdiskusi sesuai pedoman Buku Bahasa Indonesia Edisi Revisi adalah ....",
    "options": {
      "A": "Memotong pembicaraan teman dengan suara keras",
      "B": "Menolak seluruh pendapat kelompok lain mentah-mentah",
      "C": "Menghargai pembicara lalu menyanggah berbasis fakta",
      "D": "Meninggalkan ruang diskusi saat dikritik teman"
    },
    "correctAnswer": "C",
    "explanation": "Forum diskusi menuntut sikap saling menghormati, mendengarkan dengan saksama, dan menyampaikan sanggahan secara santun berbasis bukti logis."
  },
  {
    "id": 8,
    "subjectId": "indonesia",
    "bab": "Bab I · Berbagi Argumentasi dalam Teks Diskusi",
    "topic": "Evaluasi Kredibilitas Sumber Diskusi",
    "difficulty": "HOTS",
    "text": "Rafi membaca sebuah tulisan diskusi tentang pembelajaran daring di internet. Untuk memastikan kelayakan naskah diskusi tersebut sebelum dijadikan rujukan tugas sekolah, aspek kredibilitas sumber yang perlu dicek Rafi sesuai tabel berikut adalah ....",
    "table": {
      "title": "Checklist Evaluasi Kredibilitas Teks Diskusi",
      "headers": ["Aspek Penilaian", "Kriteria Teks Kredibel", "Tanda Teks Kurang Kredibel"],
      "rows": [
        ["Sumber Data", "Riset lembaga resmi / ahli berkompeten", "Klaim sepihak tanpa sumber atau rumor"],
        ["Keberimbangan", "Memuat argumen pro dan kontra secara adil", "Hanya membela satu sisi secara emosional"],
        ["Bahasa", "Lugas, logis, sesuai kaidah EYD V & KBBI", "Provokatif, menyerang pribadi pembicara"]
      ]
    },
    "options": {
      "A": "Banyaknya tanda seru emosi pada judul",
      "B": "Panjang ringkasnya ukuran huruf sampul web",
      "C": "Jumlah warna mencolok pada latar blog",
      "D": "Kejelasan sumber riset dan argumen berimbang"
    },
    "correctAnswer": "D",
    "explanation": "Teks diskusi kredibel wajib bersumber pada data/riset tepercaya serta menyajikan argumen pro dan kontra secara berimbang."
  },
  {
    "id": 9,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Ciri-Ciri Struktural Pantun",
    "difficulty": "Mudah",
    "text": "Cermatilah pantun nasihat berikut:\nPergi ke tambak mencari bandeng,\nSinggah sebentar di Kota Sidoarjo.\nJanganlah suka bersikap sombong,\nKelak menyesal di hari tua.\nBerdasarkan ciri bangun pantun, dua larik pertama pada puisi rakyat tersebut disebut ....",
    "options": {
      "A": "Sampiran sebagai pengantar rima dan irama",
      "B": "Isi sebagai amanat pokok seluruh bait",
      "C": "Tesis sebagai pendapat utama penulis teks",
      "D": "Koda sebagai penutup kisah cerita legenda"
    },
    "correctAnswer": "A",
    "explanation": "Pada pantun berpola 4 baris (rima a-b-a-b), larik 1 dan 2 berfungsi sebagai sampiran, sedangkan larik 3 dan 4 merupakan isi."
  },
  {
    "id": 10,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Rima dan Suku Kata Pantun",
    "difficulty": "Sedang",
    "text": "Sebuah pantun dinilai memenuhi kaidah tradisional puisi rakyat Nusantara apabila dalam satu bait terdiri atas empat larik dengan jumlah suku kata tiap baris berkisar 8–12 suku kata serta berpola rima akhir ....",
    "options": {
      "A": "Berpola rata kembar a-a-a-a di keempat larik",
      "B": "Berpola silang a-b-a-b antara sampiran dan isi",
      "C": "Berpola bebas tanpa aturan bunyi akhir suku",
      "D": "Berpola dua baris rima a-a seperti gurindam"
    },
    "correctAnswer": "B",
    "explanation": "Pantun baku memiliki rima silang a-b-a-b (bunyi akhir baris 1 sama dengan 3, baris 2 sama dengan 4)."
  },
  {
    "id": 11,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Melengkapi Isi Pantun",
    "difficulty": "HOTS",
    "text": "Perhatikan bagian sampiran pantun berikut:\nBerjalan pagi ke taman kota,\nMembeli buku di dekat stasiun.\n.............................................,\n.............................................\nPasangan baris isi yang paling tepat secara rima dan makna untuk melengkapi pantun tersebut adalah ....",
    "options": {
      "A": "Rajinlah engkau membantu orang tua / Agar rezeki selalu lancar jaya",
      "B": "Mari bersama menjaga lingkungan desa / Supaya bersih sepanjang masa",
      "C": "Jika ingin meraih cita-cita mulia / Janganlah malas belajar tekun",
      "D": "Pergi memancing ke sungai Brantas / Pulang membawa banyak ikan emas"
    },
    "correctAnswer": "C",
    "explanation": "Sampiran berakhir bunyi -ta (baris 1) dan -un (baris 2), sehingga isi yang berpola rima a-b-a-b tepat adalah '...mulia' (-a) / '...tekun' (-un) dengan amanat padu."
  },
  {
    "id": 12,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Perbandingan Pantun, Syair, & Gurindam",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel ciri tiga jenis puisi rakyat dari Bab II Bahasa Indonesia Kelas IX Edisi Revisi berikut ini! Kesimpulan perbandingan yang paling tepat untuk ciri baris isi pada Syair seperti \"Syair Negeri Barbari\" adalah ....",
    "table": {
      "title": "Perbandingan Pantun, Syair, dan Gurindam (Buku Siswa Bab II)",
      "headers": ["Jenis Puisi Rakyat", "Jumlah Baris/Bait", "Pola Rima Akhir", "Letak Sampiran & Isi"],
      "rows": [
        ["Pantun", "4 larik per bait", "a-b-a-b (silang)", "Baris 1-2 sampiran; Baris 3-4 isi"],
        ["Syair", "4 larik per bait", "a-a-a-a (rata)", "Semua 4 baris berisi makna/cerita"],
        ["Gurindam", "2 larik per bait", "a-a (berpasangan)", "Baris 1 syarat/sebab; Baris 2 akibat/jawaban"]
      ]
    },
    "options": {
      "A": "Memakai sampiran pada baris pertama saja",
      "B": "Hanya terdiri atas dua baris nasihat singkat",
      "C": "Memiliki dua baris sampiran dan dua isi",
      "D": "Keempat baris merupakan isi tanpa sampiran"
    },
    "correctAnswer": "D",
    "explanation": "Berbeda dengan pantun, seluruh 4 baris pada syair merupakan isi (rangkaian cerita atau nasihat utuh) dan berima a-a-a-a."
  },
  {
    "id": 13,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Ciri dan Hubungan Makna Gurindam",
    "difficulty": "Sedang",
    "text": "Bacalah bait puisi lama berikut:\n\"Barang siapa tiada memegang agama,\nSekali-kali tiada boleh dibilangkan nama.\"\nPuisi rakyat tersebut tergolong gurindam karena setiap baitnya terdiri atas dua larik berima a-a dengan hubungan makna ....",
    "options": {
      "A": "Sebab-akibat atau syarat dan jawaban logis",
      "B": "Sampiran alam dan isi teka-teki lucu",
      "C": "Pertentangan antara argumen pro dan kontra",
      "D": "Urutan kronologis riwayat tokoh sejarah"
    },
    "correctAnswer": "A",
    "explanation": "Gurindam terdiri atas 2 baris berima a-a; baris pertama menyatakan syarat/sebab dan baris kedua menyatakan akibat/jawaban."
  },
  {
    "id": 14,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Jenis Pantun Berdasarkan Isi",
    "difficulty": "Mudah",
    "text": "Dalam kehidupan sehari-hari, pantun kerap digunakan untuk menyapa tamu pada upacara adat, menghibur suasana, atau memberi petuah hidup. Pantun yang mengandung pesan moral budi pekerti dan ajakan berbuat baik kepada pelajar termasuk jenis pantun ....",
    "options": {
      "A": "Pantun teka-teki berjawab tebakan",
      "B": "Pantun nasihat berpesan kebaikan",
      "C": "Pantun jenaka pengundang tawa ringan",
      "D": "Pantun dagang pengisah nasib perantau"
    },
    "correctAnswer": "B",
    "explanation": "Pantun yang bertujuan mendidik dan memberikan pesan moral kebaikan disebut pantun nasihat."
  },
  {
    "id": 15,
    "subjectId": "indonesia",
    "bab": "Bab II · Belajar Berpantun",
    "topic": "Melisankan dan Memublikasikan Pantun",
    "difficulty": "Sedang",
    "text": "Ketika berbalas pantun secara lisan di depan kelas, hal utama yang harus diperhatikan penyaji agar pendengar mudah memahami rima serta pesan moral pada larik isi adalah ....",
    "options": {
      "A": "Membaca secepat mungkin tanpa jeda napas",
      "B": "Menunduk membaca teks tanpa menatap audiens",
      "C": "Menjaga intonasi, jeda larik, dan pelafalan jelas",
      "D": "Mengubah rima pantun menjadi prosa panjang"
    },
    "correctAnswer": "C",
    "explanation": "Melisankan pantun menuntut ketepatan artikulasi, intonasi, jeda antarlarik sampiran-isi, serta ekspresi komunikatif."
  },
  {
    "id": 16,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Pengertian dan Ciri Artikel Ilmiah Populer",
    "difficulty": "Sedang",
    "text": "Sebuah majalah pendidikan remaja memuat tulisan berjudul \"Menelusuri Makna dan Nilai Gizi dalam Sajian Tradisional Nusantara\" yang memadukan hasil riset gizi dengan bahasa ringan santai agar mudah dipahami masyarakat umum. Jenis karya tulis tersebut adalah ....",
    "options": {
      "A": "Skripsi akademik penuh istilah teknis kaku",
      "B": "Cerita rekaan legenda daerah masa lampau",
      "C": "Puisi rakyat bersajak silang empat larik",
      "D": "Artikel ilmiah populer di media massa"
    },
    "correctAnswer": "D",
    "explanation": "Artikel ilmiah populer menyampaikan gagasan ilmiah berbasis fakta dan opini rasional dengan gaya bahasa populer agar ramah bagi pembaca umum."
  },
  {
    "id": 17,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Ciri Utama Artikel Ilmiah Populer",
    "difficulty": "Mudah",
    "text": "Berdasarkan Buku Siswa Bab III, empat ciri utama yang membedakan artikel ilmiah populer dari karangan fiksi biasa adalah ....",
    "options": {
      "A": "Memuat pendapat, bukti fakta, alasan logis, bahasa populer",
      "B": "Berisi dialog tokoh khayalan tanpa sumber data",
      "C": "Mengutamakan rima silang dan jumlah suku kata",
      "D": "Seluruhnya memakai rumus matematika abstrak yang rumit"
    },
    "correctAnswer": "A",
    "explanation": "Ciri artikel ilmiah populer: (1) ada pendapat/opini penulis, (2) didukung bukti fakta/data nyata, (3) ada alasan logis, dan (4) disajikan dengan bahasa populer komunikatif."
  },
  {
    "id": 18,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Membedakan Fakta, Opini, dan Asumsi",
    "difficulty": "HOTS",
    "text": "Perhatikan tiga kalimat dari sebuah artikel kesehatan pelajar di bawah ini:\n(1) Menurut survei Kemenkes tahun 2024, konsumsi minuman manis kemasan pada remaja meningkat 15%.\n(2) Sebaiknya kantin sekolah menyediakan lebih banyak air putih dan buah segar.\n(3) Diperkirakan angka diabetes remaja dapat menurun jika aturan kantin sehat diterapkan.\nKategori ketiga kalimat tersebut secara berurutan adalah ....",
    "options": {
      "A": "Opini, fakta, lalu asumsi berurutan",
      "B": "Fakta, opini, lalu asumsi berurutan",
      "C": "Asumsi, opini, lalu fakta berurutan",
      "D": "Fakta, asumsi, lalu opini berurutan"
    },
    "correctAnswer": "B",
    "explanation": "Kalimat (1) berisi data survei teruji (Fakta); kalimat (2) memakai kata saran subjektif 'sebaiknya' (Opini); kalimat (3) memakai penanda dugaan 'diperkirakan' (Asumsi)."
  },
  {
    "id": 19,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Struktur Artikel Ilmiah Populer",
    "difficulty": "Mudah",
    "text": "Dalam struktur artikel ilmiah populer, bagian yang menguraikan pendapat penulis disertai bukti fakta lapangan, kutipan data riset, dan alasan rasional berada pada bagian ....",
    "options": {
      "A": "Judul singkat di baris paling atas",
      "B": "Pembuka berisi pengenalan isu awal",
      "C": "Isi atau tubuh pembahasan artikel",
      "D": "Penutup berisi simpulan ringkas pesan"
    },
    "correctAnswer": "C",
    "explanation": "Bagian Isi (tubuh artikel) memaparkan argumentasi penulis lengkap dengan fakta pendukung, data, serta penalaran logis."
  },
  {
    "id": 20,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Penyuntingan EYD V & Kata Baku KBBI",
    "difficulty": "Sedang",
    "text": "Saat menyunting naskah artikel ilmiah populer siswa sebelum diunggah ke blog sekolah, ditemukan kalimat: \"Siswa membeli bahan eksperimen diapotek dekat sekolah sebelum mempraktekan sistem filtrasi air.\" Penulisan baku sesuai EYD V dan KBBI adalah ....",
    "options": {
      "A": "diapotek dan mempraktekan sesuai ejaan lisan",
      "B": "di apotik dan mempraktekan sesuai ragam",
      "C": "diapotik dan mempraktikan sesuai kebiasaan",
      "D": "di apotek dan mempraktikkan sesuai kaidah"
    },
    "correctAnswer": "D",
    "explanation": "Kata depan tempat 'di' ditulis terpisah ('di apotek'), dan bentuk baku KBBI ialah 'apotek' serta 'praktik' -> 'mempraktikkan'."
  },
  {
    "id": 21,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Penulisan Konjungsi Antarkalimat (EYD V)",
    "difficulty": "Mudah",
    "text": "Cermati kalimat berikut: \"Sampah plastik sekali pakai sulit terurai di tanah. Oleh karena itu ... kita perlu membiasakan membawa botol minum sendiri.\" Tanda baca yang wajib dibubuhkan setelah frasa \"Oleh karena itu\" sesuai kaidah EYD V adalah ....",
    "options": {
      "A": "Tanda koma (,) karena konjungsi antarkalimat",
      "B": "Tanda titik dua (:) penanda perincian",
      "C": "Tanda seru (!) penanda kalimat perintah",
      "D": "Tanda hubung (-) pengulang kata dasar"
    },
    "correctAnswer": "A",
    "explanation": "Konjungsi antarkalimat di awal kalimat seperti 'Oleh karena itu,', 'Namun,', dan 'Selain itu,' wajib diikuti tanda baca koma."
  },
  {
    "id": 22,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Publikasi Artikel ke Blog Sekolah",
    "difficulty": "Sedang",
    "text": "Sesuai kegiatan akhir Bab III, siswa membuat blog untuk memublikasikan artikel ilmiah populer secara berkala agar urut berdasarkan tanggal terbit, sekaligus halaman statis 'Profil Penulis'. Menu blog yang digunakan untuk menerbitkan artikel berkala tersebut adalah ....",
    "options": {
      "A": "Pages untuk informasi statis tetap",
      "B": "Posts untuk artikel berita berkala",
      "C": "Comments untuk balasan pembaca luar",
      "D": "Themes untuk mengatur warna tata letak"
    },
    "correctAnswer": "B",
    "explanation": "Posts digunakan untuk menerbitkan artikel berkala secara kronologis, sedangkan Pages dipakai untuk halaman statis seperti Profil atau Kontak."
  },
  {
    "id": 23,
    "subjectId": "indonesia",
    "bab": "Bab III · Menuangkan Gagasan dalam Artikel Ilmiah Populer",
    "topic": "Penanda Kalimat Asumsi & Presentasi",
    "difficulty": "HOTS",
    "text": "Dalam presentasi artikel ilmiah populer, seorang siswa menyatakan: \"Sepertinya program bank sampah akan sepenuhnya menghilangkan tumpukan limbah di Sidoarjo dalam satu bulan.\" Pernyataan tersebut dikategorikan sebagai asumsi karena ....",
    "options": {
      "A": "Menggunakan angka hasil audit pemerintah resmi",
      "B": "Sudah terbukti berhasil di seluruh sekolah",
      "C": "Berupa dugaan sementara belum teruji data",
      "D": "Mengajak teman membawa botol minuman sendiri"
    },
    "correctAnswer": "C",
    "explanation": "Asumsi merupakan dugaan atau perkiraan sementara (ditandai kata 'sepertinya', 'mungkin', 'barangkali') yang belum memiliki bukti empiris."
  },
  {
    "id": 24,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Pengertian dan Jenis Legenda",
    "difficulty": "Mudah",
    "text": "Di Jawa Timur berkembang cerita rakyat 'Asal-Usul Banyuwangi' dan kisah terjadinya bentang alam Nusantara yang dipercaya masyarakat setempat pernah terjadi di masa lampau. Prosa rakyat yang mengisahkan asal-usul suatu tempat atau tokoh sejarah lokal tersebut disebut ....",
    "options": {
      "A": "Fabel cerita binatang bertingkah manusia",
      "B": "Artikel opini media massa harian",
      "C": "Pantun jenaka empat larik bersajak",
      "D": "Legenda cerita rakyat asal-usul daerah"
    },
    "correctAnswer": "D",
    "explanation": "Legenda adalah cerita rakyat prosa lama yang dianggap benar-benar terjadi serta mengisahkan asal-usul terbentuknya suatu daerah, fenomena alam, atau tokoh."
  },
  {
    "id": 25,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Unsur Intrinsik Legenda",
    "difficulty": "Sedang",
    "text": "Perhatikan penggalan legenda berikut: \"Menjelang senja, kabut tebal menyelimuti lereng Gunung Tangkuban Perahu. Dayang Sumbi memandang gelisah ke arah hutan yang sunyi menunggu kembalinya Sangkuriang.\" Unsur intrinsik yang dominan tergambar dalam kutipan tersebut adalah ....",
    "options": {
      "A": "Latar waktu, tempat, serta suasana cemas",
      "B": "Amanat akhir perintah melestarikan alam",
      "C": "Daftar pustaka rujukan cerita nusantara",
      "D": "Konjungsi antarkalimat pertentangan logika"
    },
    "correctAnswer": "A",
    "explanation": "Frasa 'menjelang senja' (waktu), 'lereng Gunung Tangkuban Perahu' (tempat), dan 'gelisah/sunyi' (suasana) menggambarkan unsur latar."
  },
  {
    "id": 26,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Informasi Tersurat vs Tersirat",
    "difficulty": "HOTS",
    "text": "Dalam legenda Rawa Pening, dikisahkan hanya seorang nenek tua yang mau memberi makan anak kecil bertubuh penuh luka, sementara warga desa lainnya mengusirnya hingga desa pun tenggelam banjir. Pesan moral tersirat paling tepat dari peristiwa tersebut adalah ....",
    "options": {
      "A": "Semua warga desa selalu berpindah rumah baru",
      "B": "Jangan menghina penampilan dan bersikaplah peduli",
      "C": "Anak kecil dilarang berjalan jauh di desa",
      "D": "Nenek tua selalu tinggal di pinggir danau"
    },
    "correctAnswer": "B",
    "explanation": "Makna tersirat disimpulkan dari akibat peristiwa tokoh: keangkuhan warga berujung petaka, sedangkan empati nenek membawa keselamatan."
  },
  {
    "id": 27,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Ungkapan Kepedulian dalam Legenda",
    "difficulty": "Sedang",
    "text": "Setelah membaca legenda tentang rusaknya sumber mata air desa akibat keserakahan tokoh antagonis, siswa menuliskan kalimat: \"Sungguh memprihatinkan melihat warga mengabaikan kelestarian mata air demi keuntungan sesaat; kita wajib menjaganya bersama.\" Kalimat tersebut merupakan ....",
    "options": {
      "A": "Sampiran pantun pembuka acara resmi",
      "B": "Data statistik hasil survei kependudukan",
      "C": "Ungkapan kepedulian moral dan lingkungan",
      "D": "Definisi kamus makna denotatif kata"
    },
    "correctAnswer": "C",
    "explanation": "Kalimat tersebut menyatakan empati dan ajakan peduli terhadap masalah sosial-lingkungan yang muncul pada teks legenda."
  },
  {
    "id": 28,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Makna Denotatif, Konotatif, dan Kiasan",
    "difficulty": "HOTS",
    "text": "Cermati kalimat pada teks legenda dan analisis maknanya pada tabel di bawah ini! Contoh frasa yang termasuk kategori makna Konotatif (mengandung nilai rasa atau arti kias sosial) terdapat pada kalimat ....",
    "table": {
      "title": "Ragam Makna Kosakata pada Teks Legenda (Bab IV)",
      "headers": ["Jenis Makna", "Pengertian Singkat", "Contoh Penggunaan dalam Kalimat"],
      "rows": [
        ["Denotatif", "Makna lugas apa adanya sesuai kamus", "Sang raja duduk di atas kursi kayu jati."],
        ["Konotatif", "Makna tambahan bernilai rasa atau arti lain", "Ia dipercaya menjadi tangan kanan adipati."],
        ["Kiasan", "Majas/perumpamaan untuk penguatan gambaran", "Hatinya bagai batu karang diterjang ombak."]
      ]
    },
    "options": {
      "A": "Prajurit membawa tombak besi di gerbang",
      "B": "Pendekar menanam benih padi di sawah",
      "C": "Nenek menyalakan pelita minyak di ruang",
      "D": "Patih itu menjadi tangan kanan raja"
    },
    "correctAnswer": "D",
    "explanation": "Frasa 'tangan kanan' bermakna konotatif yaitu orang kepercayaan atau pembantu utama, bukan anggota tubuh kanan secara harfiah."
  },
  {
    "id": 29,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Membedakan Makna Denotatif vs Kiasan",
    "difficulty": "Sedang",
    "text": "Pada kutipan legenda: \"Karena amarah yang meluap, pemuda berhati batu itu menendang perahu hingga terbalik menjadi bukit.\" Makna ungkapan kiasan \"berhati batu\" dalam konteks kalimat tersebut adalah ....",
    "options": {
      "A": "Keras kepala dan sulit dinasihati orang",
      "B": "Memiliki penyakit keras di rongga dada",
      "C": "Gemar mengoleksi bebatuan alam di sungai",
      "D": "Lemah lembut serta mudah memaafkan kesalahan"
    },
    "correctAnswer": "A",
    "explanation": "Ungkapan kiasan 'berhati batu' berarti berwatak keras kepala, teguh menolak nasihat, atau tidak berperasaan."
  },
  {
    "id": 30,
    "subjectId": "indonesia",
    "bab": "Bab IV · Meneladani Pesan Moral dalam Legenda",
    "topic": "Penokohan Protagonis & Antagonis Legenda",
    "difficulty": "HOTS",
    "text": "Dalam mengulas unsur intrinsik legenda lokal Sidoarjo, tokoh pemimpin bijak yang rela berkorban menyelamatkan warga dari bencana disebut tokoh Protagonis, sedangkan tokoh serakah pemicu konflik bencana bagi masyarakat disebut tokoh ....",
    "options": {
      "A": "Tritagonis sebagai penengah konflik cerita",
      "B": "Antagonis sebagai penentang tokoh utama",
      "C": "Narrator sebagai pengamat alur kisah",
      "D": "Figuran sebagai pelengkap latar suasana"
    },
    "correctAnswer": "B",
    "explanation": "Antagonis adalah tokoh berwatak penentang tokoh utama yang kerap menjadi sumber konflik cerita, sedangkan Tritagonis berfungsi sebagai penengah."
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
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "4 Pilar Berpikir Komputasional",
    "difficulty": "Mudah",
    "text": "Saat membuat peta rute perjalanan antar-SMP di Sidoarjo menggunakan Berpikir Komputasional, siswa hanya menggambar jalur jalan utama beserta simpul persimpangan dan membuang detail pohon, pagar, serta warna cat rumah. Pilar Berpikir Komputasional yang diterapkan adalah ....",
    "options": {
      "A": "Abstraksi menyaring inti membuang detail",
      "B": "Dekomposisi memecah tugas menjadi subbagian",
      "C": "Pengenalan pola mencari kesamaan urutan",
      "D": "Algoritma menyusun langkah instruksi terurut"
    },
    "correctAnswer": "A",
    "explanation": "Abstraksi menyaring inti persoalan yang relevan dan menyingkirkan detail yang tidak diperlukan."
  },
  {
    "id": 92,
    "subjectId": "informatics",
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "Struktur Data Tree vs Graph",
    "difficulty": "Sedang",
    "text": "Dalam struktur data Pohon (Tree), hubungan antarsimpul disusun bertingkat seperti direktori folder atau struktur organisasi OSIS. Simpul paling atas yang tidak memiliki induk disebut Root, sedangkan simpul paling ujung yang tidak memiliki cabang anak disebut ....",
    "options": {
      "A": "Edge atau garis penghubung simpul",
      "B": "Leaf atau simpul daun ujung",
      "C": "Cycle atau lintasan tertutup berputar",
      "D": "Graph atau jaringan bebas hierarki"
    },
    "correctAnswer": "B",
    "explanation": "Simpul ujung pada struktur Tree yang tidak memiliki cabang anak disebut Leaf (simpul daun)."
  },
  {
    "id": 93,
    "subjectId": "informatics",
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "Perbedaan Tree dan Graph",
    "difficulty": "Mudah",
    "text": "Aplikasi peta rute jalan raya memodelkan persimpangan jalan sebagai Vertex dan ruas jalan berbobot jarak tempuhnya sebagai Edge yang memungkinkan jalur memutar kembali ke titik awal. Perbedaan utama struktur data Tree dan Graph adalah ....",
    "options": {
      "A": "Tree boleh memutar, Graph wajib bertingkat",
      "B": "Tree untuk peta jalan, Graph silsilah",
      "C": "Tree hierarkis tanpa siklus, Graph bebas",
      "D": "Tree tidak bersimpul, Graph tanpa sisi"
    },
    "correctAnswer": "C",
    "explanation": "Tree bersifat hierarkis dan acyclic (tanpa siklus), sedangkan Graph bersifat bebas dan boleh membentuk siklus."
  },
  {
    "id": 94,
    "subjectId": "informatics",
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "Gerbang Logika Boolean",
    "difficulty": "HOTS",
    "text": "Berdasarkan tabel kebenaran logika Boolean berikut, apabila diberikan masukan P = BENAR dan Q = SALAH pada ekspresi logika \"(P AND Q) OR (NOT Q)\", maka nilai keluaran akhir yang benar adalah ....",
    "table": {
      "title": "Tabel Kebenaran Logika Boolean",
      "headers": ["Input P", "Input Q", "P AND Q", "P OR Q", "NOT Q"],
      "rows": [
        ["TRUE", "TRUE", "TRUE", "TRUE", "FALSE"],
        ["TRUE", "FALSE", "FALSE", "TRUE", "TRUE"],
        ["FALSE", "TRUE", "FALSE", "TRUE", "FALSE"],
        ["FALSE", "FALSE", "FALSE", "FALSE", "TRUE"]
      ]
    },
    "options": {
      "A": "SALAH karena kedua nilai input berbeda",
      "B": "SALAH karena operasi AND bernilai nol",
      "C": "TIDAK PASTI karena ekspresi terlalu panjang",
      "D": "BENAR karena hasil NOT Q benar"
    },
    "correctAnswer": "D",
    "explanation": "P AND Q = SALAH; NOT Q = BENAR; operasi SALAH OR BENAR menghasilkan BENAR."
  },
  {
    "id": 95,
    "subjectId": "informatics",
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "5 Tahapan Analisis Data Terstruktur",
    "difficulty": "Sedang",
    "text": "Mengacu pada Bab I Buku Siswa Informatika Edisi Revisi, dalam melakukan analisis himpunan data terstruktur hingga menjadi visualisasi laporan, langkah paling pertama yang wajib ditetapkan peneliti data adalah ....",
    "options": {
      "A": "Menentukan tujuan analisis data dengan jelas",
      "B": "Langsung menggambar diagram batang warna-warni",
      "C": "Menghapus seluruh baris angka pada tabel",
      "D": "Mencetak laporan mentah tanpa memeriksa kolom"
    },
    "correctAnswer": "A",
    "explanation": "Lima tahap analisis data: (1) Menentukan tujuan, (2) Mengumpulkan data, (3) Menyiapkan dan membersihkan data, (4) Mengeksplorasi data, (5) Memvisualisasikan dan memublikasikan."
  },
  {
    "id": 96,
    "subjectId": "informatics",
    "bab": "Bab I · Berpikir Komputasional dalam Analisis Data",
    "topic": "Membersihkan Data & Memilih Diagram",
    "difficulty": "Sedang",
    "text": "Setelah mengumpulkan data tabungan sampah plastik siswa se-SMP Sidoarjo, pengurus OSIS menemukan beberapa baris ganda dan sel kosong sebelum membuat grafik persentase proporsi jenis sampah (100%). Tahap merapikan sel ganda dan jenis diagram yang tepat berturut-turut adalah ....",
    "options": {
      "A": "Publikasi data serta diagram garis tren",
      "B": "Membersihkan data serta diagram lingkaran pie",
      "C": "Pengumpulan awal serta bagan pohon hierarki",
      "D": "Enkripsi data serta diagram alur sistem"
    },
    "correctAnswer": "B",
    "explanation": "Menghapus duplikasi/data rusak termasuk tahap Menyiapkan dan Membersihkan Data, sedangkan proporsi 100% paling jelas divisualisasikan dengan Pie Chart."
  },
  {
    "id": 97,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Modularisasi Program (Function/Procedure)",
    "difficulty": "Sedang",
    "text": "Saat membuat program permainan kuis matematika di Scratch atau Python, siswa memecah kode yang berulang-ulang menjadi bagian blok fungsi terpisah untuk menghitung skor dan mengecek jawaban. Konsep pemrograman ini disebut ....",
    "options": {
      "A": "Hardcoding mengetik angka secara manual",
      "B": "Phishing mencuri sandi akun pengguna",
      "C": "Modularisasi memecah program ke fungsi khusus",
      "D": "Enkripsi mengacak huruf menjadi kode rahasia"
    },
    "correctAnswer": "C",
    "explanation": "Modularisasi membagi program besar menjadi modul fungsi/prosedur mandiri agar rapi, ringkas, dan dapat dipanggil berulang kali."
  },
  {
    "id": 98,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Konsep dan Penggunaan Library",
    "difficulty": "Mudah",
    "text": "Dalam Bab II Informatika Edisi Revisi, seorang pemrogram tidak perlu menulis ulang rumus akar kuadrat atau fungsi acak dari nol karena dapat memanggil kumpulan fungsi teruji siap pakai dari luar program yang disebut ....",
    "options": {
      "A": "Browser sebagai penjelajah halaman web",
      "B": "Spreadsheet sebagai pengolah tabel angka",
      "C": "Firewall sebagai penyaring lalu lintas jaringan",
      "D": "Library sebagai pustaka modul fungsi siap"
    },
    "correctAnswer": "D",
    "explanation": "Library adalah koleksi modul/fungsi yang sudah dibuat dan diuji sehingga programmer tinggal mengimpor serta menggunakannya dalam program baru."
  },
  {
    "id": 99,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Transisi Visual Blok ke Pemrograman Tekstual",
    "difficulty": "HOTS",
    "text": "Perhatikan perbandingan transisi pemrograman visual blok (Scratch/Blockly) menuju pemrograman tekstual (Python) pada tabel di bawah! Keunggulan logis siswa berlatih pemrograman blok sebelum beralih ke Python adalah ....",
    "table": {
      "title": "Transisi Pemrograman Visual Blok ke Tekstual (Bab II)",
      "headers": ["Aspek Pembanding", "Pemrograman Visual Blok (Scratch)", "Pemrograman Tekstual (Python)"],
      "rows": [
        ["Wujud Kode", "Susun blok warna bergerigi (drag-drop)", "Mengetik teks perintah & tanda baca"],
        ["Risiko Error Sintaks", "Sangat minim (blok tidak pas menolak menempel)", "Rentan error jika salah huruf/indentasi/titik dua"],
        ["Logika Inti", "Variabel, percabangan if-else, perulangan", "Sama persis, dipetakan ke sintaks teks"]
      ]
    },
    "options": {
      "A": "Menguasai logika algoritma tanpa kendala salah ketik",
      "B": "Membuat aplikasi tanpa perlu memakai variabel apa pun",
      "C": "Menghapus seluruh aturan percabangan dan perulangan",
      "D": "Memastikan komputer tidak lagi memerlukan algoritma"
    },
    "correctAnswer": "A",
    "explanation": "Pemrograman blok memfokuskan pemahaman logika (variabel, kondisi, loop, fungsi) sebelum siswa harus menulis sintaks teks Python secara teliti."
  },
  {
    "id": 100,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Analisis Pseudocode Algoritma",
    "difficulty": "HOTS",
    "text": "Cermati potongan pseudocode penentu status ketuntasan ujian berikut:\nINPUT nilai\nIF nilai >= 75 THEN\n  OUTPUT \"Tuntas\"\nELSE\n  OUTPUT \"Remedial\"\nEND IF\nJika siswa memasukkan nilai = 75, keluaran yang tepat sesuai alur pseudocode tersebut adalah ....",
    "options": {
      "A": "Menampilkan kata Remedial karena sama 75",
      "B": "Menampilkan kata Tuntas karena memenuhi syarat",
      "C": "Mengalami error karena kurang tanda kurung",
      "D": "Tidak mengeluarkan teks sama sekali di layar"
    },
    "correctAnswer": "B",
    "explanation": "Kondisi 'nilai >= 75' bernilai benar saat nilai tepat 75, sehingga alur program mengeksekusi blok THEN dan mencetak 'Tuntas'."
  },
  {
    "id": 101,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Fungsi Pseudocode Sebelum Coding",
    "difficulty": "Sedang",
    "text": "Sebelum mengetik kode Python yang panjang, tim proyek kelas IX menyusun algoritma dalam bentuk pseudocode. Tujuan utama penulisan pseudocode adalah ....",
    "options": {
      "A": "Memperlambat kinerja prosesor komputer saat dijalankan",
      "B": "Menyembunyikan alur program agar sukar dipahami",
      "C": "Merancang logika algoritma ringkas mudah dibaca",
      "D": "Mengubah gambar foto menjadi berkas audio"
    },
    "correctAnswer": "C",
    "explanation": "Pseudocode menuliskan langkah algoritma dengan bahasa semu terstruktur mirip manusia sehingga mudah dirancang dan diterjemahkan ke bahasa pemrograman mana pun."
  },
  {
    "id": 102,
    "subjectId": "informatics",
    "bab": "Bab II · Berpikir Komputasional dalam Algoritma dan Pemrograman",
    "topic": "Perulangan (Loop) & Percabangan Teks",
    "difficulty": "Sedang",
    "text": "Pada pemrograman tekstual Python, blok kode di bawah perintah \"if kondisi:\" atau \"for i in range(5):\" wajib diberi jarak spasi menjorok ke dalam di awal baris. Aturan penulisan struktur blok di Python tersebut dikenal dengan istilah ....",
    "options": {
      "A": "Kompilasi file biner ke mesin",
      "B": "Dekripsi pesan rahasia menjadi asli",
      "C": "Abstraksi membuang bagian yang tidak perlu",
      "D": "Indentasi penentu ruang lingkup blok"
    },
    "correctAnswer": "D",
    "explanation": "Python menggunakan indentasi (menjorok ke dalam) sebagai penanda blok kode yang termasuk dalam percabangan (if-else) atau perulangan (loop)."
  },
  {
    "id": 103,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Jenis, Format Data, & Berkas CSV",
    "difficulty": "Mudah",
    "text": "Dalam kerja produktivitas kantor, data dapat berupa teks, angka, gambar, audio, maupun video. Berkas tabel berekstensi \".csv\" (Comma-Separated Values) sangat sering dipakai untuk bertukar data antaraplikasi pengolah lembar kerja karena ....",
    "options": {
      "A": "Menyimpan data tabel teks terpisah tanda koma",
      "B": "Menyimpan animasi video beresolusi sangat tinggi",
      "C": "Merekam suara musik tanpa kompresi berkas",
      "D": "Mengunci file dokumen dengan sidik jari"
    },
    "correctAnswer": "A",
    "explanation": "CSV adalah format berkas teks ringan yang menyimpan data baris-kolom tabel dengan pemisah karakter koma."
  },
  {
    "id": 104,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Integrasi Data Konten Word-Excel",
    "difficulty": "HOTS",
    "text": "Sinta menyusun laporan kegiatan literasi di Microsoft Word yang memuat grafik perkembangan pinjaman buku dari Microsoft Excel. Agar grafik di dokumen Word otomatis ikut berubah setiap kali angka tabel di Excel diperbarui, teknik integrasi yang harus dipilih Sinta adalah ....",
    "options": {
      "A": "Menyalin tangkapan layar gambar statis biasa",
      "B": "Menggunakan Paste Special dengan opsi Link",
      "C": "Mengetik ulang semua angka secara manual",
      "D": "Mengubah file Word menjadi format audio"
    },
    "correctAnswer": "B",
    "explanation": "Paste Special -> Link menautkan objek di Word ke data sumber di Excel sehingga perubahan di Excel otomatis memperbarui dokumen Word."
  },
  {
    "id": 105,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Rumus Fungsi Lembar Kerja (Spreadsheet)",
    "difficulty": "Sedang",
    "text": "Mengacu pada tabel rumus fungsi spreadsheet berikut, rumus tepat yang harus diketik guru di sel D2 untuk menampilkan \"Tuntas\" bila nilai ulangan siswa di sel C2 minimal 75 dan \"Remedial\" bila di bawah 75 adalah ....",
    "table": {
      "title": "Rumus Fungsi Produktivitas Lembar Kerja (Bab III)",
      "headers": ["Sintaks Rumus", "Kegunaan Utama", "Contoh Penulisan"],
      "rows": [
        ["=SUM(range)", "Menjumlahkan total seluruh angka", "=SUM(B2:B20)"],
        ["=AVERAGE(range)", "Menghitung rata-rata aritmatika", "=AVERAGE(B2:B20)"],
        ["=COUNT(range)", "Menghitung banyak sel berisi angka", "=COUNT(B2:B20)"],
        ["=IF(syarat; benar; salah)", "Menguji kondisi logika tertentu", "=IF(C2>=75; \"Tuntas\"; \"Remedial\")"]
      ]
    },
    "options": {
      "A": "=AVERAGE(C2>=75; \"Tuntas\"; \"Remedial\")",
      "B": "=SUM(C2>=75; \"Tuntas\"; \"Remedial\")",
      "C": "=IF(C2>=75; \"Tuntas\"; \"Remedial\")",
      "D": "=COUNT(C2>=75; \"Tuntas\"; \"Remedial\")"
    },
    "correctAnswer": "C",
    "explanation": "Fungsi logika =IF(syarat; nilai_jika_benar; nilai_jika_salah) digunakan untuk evaluasi syarat KKM >= 75."
  },
  {
    "id": 106,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Mail Merge untuk Dokumen Massal",
    "difficulty": "Mudah",
    "text": "Panitia lomba karya tulis sekolah di Sidoarjo perlu mencetak 200 piagam penghargaan dengan desain surat sama di pengolah kata, sementara daftar nama peserta tersimpan di lembar kerja Excel. Fitur integrasi otomatis yang paling efisien adalah ....",
    "options": {
      "A": "WordArt membuat huruf dekoratif berbayang",
      "B": "Track Changes melacak koreksi suntingan teks",
      "C": "Screen Capture memotong tampilan layar monitor",
      "D": "Mail Merge menggabungkan dokumen dan tabel"
    },
    "correctAnswer": "D",
    "explanation": "Mail Merge menghubungkan template dokumen pengolah kata dengan sumber basis data tabel untuk menghasilkan dokumen massal personal."
  },
  {
    "id": 107,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Mesin Pencari Tradisional vs Berbasis KA",
    "difficulty": "Sedang",
    "text": "Perbedaan mendasar antara mesin pencari web tradisional (memasukkan kata kunci) dengan mesin bantu berbasis Kecerdasan Artifisial (KA) generatif adalah mesin berbasis KA bekerja dengan merangkum jawaban dari perintah terstruktur berupa ....",
    "options": {
      "A": "Prompt jelas memuat konteks dan batasan",
      "B": "Kabel UTP penghubung jaringan antarruang",
      "C": "Kata sandi login akun perbankan pribadi",
      "D": "Nomor halaman buku cetak di perpustakaan"
    },
    "correctAnswer": "A",
    "explanation": "Perintah teks kepada Kecerdasan Artifisial (KA) disebut prompt; prompt yang baik berisi konteks, instruksi spesifik, dan format hasil yang diharapkan."
  },
  {
    "id": 108,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Etika Perancangan Konten dengan KA",
    "difficulty": "HOTS",
    "text": "Seorang siswa memanfaatkan Kecerdasan Artifisial (KA) untuk membantu merancang draf materi infografik kebersihan sungai di Sidoarjo. Langkah wajib yang harus dilakukan siswa terhadap hasil keluaran KA sebelum dipublikasikan adalah ....",
    "options": {
      "A": "Menyalin bulat-bulat tanpa membaca ulang isinya",
      "B": "Memverifikasi fakta terhadap sumber resmi tepercaya",
      "C": "Memasukkan nomor KTP dan alamat rumah lengkap",
      "D": "Mengakui sistem KA tidak pernah bisa keliru"
    },
    "correctAnswer": "B",
    "explanation": "Keluaran KA dapat mengandung kekeliruan (halusinasi) sehingga wajib diverifikasi ulang terhadap sumber tepercaya dan dilarang memasukkan data pribadi sensitif ke prompt."
  },
  {
    "id": 109,
    "subjectId": "informatics",
    "bab": "Bab III · Literasi Digital untuk Produktivitas",
    "topic": "Strategi Perancangan Konten Digital",
    "difficulty": "Mudah",
    "text": "Dalam merancang konten presentasi atau blog edukasi secara produktif, langkah awal yang penting sebelum memilih huruf, warna, dan alat pembuat konten digital adalah menentukan ....",
    "options": {
      "A": "Merk komputer paling mahal di pasaran",
      "B": "Jumlah komentar yang wajib masuk harian",
      "C": "Tujuan pesan dan target audiens pembaca",
      "D": "Jenis musik latar keras tanpa melihat tema"
    },
    "correctAnswer": "C",
    "explanation": "Strategi perancangan konten dimulai dengan menetapkan tujuan komunikasi dan profil audiens agar format, gaya bahasa, dan visualnya tepat sasaran."
  },
  {
    "id": 110,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Data Pribadi Umum vs Spesifik",
    "difficulty": "HOTS",
    "text": "Berdasarkan UU Perlindungan Data Pribadi dan Bab IV Informatika Edisi Revisi, rumah sakit wajib menjaga rekam medis pasien dan data sidik jari (biometrik) secara sangat ketat karena kebocorannya berdampak fatal. Kategori data sensitif seperti rekam medis dan biometrik disebut ....",
    "options": {
      "A": "Data publik terbuka untuk semua orang",
      "B": "Data pribadi umum biasa di KTP",
      "C": "Data statistik agregat tanpa nama pemilik",
      "D": "Data pribadi spesifik berisiko dampak serius"
    },
    "correctAnswer": "D",
    "explanation": "Data pribadi spesifik meliputi informasi kesehatan/rekam medis, data biometrik (sidik jari/wajah), genetika, keuangan pribadi, dan data anak."
  },
  {
    "id": 111,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Klasifikasi Data Pribadi Umum",
    "difficulty": "Mudah",
    "text": "Di antara kelompok informasi identitas berikut yang termasuk kategori Data Pribadi Umum (bukan data spesifik biometrik atau medis) sesuai Bab IV Buku Siswa Informatika adalah ....",
    "options": {
      "A": "Nama lengkap, jenis kelamin, kewarganegaraan, agama",
      "B": "Hasil pindai retina dan sidik jari",
      "C": "Riwayat operasi jantung di rumah sakit",
      "D": "Nomor PIN kartu ATM dan saldo bank"
    },
    "correctAnswer": "A",
    "explanation": "Data pribadi umum meliputi nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang dikombinasikan untuk mengidentifikasi seseorang."
  },
  {
    "id": 112,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Serangan Siber: Phishing",
    "difficulty": "Mudah",
    "text": "Seorang pengguna ponsel menerima pesan tautan hadiah undian palsu menyerupai tampilan resmi bank yang memintanya mengisi nomor kartu, kata sandi, dan kode OTP. Jenis serangan siber yang dilakukan pelaku disebut ....",
    "options": {
      "A": "Debugging perbaikan kesalahan kode program",
      "B": "Phishing penipuan tautan pencuri data rahasia",
      "C": "Update sistem penambal celah keamanan",
      "D": "Cloud backup pencadangan data aman daring"
    },
    "correctAnswer": "B",
    "explanation": "Phishing memancing korban melalui situs atau pesan tiruan agar menyerahkan kredensial kata sandi, NIK, atau OTP."
  },
  {
    "id": 113,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Mitigasi Serangan Siber (Malware & Ransomware)",
    "difficulty": "Sedang",
    "text": "Perhatikan matriks ancaman serangan siber pada Bab IV Informatika berikut ini! Langkah pencegahan paling efektif terhadap serangan Ransomware yang menyandera seluruh dokumen penting komputer sekolah adalah ....",
    "table": {
      "title": "Jenis Serangan Siber & Strategi Penanganan (Bab IV)",
      "headers": ["Jenis Serangan", "Cara Kerja Ancaman", "Upaya Pencegahan Utama"],
      "rows": [
        ["Phishing", "Menyamar jadi pihak resmi lewat tautan/email palsu", "Periksa keaslian URL & jangan bagi OTP"],
        ["Malware / Ransomware", "Program jahat mengunci/merusak file & minta tebusan", "Rutin update software, antivirus, & backup luring"],
        ["Penyadapan Wi-Fi Publik", "Mencuri lalu lintas data tanpa enkripsi di hotspot umum", "Hindari login bank/email penting di Wi-Fi terbuka"]
      ]
    },
    "options": {
      "A": "Membuka semua lampiran surel pengirim tak dikenal",
      "B": "Mematikan pembaruan sistem keamanan perangkat lunak",
      "C": "Mencadangkan data luring dan rutin perbarui sistem",
      "D": "Menggunakan kata sandi tanggal lahir yang mudah"
    },
    "correctAnswer": "C",
    "explanation": "Ransomware dicegah dan diminimalkan dampaknya dengan mencadangkan data penting secara luring (offline backup), tidak membuka lampiran mencurigakan, serta rutin update sistem."
  },
  {
    "id": 114,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Keamanan Jaringan Nirkabel di Ruang Publik",
    "difficulty": "HOTS",
    "text": "Saat belajar kelompok di kafe atau taman kota yang menyediakan jaringan Wi-Fi publik gratis tanpa kata sandi, risiko keamanan jaringan terbesar jika siswa melakukan transaksi pembayaran daring atau login akun sekolah sensitif adalah ....",
    "options": {
      "A": "Layar laptop otomatis berubah warna gelap",
      "B": "Baterai ponsel terisi penuh secara otomatis",
      "C": "Berkas foto terhapus otomatis tiap menit",
      "D": "Data pribadi berisiko disadap peretas sejaringan"
    },
    "correctAnswer": "D",
    "explanation": "Jaringan nirkabel ruang publik yang tidak terenkripsi rentan terhadap penyadapan paket data (sniffing/Man-in-the-Middle) oleh pihak lain di jaringan yang sama."
  },
  {
    "id": 115,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Perlindungan Akun: Kata Sandi Kuat & 2FA",
    "difficulty": "Mudah",
    "text": "Meskipun penyerang berhasil mengetahui kata sandi utama akun surat elektronik kita, akun tetap terlindungi apabila pemilik akun telah mengaktifkan lapisan keamanan berupa kode verifikasi tambahan ke ponsel pribadi yang disebut ....",
    "options": {
      "A": "Autentikasi dua faktor atau 2FA",
      "B": "Mode penyamaran atau incognito browser",
      "C": "Simpan sandi otomatis atau auto-fill",
      "D": "Berbagi kata sandi dengan teman dekat"
    },
    "correctAnswer": "A",
    "explanation": "Autentikasi Dua Faktor (2FA / Two-Factor Authentication) mewajibkan bukti verifikasi kedua setelah kata sandi sebelum akses diberikan."
  },
  {
    "id": 116,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Enkripsi Klasik Caesar's Cipher",
    "difficulty": "HOTS",
    "text": "Dalam materi Enkripsi dan Dekripsi Bab IV, metode sandi klasik Caesar's Cipher menggeser posisi huruf alfabet dengan kunci pergeseran tetap (misalnya kunci +3: A->D, B->E, C->F). Jika plaintext kata \"AMAN\" dienkripsi dengan kunci geser +3, maka ciphertext yang dihasilkan adalah ....",
    "options": {
      "A": "Enkripsi menghasilkan sandi huruf B N B O",
      "B": "Enkripsi menghasilkan sandi huruf D P D Q",
      "C": "Enkripsi menghasilkan sandi huruf C O C P",
      "D": "Enkripsi menghasilkan sandi huruf X J X K"
    },
    "correctAnswer": "B",
    "explanation": "Menggeser +3 urutan alfabet: A->D, M(+3: N,O,P)->P, A->D, N(+3: O,P,Q)->Q. Hasil ciphertext adalah DPDQ."
  },
  {
    "id": 117,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Fungsi Enkripsi, Dekripsi, & Update Software",
    "difficulty": "Sedang",
    "text": "Tujuan utama pengembang sistem secara rutin merilis pembaruan perangkat lunak (update software) sekaligus menerapkan enkripsi pada pengiriman pesan daring adalah ....",
    "options": {
      "A": "Menghapus seluruh kontak teman secara paksa",
      "B": "Membuat teks pesan mudah dibaca peretas luar",
      "C": "Menutup celah keamanan dan mengacak pesan",
      "D": "Memenuhi ruang penyimpanan agar gawai lambat"
    },
    "correctAnswer": "C",
    "explanation": "Update software menambal celah kerentanan baru yang ditemukan, sedangkan enkripsi mengubah plaintext menjadi ciphertext agar tak terbaca penyadap."
  },
  {
    "id": 118,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Pengelolaan Jejak Digital & Penanda Lokasi",
    "difficulty": "Sedang",
    "text": "Sesuai panduan Bab IV Buku Informatika Edisi Revisi, sebelum mengunggah foto kegiatan di media sosial, tindakan pencegahan privasi yang bijak terkait metadata dan jejak digital adalah ....",
    "options": {
      "A": "Mengunggah alamat lengkap rumah pada takarir",
      "B": "Membagikan foto kartu pelajar dan NIK",
      "C": "Menerima semua permintaan pertemanan orang asing",
      "D": "Menonaktifkan penanda lokasi rumah secara langsung"
    },
    "correctAnswer": "D",
    "explanation": "Menandai lokasi tepat (real-time geotagging) di area privat memudahkan penguntitan; berpikir ulang menjaga jejak digital tetap aman."
  },
  {
    "id": 119,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Perilaku dan Mindfulness di Dunia Digital",
    "difficulty": "HOTS",
    "text": "Materi terakhir Bab IV menekankan sikap Mindfulness (kesadaran penuh) dalam menggunakan gawai dan media sosial. Penerapan Mindfulness saat merasakan kecemasan sosial akibat membandingkan diri dengan unggahan orang lain di internet adalah ....",
    "options": {
      "A": "Berhenti sejenak mengatur waktu layar sadar",
      "B": "Membalas dengan komentar kebencian atau sindiran",
      "C": "Terus menggulir layar hingga larut malam",
      "D": "Membuat akun palsu untuk memantau teman"
    },
    "correctAnswer": "A",
    "explanation": "Mindfulness dunia digital mengajak pengguna sadar penuh mengendalikan waktu layar, menjaga kesehatan mental, dan berempati saat berinteraksi daring."
  },
  {
    "id": 120,
    "subjectId": "informatics",
    "bab": "Bab IV · Keamanan Digital",
    "topic": "Penanganan Perundungan & Akun Mengganggu",
    "difficulty": "Mudah",
    "text": "Apabila menemukan akun anonim yang melakukan penghinaan atau menyebar berita bohong yang merugikan siswa lain di media sosial, langkah aman sesuai prosedur Bab IV Buku Siswa adalah ....",
    "options": {
      "A": "Menyerang balik dengan kata kasar di komentar",
      "B": "Simpan bukti tangkapan layar, blokir, laporkan",
      "C": "Membagikan profil pelaku untuk ditiru teman",
      "D": "Menghapus seluruh materi belajar di sekolah"
    },
    "correctAnswer": "B",
    "explanation": "Simpan tangkapan layar sebagai bukti, blokir akun pengganggu, gunakan fitur report/laporkan platform, dan informasikan kepada orang tua atau guru."
  },
  {
    "id": 121,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Teori Asal-Usul Nenek Moyang (Out of Taiwan)",
    "difficulty": "Sedang",
    "text": "Menurut teori Out of Taiwan yang digagas Peter Bellwood pada Bab 1 Buku IPS Kelas IX Edisi Revisi, migrasi leluhur penutur bahasa Austronesia menuju Kepulauan Indonesia membawa tembikar budaya khas dan kemiripan DNA dari Taiwan melewati wilayah ....",
    "options": {
      "A": "Semenanjung Arab melalui jalur darat selatan",
      "B": "Kepulauan Filipina lalu menyebar ke Nusantara",
      "C": "Benua Eropa melewati Samudra Atlantik Barat",
      "D": "Benua Australia bagian selatan yang dingin"
    },
    "correctAnswer": "B",
    "explanation": "Teori Out of Taiwan menyatakan migrasi penduduk berbahasa Austronesia bergerak dari Taiwan melalui Filipina menuju Sulawesi, Maluku, hingga wilayah Indonesia lainnya (dibuktikan budaya tembikar Lapita, linguistik, dan DNA)."
  },
  {
    "id": 122,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Jalur Rempah Nusantara",
    "difficulty": "Mudah",
    "text": "Sejak zaman kerajaan maritim Sriwijaya dan Majapahit hingga pelabuhan pesisir Jawa Timur, Indonesia menjadi pusat niaga maritim dunia karena kekayaan hasil bumi berupa komoditas rempah bernilai tinggi seperti ....",
    "options": {
      "A": "Gandum, minyak zaitun, dan buah anggur",
      "B": "Kapas wol domba dan batu bara putih",
      "C": "Pala, cengkih, lada, serta kayu manis",
      "D": "Kacang kedelai impor dan jagung manis"
    },
    "correctAnswer": "C",
    "explanation": "Jalur Rempah Nusantara bertumpu pada komoditas asli seperti pala-cengkih dari Maluku serta lada dari Sumatra-Jawa yang menghubungkan pelabuhan Nusantara ke jaringan perdagangan global."
  },
  {
    "id": 123,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Faktor Pendorong Perdagangan Internasional",
    "difficulty": "Mudah",
    "text": "Indonesia mengekspor udang dan olahan pangan khas Sidoarjo ke Jepang, sebaliknya mengimpor mesin industri presisi tinggi dari Jepang karena perbedaan ketersediaan sumber daya alam dan penguasaan teknologi. Kegiatan ekonomi lintas negara tersebut dinamakan ....",
    "options": {
      "A": "Barter tertutup antarwarga satu desa",
      "B": "Koperasi simpan pinjam tingkat kelurahan",
      "C": "Pasar tradisional mingguan antar-kecamatan",
      "D": "Perdagangan internasional atau antarnegara"
    },
    "correctAnswer": "D",
    "explanation": "Perdagangan internasional terjadi karena perbedaan sumber daya alam, penguasaan IPTEK, efisiensi biaya produksi, serta selera antarnegara."
  },
  {
    "id": 124,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Kebijakan Perdagangan Internasional",
    "difficulty": "HOTS",
    "text": "Untuk melindungi perajin tas kulit Tanggulangin dan petani beras lokal Sidoarjo dari serbuan produk impor murah luar negeri, pemerintah dapat menerapkan instrumen kebijakan perdagangan internasional sesuai tabel berikut. Pembatasan jumlah maksimal barang yang boleh masuk dari luar negeri disebut ....",
    "table": {
      "title": "Instrumen Kebijakan Perdagangan Internasional (Bab 1)",
      "headers": ["Nama Kebijakan", "Mekanisme Pelaksanaan", "Tujuan Utama Pemerintah"],
      "rows": [
        ["Tarif / Bea Masuk", "Menetapkan pajak tinggi atas barang impor", "Membuat harga barang impor lebih mahal"],
        ["Kuota Impor", "Membatasi jumlah maksimum volume barang impor", "Melindungi kapasitas pasar produsen lokal"],
        ["Subsidi Ekspor", "Bantuan biaya/modal kepada produsen dalam negeri", "Menekan harga jual produk agar bersaing"]
      ]
    },
    "options": {
      "A": "Kebijakan kuota impor membatasi volume barang",
      "B": "Kebijakan dumping menjual jauh lebih murah",
      "C": "Kebijakan pasar bebas menghapus seluruh pajak",
      "D": "Kebijakan subsidi menambah impor barang asing"
    },
    "correctAnswer": "A",
    "explanation": "Kuota impor adalah pembatasan jumlah fisik maksimum komoditas tertentu yang diizinkan masuk ke dalam negeri dalam periode waktu tertentu."
  },
  {
    "id": 125,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Dampak Positif Perdagangan Internasional",
    "difficulty": "Sedang",
    "text": "Salah satu manfaat strategis berkembangnya kegiatan ekspor produk kerajinan dan perikanan Indonesia ke pasar dunia bagi perekonomian nasional adalah ....",
    "options": {
      "A": "Menghilangkan seluruh lapangan kerja baru",
      "B": "Menambah devisa negara dan perluas usaha",
      "C": "Mematikan kreativitas pelaku usaha dalam negeri",
      "D": "Memutus kerja sama antarbangsa di dunia"
    },
    "correctAnswer": "B",
    "explanation": "Ekspor meningkatkan perolehan devisa negara, memperluas lapangan kerja, mendorong alih teknologi, dan menumbuhkan UMKM lokal."
  },
  {
    "id": 126,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Masyarakat Majemuk & Integrasi Nasional",
    "difficulty": "HOTS",
    "text": "Indonesia merupakan masyarakat majemuk yang terdiri atas ratusan suku bangsa, bahasa daerah, dan beragam agama. Faktor pengikat paling utama yang mampu mewujudkan integrasi nasional di tengah kemajemukan tersebut adalah ....",
    "options": {
      "A": "Sikap etnosentrisme menganggap sukunya terbaik",
      "B": "Pemaksaan seragam seluruh budaya menjadi tunggal",
      "C": "Toleransi dan prinsip Bhinneka Tunggal Ika",
      "D": "Pemisahan wilayah pemukiman berdasar asal suku"
    },
    "correctAnswer": "C",
    "explanation": "Integrasi bangsa terwujud melalui kesadaran kebhinekaan, toleransi antarumat beragama dan antarsuku, gotong royong, serta pengamalan Pancasila."
  },
  {
    "id": 127,
    "subjectId": "ips",
    "bab": "Bab 1 · Nenek Moyang dan Jalur Rempah Nusantara",
    "topic": "Prinsip Kebhinekaan di Sekolah",
    "difficulty": "Mudah",
    "text": "Di kelas IX sebuah SMP di Sidoarjo terdapat siswa berasal dari suku Jawa, Madura, Batak, serta pemeluk agama yang berbeda-beda. Bentuk perilaku siswa yang mendukung integrasi bangsa sesuai materi Bab 1 adalah ....",
    "options": {
      "A": "Hanya mau berteman dengan satu daerah",
      "B": "Mengejek logat bicara teman dari pulau",
      "C": "Menolak kerja kelompok lintas latar belakang",
      "D": "Menghargai perbedaan dan kerja sama adil"
    },
    "correctAnswer": "D",
    "explanation": "Kerja sama tanpa membeda-bedakan suku maupun agama menumbuhkan integrasi sosial di lingkungan sekolah."
  },
  {
    "id": 128,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Indonesia di Cincin Api Pasifik",
    "difficulty": "Mudah",
    "text": "Wilayah kepulauan Indonesia sering mengalami peristiwa gempa bumi tektonik dan letusan gunung berapi karena secara geologis terletak di pertemuan tiga lempeng besar dunia serta jalur aktif ....",
    "options": {
      "A": "Cincin Api Pasifik atau Ring of Fire",
      "B": "Kutub Es Antartika bagian paling selatan",
      "C": "Lembah Sungai Nil beriklim gurun kering",
      "D": "Lempeng stabil Benua Afrika bagian tengah"
    },
    "correctAnswer": "A",
    "explanation": "Indonesia dilalui jalur Cincin Api Pasifik (Pacific Ring of Fire) dan pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik."
  },
  {
    "id": 129,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Mitigasi Struktural vs Nonstruktural",
    "difficulty": "HOTS",
    "text": "BPBD bekerja sama dengan SMP di Sidoarjo mengadakan simulasi evakuasi gempa bumi, memasang peta jalur evakuasi, serta mengedukasi siswa terkait titik kumpul aman. Merujuk tabel di bawah, langkah pengurangan risiko tersebut tergolong ....",
    "table": {
      "title": "Perbandingan Mitigasi Bencana Struktural vs Nonstruktural (Bab 2)",
      "headers": ["Jenis Mitigasi", "Fokus Tindakan Utama", "Contoh Nyata di Indonesia"],
      "rows": [
        ["Mitigasi Struktural", "Pembangunan infrastruktur fisik penahan bencana", "Tanggul banjir, pemecah ombak, gedung tahan gempa"],
        ["Mitigasi Nonstruktural", "Edukasi, peraturan, tata ruang, & simulasi warga", "Pelatihan siaga bencana, peta rawan, peringatan dini BMKG"]
      ]
    },
    "options": {
      "A": "Mitigasi struktural berbentuk bangun tanggul beton",
      "B": "Mitigasi nonstruktural lewat edukasi dan simulasi",
      "C": "Rehabilitasi pasca-bencana memperbaiki jalan rusak",
      "D": "Rekonstruksi mendirikan kembali bangunan sekolah"
    },
    "correctAnswer": "B",
    "explanation": "Simulasi evakuasi, pemetaan jalur aman, dan edukasi kebencanaan termasuk Mitigasi Nonstruktural."
  },
  {
    "id": 130,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Keterkaitan Mitigasi Bencana dan SDGs",
    "difficulty": "Sedang",
    "text": "Dalam Buku IPS Edisi Revisi Bab 2, upaya mitigasi bencana banjir dan penataan kota hijau berkelanjutan secara langsung mendukung tercapainya agenda pembangunan berkelanjutan global PBB hingga tahun 2030, yaitu ....",
    "options": {
      "A": "Sistem barter tradisional era prasejarah",
      "B": "Ekspansi industri bahan bakar fosil baru",
      "C": "Sustainable Development Goals (SDGs) tujuan 11-13",
      "D": "Penutupan seluruh lembaga pemantau cuaca"
    },
    "correctAnswer": "C",
    "explanation": "Mitigasi bencana menunjang SDGs (Tujuan Pembangunan Berkelanjutan), khususnya Tujuan 11 (Kota & Permukiman Tangguh) serta Tujuan 13 (Penanganan Perubahan Iklim)."
  },
  {
    "id": 131,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Peran Lembaga BMKG dan BNPB",
    "difficulty": "Mudah",
    "text": "Ketika terjadi gempa bumi berkekuatan besar yang berpotensi memicu gelombang tsunami di wilayah pesisir Indonesia, lembaga resmi pemerintah yang bertugas menyampaikan informasi parameter gempa, cuaca, dan peringatan dini tsunami adalah ....",
    "options": {
      "A": "OJK sebagai pengawas layanan keuangan",
      "B": "Bank Indonesia pengatur nilai rupiah",
      "C": "BSSN pengaman data informasi siber",
      "D": "BMKG pemantau meteorologi, klimatologi, geofisika"
    },
    "correctAnswer": "D",
    "explanation": "BMKG mengeluarkan informasi meteorologi, cuaca, gempa bumi, dan peringatan dini tsunami, sementara BNPB/BPBD mengoordinasikan penanggulangan bencana."
  },
  {
    "id": 132,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Perubahan Sosial: Evolusi vs Planned Change",
    "difficulty": "Sedang",
    "text": "Pembangunan jaringan jalan tol serta program wajib belajar dua belas tahun yang dirancang oleh pemerintah untuk meningkatkan kesejahteraan rakyat merupakan contoh perubahan sosial ....",
    "options": {
      "A": "Perubahan direncanakan oleh agen pembangunan",
      "B": "Perubahan mendadak akibat bencana alam besar",
      "C": "Perubahan kecil sekadar tren mode busana",
      "D": "Perubahan regres membawa kemunduran hidup"
    },
    "correctAnswer": "A",
    "explanation": "Program pembangunan yang dirancang dan dihendaki oleh agen perubahan (pemerintah) disebut planned change."
  },
  {
    "id": 133,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Discovery dan Invention",
    "difficulty": "Mudah",
    "text": "Seorang peneliti menemukan formula baterai ramah lingkungan dari limbah pertanian (discovery). Ketika temuan tersebut diakui masyarakat, diproduksi massal, serta diterapkan di kendaraan listrik, tahapan perubahan tersebut mencapai tingkat ....",
    "options": {
      "A": "Cultural lag karena aturan tertinggal jauh",
      "B": "Invention pengakuan dan penerapan masyarakat",
      "C": "Discovery karena sebatas temuan awal",
      "D": "Asimilasi peleburan menghilangkan budaya lama"
    },
    "correctAnswer": "B",
    "explanation": "Discovery menjadi Invention apabila hasil penemuan baru telah diakui, diterima, dan diterapkan luas oleh masyarakat."
  },
  {
    "id": 134,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Cultural Shock vs Cultural Lag",
    "difficulty": "Sedang",
    "text": "Saat ini fasilitas jalan raya dan kendaraan bermotor semakin canggih dan cepat, namun kesadaran masyarakat dalam mematuhi rambu lalu lintas masih tertinggal jauh sehingga kerap terjadi kecelakaan. Ketimpangan budaya materiil dan nonmateriil tersebut dinamakan ....",
    "options": {
      "A": "Akulturasi perpaduan dua unsur budaya",
      "B": "Cultural shock gegar budaya akibat asing",
      "C": "Cultural lag atau ketertinggalan budaya",
      "D": "Evolusi perubahan bertahap beratus tahun"
    },
    "correctAnswer": "C",
    "explanation": "Cultural lag adalah ketertinggalan unsur budaya nonmateriil (kesadaran, sikap, aturan) terhadap kemajuan teknologi materiil."
  },
  {
    "id": 135,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Modernisasi vs Westernisasi",
    "difficulty": "Mudah",
    "text": "Perbedaan prinsip antara modernisasi dan westernisasi dalam menyikapi perubahan sosial budaya adalah ....",
    "options": {
      "A": "Keduanya berarti meniru penuh budaya Barat",
      "B": "Modernisasi membuang mutlak nilai kearifan lokal",
      "C": "Westernisasi menuntut peningkatan penguasaan riset ilmiah",
      "D": "Modernisasi bertumpu IPTEK tanpa hilang jati diri"
    },
    "correctAnswer": "D",
    "explanation": "Modernisasi berorientasi pada rasionalitas dan IPTEK dengan tetap menjaga jati diri bangsa, sedangkan westernisasi meniru gaya hidup Barat tanpa filter."
  },
  {
    "id": 136,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Faktor Internal & Penghambat Perubahan Sosial",
    "difficulty": "HOTS",
    "text": "Perhatikan faktor penyebab dan penghambat perubahan sosial berikut:\n(1) Bertambah atau berkurangnya jumlah penduduk.\n(2) Penemuan teknologi baru dan konflik internal.\n(3) Sikap kolot mengagungkan tradisi dan prasangka terhadap hal baru.\nKelompok faktor internal pendorong dan faktor penghambat ditunjukkan oleh nomor ....",
    "options": {
      "A": "(1), (2) pendorong internal dan (3) penghambat",
      "B": "(1), (3) penghambat dan (2) faktor luar",
      "C": "(2), (3) pendorong dan (1) bencana alam",
      "D": "(3) internal dan (1), (2) faktor luar"
    },
    "correctAnswer": "A",
    "explanation": "Faktor internal perubahan sosial meliputi demografi, penemuan baru, konflik, dan pemberontakan; sedangkan sikap tertutup/kolot dan prasangka buruk menghambat perubahan."
  },
  {
    "id": 137,
    "subjectId": "ips",
    "bab": "Bab 2 · Mitigasi Bencana dan Perubahan Sosial Budaya",
    "topic": "Akulturasi dan Pelestarian Kearifan Lokal",
    "difficulty": "HOTS",
    "text": "Di pesisir Sidoarjo tradisi tahunan Nyadran (sedekah laut) tetap lestari berdampingan dengan teknologi perikanan modern, sebagaimana arsitektur Masjid Menara Kudus memadukan unsur Hindu-Jawa dan Islam tanpa menghilangkan ciri asli. Pelajar melestarikan kearifan lokal melalui \"culture experience\" dengan cara ....",
    "options": {
      "A": "Mengganti kesenian daerah dengan budaya asing",
      "B": "Terjun langsung mempraktikkan kesenian tradisi lokal",
      "C": "Menutup seluruh museum benda peninggalan sejarah",
      "D": "Membatasi pergaulan lintas daerah dalam kelas"
    },
    "correctAnswer": "B",
    "explanation": "Culture experience dilakukan dengan mengalami dan mempraktikkan langsung budaya/kesenian daerah, sedangkan akulturasi memadukan budaya tanpa menghilangkan ciri asli."
  },
  {
    "id": 138,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Masyarakat Jaringan (Network Society)",
    "difficulty": "Sedang",
    "text": "Dalam kajian sosiologi kontemporer menurut Manuel Castells, masyarakat modern abad ke-21 dikenal sebagai Masyarakat Jaringan (Network Society) karena ....",
    "options": {
      "A": "Seluruh transaksi kembali memakai sistem barter",
      "B": "Komunikasi warga hanya memakai surat kertas",
      "C": "Interaksi terhubung jaringan informasi teknologi digital",
      "D": "Warga hidup terisolasi tanpa koneksi internet"
    },
    "correctAnswer": "C",
    "explanation": "Network society memiliki struktur sosial yang terhubung secara cepat lintas ruang dan waktu melalui jaringan teknologi informasi digital."
  },
  {
    "id": 139,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Peran Negara & Masyarakat dalam Ekonomi Digital",
    "difficulty": "Sedang",
    "text": "Pelaku UMKM kerupuk udang dan batik Jetis di Sidoarjo kini memasarkan produk melalui lokapasar (e-commerce) dan menerima pembayaran kode standar nasional QRIS (Fintech). Kelebihan perdagangan era digital bagi pelaku usaha daerah adalah ....",
    "options": {
      "A": "Membatasi pembeli hanya di satu kecamatan",
      "B": "Menghapus kewajiban menjaga mutu barang jual",
      "C": "Membuat biaya sewa toko fisik melonjak tinggi",
      "D": "Memperluas jangkauan pasar nasional dan global"
    },
    "correctAnswer": "D",
    "explanation": "Perdagangan era digital mempermudah promosi tanpa batas wilayah sehingga UMKM daerah dapat menjangkau pembeli lintas provinsi hingga luar negeri."
  },
  {
    "id": 140,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Tantangan & Dampak Negatif Perdagangan Digital",
    "difficulty": "HOTS",
    "text": "Di balik kemudahan transaksi belanja daring serta beragam promo gratis ongkos kirim di aplikasi lokapasar, tantangan serta dampak negatif perdagangan era digital yang wajib diwaspadai pelajar adalah ....",
    "options": {
      "A": "Perilaku konsumtif dan risiko penipuan siber",
      "B": "Efisiensi waktu belanja dari rumah sendiri",
      "C": "Kemudahan membandingkan harga antartoko cepat",
      "D": "Terbukanya peluang ekspor produk lokal desa"
    },
    "correctAnswer": "A",
    "explanation": "Kelemahan/tantangan perdagangan digital meliputi belanja impulsif (konsumtif), risiko penipuan daring, kebocoran data, dan persaingan harga ketat."
  },
  {
    "id": 141,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Prinsip Kewarganegaraan Digital (REP)",
    "difficulty": "Mudah",
    "text": "Penerapan prinsip \"Protect\" (Melindungi) saat bertransaksi jual beli dan berkomunikasi di ruang digital ditunjukkan oleh tindakan pelajar berupa ....",
    "options": {
      "A": "Membagikan kode OTP transaksi kepada orang lain",
      "B": "Menjaga kerahasiaan NIK, sandi, dan kode OTP",
      "C": "Mengunggah foto kartu identitas pelajar lengkap",
      "D": "Meneruskan berita viral tanpa cek sumbernya"
    },
    "correctAnswer": "B",
    "explanation": "Dalam prinsip REP (Respect, Educate, Protect), Protect berarti menjaga keamanan data pribadi (NIK, sandi, OTP) agar tidak disalahgunakan."
  },
  {
    "id": 142,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Pengelolaan Anggaran 50-30-20",
    "difficulty": "Sedang",
    "text": "Dalam pengelolaan literasi finansial pribadi yang sehat menggunakan pedoman anggaran 50-30-20, alokasi sebesar 20% dari uang saku atau pendapatan seharusnya diarahkan untuk ....",
    "options": {
      "A": "Kebutuhan makan pokok dan transportasi sekolah",
      "B": "Hiburan gim daring serta barang gaya hidup",
      "C": "Tabungan masa depan, dana darurat, investasi",
      "D": "Belanja impulsif ketika muncul promo kilat"
    },
    "correctAnswer": "C",
    "explanation": "Formula 50-30-20 membagi 50% kebutuhan pokok, 30% keinginan, dan minimal 20% untuk tabungan, dana darurat, atau investasi."
  },
  {
    "id": 143,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Prinsip Investasi Aman 2L (OJK)",
    "difficulty": "Mudah",
    "text": "Otoritas Jasa Keuangan (OJK) mengimbau masyarakat menerapkan prinsip \"2L\" sebelum memilih aplikasi layanan keuangan atau investasi digital agar terhindar dari penipuan. Arti prinsip \"2L\" tersebut adalah ....",
    "options": {
      "A": "Lancar aplikasinya dan Laris jumlah penggunanya",
      "B": "Luas iklannya dan Langsung cair dananya",
      "C": "Lengkap fiturnya dan Laba selalu berlipat",
      "D": "Legal berizin resmi dan Logis keuntungannya"
    },
    "correctAnswer": "D",
    "explanation": "Prinsip 2L OJK: Legal (terdaftar dan diawasi resmi OJK) dan Logis (imbal hasil wajar sesuai mekanisme pasar)."
  },
  {
    "id": 144,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Pengertian Tahap Pertama: Heuristik",
    "difficulty": "Sedang",
    "text": "Pada Bab 3 IPS Kelas IX Edisi Revisi, siswa berlatih meneliti peristiwa sejarah perjuangan lokal di lingkungan sekitar. Kegiatan mencari arsip foto lama dan mewawancarai tokoh saksi sejarah di daerah setempat termasuk tahapan penelitian sejarah ....",
    "options": {
      "A": "Heuristik yaitu kegiatan pengumpulan sumber data",
      "B": "Verifikasi yaitu uji keaslian dokumen lama",
      "C": "Interpretasi yaitu menafsirkan sebab dan dampak",
      "D": "Historiografi yaitu penulisan kisah sejarah utuh"
    },
    "correctAnswer": "A",
    "explanation": "Heuristik adalah tahap awal mencari dan mengumpulkan sumber primer (arsip, wawancara pelaku/saksi) maupun sumber sekunder (buku/jurnal)."
  },
  {
    "id": 145,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Urutan Lengkap Metode Penelitian Sejarah",
    "difficulty": "HOTS",
    "text": "Merujuk matriks metode penelitian sejarah pada Bab 3 Buku IPS Kelas IX berikut, urutan empat tahapan penelitian peristiwa sejarah lokal hingga global yang benar dan berurutan adalah ....",
    "table": {
      "title": "4 Tahapan Metode Penelitian Sejarah (Buku IPS Revisi Bab 3)",
      "headers": ["Tahapan", "Pengertian & Tujuan", "Contoh Kegiatan Siswa"],
      "rows": [
        ["1. Heuristik", "Mengumpulkan sumber primer & sekunder", "Mencari arsip foto & mewawancarai saksi sejarah"],
        ["2. Verifikasi", "Kritik eksternal (keaslian) & internal (akurasi)", "Membandingkan kesaksian beberapa sumber"],
        ["3. Interpretasi", "Menafsirkan makna, penyebab, dan dampak", "Menghubungkan peristiwa lokal-nasional"],
        ["4. Historiografi", "Menuliskan hasil penelitian secara kronologis", "Menyusun laporan atau artikel sejarah utuh"]
      ]
    },
    "options": {
      "A": "Verifikasi, Heuristik, Historiografi, lalu Interpretasi",
      "B": "Heuristik, Verifikasi, Interpretasi, lalu Historiografi",
      "C": "Interpretasi, Historiografi, Heuristik, lalu Verifikasi",
      "D": "Historiografi, Interpretasi, Verifikasi, lalu Heuristik"
    },
    "correctAnswer": "B",
    "explanation": "Empat langkah baku metode sejarah: Heuristik (pengumpulan sumber) -> Verifikasi (kritik sumber) -> Interpretasi (penafsiran) -> Historiografi (penulisan)."
  },
  {
    "id": 146,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Sumber Primer vs Sumber Sekunder Sejarah",
    "difficulty": "Mudah",
    "text": "Ketika meneliti sejarah berdirinya gedung bersejarah atau monumen perjuangan di Kabupaten Sidoarjo, sumber yang dikategorikan sebagai data primer karena berasal langsung dari zamannya adalah ....",
    "options": {
      "A": "Artikel blog opini penulis muda masa kini",
      "B": "Buku ringkasan pelajaran terbitan tahun 2026",
      "C": "Arsip surat resmi dan wawancara saksi langsung",
      "D": "Video animasi rekonstruksi buatan pelajar SMP"
    },
    "correctAnswer": "C",
    "explanation": "Data primer berasal dari dokumen arsip asli peristiwa atau kesaksian langsung pelaku/saksi mata yang mengalami kejadian tersebut."
  },
  {
    "id": 147,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Tahap Verifikasi (Kritik Sumber)",
    "difficulty": "Sedang",
    "text": "Seorang peneliti sejarah memeriksa jenis kertas, stempel tahun terbit arsip, serta membandingkan kebenaran keterangan satu narasumber dengan narasumber lain guna memastikan validitas sumber. Tahapan penelitian ini disebut ....",
    "options": {
      "A": "Heuristik pengumpulan sumber acak di lapangan",
      "B": "Interpretasi penafsiran sudut pandang subjektif",
      "C": "Historiografi penulisan naskah buku sejarah",
      "D": "Verifikasi atau kritik sumber sejarah"
    },
    "correctAnswer": "D",
    "explanation": "Verifikasi (kritik eksternal & internal) memeriksa keaslian fisik dan keabsahan informasi sumber sejarah sebelum ditafsirkan."
  },
  {
    "id": 148,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Tahap Interpretasi Peristiwa Lokal-Global",
    "difficulty": "HOTS",
    "text": "Setelah memperoleh fakta-fakta sahih tentang peristiwa pertempuran rakyat di Jawa Timur melawan kolonialisme pada tahun 1945, siswa menganalisis penyebab, makna, serta dampaknya terhadap kemerdekaan Indonesia. Langkah penelitian sejarah ini termasuk tahap ....",
    "options": {
      "A": "Interpretasi merangkai fakta menjadi makna utuh",
      "B": "Heuristik menggali keterangan tokoh di pasar",
      "C": "Verifikasi mengecek usia kertas arsip tua",
      "D": "Fiksasi mengunci warna kain tekstil alam"
    },
    "correctAnswer": "A",
    "explanation": "Interpretasi menjelaskan makna peristiwa: mengapa terjadi, penyebab, dampak sosial-ekonomi-politik, serta keterkaitannya dengan skala lebih luas."
  },
  {
    "id": 149,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Tahap Akhir: Historiografi",
    "difficulty": "Mudah",
    "text": "Tahap paling akhir dalam metode penelitian sejarah yang menyajikan kisah peristiwa lokal maupun nasional menjadi narasi tertulis yang runtut, kronologis, dan objektif untuk dibaca masyarakat disebut ....",
    "options": {
      "A": "Heuristik pencarian awal jejak peninggalan",
      "B": "Historiografi atau penulisan kisah sejarah",
      "C": "Verifikasi pengujian keaslian dokumen kuno",
      "D": "Integrasi penyatuan masyarakat majemuk nasional"
    },
    "correctAnswer": "B",
    "explanation": "Historiografi adalah tahap penyusunan dan penulisan laporan kisah sejarah secara sistematis setelah sumber lolos verifikasi dan interpretasi."
  },
  {
    "id": 150,
    "subjectId": "ips",
    "bab": "Bab 3 · Perdagangan Era Digital dan Peristiwa Sejarah",
    "topic": "Peran Lembaga Bank Sentral (BI) di Era Digital",
    "difficulty": "HOTS",
    "text": "Di era perdagangan digital Indonesia, standar kode pembayaran QRIS dan sistem transfer cepat BI-FAST diatur agar transaksi masyarakat berlangsung aman dan nilai rupiah tetap stabil. Lembaga bank sentral independen yang berwenang mengatur sistem pembayaran tersebut adalah ....",
    "options": {
      "A": "Pegadaian penyalur kredit berjaminan barang",
      "B": "Perusahaan asuransi penanggung risiko kerugian",
      "C": "Bank Indonesia sebagai Bank Sentral RI",
      "D": "Koperasi simpan pinjam tingkat kecamatan"
    },
    "correctAnswer": "C",
    "explanation": "Bank Indonesia (BI) berperan sebagai Bank Sentral yang memelihara stabilitas nilai rupiah serta mengatur dan menjaga kelancaran sistem pembayaran nasional seperti QRIS dan BI-FAST."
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
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Permainan Invasi Sepak Bola & Bola Basket",
    "difficulty": "Sedang",
    "text": "Sepak bola, bola basket, dan bola tangan dikelompokkan ke dalam kategori permainan invasi karena tujuan utama dalam situasi pertandingan nyata adalah ....",
    "options": {
      "A": "Menyerang wilayah lawan mencetak angka sambil menjaga pertahanan",
      "B": "Memukul bola melambung tinggi ke luar garis batas lapangan",
      "C": "Melompati mistar setinggi mungkin tanpa menyentuh palang jatuh",
      "D": "Memantulkan bola berulang kali hanya di area tengah lapangan"
    },
    "correctAnswer": "A",
    "explanation": "Permainan invasi bertujuan menerobos dan menyerang wilayah lawan untuk mencetak angka/gol sekaligus mempertahankan daerah sendiri."
  },
  {
    "id": 182,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Kombinasi Dribble-and-Pass & Throw-In Sepak Bola",
    "difficulty": "Mudah",
    "text": "Dalam pertandingan sepak bola kelas IX, seorang gelandang menggiring bola lalu memberi umpan datar jarak dekat paling akurat kepada rekannya, serta bersiap melakukan lemparan ke dalam (throw-in) saat bola keluar garis samping. Bagian kaki pengumpan yang akurat serta aturan sah throw-in secara berurutan adalah ....",
    "options": {
      "A": "Tumit bagian belakang dan melompat melempar satu tangan",
      "B": "Punggung kaki penuh dan satu kaki diangkat masuk garis",
      "C": "Kaki bagian dalam dan kedua kaki menapak lempar dua tangan",
      "D": "Ujung jari kaki atas dan menggelindingkan bola menyusur tanah"
    },
    "correctAnswer": "C",
    "explanation": "Tendangan kaki bagian dalam memberi umpan datar paling akurat, sedangkan throw-in sah jika kedua kaki menapak tanah dan bola dilempar dua tangan dari belakang atas kepala."
  },
  {
    "id": 183,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Pivot & Lay-Up Shoot Bola Basket",
    "difficulty": "Sedang",
    "text": "Saat melakukan kombinasi gerak catch-and-shoot dalam bola basket, seorang pemain memutar tubuh ke segala arah dengan bertumpu pada satu kaki poros demi melindungi bola dari rebutan lawan sebelum melangkah dua langkah dan melompat menembak dekat ring. Kedua gerak tersebut secara berurutan adalah ....",
    "options": {
      "A": "Dribbling menjaga pantulan dan overhead pass jarak jauh",
      "B": "Pivot satu kaki poros dan lay-up shoot dekat ring",
      "C": "Rebound menangkap pantulan dan bounce pass ke lantai",
      "D": "Intercepting memotong umpan dan set shoot garis bebas"
    },
    "correctAnswer": "B",
    "explanation": "Pivot adalah gerak memutar badan dengan satu kaki sebagai poros untuk melindungi bola, sedangkan lay-up shoot memadukan dua langkah dan lompatan dekat keranjang."
  },
  {
    "id": 184,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Aturan Langkah Permainan Bola Tangan",
    "difficulty": "Mudah",
    "text": "Pada cabang olahraga bola tangan (handball) yang termasuk kelompok permainan invasi, jumlah langkah maksimal yang boleh dilakukan pemain sambil memegang bola tanpa memantulkannya ke lantai adalah ....",
    "options": {
      "A": "Satu langkah pendek tanpa memutar posisi badan",
      "B": "Lima langkah bebas di daerah pertahanan tengah",
      "C": "Tujuh langkah cepat menuju garis kiper lawan",
      "D": "Tiga langkah maksimal sebelum mengoper atau memantul"
    },
    "correctAnswer": "D",
    "explanation": "Dalam peraturan handball, pemain hanya diperbolehkan melangkah paling banyak 3 langkah saat memegang bola sebelum mendribel, mengoper, atau menembak."
  },
  {
    "id": 185,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Rangkaian Smash & Blocking Bola Voli",
    "difficulty": "HOTS",
    "text": "Dalam permainan net bola voli tanpa kontak fisik langsung antarpemain, urutan empat tahapan rangkaian gerak smash menyerang yang tepat serta teknik membendung serangan lawan di depan net secara berurutan adalah ....",
    "options": {
      "A": "Awalan-tolakan-pukulan melayang-mendarat dan teknik blocking",
      "B": "Tolakan-awalan-mendarat-pukulan dan teknik passing atas",
      "C": "Mendarat-tolakan-awalan-pukulan dan teknik servis bawah",
      "D": "Awalan-mendarat-pukulan-tolakan dan teknik libero belakang"
    },
    "correctAnswer": "A",
    "explanation": "Rangkaian gerak smash terdiri atas awalan, tolakan, pukulan saat melayang, dan mendarat mengeper; sedangkan pertahanan di atas net dilakukan lewat blocking."
  },
  {
    "id": 186,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Bulu Tangkis, Tenis Meja, & Kasti/Rounders",
    "difficulty": "Sedang",
    "text": "Perhatikan tabel aturan baku dan teknik dasar beberapa cabang olahraga pada Bab 1 Buku Siswa PJOK Kelas IX di bawah ini! Kombinasi isian yang tepat untuk melengkapi tanda (X) dan (Y) berturut-turut adalah ....",
    "table": {
      "title": "Ringkasan Gerak Spesifik & Aturan Permainan Net serta Lapangan",
      "headers": ["Cabang Olahraga", "Kategori Gerak", "Aturan / Teknik Spesifik Baku"],
      "rows": [
        ["Bulu Tangkis", "Permainan Net", "Pegangan raket berjabat tangan (forehand grip) & pukulan melambung jauh (X)"],
        ["Tenis Meja", "Permainan Net", "Lambungan bola servis vertikal minimal 16 cm & pukulan iris bertahan (chop)"],
        ["Rounders / Kasti", "Permainan Lapangan", "Satu babak berganti pemukul-penjaga disebut (Y); dilarang melempar kepala"]
      ]
    },
    "options": {
      "A": "Pukulan smash menukik dan satu set pertandingan",
      "B": "Pukulan netting tipis dan satu kuarter permainan",
      "C": "Pukulan lob ke belakang dan satu inning babak",
      "D": "Pukulan dropshot depan dan satu ronde pertandingan"
    },
    "correctAnswer": "C",
    "explanation": "Pukulan bulu tangkis yang mengarahkan kok melambung tinggi ke garis belakang disebut lob (X), dan satu babak bergantian memukul-menjaga dalam rounders disebut inning (Y)."
  },
  {
    "id": 187,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Pegangan Bulu Tangkis & Servis Tenis Meja",
    "difficulty": "Sedang",
    "text": "Pada cabang bulu tangkis, pegangan forehand membentuk huruf V di sisi pegangan seperti orang berjabat tangan saat memadukan gerak langkah kaki (step-and-hit). Sementara itu, aturan servis tenis meja berstandar ITTF mewajibkan bola dilambungkan vertikal dari telapak tangan terbuka minimal setinggi ....",
    "options": {
      "A": "Lima sentimeter dari tepi garis permukaan meja",
      "B": "Dua puluh sentimeter dengan telapak tangan mengepal",
      "C": "Lima puluh sentimeter di bawah permukaan meja",
      "D": "Enam belas sentimeter sebelum dipukul dengan bet"
    },
    "correctAnswer": "D",
    "explanation": "Aturan baku ITTF menetapkan bola servis harus dilempar hampir tegak lurus ke atas minimal 16 cm dari telapak tangan terbuka tanpa putaran awal."
  },
  {
    "id": 188,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Permainan Lapangan Kasti & Rounders",
    "difficulty": "Sedang",
    "text": "Dalam permainan rounders dan kasti, saat mengoper bola kepada penjaga yang berdiri di posisi jauh agar bola mudah ditangkap dan untuk mematikan pelari sebelum menyentuh base dengan cara menyentuhkan bola langsung ke tubuhnya, langkah tepat tersebut adalah ....",
    "options": {
      "A": "Lemparan menyusur tanah dan membakar ruang bebas",
      "B": "Lemparan melambung jauh dan mengetik tubuh pelari",
      "C": "Lemparan mendatar dada dan menangkap pantulan bola",
      "D": "Lemparan pantul pendek dan memukul bola keras"
    },
    "correctAnswer": "B",
    "explanation": "Lemparan melambung cocok untuk operan jarak jauh antarpenjaga, sedangkan menyentuhkan bola langsung ke tubuh pelari sebelum mencapai base disebut mengetik (tik)."
  },
  {
    "id": 189,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Atletik Lompat Jauh & Senam Lantai",
    "difficulty": "Mudah",
    "text": "Saat melakukan rangkaian gerak senam lantai guling ke depan (forward roll) di atas matras, bagian tubuh yang pertama kali menempel lembut pada permukaan matras setelah kedua telapak tangan bertumpu dengan dagu menempel ke dada adalah ....",
    "options": {
      "A": "Tengkuk atau punggung atas diikuti badan membulat",
      "B": "Ubun-ubun kepala tegak lurus menahan beban berat",
      "C": "Pinggang bagian bawah secara langsung tanpa tumpuan",
      "D": "Kedua lutut ditekuk menyentuh lantai lebih dahulu"
    },
    "correctAnswer": "A",
    "explanation": "Menekuk dagu ke dada saat guling depan melindungi kepala agar bagian yang menyentuh matras terlebih dahulu adalah tengkuk/punggung atas sebelum mengguling."
  },
  {
    "id": 190,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Unsur Penilaian Gerak Berirama",
    "difficulty": "Sedang",
    "text": "Pada ujian praktik senam irama beregu siswa kelas IX di Sidoarjo, kelompok siswa memadukan langkah kaki dengan ayunan lengan mengikuti alunan lagu daerah. Tiga unsur utama yang menjadi acuan penilaian dalam aktivitas gerak berirama adalah ....",
    "options": {
      "A": "Kecepatan lari sprint, berat badan, dan tinggi badan",
      "B": "Jumlah peluit wasit, skor gol, dan panjang matras",
      "C": "Keluwesan gerak, kontinuitas rangkaian, dan ketepatan ketukan",
      "D": "Kekuatan angkat beban, lompat jauh, dan lempar bola"
    },
    "correctAnswer": "C",
    "explanation": "Aktivitas gerak berirama menilai keluwesan (kelenturan tubuh), kontinuitas (kesinambungan gerak tanpa patah-patah), serta ketepatan irama/ketukan musik."
  },
  {
    "id": 191,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Pencak Silat IPSI: Kuda-Kuda, Elakan, & Sabit",
    "difficulty": "Mudah",
    "text": "Seorang pesilat dari perguruan binaan IPSI menghindari serangan pukulan lawan dengan memindahkan posisi tubuh tanpa melakukan kontak fisik, lalu membalas serangan lintasan melengkung menggunakan punggung kaki. Kedua teknik yang dilakukan pesilat tersebut adalah ....",
    "options": {
      "A": "Tangkisan luar menahan dan tendangan T telapak",
      "B": "Kuda-kuda depan diam dan pukulan bandul dagu",
      "C": "Sapuan bawah lantai dan tendangan lurus belakang",
      "D": "Elakan tanpa kontak dan tendangan sabit punggung kaki"
    },
    "correctAnswer": "D",
    "explanation": "Elakan memindahkan sasaran tubuh tanpa kontak fisik langsung dengan serangan lawan, sedangkan tendangan sabit berlintasan melengkung memakai punggung kaki."
  },
  {
    "id": 192,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Taekwondo PBTI: Ap Chagi & Arae Makki",
    "difficulty": "Sedang",
    "text": "Dalam latihan beladiri Taekwondo (induk nasional PBTI) asal Korea yang bermakna seni membela diri menggunakan kaki dan tangan, atlet memadukan tendangan lurus ke depan dengan tangkisan bawah melindungi area paha. Pasangan istilah resmi kedua gerakan tersebut adalah ....",
    "options": {
      "A": "Ap Chagi (tendangan depan) dan Arae Makki (tangkisan bawah)",
      "B": "Yeop Chagi (tendangan samping) dan Olgul Makki (tangkisan atas)",
      "C": "Dollyo Chagi (tendangan memutar) dan Momtong Makki (tangkisan tengah)",
      "D": "Dwit Chagi (tendangan belakang) dan Juchum Seogi (kuda-kuda duduk)"
    },
    "correctAnswer": "A",
    "explanation": "Dalam Taekwondo, Ap Chagi adalah tendangan lurus ke depan, sedangkan Arae Makki adalah tangkisan mengayun ke bawah untuk melindungi tubuh bagian bawah."
  },
  {
    "id": 193,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Karate FORKI: Kata, Kumite, & Mae Geri",
    "difficulty": "Sedang",
    "text": "Cabang seni beladiri Karate dari Okinawa, Jepang (induk nasional FORKI) mempertandingkan dua nomor utama yaitu peragaan jurus keindahan gerak dan pertarungan tanding. Nama kedua nomor tersebut serta teknik tendangan lurus pangkal jari (koshi) adalah ....",
    "options": {
      "A": "Poomsae untuk jurus, Kyorugi tanding, dan Ap Chagi",
      "B": "TGR untuk jurus, Tarung bebas, dan Tendangan T",
      "C": "Kata untuk jurus, Kumite tanding, dan Mae Geri",
      "D": "Kata untuk tanding, Kumite jurus, dan Oi Tsuki"
    },
    "correctAnswer": "C",
    "explanation": "Karate mempertandingkan nomor Kata (peragaan jurus) dan Kumite (pertarungan), serta memiliki tendangan lurus depan pangkal jari kaki bernama Mae Geri."
  },
  {
    "id": 194,
    "subjectId": "pjok",
    "bab": "Bab 1 · Mengoptimalkan Gerak dalam Permainan & Beladiri",
    "topic": "Prinsip Keseimbangan dalam Rangkaian Beladiri",
    "difficulty": "HOTS",
    "text": "Sebelum melakukan rangkaian pukulan lurus melangkah (Oi Tsuki) maupun tendangan samping di atas gelanggang beladiri, seorang atlet wajib membentuk sikap dasar kuda-kuda dengan merendahkan titik berat badan dan melebarkan tumpuan kaki karena kuda-kuda berfungsi utama untuk ....",
    "options": {
      "A": "Mengurangi gesekan telapak kaki agar mudah tergelincir cepat",
      "B": "Menjaga kestabilan keseimbangan tubuh saat menyerang maupun bertahan",
      "C": "Membatasi ruang pandang mata terhadap gerakan kaki lawan",
      "D": "Menghentikan aliran darah di otot paha sebelum menendang"
    },
    "correctAnswer": "B",
    "explanation": "Kuda-kuda yang kokoh memperlebar bidang tumpuan dan menurunkan pusat massa tubuh sehingga atlet tidak mudah jatuh saat bertahan ataupun melancarkan serangan."
  },
  {
    "id": 195,
    "subjectId": "pjok",
    "bab": "Bab 2 · Strategi Tim Melalui Liga Kelas",
    "topic": "Tujuan Sistem Kompetisi Liga Kelas",
    "difficulty": "Mudah",
    "text": "Pada Bab 2 Buku Siswa PJOK Kelas IX, sekolah menyelenggarakan kompetisi olahraga antarkelas dengan sistem Liga Kelas selama beberapa pekan. Tujuan pedagogis penyelenggaraan model liga berkelanjutan bagi siswa bukan sekadar merebut piala juara, melainkan untuk melatih ....",
    "options": {
      "A": "Persaingan antar-kelas yang memicu pertikaian di luar lapangan",
      "B": "Kebiasaan menunda jadwal tanding hingga akhir semester sekolah",
      "C": "Kemampuan bermain hanya untuk siswa yang paling tinggi badan",
      "D": "Pengalaman beragam peran, sportivitas, dan tanggung jawab tim"
    },
    "correctAnswer": "D",
    "explanation": "Liga Kelas memberi kesempatan setiap siswa mencoba berbagai peran tim (atlet, manajer, pelatih, wasit, skorer, jurnalis) sekaligus membiasakan fair play dan tanggung jawab."
  },
  {
    "id": 196,
    "subjectId": "pjok",
    "bab": "Bab 2 · Strategi Tim Melalui Liga Kelas",
    "topic": "Tugas Lima Peran Penting dalam Liga Kelas",
    "difficulty": "Sedang",
    "text": "Dalam pengelolaan Liga Kelas bola basket antarkelas IX di SMP Sidoarjo, seluruh siswa dibagi sesuai fungsi tugas pada tabel di bawah ini. Pasangan tugas utama untuk peran Manajer dan Skorer secara berurutan ditunjukkan oleh ....",
    "table": {
      "title": "Pembagian Peran Panitia & Tim pada Liga Kelas PJOK Kelas IX",
      "headers": ["Peran Siswa", "Fokus Tanggung Jawab Selama Liga Berlangsung"],
      "rows": [
        ["Manajer Tim", "Mengurus pendaftaran pemain, perlengkapan, serta jadwal bertanding kelas"],
        ["Pelatih", "Menyusun strategi formasi menyerang, bertahan, dan rotasi pemain"],
        ["Wasit", "Memimpin jalannya pertandingan secara adil menggunakan isyarat peluit baku"],
        ["Skorer", "Mencatat perolehan poin, pelanggaran, waktu, dan menyusun klasemen poin"],
        ["Jurnalis Kelas", "Meliput jalannya laga, mewawancarai kapten, dan membuat laporan berita"]
      ]
    },
    "options": {
      "A": "Mengurus jadwal perlengkapan dan mencatat skor poin klasemen",
      "B": "Memimpin peluit pertandingan dan meliput berita hasil pertandingan",
      "C": "Menyusun formasi taktik main dan mengawasi garis tepi lapangan",
      "D": "Mewawancarai pemain unggulan dan menentukan pemenang trofi utama"
    },
    "correctAnswer": "A",
    "explanation": "Manajer bertanggung jawab pada administrasi jadwal, daftar pemain, dan perlengkapan tim, sedangkan skorer mencatat skor, pelanggaran, dan rekap klasemen poin."
  },
  {
    "id": 197,
    "subjectId": "pjok",
    "bab": "Bab 2 · Strategi Tim Melalui Liga Kelas",
    "topic": "Peran Wasit & Sikap Fair Play",
    "difficulty": "Sedang",
    "text": "Pada menit akhir laga semifinal Liga Kelas futsal antarkelas IX, siswa yang bertugas menjadi wasit meniup peluit pelanggaran hand-ball terhadap tim dari teman akrabnya sendiri sesuai aturan nyata di lapangan. Sikap siswa wasit dan sikap pemain yang menerima putusan dengan berjabat tangan mencerminkan nilai ....",
    "options": {
      "A": "Keberpihakan pribadi demi menjaga nama baik kelas sendiri",
      "B": "Sikap acuh tak acuh terhadap jalannya peraturan pertandingan",
      "C": "Kejujuran objektif dan sportivitas fair play di lapangan",
      "D": "Kecurangan taktis untuk memperlambat waktu pertandingan berakhir"
    },
    "correctAnswer": "C",
    "explanation": "Wasit dituntut berlaku tegas dan adil tanpa memandang kedekatan pribadi, dan pemain berjiwa sportif menerima keputusan resmi wasit sesuai prinsip fair play."
  },
  {
    "id": 198,
    "subjectId": "pjok",
    "bab": "Bab 2 · Strategi Tim Melalui Liga Kelas",
    "topic": "Fungsi Jurnalis & Evaluasi Pertandingan",
    "difficulty": "Mudah",
    "text": "Setelah pertandingan bola voli Liga Kelas selesai, Raka yang berperan sebagai Jurnalis Kelas mewawancarai kedua kapten tim mengenai evaluasi strategi bermain sebelum menulis rangkuman di mading sekolah. Peran jurnalis tersebut berkontribusi positif dalam liga karena ....",
    "options": {
      "A": "Membagikan kartu kuning kepada pemain cadangan di bangku pinggir",
      "B": "Mendokumentasikan jalannya laga dan refleksi pembelajaran secara objektif",
      "C": "Mengubah catatan poin skor tim yang kalah menjadi menang",
      "D": "Menggantikan posisi pelatih dalam menentukan susunan pemain inti"
    },
    "correctAnswer": "B",
    "explanation": "Jurnalis kelas melatih keterampilan literasi olahraga dengan meliput fakta jalannya laga, mendokumentasikan sportivitas, serta menggali refleksi taktik dari tim."
  },
  {
    "id": 199,
    "subjectId": "pjok",
    "bab": "Bab 3 · Kepemimpinan, Empati, & Kolaborasi",
    "topic": "Kepemimpinan Empatik Kapten Tim",
    "difficulty": "HOTS",
    "text": "Ketika tim kelas IXB kebobolan gol penentu menjelang peluit panjang berbunyi, penjaga gawang tampak menunduk kecewa menyalahkan dirinya sendiri. Sebagai kapten yang menerapkan kepemimpinan empatik sesuai Bab 3 PJOK Kelas IX, tindakan terbaik yang paling tepat dilakukan adalah ....",
    "options": {
      "A": "Memarahi penjaga gawang di depan penonton agar tidak mengulanginya",
      "B": "Menyalahkan bek belakang sepanjang perjalanan menuju ruang ganti",
      "C": "Meninggalkan lapangan sendiri tanpa bersalaman dengan tim lawan",
      "D": "Merangkul menyemangati rekan dan mengajak evaluasi tenang bersama"
    },
    "correctAnswer": "D",
    "explanation": "Kepemimpinan berlandaskan empati peka memahami perasaan rekan yang terpukul, menjaga kekompakan moral tim lewat komunikasi suportif tanpa mencari kambing hitam."
  },
  {
    "id": 200,
    "subjectId": "pjok",
    "bab": "Bab 3 · Kepemimpinan, Empati, & Kolaborasi",
    "topic": "Pengambilan Keputusan Taktis Menyerang & Bertahan",
    "difficulty": "Sedang",
    "text": "Dalam situasi pertandingan bola basket, lawan menerapkan pertahanan rapat di area bawah ring (zone defense) sehingga jalur terobos tengah tertutup. Pengambilan keputusan taktis kolaboratif yang paling cerdas dilakukan tim penyerang untuk membuka peluang poin adalah ....",
    "options": {
      "A": "Mengedarkan operan cepat ke sisi luar mencari penembak bebas",
      "B": "Memaksakan satu pemain menggiring bola menabrak tiga bek lawan",
      "C": "Berhenti memantulkan bola di sudut lapangan hingga waktu habis",
      "D": "Seluruh lima pemain berkumpul menumpuk di garis tengah lapangan"
    },
    "correctAnswer": "A",
    "explanation": "Menghadapi pertahanan zona rapat di dalam, tim bekerja sama mengalirkan umpan cepat memutar sisi luar agar membuka ruang tembak jarak menengah atau menarik bek keluar."
  },
  {
    "id": 201,
    "subjectId": "pjok",
    "bab": "Bab 3 · Kepemimpinan, Empati, & Kolaborasi",
    "topic": "Komunikasi Aktif Saat Transisi Bertahan",
    "difficulty": "Sedang",
    "text": "Saat tim kehilangan penguasaan bola akibat umpan terpotong lawan, seluruh pemain segera turun melakukan transisi bertahan sambil saling memberi aba-aba penjagaan lawan (marking). Manfaat utama komunikasi verbal antarpemain saat bertahan adalah ....",
    "options": {
      "A": "Membuat suara bising di lapangan agar penonton tidak mendengar musik",
      "B": "Mencegah kebingungan ruang kosong lewat rotasi penjagaan kompak",
      "C": "Menggantikan tugas wasit dalam menghitung sisa waktu bermain",
      "D": "Memberi tahu pelatih lawan mengenai kelemahan posisi kiper timnya"
    },
    "correctAnswer": "B",
    "explanation": "Komunikasi cepat antarpemain membantu mengatur rotasi penjagaan lawan secara rapi sehingga celah kosong yang rawan diterobos serangan balik cepat tertutup."
  },
  {
    "id": 202,
    "subjectId": "pjok",
    "bab": "Bab 3 · Kepemimpinan, Empati, & Kolaborasi",
    "topic": "Tes Kebugaran Penunjang Kolaborasi Tim",
    "difficulty": "HOTS",
    "text": "Agar mampu bertahan penuh sepanjang dua babak liga tanpa kedodoran fisik maupun terlambat berbalik mengejar serangan balik, guru PJOK mengevaluasi kebugaran siswa melalui tes lari bolak-balik 5 meter (shuttle run) serta lari multitahap (bleep test). Kedua tes tersebut secara berurutan mengukur komponen ....",
    "options": {
      "A": "Kelentukan otot punggung dan keseimbangan berdiri satu kaki",
      "B": "Kekuatan otot lengan atas dan kecepatan reaksi menangkap",
      "C": "Kelincahan mengubah arah dan daya tahan jantung-paru (VO2max)",
      "D": "Ketepatan melempar sasaran dan kelenturan persendian bahu"
    },
    "correctAnswer": "C",
    "explanation": "Shuttle run mengukur kelincahan (agility) mengubah arah gerak dengan cepat, sedangkan bleep test mengukur daya tahan kardiorespirasi (VO2max) jangka panjang."
  },
  {
    "id": 203,
    "subjectId": "pjok",
    "bab": "Bab 4 · Pencegahan Perilaku Sedenter",
    "topic": "Pengertian Gaya Hidup Aktif vs Perilaku Sedenter",
    "difficulty": "Mudah",
    "text": "Pada Bab 4 Buku Siswa PJOK Kelas IX, siswa mempelajari perbedaan gaya hidup aktif dan perilaku sedenter (sedentary behavior). Contoh pola perilaku keseharian yang termasuk kategori perilaku sedenter berisiko tinggi bagi kesehatan remaja adalah ....",
    "options": {
      "A": "Bersepeda santai pergi ke sekolah bersama teman tiap pagi",
      "B": "Membantu menyapu halaman rumah dan berjalan kaki ke warung",
      "C": "Mengikuti latihan ekstrakurikuler futsal dua kali setiap minggu",
      "D": "Berbaring bermain gim gawai berjam-jam tanpa bangkit bergerak"
    },
    "correctAnswer": "D",
    "explanation": "Perilaku sedenter adalah kebiasaan duduk atau berbaring dalam waktu lama dengan pengeluaran energi sangat rendah, seperti menatap layar gawai/TV berjam-jam tanpa gerak."
  },
  {
    "id": 204,
    "subjectId": "pjok",
    "bab": "Bab 4 · Pencegahan Perilaku Sedenter",
    "topic": "Dampak Negatif Screen Time Berlebih",
    "difficulty": "Sedang",
    "text": "Berdasarkan kajian kesehatan pelajar pada Bab 4 PJOK Kelas IX, siswa yang terbiasa menghabiskan waktu luang lebih dari 5 jam sehari hanya duduk menonton layar gawai (screen time berlebih) tanpa diimbangi olahraga teratur berisiko tinggi mengalami ....",
    "options": {
      "A": "Obesitas, melemahnya jantung, stres mental, dan turunnya fokus belajar",
      "B": "Peningkatan massa otot tungkai serta kepadatan tulang secara drastis",
      "C": "Peningkatan kapasitas paru-paru dan kecepatan lari jarak pendek",
      "D": "Kebugaran sistem metabolisme tubuh tanpa perlu mengonsumsi air"
    },
    "correctAnswer": "A",
    "explanation": "Perilaku sedenter dan screen time berlebih memicu penumpukan lemak (obesitas), penurunan kebugaran kardiovaskular, gangguan tidur/stres, hingga menurunnya prestasi belajar."
  },
  {
    "id": 205,
    "subjectId": "pjok",
    "bab": "Bab 4 · Pencegahan Perilaku Sedenter",
    "topic": "Strategi Memutus Kebiasaan Duduk Lama Saat Belajar",
    "difficulty": "Sedang",
    "text": "Ketika sedang fokus mengerjakan tugas sekolah di meja belajar atau menggunakan komputer dalam durasi lama di rumah, langkah praktis sederhana untuk memutus rantai perilaku sedenter tanpa mengganggu jadwal belajar adalah ....",
    "options": {
      "A": "Minum minuman bersoda manis agar mata tetap terjaga semalaman",
      "B": "Bangkit melakukan peregangan ringan dan berjalan setiap 30 menit",
      "C": "Pindah posisi belajar dari kursi duduk menjadi tengkurap di kasur",
      "D": "Mengurangi jadwal jam tidur malam agar tugas selesai sekaligus"
    },
    "correctAnswer": "B",
    "explanation": "Menyisipkan jeda aktif seperti berdiri, melakukan peregangan otot ringan, atau berjalan keliling ruangan setiap 30 menit duduk efektif melancarkan aliran darah dan cegah sedenter."
  },
  {
    "id": 206,
    "subjectId": "pjok",
    "bab": "Bab 4 · Pencegahan Perilaku Sedenter",
    "topic": "Merancang Rencana Gaya Hidup Aktif Pelajar",
    "difficulty": "HOTS",
    "text": "Dina sering merasa cepat lelah naik tangga sekolah dan kurang bersemangat akibat terbiasa diantar mobil serta langsung tidur sore setelah pulang sekolah. Rancangan perubahan gaya hidup aktif paling realistis dan berkelanjutan yang tepat disusun Dina adalah ....",
    "options": {
      "A": "Langsung mengikuti maraton lari 42 km pada akhir pekan pertama",
      "B": "Berhenti makan karbohidrat sama sekali tanpa menambah aktivitas gerak",
      "C": "Menambah jalan kaki/sepeda ke sekolah dan olahraga 30-60 menit/hari",
      "D": "Mengganti bermain gawai duduk dengan menonton televisi sambil berbaring"
    },
    "correctAnswer": "C",
    "explanation": "WHO dan Buku PJOK Kelas IX menganjurkan remaja membiasakan aktivitas fisik intensitas sedang-berat minimal 60 menit per hari secara bertahap lewat jalan kaki, bersepeda, atau olahraga ringan rutin."
  },
  {
    "id": 207,
    "subjectId": "pjok",
    "bab": "Bab 5 · Pertolongan Pertama (DRABC & RICE)",
    "topic": "Cedera Akut vs Kronis & Prinsip Cek Darurat DRABC",
    "difficulty": "HOTS",
    "text": "Di lapangan atletik sekolah, seorang pelari tiba-tiba terjatuh dan tampak tidak merespons panggilan akibat terpeleset lantai licin di dekat kabel listrik terkelupas. Sesuai prinsip pertolongan darurat DRABC (Danger, Response, Airway, Breathing, Circulation), tindakan pertama kali yang wajib dilakukan penolong adalah ....",
    "options": {
      "A": "Langsung memberi minum air manis dingin ke mulut korban pingsan",
      "B": "Memijat keras pergelangan kaki korban sebelum memastikan kesadaran",
      "C": "Menggendong langsung tubuh korban tanpa memeriksa bahaya sekitar",
      "D": "Memastikan kondisi lingkungan aman dari bahaya listrik (Danger)"
    },
    "correctAnswer": "D",
    "explanation": "Huruf D pada DRABC adalah Danger (Bahaya): penolong wajib memastikan area sekitar aman dari ancaman listrik, lalu lintas, atau benda jatuh sebelum mendekati dan mengecek respons korban."
  },
  {
    "id": 208,
    "subjectId": "pjok",
    "bab": "Bab 5 · Pertolongan Pertama (DRABC & RICE)",
    "topic": "Prosedur Baku RICE untuk Keseleo Akut",
    "difficulty": "Sedang",
    "text": "Saat bermain bulu tangkis, pergelangan kaki Bagas terkilir (cedera akut jaringan lunak) sehingga mulai bengkak dan nyeri. Berdasarkan tabel panduan pertolongan pertama metode RICE (24–72 jam awal) berikut, arti tindakan yang tepat untuk huruf (I) dan (E) secara berturut-turut adalah ....",
    "table": {
      "title": "Panduan Standar Prosedur RICE pada Cedera Jaringan Lunak Akut",
      "headers": ["Huruf", "Istilah Baku", "Pelaksanaan Pertolongan Pertama yang Benar"],
      "rows": [
        ["R", "Rest", "Segera menghentikan aktivitas dan mengistirahatkan bagian tubuh yang cedera"],
        ["I", "Ice", "( ... )"],
        ["C", "Compression", "Membebat lembut memakai perban elastis untuk menekan pembengkakan tanpa kebas"],
        ["E", "Elevation", "( ... )"]
      ]
    },
    "options": {
      "A": "Kompres es berbalut kain dan tinggikan kaki melebihi jantung",
      "B": "Tempel es batu langsung di kulit dan tekuk kaki ke bawah",
      "C": "Oleskan balsem panas pedas dan urut kencang otot bengkak",
      "D": "Rendam air mendidih hangat dan paksa lari pelan memutar lapangan"
    },
    "correctAnswer": "A",
    "explanation": "I (Ice) adalah mengompres es yang dibungkus handuk/kain 10-15 menit untuk kurangi nyeri dan bengkak (hindari kontak es langsung), sedangkan E (Elevation) meninggikan bagian cedera lebih tinggi dari posisi jantung."
  },
  {
    "id": 209,
    "subjectId": "pjok",
    "bab": "Bab 5 · Pertolongan Pertama (DRABC & RICE)",
    "topic": "Kesalahan Berbahaya pada Penanganan Cedera Keseleo",
    "difficulty": "Sedang",
    "text": "Dalam penanganan cedera keseleo atau memar akut pada menit-menit awal di lapangan sekolah, tindakan spontan yang justru sangat DILARANG karena berisiko memperparah robekan pembuluh darah kapiler dan pembengkakan adalah ....",
    "options": {
      "A": "Mengistirahatkan pemain yang cedera duduk di pinggir lapangan",
      "B": "Langsung memijat keras atau mengoleskan balsam panas di bengkak",
      "C": "Mengompres area memar memakai handuk dingin pembungkus es",
      "D": "Mengganjal kaki yang terkilir dengan tas lebih tinggi dari dada"
    },
    "correctAnswer": "B",
    "explanation": "Pada fase akut (24-72 jam pertama), pembuluh darah kecil mengalami cedera; pijatan keras dan hawa panas justru memperlebar pembuluh darah (vasodilatasi) sehingga bengkak dan memar makin parah."
  },
  {
    "id": 210,
    "subjectId": "pjok",
    "bab": "Bab 5 · Pertolongan Pertama (DRABC & RICE)",
    "topic": "Pencegahan Cedera, Kotak P3K, & Rujukan Medis",
    "difficulty": "HOTS",
    "text": "Saat bertanding sepak bola antarkelas, seorang pemain berbenturan keras hingga tulang lengannya tampak bengkok berubah bentuk disertai nyeri hebat. Setelah menghentikan pertandingan, sikap bijak petugas UKS dan kapan pemakaian isi kotak P3K sekolah tidak cukup ditangani sendiri adalah ....",
    "options": {
      "A": "Menarik paksa tulang yang bengkok hingga berbunyi lalu dipasang plester",
      "B": "Melanjutkan permainan setelah menyemprotkan cairan antiseptik luar saja",
      "C": "Menstabilkan posisi lengan agar tak bergerak lalu segera merujuk IGD",
      "D": "Meminta siswa meminum air putih saja dan langsung pulang naik sepeda"
    },
    "correctAnswer": "C",
    "explanation": "P3K sekolah (kasa steril, antiseptik, perban elastis, plester) hanya untuk cedera ringan. Dugaan patah tulang atau dislokasi (perubahan bentuk sendi/tulang) dilarang ditarik paksa dan wajib segera distabilkan (bidai) lalu dirujuk ke dokter/IGD."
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
    "bab": "Bab 1 · Sistem Koordinasi & Homeostasis",
    "topic": "Struktur & Fungsi Sel Saraf (Neuron)",
    "difficulty": "Mudah",
    "text": "Setiap sel saraf (neuron) memiliki struktur khusus yang menghantarkan impuls listrik secara berurutan dari indra penerima menuju pusat saraf atau otot. Bagian neuron yang menerima impuls dari reseptor serta bagian berlemak yang mempercepat loncatan impuls listrik berturut-turut adalah ....",
    "options": {
      "A": "Akson penerima rangsang dan dendrit sebagai pelindung inti",
      "B": "Dendrit penerima impuls dan selubung mielin pemercepat hantaran",
      "C": "Badan sel penerima rangsang dan sinapsis penghalang listrik",
      "D": "Nodus Ranvier penerima sinyal dan akson penyimpan energi gula"
    },
    "correctAnswer": "B",
    "explanation": "Dendrit menjulur pendek untuk menerima rangsangan dari luar atau neuron lain ke badan sel, sedangkan selubung mielin membungkus akson sebagai isolator agar impuls meloncat cepat lewat nodus Ranvier."
  },
  {
    "id": 302,
    "subjectId": "ipa",
    "bab": "Bab 1 · Sistem Koordinasi & Homeostasis",
    "topic": "Mekanisme Biolistrik Saraf vs Kabel Tembaga",
    "difficulty": "HOTS",
    "text": "Walaupun impuls saraf di tubuh manusia menghantarkan sinyal listrik sangat cepat, mekanisme kelistrikan biologis (biolistrik) pada sel saraf manusia berbeda mendasar dibandingkan kabel tembaga di rumah karena penghantaran impuls neuron terjadi melalui ....",
    "options": {
      "A": "Aliran elektron bebas logam tembaga di dalam pembuluh darah",
      "B": "Gesekan muatan listrik statis antara selubung mielin dan tulang",
      "C": "Perpindahan ion natrium dan kalium bermuatan berbantuan energi ATP",
      "D": "Pancaran gelombang elektromagnetik radio dari otak besar manusia"
    },
    "correctAnswer": "C",
    "explanation": "Berbeda dengan kabel logam yang menghantarkan elektron bebas, sel saraf menghantarkan impuls melalui keluar-masuknya ion Na+ dan K+ melintasi membran sel saraf menggunakan energi ATP."
  },
  {
    "id": 303,
    "subjectId": "ipa",
    "bab": "Bab 1 · Sistem Koordinasi & Homeostasis",
    "topic": "Otak Kecil (Serebelum) & Lintasan Gerak Refleks",
    "difficulty": "Sedang",
    "text": "Ketika seorang pesenam berjalan menjaga keseimbangan tubuh di atas balok titian sempit, aktivitas itu diatur oleh otak kecil (serebelum). Berbeda dengan gerak sadar, saat tangan Edo refleks tertarik menjauh seketika menyentuh panci panas, jalur lintasan impuls yang dilewati secara berurutan adalah ....",
    "options": {
      "A": "Reseptor -> saraf sensorik -> sumsum tulang belakang -> motorik -> efektor",
      "B": "Reseptor -> saraf motorik -> otak besar -> saraf sensorik -> efektor",
      "C": "Otak besar -> saraf sensorik -> medula oblongata -> motorik -> kulit",
      "D": "Reseptor -> sumsum lanjutan -> otak kecil -> saraf sensorik -> efektor"
    },
    "correctAnswer": "A",
    "explanation": "Gerak refleks melintasi jalur pendek pelindung tubuh: Reseptor -> saraf sensorik -> saraf penghubung di sumsum tulang belakang -> saraf motorik -> otot efektor tanpa menunggu proses sadar otak besar."
  },
  {
    "id": 304,
    "subjectId": "ipa",
    "bab": "Bab 1 · Sistem Koordinasi & Homeostasis",
    "topic": "Hormon Endokrin & Gangguan Penglihatan Miopi",
    "difficulty": "Sedang",
    "text": "Hormon pankreas penurun kadar glukosa darah setelah makan adalah insulin (lawan glukagon), hormon tiroid pengatur laju metabolisme adalah tiroksin, sedangkan hormon pemicu detak jantung saat panik adalah adrenalin. Sementara itu, pelajar yang menderita miopi (bayangan jatuh di depan retina) dibantu kacamata berlensa ....",
    "options": {
      "A": "Lensa cembung positif untuk memajukan titik jatuh bayangan",
      "B": "Lensa silindris tebal untuk menyamakan kelengkungan kornea",
      "C": "Lensa rangkap bifokal khusus kelainan mata tua presbiopi",
      "D": "Lensa cekung negatif untuk memundurkan bayangan tepat ke retina"
    },
    "correctAnswer": "D",
    "explanation": "Pada penderita miopi (rabun jauh), lensa mata terlalu cembung sehingga bayangan benda jauh jatuh di depan retina; koreksinya memakai lensa cekung (-) agar cahaya disebarkan tepat di retina."
  },
  {
    "id": 305,
    "subjectId": "ipa",
    "bab": "Bab 1 · Sistem Koordinasi & Homeostasis",
    "topic": "Homeostasis Osmoregulasi Cairan & Suhu Tubuh",
    "difficulty": "HOTS",
    "text": "Selain menjaga suhu inti tubuh konstan sekitar 37 °C, sistem homeostasis juga mengatur kadar air tubuh melalui ginjal. Berdasarkan tabel pengamatan osmoregulasi urine berikut, alasan biologis penyebab volume urine Relawan B sangat sedikit dan pekat setelah berlari di lapangan panas tanpa minum cukup adalah ....",
    "table": {
      "title": "Perbandingan Osmoregulasi Pengaturan Cairan Tubuh Selama 4 Jam",
      "headers": ["Subjek", "Asupan Air & Kondisi", "Volume Urine", "Warna Urine"],
      "rows": [
        ["Relawan A", "Minum 1.200 mL air, duduk di ruang ber-AC", "680 mL", "Jernih pucat encer"],
        ["Relawan B", "Minum 150 mL air, lari siang hari panas", "95 mL", "Kuning tua pekat"]
      ]
    },
    "options": {
      "A": "Kelenjar keringat berhenti bekerja agar air tersimpan di paru",
      "B": "Hipotalamus menekan hormon ADH agar air bebas dibuang keluar",
      "C": "Hipotalamus memicu hormon ADH agar ginjal menyerap kembali air",
      "D": "Ginjal menghentikan seluruh penyaringan darah selama tubuh berlari"
    },
    "correctAnswer": "C",
    "explanation": "Saat tubuh kekurangan air akibat keringat berlebih, hipotalamus meningkatkan sekresi hormon ADH (antidiuretik) yang memerintahkan nefron ginjal menyerap kembali air (reabsorpsi) sehingga urine sedikit dan pekat."
  },
  {
    "id": 306,
    "subjectId": "ipa",
    "bab": "Bab 2 · Zat Aditif & Zat Adiktif",
    "topic": "Zat Aditif Alami vs Zat Aditif Buatan",
    "difficulty": "Mudah",
    "text": "Ibu membuat nasi kuning serta sirup rumahan menggunakan ekstrak kunyit sebagai pewarna kuning, daun suji sebagai pewarna hijau, dan gula tebu asli. Berbeda dengan bahan alami tersebut, contoh pasangan pewarna serta pemanis sintetis (buatan) yang lazim tercantum pada makanan kemasan pabrik adalah ....",
    "options": {
      "A": "Kunyit alami dan natrium klorida garam dapur laut",
      "B": "Tartrazin kuning dan sakarin atau aspartam manis",
      "C": "Daun pandan wangi dan asam cuka dapur alami",
      "D": "Karoten wortel segar dan gula kelapa merah asli"
    },
    "correctAnswer": "B",
    "explanation": "Kunyit, daun suji/pandan, dan karoten adalah zat aditif pewarna alami, sedangkan tartrazin (pewarna kuning buatan) serta sakarin/aspartam (pemanis buatan) tergolong zat aditif sintetis."
  },
  {
    "id": 307,
    "subjectId": "ipa",
    "bab": "Bab 2 · Zat Aditif & Zat Adiktif",
    "topic": "Larangan Bahan Berbahaya Boraks & Formalin",
    "difficulty": "Sedang",
    "text": "Dalam inspeksi keamanan jajanan di sekitar sekolah di Sidoarjo, petugas menemukan bakso kenyal mencurigakan yang tidak mudah basi meski disimpan berhari-hari pada suhu ruang karena dicampur pengawet tekstil/mayat nonpangan. Dua bahan kimia berbahaya yang mutlak DILARANG ditambahkan pada makanan adalah ....",
    "options": {
      "A": "Boraks sebagai pengenyal ilegal dan formalin pengawet beracun",
      "B": "Natrium benzoat pengawet aman dan gula pasir alami",
      "C": "Kunyit bubuk kuning dan monosodium glutamat secukupnya",
      "D": "Asam sitrat buah jeruk dan minyak nabati kelapa sawit"
    },
    "correctAnswer": "A",
    "explanation": "Boraks dan formalin adalah bahan kimia industri beracun pemicu kerusakan hati, ginjal, dan kanker yang mutlak dilarang dalam produk makanan manusia."
  },
  {
    "id": 308,
    "subjectId": "ipa",
    "bab": "Bab 2 · Zat Aditif & Zat Adiktif",
    "topic": "Analisis Komposisi Zat Aditif pada Kemasan Jajanan",
    "difficulty": "Sedang",
    "text": "Seorang siswa kelas IX membaca label komposisi bahan tambahan pangan pada dua bungkus makanan ringan di koperasi sekolah seperti tercantum pada tabel di bawah ini. Pasangan fungsi tepat dari Natrium Benzoat dan Monosodium Glutamat (MSG) pada produk tersebut secara berurutan adalah ....",
    "table": {
      "title": "Daftar Zat Aditif pada Label Kemasan Jajanan Sekolah",
      "headers": ["Produk Pangan", "Daftar Bahan Tambahan Pangan pada Kemasan"],
      "rows": [
        ["Minuman Sari Buah", "Air, Gula Tebu, Asam Sitrat, Tartrazin CI 19140, Natrium Benzoat"],
        ["Keripik Kentang Gurih", "Kentang, Minyak Nabati, Garam, Monosodium Glutamat (MSG), Perisa Sapi"]
      ]
    },
    "options": {
      "A": "Pemberi warna kuning cerah dan penambah aroma buah",
      "B": "Pemanis pengganti gula rendah kalori dan pewarna hijau",
      "C": "Pengemulsi adonan tepung dan pengenyal tekstur keripik",
      "D": "Pengawet pencegah pertumbuhan mikroba dan penyedap rasa gurih"
    },
    "correctAnswer": "D",
    "explanation": "Natrium benzoat berfungsi sebagai pengawet sintetis penghambat pertumbuhan bakteri/jamur dalam minuman asam, sedangkan MSG (monosodium glutamat) berfungsi sebagai penyedap penguat rasa umami/gurih."
  },
  {
    "id": 309,
    "subjectId": "ipa",
    "bab": "Bab 2 · Zat Aditif & Zat Adiktif",
    "topic": "Penggolongan Zat Adiktif Narkotika, Psikotropika, & Non-Narkotika",
    "difficulty": "Sedang",
    "text": "Dalam penyuluhan BNN bertema Bab 2 IPA Kelas IX Edisi Revisi, petugas menjelaskan perbedaan zat aditif makanan dengan zat adiktif penyebab ketergantungan saraf. Kelompok zat adiktif golongan Narkotika, Psikotropika, dan Adiktif bukan narkotika secara berurutan ditunjukkan oleh contoh ....",
    "options": {
      "A": "Kafein dalam kopi, nikotin rokok, dan gula tebu murni",
      "B": "Morfin atau ganja, ekstasi atau diazepam, dan nikotin rokok",
      "C": "Natrium benzoat botol, aspartam diet, dan ekstrak kunyit",
      "D": "Vitamin C buah, kalsium susu, dan mineral iodium garam"
    },
    "correctAnswer": "B",
    "explanation": "Narkotika meliputi morfin, heroin, dan ganja; psikotropika meliputi ekstasi, sabu-sabu, dan diazepam; sedangkan zat adiktif bukan narkotika/psikotropika meliputi nikotin (rokok), kafein (kopi), dan alkohol."
  },
  {
    "id": 310,
    "subjectId": "ipa",
    "bab": "Bab 2 · Zat Aditif & Zat Adiktif",
    "topic": "Dampak Zat Adiktif & Sikap Pencegahan Pelajar",
    "difficulty": "HOTS",
    "text": "Konsumsi nikotin pada rokok konvensional maupun rokok elektrik (vape) memicu pelepasan dopamin sesaat yang menimbulkan kecanduan dan merusak pembuluh darah serta paru-paru remaja. Sikap pencegahan paling tegas apabila teman pergaulan menawarkan rokok atau pil tak dikenal dengan alasan uji coba gratis adalah ....",
    "options": {
      "A": "Menerima satu batang terlebih dahulu demi menghormati ajakan teman",
      "B": "Menyimpan pil tersebut di dalam saku tas untuk dijual kembali",
      "C": "Menolak tegas sejak awal dan menjauhi lingkungan rawan penyalahgunaan",
      "D": "Mencoba rokok elektrik karena dianggap aman tanpa kandungan nikotin"
    },
    "correctAnswer": "C",
    "explanation": "Prinsip utama pencegahan penyalahgunaan NAPZA/rokok adalah menolak tegas tanpa berkompromi pada tawaran pertama (say no to drugs) dan mengisi waktu dengan kegiatan positif sehat."
  },
  {
    "id": 311,
    "subjectId": "ipa",
    "bab": "Bab 3 · Sistem Reproduksi Manusia",
    "topic": "Organ Reproduksi Pria & Pematangan Sperma",
    "difficulty": "Sedang",
    "text": "Di dalam sistem reproduksi pria, sel sperma dan hormon testosteron diproduksi oleh testis, tetapi sel sperma belum mampu bergerak aktif membuahi sebelum disimpan serta mengalami pematangan sementara di dalam saluran berkelok bernama ....",
    "options": {
      "A": "Epididimis sebagai tempat penyimpanan dan pematangan sel sperma",
      "B": "Uretra sebagai saluran akhir pembuang urine menuju luar tubuh",
      "C": "Kelenjar prostat sebagai penghasil cairan penyangga bersifat basa",
      "D": "Vesikula seminalis penyimpan cadangan gula fruktosa energi sperma"
    },
    "correctAnswer": "A",
    "explanation": "Sel sperma diproduksi di dalam tubulus seminiferus testis, kemudian dimatangkan hingga memiliki kemampuan gerak aktif di dalam epididimis sebelum dialirkan lewat vas deferens."
  },
  {
    "id": 312,
    "subjectId": "ipa",
    "bab": "Bab 3 · Sistem Reproduksi Manusia",
    "topic": "Organ Reproduksi Wanita & Lokasi Fertilisasi",
    "difficulty": "Mudah",
    "text": "Setelah sel telur (ovum) matang dilepaskan dari ovarium wanita, proses peleburan inti sel sperma dengan inti sel telur (fertilisasi) membentuk zigot secara normal terjadi di dalam saluran reproduksi yang disebut ....",
    "options": {
      "A": "Kelenjar ovarium bagian kiri atau kanan rongga pinggul",
      "B": "Dinding endometrium tebal di dalam rongga rahim (uterus)",
      "C": "Leher rahim (serviks) yang berbatasan dengan saluran lahir",
      "D": "Saluran tuba fallopi (oviduk) penghubung ovarium dan rahim"
    },
    "correctAnswer": "D",
    "explanation": "Fertilisasi berlangsung di saluran tuba fallopi (oviduk), kemudian zigot membelah sambil berjalan menuju rahim (uterus) untuk tertanam pada dinding endometrium."
  },
  {
    "id": 313,
    "subjectId": "ipa",
    "bab": "Bab 3 · Sistem Reproduksi Manusia",
    "topic": "Siklus Menstruasi & Peran Hormon Ovulasi",
    "difficulty": "Sedang",
    "text": "Pada siklus menstruasi normal wanita selama 28 hari, proses pelepasan sel telur matang dari folikel ovarium menuju tuba fallopi (ovulasi) terjadi sekitar hari ke-14 akibat lonjakan hormon ....",
    "options": {
      "A": "Hormon antidiuretik (ADH) dari kelenjar ginjal",
      "B": "Luteinizing Hormone (LH) yang dihasilkan kelenjar hipofisis",
      "C": "Hormon insulin yang disekresikan oleh kelenjar pankreas",
      "D": "Hormon testosteron yang dihasilkan sel interstisial testis"
    },
    "correctAnswer": "B",
    "explanation": "Sekitar hari ke-14 siklus 28 hari, kadar hormon estrogen meningkat lalu memicu lonjakan tajam LH (Luteinizing Hormone) yang menyebabkan pecahnya folikel dan keluarnya ovum (ovulasi)."
  },
  {
    "id": 314,
    "subjectId": "ipa",
    "bab": "Bab 3 · Sistem Reproduksi Manusia",
    "topic": "Gangguan & Penyakit Menular Sistem Reproduksi",
    "difficulty": "Sedang",
    "text": "Berbeda dengan gonore (kencing nanah) dan sifilis (raja singa) yang disebabkan infeksi bakteri serta dapat diobati dengan antibiotik yang tepat, penyakit HIV/AIDS sangat melemahkan ketahanan tubuh penderitanya karena virus HIV secara langsung merusak ....",
    "options": {
      "A": "Sel darah merah pengangkut oksigen ke otot gerak",
      "B": "Keping darah trombosit pembeku luka di kulit luar",
      "C": "Sel darah putih limfosit T pengatur kekebalan tubuh",
      "D": "Sel epitel rambut getar penyaring debu saluran napas"
    },
    "correctAnswer": "C",
    "explanation": "HIV (Human Immunodeficiency Virus) menginfeksi dan menghancurkan sel darah putih limfosit T (CD4) sehingga penderita kehilangan sistem kekebalan melawan berbagai penyakit infeksi."
  },
  {
    "id": 315,
    "subjectId": "ipa",
    "bab": "Bab 3 · Sistem Reproduksi Manusia",
    "topic": "Fungsi Organ & Menjaga Kesehatan Reproduksi",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel fungsi bagian organ reproduksi manusia di bawah ini! Pasangan organ (P) dan perilaku perawatan kesehatan organ reproduksi yang paling tepat agar terhindar dari infeksi jamur maupun bakteri adalah ....",
    "table": {
      "title": "Pasangan Organ Reproduksi dan Fungsi Fisiologisnya",
      "headers": ["Organ Reproduksi", "Fungsi Utama dalam Sistem Reproduksi"],
      "rows": [
        ["Testis", "Menghasilkan sel sperma (gamet jantan) dan hormon testosteron"],
        ["Vas Deferens", "Menyalurkan sel sperma matang dari epididimis menuju uretra"],
        ["Uterus / Rahim (P)", "Tempat berkembangnya embrio menjadi janin hingga masa kelahiran"]
      ]
    },
    "options": {
      "A": "Menjaga organ tetap kering, bersih, dan memakai celana katun",
      "B": "Menggunakan celana berbahan sintetis sangat ketat sepanjang hari",
      "C": "Membiarkan pakaian lembap dipakai berulang tanpa diganti teratur",
      "D": "Membilas organ intim memakai sabun berpewangi kimia sangat keras"
    },
    "correctAnswer": "A",
    "explanation": "Menjaga kebersihan organ reproduksi dilakukan dengan membilas memakai air bersih, mengeringkan agar tidak lembap memicu jamur, serta mengenakan celana dalam berbahan katun yang menyerap keringat."
  },
  {
    "id": 316,
    "subjectId": "ipa",
    "bab": "Bab 4 · Pewarisan Sifat & Bioteknologi",
    "topic": "Kromosom, DNA, Gen, Fenotipe & Genotipe",
    "difficulty": "Mudah",
    "text": "Dalam pewarisan sifat induk kepada keturunannya, sifat yang tampak dan dapat diamati langsung dari luar (seperti bunga warna ungu atau rambut keriting) disebut fenotipe, sedangkan susunan pasangan gen pembawa sifat di dalam sel kromosom (seperti simbol huruf UU atau Uu) disebut ....",
    "options": {
      "A": "Kromosom homolog berbentuk ganda",
      "B": "Alel resesif penentu sifat tersembunyi",
      "C": "Gamet hasil pembelahan sel kelamin",
      "D": "Genotipe yang bersifat homozigot atau heterozigot"
    },
    "correctAnswer": "D",
    "explanation": "Fenotipe adalah sifat fisik/fisiologis yang tampak, sedangkan genotipe adalah komposisi genetik pembawanya (misalnya homozigot dominan UU atau heterozigot Uu)."
  },
  {
    "id": 317,
    "subjectId": "ipa",
    "bab": "Bab 4 · Pewarisan Sifat & Bioteknologi",
    "topic": "Hukum I Mendel Persilangan Monohibrid 3:1",
    "difficulty": "Sedang",
    "text": "Siswa menyilangkan dua tanaman kacang kapri berbunga ungu heterozigot (Uu × Uu), dengan alel U (ungu) dominan penuh atas u (putih). Berdasarkan tabel papan catur Punnett hasil keturunan F2 di bawah ini, rasio genotipe serta persentase peluang munculnya bunga warna putih (uu) berturut-turut adalah ....",
    "table": {
      "title": "Papan Catur Punnett Persilangan Monohibrid F1 (Uu × Uu)",
      "headers": ["Gamet Jantan \\ Betina", "U (Dominan Ungu)", "u (Resesif Putih)"],
      "rows": [
        ["U (Dominan Ungu)", "UU (Bunga Ungu)", "Uu (Bunga Ungu)"],
        ["u (Resesif Putih)", "Uu (Bunga Ungu)", "uu (Bunga Putih)"]
      ]
    },
    "options": {
      "A": "Genotipe 1:2:1 dan peluang bunga putih sebesar 50%",
      "B": "Genotipe 1:2:1 dan peluang bunga putih sebesar 25%",
      "C": "Genotipe 3:1 dan peluang bunga putih sebesar 75%",
      "D": "Genotipe 2:1:1 dan peluang bunga putih sebesar 25%"
    },
    "correctAnswer": "B",
    "explanation": "Dari tabel F2 monohibrid, diperoleh 1 UU : 2 Uu : 1 uu (rasio genotipe 1:2:1). Fenotipe putih (uu) berjumlah 1 dari 4 kotak = 25%, sedangkan ungu (UU/Uu) = 75% (rasio fenotipe 3:1)."
  },
  {
    "id": 318,
    "subjectId": "ipa",
    "bab": "Bab 4 · Pewarisan Sifat & Bioteknologi",
    "topic": "Hukum II Mendel Persilangan Dihibrid 9:3:3:1",
    "difficulty": "HOTS",
    "text": "Sesuai Hukum II Mendel tentang pengelompokan gen secara bebas, persilangan dihibrid antara dua tanaman kapri berbiji bulat kuning heterozigot (BbKk × BbKk) menghasilkan rasio fenotipe F2 9 : 3 : 3 : 1. Apabila dari persilangan tersebut dipanen sebanyak 160 tanaman baru, perkiraan jumlah tanaman yang berfenotipe dominan penuh (biji bulat berwarna kuning) adalah ....",
    "options": {
      "A": "Sebanyak 10 tanaman berbiji bulat kuning",
      "B": "Sebanyak 30 tanaman berbiji bulat kuning",
      "C": "Sebanyak 90 tanaman berbiji bulat kuning",
      "D": "Sebanyak 120 tanaman berbiji bulat kuning"
    },
    "correctAnswer": "C",
    "explanation": "Proporsi fenotipe dominan penuh (B_K_ = bulat kuning) dalam rasio dihibrid F2 adalah 9/16. Maka dari 160 tanaman: (9/16) × 160 = 90 tanaman bulat kuning."
  },
  {
    "id": 319,
    "subjectId": "ipa",
    "bab": "Bab 4 · Pewarisan Sifat & Bioteknologi",
    "topic": "Bioteknologi Konvensional & Mikroba Fermentasi",
    "difficulty": "Mudah",
    "text": "Produk pangan bioteknologi konvensional memanfaatkan mikroorganisme secara langsung melalui proses fermentasi sederhana. Pasangan produk tempe kedelai, tape singkong manis, dan yogurt susu asam dengan jenis mikroorganisme pembuatnya secara berurutan adalah ....",
    "options": {
      "A": "Rhizopus oryzae, Saccharomyces cerevisiae, dan Lactobacillus bulgaricus",
      "B": "Aspergillus wentii, Lactobacillus bulgaricus, dan Rhizopus oryzae",
      "C": "Saccharomyces cerevisiae, Rhizopus oryzae, dan Aspergillus wentii",
      "D": "Lactobacillus bulgaricus, Aspergillus wentii, dan Escherichia coli"
    },
    "correctAnswer": "A",
    "explanation": "Tempe dibuat menggunakan jamur Rhizopus oryzae, tape oleh ragi Saccharomyces cerevisiae, yogurt oleh bakteri Lactobacillus bulgaricus, dan kecap oleh Aspergillus wentii."
  },
  {
    "id": 320,
    "subjectId": "ipa",
    "bab": "Bab 4 · Pewarisan Sifat & Bioteknologi",
    "topic": "Bioteknologi Modern: DNA Rekombinan & Kultur Jaringan",
    "difficulty": "Sedang",
    "text": "Berbeda dengan fermentasi konvensional tanpa pengubahan susunan genetik, bioteknologi modern memanfaatkan peralatan canggih untuk merekayasa materi genetik pada tingkat DNA atau sel. Contoh penerapan bioteknologi modern yang sangat bermanfaat di bidang kedokteran dan pertanian secara berurutan adalah ....",
    "options": {
      "A": "Pembuatan kecap kedelai hitam dan fermentasi tapai ketan",
      "B": "Pembuatan keju susu sapi dan pengawetan ikan dengan garam",
      "C": "Produksi roti mengembang ragi dan pembuatan cuka apel",
      "D": "Produksi hormon insulin bakteri E. coli dan kultur jaringan"
    },
    "correctAnswer": "D",
    "explanation": "Produksi hormon insulin manusia dengan menyisipkan gen insulin ke plasmid bakteri E. coli (DNA rekombinan) serta perbanyakan bibit seragam bebas penyakit lewat kultur jaringan termasuk bioteknologi modern."
  },
  {
    "id": 321,
    "subjectId": "ipa",
    "bab": "Bab 5 · Listrik, Magnet, & Energi Alternatif",
    "topic": "Listrik Statis & Hukum Coulomb",
    "difficulty": "HOTS",
    "text": "Dua buah benda bermuatan listrik terpisah pada jarak r mengalami gaya tarik-menarik elektrostatis sebesar F sesuai Hukum Coulomb (F = k · q1 · q2 / r²). Apabila besar muatan kedua benda tidak diubah, tetapi jarak pisah antar-keduanya dijauhkan menjadi 2 kali jarak semula (2r), besar gaya Coulomb yang terjadi sekarang menjadi ....",
    "options": {
      "A": "Empat kali lebih besar menjadi 4F",
      "B": "Seperempat kali semula menjadi 1/4 F",
      "C": "Dua kali lebih besar menjadi 2F",
      "D": "Setengah kali semula menjadi 1/2 F"
    },
    "correctAnswer": "B",
    "explanation": "Gaya Coulomb berbanding terbalik dengan kuadrat jarak (1/r²). Jika jarak menjadi 2 kali semula (2r), maka gaya menjadi 1/(2²) = 1/4 kali gaya semula."
  },
  {
    "id": 322,
    "subjectId": "ipa",
    "bab": "Bab 5 · Listrik, Magnet, & Energi Alternatif",
    "topic": "Hukum Ohm (V = I · R) dalam Rangkaian",
    "difficulty": "Sedang",
    "text": "Dalam percobaan kelistrikan di laboratorium IPA kelas IX, sebuah lampu dengan nilai hambatan 24 ohm dihubungkan langsung dengan sumber baterai yang memiliki beda potensial tegangan sebesar 12 volt. Berdasarkan Hukum Ohm, besar kuat arus listrik yang mengalir melewati lampu adalah ....",
    "options": {
      "A": "Kuat arus sebesar 2,0 A",
      "B": "Kuat arus sebesar 1,5 A",
      "C": "Kuat arus sebesar 0,5 A",
      "D": "Kuat arus sebesar 3,0 A"
    },
    "correctAnswer": "C",
    "explanation": "Menurut Hukum Ohm, V = I × R, sehingga kuat arus I = V / R = 12 volt / 24 ohm = 0,5 A."
  },
  {
    "id": 323,
    "subjectId": "ipa",
    "bab": "Bab 5 · Listrik, Magnet, & Energi Alternatif",
    "topic": "Perbandingan Rangkaian Seri vs Paralel",
    "difficulty": "HOTS",
    "text": "Perhatikan tabel perbandingan karakteristik rangkaian listrik Seri dan Paralel berikut ini! Alasan utama pemasangan instalasi lampu di rumah tangga selalu menggunakan rangkaian paralel dibandingkan seri adalah ....",
    "table": {
      "title": "Perbandingan Karakteristik Rangkaian Listrik Seri vs Paralel",
      "headers": ["Aspek Pembanding", "Rangkaian Seri", "Rangkaian Paralel"],
      "rows": [
        ["Jalur Aliran Arus", "Satu jalur tunggal berurutan", "Memiliki cabang lebih dari satu"],
        ["Besar Arus & Tegangan", "Arus I sama; Tegangan V terbagi", "Tegangan V sama; Arus I terbagi"],
        ["Hambatan Pengganti", "Rs = R1 + R2 (makin besar)", "1/Rp = 1/R1 + 1/R2 (makin kecil)"],
        ["Jika 1 Lampu Putus", "Semua lampu lainnya ikut padam", "Lampu cabang lain tetap menyala"]
      ]
    },
    "options": {
      "A": "Tegangan tiap cabang sama dan lampu lain tetap menyala normal",
      "B": "Hambatan pengganti total menjadi besar agar hemat daya aki",
      "C": "Seluruh lampu ruangan serempak ikut padam saat satu putus",
      "D": "Kabel yang dipasang jauh lebih singkat tanpa sakelar mandiri"
    },
    "correctAnswer": "A",
    "explanation": "Rangkaian paralel memberi tegangan penuh yang sama di setiap cabang (220 V) sehingga nyala lampu terang maksimal dan tiap ruangan bisa dinyalakan/dimatikan terpisah."
  },
  {
    "id": 324,
    "subjectId": "ipa",
    "bab": "Bab 5 · Listrik, Magnet, & Energi Alternatif",
    "topic": "Energi Listrik & Perhitungan Biaya Rekening kWh",
    "difficulty": "HOTS",
    "text": "Rumah keluarga Pak Budi di Sidoarjo menggunakan 4 buah lampu LED masing-masing berdaya 25 watt serta 1 unit televisi berdaya 100 watt yang seluruhnya menyala rata-rata 5 jam per hari. Jika tarif dasar listrik adalah Rp1.500,00 per kWh, total biaya rekening listrik peralatan tersebut selama 30 hari adalah ....",
    "options": {
      "A": "Tagihan biaya listrik Rp30.000,00 per bulan",
      "B": "Tagihan biaya listrik Rp60.000,00 per bulan",
      "C": "Tagihan biaya listrik Rp75.000,00 per bulan",
      "D": "Tagihan biaya listrik Rp45.000,00 per bulan"
    },
    "correctAnswer": "D",
    "explanation": "Daya total = (4 × 25 W) + 100 W = 200 W. Energi 30 hari = (200 × 5 × 30) / 1.000 = 30 kWh. Total biaya = 30 kWh × Rp1.500 = Rp45.000,00."
  },
  {
    "id": 325,
    "subjectId": "ipa",
    "bab": "Bab 5 · Listrik, Magnet, & Energi Alternatif",
    "topic": "Transformator Step-Down & Panel Surya PLTS",
    "difficulty": "Sedang",
    "text": "Adaptor laptop memakai transformator step-down berjumlah lilitan primer 1.200 (220 volt) dan sekunder 300 lilitan, sedangkan atap sekolah memasang panel sel fotovoltaik (PLTS) pengurang emisi karbon fosil. Tegangan keluaran sekunder trafo serta sumber energi terbarukan PLTS berturut-turut adalah ....",
    "options": {
      "A": "Tegangan 110 volt dan energi panas bumi gunung berapi",
      "B": "Tegangan 55 volt dan energi cahaya matahari langsung",
      "C": "Tegangan 440 volt dan energi pemecahan inti atom nuklir",
      "D": "Tegangan 880 volt dan energi pembakaran gas alam tambang"
    },
    "correctAnswer": "B",
    "explanation": "Persamaan trafo Vs = (Ns/Np) × Vp = (300/1.200) × 220 = 55 volt. Panel fotovoltaik (PLTS) mengubah cahaya matahari secara langsung menjadi energi listrik terbarukan."
  },
  {
    "id": 326,
    "subjectId": "ipa",
    "bab": "Bab 6 · Isu-Isu Lingkungan",
    "topic": "Krisis Sampah Plastik & Peran 3R Pelajar",
    "difficulty": "Mudah",
    "text": "Pada Bab 6 Buku Siswa IPA Kelas IX Edisi Revisi, sampah plastik sekali pakai menjadi isu lingkungan krusial karena polimer plastiknya bersifat sukar terurai oleh mikroorganisme tanah (non-biodegradable) hingga ratusan tahun dan terpecah menjadi mikroplastik pencemar perairan. Kebiasaan nyata paling efektif yang dapat diterapkan pelajar SMP setiap hari di kantin sekolah untuk menekan timbunan sampah plastik tersebut adalah ....",
    "options": {
      "A": "Membakar tumpukan botol plastik bekas di halaman belakang sekolah",
      "B": "Membuang seluruh gelas plastik minuman ke aliran sungai terdekat",
      "C": "Membawa botol minum tumbler dan wadah makan yang dipakai ulang",
      "D": "Meminta penjual membungkus setiap jajanan dengan dua lapis plastik"
    },
    "correctAnswer": "C",
    "explanation": "Membawa botol minum (tumbler) dan wadah bekal pakai ulang menerapkan prinsip Reduce dan Reuse (3R) untuk memotong langsung sumber timbunan sampah plastik sekali pakai."
  },
  {
    "id": 327,
    "subjectId": "ipa",
    "bab": "Bab 6 · Isu-Isu Lingkungan",
    "topic": "Efek Rumah Kaca Antropogenik (CO2, CH4, NO2)",
    "difficulty": "Sedang",
    "text": "Secara alami efek rumah kaca membantu menjaga bumi agar tetap hangat untuk kehidupan, tetapi aktivitas manusia modern (antropogenik) memicu pemanasan global berlebih akibat meningkatnya konsentrasi gas rumah kaca perangkap pantulan radiasi panas inframerah di atmosfer. Kelompok utama gas rumah kaca pemicu pemanasan global yang dihasilkan dari pembakaran fosil, peternakan, dan pupuk nitrogen adalah ....",
    "options": {
      "A": "Karbon dioksida (CO2), metana (CH4), dan dinitrogen oksida (NO2)",
      "B": "Oksigen murni (O2), gas mulia helium (He), dan gas argon (Ar)",
      "C": "Gas nitrogen bebas (N2), neon lampu (Ne), dan uap garam laut",
      "D": "Gas hidrogen ringan (H2), kripton (Kr), dan serbuk kapur halus"
    },
    "correctAnswer": "A",
    "explanation": "Emisi karbon dioksida (CO2) dari pembakaran fosil, metana (CH4) dari pembusukan organik/peternakan, dan nitrogen oksida (NO2) menyerap serta memerangkap panas bumi sehingga suhu global naik."
  },
  {
    "id": 328,
    "subjectId": "ipa",
    "bab": "Bab 6 · Isu-Isu Lingkungan",
    "topic": "Dampak Kenaikan Muka Laut & Ambang 1,5 °C",
    "difficulty": "HOTS",
    "text": "Wilayah pesisir timur Sidoarjo rawan terdampak naiknya permukaan air laut jangka panjang apabila suhu rata-rata bumi terus melonjak melampaui ambang batas aman iklim global. Berdasarkan tabel keterkaitan isu lingkungan berikut, hubungan paling tepat penyebab naiknya muka air laut adalah ....",
    "table": {
      "title": "Keterkaitan Pemanasan Global, Krisis Energi, & Lingkungan Pesisir",
      "headers": ["Aspek Isu Lingkungan", "Faktor Pemicu Utama", "Dampak Nyata yang Terjadi"],
      "rows": [
        ["Pemanasan Global (>1,5 °C)", "Tingginya emisi CO2/CH4 perangkap panas", "Mencairnya es kutub & ekspansi termal samudra -> muka laut naik"],
        ["Krisis Energi Fosil", "Cadangan batu bara/minyak menipis", "Ketergantungan polutan tinggi -> transisi energi bersih PLTS/angin"],
        ["Ketahanan Pangan", "Cuaca ekstrem & tingginya food waste", "Gagal panen -> perlu diversifikasi pangan lokal & cegah sisa pangan"]
      ]
    },
    "options": {
      "A": "Penurunan suhu lautan kutub membekukan air sungai di kawasan tropis",
      "B": "Pengambilan pasir gunung menyebabkan air hujan hilang di udara",
      "C": "Pemasangan panel surya di atap menyerap air hujan atmosfer",
      "D": "Suhu global naik mencairkan es kutub dan memuaikan air laut"
    },
    "correctAnswer": "D",
    "explanation": "Kenaikan suhu bumi di atas ambang batas 1,5 °C mencairkan gletser serta lapisan es kutub sekaligus memuaikan volume air samudra sehingga permukaan laut naik mengancam daerah pesisir."
  },
  {
    "id": 329,
    "subjectId": "ipa",
    "bab": "Bab 6 · Isu-Isu Lingkungan",
    "topic": "Krisis Energi & Transisi Energi Bersih",
    "difficulty": "Sedang",
    "text": "Cadangan energi tak terbarukan seperti batu bara dan minyak bumi semakin menipis sementara emisi karbon pembangkit listrik fosil memperburuk krisis iklim. Kebijakan tepat yang memadukan solusi krisis energi sekaligus pencegahan pemanasan global adalah ....",
    "options": {
      "A": "Meningkatkan pembangunan pembangkit listrik bertenaga batu bara baru",
      "B": "Mengembangkan energi bersih surya-angin-biogas disertai hemat listrik",
      "C": "Membiarkan seluruh lampu kelas dan AC tetap menyala sepanjang malam",
      "D": "Membabat seluruh kawasan hutan bakau pesisir untuk lahan tambang"
    },
    "correctAnswer": "B",
    "explanation": "Transisi menuju pembangkit energi bersih terbarukan (PLTS surya, PLTB angin, mikrohidro, biogas) disertai efisiensi pemakaian listrik harian mengatasi krisis energi sekaligus menurunkan emisi karbon."
  },
  {
    "id": 330,
    "subjectId": "ipa",
    "bab": "Bab 6 · Isu-Isu Lingkungan",
    "topic": "Ketahanan Pangan Lokal & Pencegahan Food Waste",
    "difficulty": "HOTS",
    "text": "Perubahan iklim dan cuaca ekstrem berpotensi mengganggu musim tanam petani sehingga mengancam ketahanan pangan nasional, padahal sepertiga pangan sering terbuang sia-sia sebagai food waste dan menghasilkan gas metana di tempat pembuangan akhir. Kontribusi konkret yang dapat dilakukan siswa dan keluarga di Sidoarjo untuk memperkuat ketahanan pangan sekaligus menekan emisi metana adalah ....",
    "options": {
      "A": "Mengambil porsi makanan berlebih di piring lalu membuang sisanya",
      "B": "Mengganti seluruh tanaman pangan lokal dengan makanan impor kemasan",
      "C": "Mengambil makan secukupnya, mengompos sisa organik, serta pangan lokal",
      "D": "Menimbun bahan pangan mudah busuk di sudut gudang sampai kedaluwarsa"
    },
    "correctAnswer": "C",
    "explanation": "Mengambil makanan secukupnya (mencegah food waste), mendukung diversifikasi pangan lokal, serta mengolah sisa sayuran/buah menjadi kompos organik secara bersamaan menjaga ketahanan pangan dan mengurangi emisi gas metana (CH4)."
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
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Teknik Pernapasan Diafragma Vokal",
    "difficulty": "Mudah",
    "text": "Guru seni musik melatih siswa bernyanyi menggunakan teknik pernapasan diafragma dibandingkan pernapasan dada maupun bahu. Alasan teknik pernapasan diafragma dinilai paling ideal untuk menghasilkan kualitas suara vokal terbaik adalah ....",
    "options": {
      "A": "Kapasitas udara lebih banyak serta aliran napas terkontrol stabil",
      "B": "Suara dapat dinyanyikan tanpa perlu membuka mulut saat menyanyi",
      "C": "Volume napas sedikit sehingga penyanyi mudah berhenti di tengah kata",
      "D": "Bahu terangkat tinggi sehingga membuat suara terdengar makin cepat"
    },
    "correctAnswer": "A",
    "explanation": "Pernapasan diafragma mengoptimalkan turunnya sekat diafragma antara rongga dada dan perut sehingga paru-paru menampung udara maksimal dan mampu menyalurkan napas secara stabil tanpa menegangkan pita suara."
  },
  {
    "id": 347,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Artikulasi, Intonasi, & Phrasering",
    "difficulty": "Sedang",
    "text": "Seorang siswa tampil bernyanyi solo dengan ketepatan tinggi-rendah nada yang sangat akurat, namun lirik lagunya terdengar kabur tidak jelas dan pemenggalan napasnya memutus arti kalimat lagu. Dua aspek teknik vokal yang perlu dilatih lebih baik oleh siswa tersebut adalah ....",
    "options": {
      "A": "Intonasi tinggi-rendah nada dan pemilihan kostum panggung",
      "B": "Artikulasi pengucapan lirik dan phrasering pemenggalan kalimat",
      "C": "Tempo permainan gitar pengiring dan jumlah anggota paduan suara",
      "D": "Tangga nada pentatonis daerah dan ukuran mikrofon suara"
    },
    "correctAnswer": "B",
    "explanation": "Kejelasan pengucapan huruf vokal dan konsonan disebut artikulasi, sedangkan pemenggalan kalimat musik dan lirik sesuai makna dan tarikan napas disebut phrasering (intonasi siswa sudah tepat)."
  },
  {
    "id": 348,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Resonansi Suara dalam Bernyanyi",
    "difficulty": "Sedang",
    "text": "Untuk memantulkan getaran pita suara sehingga terdengar nyaring, jernih, dan bulat saat menyanyikan nada-nada tinggi tanpa berteriak memaksakan tenggorokan, penyanyi mengarahkan getaran suaranya ke ruang rongga ....",
    "options": {
      "A": "Perut bagian bawah dekat otot pinggang belakang",
      "B": "Dada bagian tengah yang khusus untuk nada paling rendah",
      "C": "Kepala bagian atas (head voice) dan rongga sinus",
      "D": "Leher bagian bawah dekat tulang bahu depan"
    },
    "correctAnswer": "C",
    "explanation": "Resonansi kepala mengoptimalkan ruang gema di rongga atas wajah/kepala sehingga nada-nada tinggi terdengar jernih, ringan, dan tidak melukai pita suara."
  },
  {
    "id": 349,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Vokal Grup Kanon dan Akapela",
    "difficulty": "Sedang",
    "text": "Pada pentas perpisahan kelas IX, kelompok paduan suara menyanyikan lagu daerah dengan harmonisasi empat suara secara langsung tanpa diiringi satu pun alat musik pengiring. Format sajian vokal tanpa iringan instrumen tersebut disebut ....",
    "options": {
      "A": "Kanon karena menyanyikan melodi yang sama secara bersahut-sahutan",
      "B": "Resital solo karena hanya diiringi oleh satu piano klasik",
      "C": "Unisono karena seluruh penyanyi membawakan satu jalur nada rata",
      "D": "Akapela karena memadukan harmonisasi vokal tanpa iringan instrumen"
    },
    "correctAnswer": "D",
    "explanation": "Akapela (a cappella) adalah bernyanyi kelompok tanpa iringan alat musik, di mana peran melodi, harmoni, hingga efek ritmis dilakukan sepenuhnya oleh suara manusia."
  },
  {
    "id": 350,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Wilayah Nada Suara Manusia (Ambitus)",
    "difficulty": "Mudah",
    "text": "Setiap penyanyi memiliki batas jangkauan nada tertinggi hingga terendah (ambitus) yang berbeda sesuai jenis kelamin dan pita suaranya. Urutan wilayah suara manusia untuk jenis suara wanita tinggi dan jenis suara pria rendah berturut-turut adalah ....",
    "options": {
      "A": "Sopran untuk wanita tinggi dan Bas untuk pria rendah",
      "B": "Mezosopran untuk wanita tinggi dan Bariton untuk pria rendah",
      "C": "Tenor untuk wanita tinggi dan Sopran untuk pria rendah",
      "D": "Alto untuk wanita tinggi dan Tenor untuk pria rendah"
    },
    "correctAnswer": "A",
    "explanation": "Wilayah suara wanita dari tinggi ke rendah adalah Sopran, Mezosopran, Alto; sedangkan wilayah suara pria dari tinggi ke rendah adalah Tenor, Bariton, Bas."
  },
  {
    "id": 351,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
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
      "A": "Rekorder sebagai harmonis dan gitar sebagai alat ritmis",
      "B": "Gitar akustik sebagai harmonis dan tamborin sebagai ritmis",
      "C": "Tamborin sebagai harmonis dan pianika sebagai alat ritmis",
      "D": "Pianika sebagai harmonis dan gitar sebagai alat melodis"
    },
    "correctAnswer": "B",
    "explanation": "Gitar dapat dibunyikan beberapa senar serempak membentuk akor (harmonis), sedangkan tamborin dan triangle tidak memiliki nada berjenjang dan bertugas menjaga irama/ketukan (ritmis)."
  },
  {
    "id": 352,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Ansambel Sejenis vs Ansambel Campuran",
    "difficulty": "Mudah",
    "text": "Sebanyak dua puluh siswa bermain bersama membawakan lagu 'Gundul-Gundul Pacul' dengan memadukan alat musik rekorder, pianika, gitar, dan kendang secara harmonis. Bentuk penyajian permainan musik bersama tersebut termasuk kategori ....",
    "options": {
      "A": "Ansambel sejenis karena semua siswa memainkan lagu yang sama",
      "B": "Vokal grup akapela karena memadukan empat jenis suara manusia",
      "C": "Ansambel campuran karena menggabungkan beragam jenis alat musik",
      "D": "Orkestra solo karena lagu berasal dari daerah Nusantara"
    },
    "correctAnswer": "C",
    "explanation": "Ansambel campuran memadukan berbagai jenis alat musik yang berbeda cara main dan fungsinya (melodis, harmonis, ritmis), sedangkan ansambel sejenis hanya memakai satu jenis instrumen saja."
  },
  {
    "id": 353,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Unsur Melodi & Interval Melodik vs Harmonik",
    "difficulty": "HOTS",
    "text": "Sesuai Bab I Buku Panduan Seni Musik Kelas IX Edisi Revisi, selain melodi (rangkaian nada berurutan), jarak ketinggian antardua nada disebut interval. Perbedaan mendasar antara interval melodik dan interval harmonik ketika dimainkan pada instrumen pianika adalah ....",
    "options": {
      "A": "Interval melodik dimainkan pelan, harmonik dimainkan sangat keras",
      "B": "Interval melodik memakai instrumen pukul, harmonik memakai tiup",
      "C": "Interval melodik berjarak tiga oktaf, harmonik satu nada saja",
      "D": "Interval melodik dibunyikan berurutan, harmonik dibunyikan serempak"
    },
    "correctAnswer": "D",
    "explanation": "Interval melodik terbentuk dari dua nada yang dibunyikan secara bergantian/berurutan membentuk melodi, sedangkan interval harmonik terbentuk ketika dua nada dibunyikan bersamaan secara serempak."
  },
  {
    "id": 354,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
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
      "A": "Dimainkan cepat bersemangat dengan volume yang berangsur mengeras",
      "B": "Dimainkan cepat bersemangat sambil berangsur menjadi makin lambat",
      "C": "Dimainkan sedang beraturan dengan volume sangat pelan konstan",
      "D": "Dimainkan sangat lambat dan makin melembut hingga hilang"
    },
    "correctAnswer": "A",
    "explanation": "Tempo Allegro berarti cepat dan riang bersemangat, sedangkan tanda dinamika crescendo (<) bermakna volume suara berangsur-angsur makin keras hingga mencapai titik forte (f)."
  },
  {
    "id": 355,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Tangga Nada Pentatonis & Tanda Birama",
    "difficulty": "Sedang",
    "text": "Berbeda dengan tangga nada diatonis yang memiliki tujuh nada pokok, musik gamelan tradisional Jawa dan Bali menggunakan tangga nada pentatonis yang hanya terdiri atas lima nada utama (Pelog dan Slendro). Sementara itu, makna angka tanda birama 3/4 di awal partitur sebuah lagu waltz adalah ....",
    "options": {
      "A": "Setiap satu lagu dimainkan dalam waktu tiga menit",
      "B": "Setiap satu birama terdiri atas tiga ketukan seperempat",
      "C": "Penyanyi wajib mengulang bagian reffrein sebanyak empat kali",
      "D": "Lagu hanya boleh diiringi oleh empat instrumen tradisional"
    },
    "correctAnswer": "B",
    "explanation": "Pada tanda birama 3/4, angka atas (3) menunjukkan terdapat 3 ketukan dalam setiap ruas birama, sedangkan angka bawah (4) menunjukkan tiap ketukan bernilai not seperempat."
  },
  {
    "id": 356,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Era Musik, Struktur Lagu, & Aransemen Sederhana",
    "difficulty": "Sedang",
    "text": "Saat mengkaji perkembangan era musik (dari era Klasik yang teratur harmoninya hingga musik pop Modern berstruktur Intro-Verse-Chorus-Bridge-Coda), kelompok kelas IX mengaransemen lagu daerah agar terdengar lebih segar. Batasan utama yang wajib dijaga dalam membuat aransemen lagu adalah ....",
    "options": {
      "A": "Mengganti seluruh lirik asli menjadi syair bahasa asing baru",
      "B": "Menghilangkan seluruh ketukan ritmis agar dimainkan sesuka hati",
      "C": "Mempertahankan melodi pokok sehingga identitas lagu tetap dikenali",
      "D": "Mengubah setiap tangga nada asli secara acak di tiap bait"
    },
    "correctAnswer": "C",
    "explanation": "Aransemen atau modifikasi musik mengubah iringan, dinamika, tempo, atau pembagian suara agar lebih kaya dan ekspresif, tetapi tetap mempertahankan karakter melodi pokok aslinya."
  },
  {
    "id": 357,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Alat Musik Tradisional Nusantara",
    "difficulty": "Mudah",
    "text": "Dalam proyek pengenalan musik tradisi Nusantara untuk kelas IX, alat musik tradisional berbahan bambu dari Jawa Barat yang dimainkan dengan cara digoyangkan sehingga berpadu membentuk harmoni akor secara gotong royong adalah ....",
    "options": {
      "A": "Sasando yang berasal dari Pulau Rote Nusa Tenggara Timur",
      "B": "Kolintang yang berasal dari wilayah Sulawesi Utara",
      "C": "Tifa yang dipukul sebagai pengiring tarian daerah Papua",
      "D": "Angklung yang dimainkan berkelompok secara saling bergantian"
    },
    "correctAnswer": "D",
    "explanation": "Angklung dari Jawa Barat terdiri atas tabung bambu bernada tertentu; karena satu alat biasanya hanya berbunyi satu nada, memainkannya harus kompak dalam kelompok."
  },
  {
    "id": 358,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Klasifikasi Sumber Bunyi Alat Musik",
    "difficulty": "Sedang",
    "text": "Berdasarkan sumber getaran pembentuk bunyinya, kelompok alat musik Nusantara seperti kendang dan tifa bergetar melalui selaput kulit yang dibentangkan, sedangkan sasando dan gitar menghasilkan nada melalui getaran senar/dawai yang dipetik. Klasifikasi sumber bunyi kedua kelompok instrumen tersebut secara berurutan adalah ....",
    "options": {
      "A": "Membranofon dan kordofon berdasarkan getaran kulit serta dawai",
      "B": "Aerofon dan elektrofon berdasarkan hembusan udara serta listrik",
      "C": "Kordofon dan idiofon berdasarkan getaran dawai serta logam",
      "D": "Idiofon dan aerofon berdasarkan getaran badan serta udara"
    },
    "correctAnswer": "A",
    "explanation": "Membranofon menghasilkan bunyi dari selaput membran/kulit (kendang, tifa, drum), sedangkan kordofon menghasilkan bunyi dari getaran dawai/senar (sasando, gitar, biola)."
  },
  {
    "id": 359,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Menyusun Ulasan Kritis Pertunjukan Musik",
    "difficulty": "HOTS",
    "text": "Sesuai capaian Bab III Buku Panduan Seni Musik Kelas IX Edisi Revisi, siswa menyimak karya musisi serta pertunjukan ansambel lalu menulis ulasan kritis. Susunan komponen penulisan apresiasi pertunjukan musik yang objektif dan runtut adalah ....",
    "options": {
      "A": "Daftar harga karcis masuk dan jumlah penonton yang terlambat datang",
      "B": "Identitas konser, deskripsi sajian, analisis teknik musik, dan kesimpulan",
      "C": "Komentar pribadi mengenai warna pakaian panitia tanpa bahas lagu",
      "D": "Lirik lengkap seluruh lagu konser tanpa mengulas teknik penyajiannya"
    },
    "correctAnswer": "B",
    "explanation": "Ulasan kritis musik memaparkan identitas karya/pertunjukan (judul, penampil, waktu), deskripsi instrumen & tata panggung, analisis musikal (tempo, dinamika, harmoni), serta simpulan apresiatif."
  },
  {
    "id": 360,
    "subjectId": "seni",
    "bab": "Bagian 2 · Seni Musik (Bab I–V)",
    "topic": "Evaluasi Pemecahan Masalah Ansambel Bermetronom",
    "difficulty": "HOTS",
    "text": "Pada gladi bersih pentas seni di SMP Sidoarjo, permainan ansambel campuran kelas IX terdengar berantakan: kelompok pianika mempercepat tempo pada bagian reffrein, sedangkan pemain gitar tertinggal dua ketukan di belakang kendang. Langkah perbaikan latihan paling tepat adalah ....",
    "options": {
      "A": "Menghapus semua instrumen gitar agar tidak terdengar tertinggal lagi",
      "B": "Meminta tiap pemain berlatih terpisah di rumah masing-masing sampai tampil",
      "C": "Berlatih kompak memakai metronom serta menunjuk dirigen pemandu tempo",
      "D": "Menaikkan volume pengeras suara mikrofon di atas panggung secara maksimal"
    },
    "correctAnswer": "C",
    "explanation": "Ketidakkompakan tempo antar-kelompok instrumen diatasi dengan latihan bersama menggunakan ketukan patokan (metronom) secara perlahan lalu menunjuk dirigen pemberi aba-aba ketukan dan masuknya lagu."
  }
];

import { Question, SubjectInfo, SubjectId } from '../types';

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  indonesia: {
    id: 'indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    blockColor: 'bg-[#3b8526]',
    accentHex: '#3b8526',
    description: 'Bab 1 Demi Keluarga (Teks Deskripsi), Bab 2 Buku-Buku Berbicara (Teks Prosedur), Bab 3 Komunikasi Ujung Jari (Teks Rekon)',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Indonesia Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Bahasa Indonesia SMP/MTs Kelas IX Edisi Revisi — Kemendikbudristek (SIBI)',
      url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
    },
    materiSections: [
      {
        title: 'Bab 1 · Demi Keluarga (Teks Deskripsi, Sudut Pandang, Kohesi & Koherensi)',
        summary: 'Menurut Kamus Besar Bahasa Indonesia (KBBI), deskripsi adalah pemaparan atau penggambaran dengan kata-kata secara jelas dan terperinci. Teks deskripsi adalah teks yang menggambarkan suatu objek (seperti benda, tempat, makhluk hidup, peristiwa, atau suasana) secara rinci dengan melibatkan pancaindra, sehingga pembaca seolah-olah dapat melihat, mendengar, dan merasakan langsung apa yang ditulis oleh penulis. Pada Bab 1, tema keluarga digunakan untuk melatih kepekaan rasa dalam menggambarkan kedekatan anggota keluarga.',
        keyPoints: [
          'Pengertian & Tujuan Teks Deskripsi: Bertujuan untuk melukiskan atau menggambarkan keadaan suatu objek secara spesifik dan konkret (misalnya bentuk, warna, ukuran, tata letak, maupun suasana hati) agar pembaca mendapat gambaran sejelas-jelasnya.',
          'Ciri-Ciri Teks Deskripsi: (1) Menggambarkan objek secara khusus dan terperinci; (2) Melibatkan pancaindra seperti penglihatan, pendengaran, penciuman, pengecapan, dan perabaan; (3) Menggunakan kata sifat (adjektiva) serta kalimat rincian yang konkret; (4) Memuat kesan atau sudut pandang penulis terhadap objek yang diceritakan.',
          'Struktur Teks Deskripsi: Terdiri atas tiga bagian utama, yaitu (1) Identifikasi (gambaran umum), berisi pengenalan nama objek, lokasi, sejarah singkat, atau gambaran awal; (2) Deskripsi Bagian, berisi perincian khusus mengenai bagian-bagian objek atau tata letak ruangan secara mendetail; serta (3) Simpulan atau Kesan (opsional), berisi rangkuman pesan dan kesan pribadi penulis.',
          'Jenis Teks Deskripsi: Deskripsi Spasial menggambarkan ruang atau tata letak suatu tempat secara rinci (misalnya letak rak buku di sisi barat dan meja di tengah ruang); Deskripsi Objektif menggambarkan objek sesuai fakta nyata tanpa opini penulis; sedangkan Deskripsi Subjektif menggambarkan objek disertai kesan dan perasaan pribadi penulis.',
          'Sudut Pandang & Konsep Keluarga: Dalam teks "Yang Lebih Penting dari Aku", penulis berperan langsung sebagai tokoh utama yang menceritakan keluarganya dengan memakai kata ganti "aku" atau "kami" (sudut pandang orang pertama pelaku utama). Secara keanggotaan, keluarga inti terdiri atas ayah, ibu, dan anak, sedangkan keluarga besar mencakup kerabat lain seperti kakek dan nenek yang tinggal bersama.',
          'Kohesi dan Koherensi Paragraf: Sebuah paragraf dikatakan padu jika memenuhi dua syarat. Kohesi adalah kepaduan bentuk bahasa antarunsur kalimat, misalnya ditandai oleh pengulangan kata kunci (repetisi) dan penggunaan kata ganti (pronomina) seperti "mereka" atau "beliau". Koherensi adalah kepaduan makna atau kelogisan hubungan antaride; koherensi akan rusak jika terselip kalimat sumbang yang menyimpang dari topik utama.',
          'Kosakata Daerah & Menilai Infografik: Penyerapan kosakata daerah seperti "sungkan" atau "guyub" berguna untuk memperkuat nuansa lokal agar terasa hidup. Sementara itu, ketika menilai kualitas sebuah infografik, langkah pertama yang dilakukan adalah memeriksa kesesuaian judul, kejelasan alur baca, dan keakuratan pesan visualnya.'
        ],
        formulasOrRules: [
          'Konjungsi Subordinatif Tujuan: Kata hubung "agar" dan "supaya" digunakan untuk menyatakan maksud atau tujuan dalam kalimat bertingkat.',
          'Tanda Koma Konjungsi Antarkalimat (EYD V): Ungkapan penghubung antarkalimat di awal kalimat seperti "Oleh karena itu,", "Namun,", dan "Dengan demikian," wajib diikuti tanda baca koma (,).'
        ],
        thinkingPattern: 'Cara mudah membedakan Kohesi dan Koherensi saat ujian: jika soal menanyakan ikatan kata seperti pengulangan kata atau penggunaan kata ganti ("mereka", "ia"), jawabannya adalah Kohesi (bentuk). Namun jika soal menunjukkan adanya satu kalimat yang topiknya melenceng keluar jalur, berarti paragraf itu melanggar Koherensi (makna).',
        sources: [
          {
            title: 'Buku Bahasa Indonesia Kelas IX Edisi Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
          },
          {
            title: 'Kompas Skola — Mengenal Teks Deskripsi: Pengertian, Struktur, & Ciri',
            url: 'https://www.kompas.com/skola/read/2026/09/21/230000769/mengenal-teks-deskripsi-lengkap-dengan-pengertian-struktur-ciri-ciri-dan?page=all'
          },
          {
            title: 'EYD V Kemendikbud — Tanda Koma Konjungsi Antarkalimat',
            url: 'https://ejaan.kemdikbud.go.id'
          }
        ]
      },
      {
        title: 'Bab 2 · Buku-Buku Berbicara (Teks Prosedur, Kata Serapan, Wawancara, & Esai)',
        summary: 'Teks prosedur adalah teks yang berisi petunjuk, panduan, atau langkah-langkah sistematis untuk membuat sesuatu, melakukan suatu kegiatan, atau menggunakan alat dengan tepat. Dalam Bab 2, siswa belajar mengubah kutipan cerita pendek menjadi panduan teks prosedur, memahami proses penyerapan kosakata asing ke dalam bahasa Indonesia, melakukan wawancara terstruktur, serta menyusun esai singkat.',
        keyPoints: [
          'Pengertian & Tujuan Teks Prosedur: Teks prosedur disusun untuk memberi panduan berurutan agar pembaca dapat menyelesaikan pekerjaan atau membuat produk secara benar, aman, dan tidak salah langkah.',
          'Struktur Teks Prosedur: Terdiri atas empat bagian, yakni (1) Tujuan atau Judul, berisi pengantar mengenai hasil akhir yang ingin dicapai; (2) Alat dan Bahan, mencantumkan daftar perlengkapan atau bahan yang diperlukan; (3) Langkah-Langkah Kerja, menjelaskan urutan tindakan secara kronologis; dan (4) Penutup atau Penegasan Ulang (opsional), berisi simpulan atau ucapan selamat mencoba.',
          'Kaidah Kebahasaan & Alih Wahana Cerpen ke Prosedur: Teks prosedur menggunakan kalimat perintah (imperatif) seperti "Catatlah judul buku tersebut!", kata kerja tindakan (verba material), konjungsi urutan waktu (temporal) seperti "selanjutnya" atau "kemudian", serta keterangan cara seperti "dengan rapi". Saat mengubah kutipan cerpen menjadi teks prosedur, kalimat cerita naratif harus diubah menjadi kalimat perintah yang runtut dan logis.',
          'Tahapan Kegiatan Wawancara: Pelaksanaan wawancara yang baik meliputi tiga tahap, yaitu (1) Persiapan, berupa penyusunan daftar pertanyaan dengan rumus ADiKSiMBa (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana) serta pembuatan janji temu dengan narasumber; (2) Pelaksanaan tanya jawab; dan (3) Penyusunan Laporan, di mana bagian Hasil Wawancara memuat transkrip atau narasi lengkap jawaban narasumber.',
          'Struktur Esai Singkat: Esai adalah karangan prosa yang membahas suatu masalah secara sepintas dari sudut pandang pribadi penulisnya. Pada bagian pendahuluan esai, penulis wajib menyampaikan latar belakang masalah sekaligus tesis, yaitu pernyataan sikap atau gagasan utama penulis yang akan dibuktikan pada paragraf isi.'
        ],
        formulasOrRules: [
          'Penyerapan Kata secara Adopsi: Mengambil kata asing secara utuh tanpa mengubah ejaan dan pelafalan aslinya, misalnya: museum, radio, internet, dan video.',
          'Penyerapan Kata secara Adaptasi: Menyesuaikan ejaan dan pelafalan kata asing dengan kaidah bahasa Indonesia, misalnya: literacy menjadi literasi, dan organization menjadi organisasi.',
          'Penyerapan Kata secara Pungutan / Terjemahan Konsep: Mengalihkan makna istilah asing ke dalam padanan konsep bahasa Indonesia, misalnya: download menjadi unduh, upload menjadi unggah, dan online menjadi daring.'
        ],
        thinkingPattern: 'Untuk membedakan tiga cara penyerapan kata asing dengan cepat: lihat perubahan bentuk katanya. Jika tulisannya masih persis sama dengan bahasa asing berarti Adopsi; jika ejaannya diubah sedikit agar sesuai lidah Indonesia berarti Adaptasi; sedangkan jika berganti menjadi kata bahasa Indonesia yang baru (seperti unduh atau daring) berarti Terjemahan Konsep.',
        sources: [
          {
            title: 'KBBI Daring Kemendikbudristek — Definisi Kosakata & Kata Serapan',
            url: 'https://kbbi.kemdikbud.go.id'
          },
          {
            title: 'Buku Bahasa Indonesia Kelas IX Bab 2 — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab 3 · Komunikasi Ujung Jari (Teks Rekon, Fakta-Opini-Asumsi, & Etika Digital)',
        summary: 'Teks rekon atau teks cerita ulang adalah teks yang menceritakan kembali peristiwa, kejadian, atau pengalaman yang sudah terjadi di masa lampau secara berurutan (kronologis). Bab 3 membahas perkembangan komunikasi di era internet, cara menyaring informasi agar dapat membedakan fakta, opini, dan asumsi, serta pentingnya menjaga etika komunikasi di ruang digital.',
        keyPoints: [
          'Pengertian Internet (KBBI) & Jenis Teks Rekon: Menurut KBBI, internet adalah jaringan komunikasi elektronik yang menghubungkan jaringan komputer dan fasilitas komputer yang terorganisasi di seluruh dunia melalui telepon atau satelit. Teks rekon dibagi menjadi dua jenis utama: Teks Rekon Pribadi yang menceritakan pengalaman langsung penulis, serta Teks Rekon Faktual (informasional) yang memaparkan catatan peristiwa nyata atau sejarah berdasarkan arsip fakta (misalnya sejarah penemuan telepon oleh Alexander Graham Bell pada tahun 1876).',
          'Struktur Teks Rekon: Susunan teks rekon terdiri atas (1) Orientasi, bagian pembuka yang memperkenalkan tokoh yang terlibat, waktu, dan tempat peristiwa terjadi; (2) Urutan Peristiwa, penjabaran rangkaian kejadian secara kronologis dari awal hingga akhir dengan penanda waktu lampau seperti "pada tahun 1990-an"; dan (3) Reorientasi, bagian penutup berisi kesan atau komentar penulis terhadap peristiwa tersebut (bersifat opsional).',
          'Membedakan Fakta, Opini, dan Asumsi: Di tengah arus informasi digital, pembaca wajib memilah jenis pernyataan. Fakta adalah hal atau peristiwa yang benar-benar terjadi dan dapat dibuktikan kebenarannya dengan data atau catatan sejarah. Opini adalah pendapat, pikiran, atau penilaian subjektif seseorang yang belum tentu disetujui semua orang. Asumsi adalah dugaan atau anggapan sementara yang belum terbukti kebenarannya.',
          'Etika Komunikasi Digital (Netiket) & Surat Pembaca: Prinsip utama berinternet adalah "saring sebelum sharing", artinya wajib memeriksa kebenaran sumber berita sebelum meneruskan pesan berantai agar tidak menyebarkan hoaks. Apabila menulis surat pembaca di media massa atau kolom digital, gunakan bahasa Indonesia baku yang santun, lugas, berdasarkan fakta, dan sertakan identitas pengirim yang jelas.'
        ],
        formulasOrRules: [
          'Ciri Kalimat Fakta: Memuat data angka, tanggal, atau peristiwa sejarah nyata yang terverifikasi (contoh: "Telepon pertama kali dipatenkan pada tahun 1876").',
          'Ciri Kalimat Opini: Mengandung penilaian atau kata penanda pendapat pribadi (contoh: "Menurut saya...", "Sebaiknya...", "Sangat menarik").',
          'Ciri Kalimat Asumsi: Mengandung kata penanda dugaan atau perkiraan yang belum pasti (contoh: "mungkin", "barangkali", "sepertinya", "diperkirakan").'
        ],
        thinkingPattern: 'Perhatikan kata kunci di dalam kalimat! Jika terdapat ungkapan penilaian seperti "menurut saya", itu adalah Opini. Jika terdapat kata dugaan seperti "mungkin", "sepertinya", atau "diperkirakan", itu adalah Asumsi. Jika menyajikan peristiwa nyata lengkap dengan tahun atau bukti empiris, itulah Fakta.',
        sources: [
          {
            title: 'Kompas Skola — Teks Rekon: Pengertian, Struktur, dan Fungsinya',
            url: 'https://www.kompas.com/skola/read/2023/03/03/110000369/teks-rekon--pengertian-struktur-dan-fungsinya'
          },
          {
            title: 'Ruangguru — Pengertian, Jenis, & Struktur Teks Rekon Kelas 9',
            url: 'https://www.ruangguru.com/blog/teks-rekon'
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
    description: 'Chapter 1 Narrative Text & Simple Past, Chapter 2 Reported Speech, Chapter 3 Descriptive Text & Present Perfect Tense',
    materiTitle: 'Materi Inti Wajib Paham: English for Nusantara Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan & Materi English for Nusantara SMP/MTs Kelas IX — Kemendikbudristek',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BG_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Chapter 1 · Narrative Text, Simple Past Tense, & Expressing Opinions',
        summary: 'Narrative Text adalah teks cerita imajinatif (seperti dongeng, fabel, atau legenda asal-usul suatu tempat) yang bertujuan menghibur pembaca sekaligus menyampaikan pesan moral. Pada buku English for Nusantara Kelas IX, bab ini mengajarkan struktur cerita legenda Nusantara, penggunaan Simple Past Tense untuk peristiwa masa lampau, kata kerja pengucapan/pikiran (saying & thinking verbs), serta cara menyampaikan pendapat (expressing opinions).',
        keyPoints: [
          'Pengertian & Fungsi Sosial Narrative Text: Teks naratif digunakan untuk menceritakan kisah fiksi atau legenda masa lalu dengan alur konflik hingga penyelesaian guna menghibur pembaca dan memberi teladan moral. Cerita rakyat yang menjelaskan asal-usul nama daerah atau tempat disebut Legend (contohnya legenda Jenggala-Panjalu di Sidoarjo).',
          'Struktur Narrative Text (Generic Structure): (1) Orientation, bagian pembuka yang mengenalkan tokoh, waktu, dan latar tempat ("Once upon a time..."); (2) Complication, bagian munculnya masalah atau konflik yang memuncak hingga klimaks; (3) Resolution, penyelesaian masalah pada akhir cerita; dan (4) Re-orientation (opsional), berisi amanat atau pelajaran moral cerita.',
          'Saying & Thinking Verbs: Cerita naratif banyak memakai kata kerja ucapan dan pikiran seperti said (berkata), told (memberitahu), asked (bertanya), thought (berpikir), dan promised (berjanji), yang berbeda dengan kata kerja aksi fisik seperti walked, swam, atau jumped.',
          'Expressing Opinions (Menyampaikan Pendapat): Untuk menyatakan pendapat dapat memakai ungkapan "From my point of view..." atau "In my opinion...". Untuk setuju sepenuhnya gunakan "I couldn\'t agree more!"; untuk tidak setuju secara sopan gunakan "I\'m afraid I have to disagree"; dan untuk menyatakan keraguan gunakan "It\'s hard to say, maybe...".'
        ],
        formulasOrRules: [
          'Rumus Simple Past Verbal (Kata Kerja): Kalimat positif menggunakan S + V2 (contoh: "The warrior swam across the river"). Kalimat negatif wajib memakai S + did not + V1 (contoh: "The king did not build..."). Kalimat tanya memakai Did + S + V1?',
          'Rumus Simple Past Nominal (To Be): Gunakan "was" untuk subjek tunggal (I, he, she, it, the hero) dan gunakan "were" untuk subjek jamak (you, we, they, the villagers).'
        ],
        thinkingPattern: 'Kesalahan yang paling sering muncul di soal Simple Past Tense adalah tetap memakai V2 setelah kata "did not". Ingat aturan wajibnya: apabila sudah ada kata bantu "did" atau "did not", kata kerjanya harus kembali ke bentuk dasar V1 (contoh yang benar: "did not build", bukan "did not built").',
        sources: [
          {
            title: 'English for Nusantara Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Inggris_BG_KLS_IX.pdf'
          }
        ]
      },
      {
        title: 'Chapter 2 · Direct & Indirect (Reported) Speech',
        summary: 'Direct Speech adalah kalimat langsung yang mengutip ucapan persis seorang pembicara di dalam tanda petik. Sedangkan Indirect Speech (Reported Speech) adalah kalimat tidak langsung yang digunakan untuk menceritakan atau melaporkan kembali ucapan orang lain tanpa tanda kutip, dengan menyesuaikan kata ganti (pronoun), perubahan waktu tata bahasa (tense backshift), dan keterangan waktu.',
        keyPoints: [
          'Perubahan Bentuk Kata Kerja (Tense Backshift): Jika kata pengantar kalimat memakai bentuk lampau (seperti "said" atau "told"), maka kata kerja pada ucapan langsung mundur satu tingkat ke bentuk lampau. Contohnya: Simple Present ("I live near the forest") berubah menjadi Simple Past ("she lived near the forest"), dan bentuk Future ("will visit") berubah menjadi "would visit".',
          'Perubahan Kata Ganti Orang & Keterangan Waktu: Kata ganti "I" disesuaikan dengan pembicaranya menjadi "he" atau "she". Penanda waktu juga ikut bergeser: "now" menjadi "then", "today" menjadi "that day", "tomorrow" menjadi "the next day" (atau "the following day"), serta "yesterday" menjadi "the day before".',
          'Kalimat Perintah Larangan (Negative Imperative): Jika kalimat langsung berisi larangan seperti "Don\'t throw trash into the river!", maka bentuk kalimat tidak langsungnya menjadi "told + objek + not to + V1", yaitu: "The tour guide told the students not to throw trash into the river."',
          'Kalimat Tanya Yes/No (Yes/No Question): Pertanyaan langsung berbentuk Simple Past seperti "Did you finish reading?" dilaporkan memakai kata penghubung "if" atau "whether" dan berubah menjadi bentuk Past Perfect (had + V3), yaitu: "Mother asked Beni if he had finished reading the folktale the day before."'
        ],
        formulasOrRules: [
          'Direct Simple Present (V1) berubah menjadi Indirect Simple Past (V2) | Direct "will" berubah menjadi Indirect "would".',
          'Larangan "Don\'t + V1" berubah menjadi "told [object] not to + V1" | Keterangan waktu "tomorrow" menjadi "the next day".'
        ],
        thinkingPattern: 'Saat menjawab soal perubahan ke Indirect Speech, periksa tiga bagian secara berurutan agar tidak terjebak: (1) Apakah kata ganti orang "I/you" sudah berubah sesuai pelakunya? (2) Apakah tense kata kerjanya sudah mundur ke bentuk lampau (misal live → lived, will → would)? (3) Apakah keterangan waktunya sudah disesuaikan (tomorrow → the next day)?',
        sources: [
          {
            title: 'British Council LearnEnglish — Reported Speech Statements',
            url: 'https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/reported-speech-statements'
          }
        ]
      },
      {
        title: 'Chapter 3 · Descriptive Text (Lusi Island) & Present Perfect Tense (Reog Cemandi)',
        summary: 'Bab ini memadukan dua materi inti: Descriptive Text untuk mendeskripsikan suatu tempat wisata atau kawasan konservasi spesifik secara nyata (seperti Pulau Lusi di Sidoarjo), serta Present Perfect Tense untuk menyatakan kegiatan atau pengalaman budaya (seperti kesenian Reog Cemandi) yang terjadi pada waktu lampau tidak spesifik atau masih berlangsung hingga sekarang.',
        keyPoints: [
          'Pengertian, Struktur, & Bahasa Descriptive Text: Descriptive Text bertujuan menggambarkan suatu objek atau tempat tertentu secara spesifik (particular participant). Strukturnya terdiri atas Identification (pengenalan nama dan lokasi tempat) dan Description (rincian ciri fisik, kondisi lingkungan, flora/fauna, serta daya tarik). Teks ini memakai Simple Present Tense (subjek tunggal + V1+s/es, subjek jamak + V1) dan kata kerja penghubung dengan kata sifat (contoh: "Lusi Island is lush and peaceful").',
          'Menjawab Kalimat Tanya Simple Present: Pertanyaan yang diawali kata bantu "Does the boat trip take twenty minutes?" dijawab secara gramatikal sesuai subjeknya dengan "Yes, it does."',
          'Pengertian & Rumus Present Perfect Tense: Digunakan untuk menyatakan tindakan atau pengalaman hidup yang sudah terjadi tanpa menyebut waktu spesifik, atau kegiatan yang dimulai di masa lalu dan masih berlanjut hingga kini. Rumusnya adalah Subjek + have (untuk I/you/we/they) atau has (untuk he/she/it) + Kata Kerja Bentuk ke-3 (Past Participle / V3).',
          'Perbedaan "For", "Since", & Kata Penanda "Yet": Kata "for" digunakan untuk menyatakan rentang durasi waktu (misalnya "for more than fifty years"), sedangkan "since" menyatakan titik awal dimulainya kegiatan (misalnya "since early this morning"). Kata "yet" (belum) pada kalimat negatif diletakkan di akhir kalimat ("The dancers haven\'t worn costumes yet").',
          'Perbedaan Simple Past vs Present Perfect: Gunakan Simple Past Tense (V2) apabila waktu kejadian di masa lalu disebutkan secara jelas dan pasti (contoh: "last Sunday"). Gunakan Present Perfect Tense (have/has + V3) apabila menekankan pengalaman atau jumlah pengulangan tanpa waktu pasti (contoh: "three times", "ever", "already").'
        ],
        formulasOrRules: [
          'Bentuk V3 Tak Beraturan (Irregular Verbs) Wajib Hafal: sing → sung, win → won, wear → worn, write → written, go → gone.',
          'FOR = lama durasi waktu ("for 50 years") | SINCE = titik waktu mulai ("since this morning") | YET = di akhir kalimat negatif/tanya.'
        ],
        thinkingPattern: 'Perhatikan penanda waktunya! Jika ada keterangan waktu lampau yang jelas seperti "last Sunday" atau "yesterday", wajib pilih Simple Past (V2). Jika kalimat memuat kata "for", "since", "ever", "never", "already", "yet", atau "three times", wajib gunakan Present Perfect (have/has + V3).',
        sources: [
          {
            title: 'British Council LearnEnglish — Present Perfect Grammar',
            url: 'https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/present-perfect'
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
    description: 'Wulangan 1 Upacara Adat Mantu, Wulangan 2 Macapat Dhandhanggula & Cangkriman, Wulangan 3 Aksara Jawa Lanjutan & Ramayana',
    materiTitle: 'Materi Inti Wajib Paham: Bahasa Jawa Kelas IX (Kirtya Basa Jatim & MGMP Sidoarjo)',
    textbookReference: {
      title: 'Buku Kirtya Basa SMP/MTs Kelas IX — Dinas Pendidikan Provinsi Jawa Timur & MGMP Bahasa Daerah Kabupaten Sidoarjo',
      url: 'https://galerimedia.bbgtkjateng.org/koleksi-media/aksara-jawa-lanjutan-penggunaan-aksara-murda-aksara-rekan-atau-aksara-swara'
    },
    materiSections: [
      {
        title: 'Wulangan 1 · Teks Dheskripsi Upacara Adat Penganten Jawa',
        summary: 'Upacara adat mantu yaiku tata cara adicara pernikahan adat Jawa kang kebak pitutur luhur lan pralambang filosofis. Ing wulangan iki, siswa sinau struktur teks dheskripsi upacara adat, tegese ubarampe pasang tarub, sarta urutaning prosesi panggih penganten Jawa wiwit saka siraman nganti krobongan.',
        keyPoints: [
          'Struktur Teks Dheskripsi Upacara Adat: Dumadi saka telung bagean, yaiku (1) Idhentifikasi, sing ngenalake jeneng upacara lan papan panggonane; (2) Dheskripsi Bagean, sing njlentrehake kanthi rinci piranti ubarampe lan tata carane adicara; lan (3) Dudutan (Simpulan), sing ngemot pitutur luhur lan makna filosofise.',
          'Makna Pralambang Ubarampe Pasang Tarub: Sedina sadurunge ijab kabul, dipasang tarub lan tuwuhan ing regol omah. Tebu Wulung (tebu Arjuna) sepasang nglambangake antebing kalbu (ati kang mantep lan tekad bunder mbangun kulawarga). Gedhang Raja setandhan (loro uwit) nglambangake pangajab supaya penganten duweni watak luhur, wibawa, lan ngayomi kaya dene raja.',
          'Urutan Prosesi Upacara Penganten Jawa: Sawise ijab kabul, adicara diterusake kanthi urutan: (1) Midodareni, yaiku wengi sadurunge ijab nalika calon penganten putri dipingit ana ing kamar supaya katon ayu kaya widodari; (2) Wiji Dadi, yaiku penganten kakung ngidak endhog pitik nganti pecah banjur penganten putri mijiki sikile kakung nganggo banyu kembang setaman minangka pralambang bekti lan setya; (3) Kacar-Kucur (Tampa Kaya), yaiku penganten kakung ngilingake dhuwit receh, beras kuning, lan kacang-kacangan menyang pangkon kain garwane minangka tandha tanggung jawab menehi nafkah.',
          'Makna Papan Krobongan: Krobongan yaiku papan mirunggan ing senthong tengah omah adat Jawa sing dipajang kain cindhe lan sesaji kanggo lungguhe penganten sarimbit sawise upacara panggih.'
        ],
        formulasOrRules: [
          'Makna Ubarampe Tarub: Tebu Wulung = Antebing Kalbu (mantep atine) | Gedhang Raja = Watak Luhur lan Mulya.',
          'Ciri Prosesi Mantu: Midodareni = wengi sadurunge ijab | Wiji Dadi = ngidak endhog lan mijiki sikil | Kacar-Kucur = ngiling dhuwit lan beras kuning (nafkah).'
        ],
        thinkingPattern: 'Kanggo gampang ngapalake ubarampe lan prosesi mantu: elingi tembung kuncine. Yen ana tembung "ngidak endhog", iku mesthi Wiji Dadi; yen "ngiling dhuwit receh lan beras", iku Kacar-Kucur; yen "dipingit wengi sadurunge ijab", iku Midodareni.',
        sources: [
          {
            title: 'Portal Sastra & Budaya Jawa — Sastra.org',
            url: 'https://www.sastra.org'
          }
        ]
      },
      {
        title: 'Wulangan 2 · Tembang Macapat Dhandhanggula, Serat Tripama, & Cangkriman',
        summary: 'Tembang macapat yaiku puisi tradisional Jawa sing kaiket dening paugeran guru gatra, guru wilangan, lan guru lagu. Ing wulangan iki, siswa nyinaoni watak lan paugeran tembang Dhandhanggula, piwulang keprajuritan ing Serat Tripama anggitan KGPAA Mangkunegara IV, sandi asma, sarta wujud cangkriman Jawa.',
        keyPoints: [
          'Watak lan Paugeran Tembang Dhandhanggula: Tembang Dhandhanggula nduweni watak luwes, resep, manis, lan ngresepake ati, saengga cocok kanggo medharake pitutur utawa piwulang. Saben sapada dumadi saka 10 gatra (larik). Sadurunge nggancarake (memparafrase) tembang dadi prosa, langkah kapisan yaiku negesi tembung-tembung angel utawa basa Kawi ing sajroning tembang.',
          'Piwulang Serat Tripama (KGPAA Mangkunegara IV): Nyritakake teladan telung tokoh satriya, salah sijine yaiku Patih Suwanda saka negara Maespati sing duweni telung watak utama (Tri Prakara): Guna (pinter lan mumpuni ing babagan ilmu sarta olah kaprajuritan), Kaya (sugih pengalaman, kawruh, lan bandha kanggo negara), lan Purun (wani utawa kendel mbela bebener lan negara).',
          'Pengertian Sandi Asma: Sandi asma yaiku jeneng pujangga utawa pangripta tembang sing disamarake lan didhelikake ing saben wiwitaning gatra utawa pedhotan wanda ing karya sastra Jawa.',
          'Cangkriman (Batangan/Teka-teki Jawa): Cangkriman wancahan (singkatan) tuladhane "Pakboletus" tegese tapak kebo lelene satus, lan "Burnaskopen" tegese bubur panas kokopen. Cangkriman pepindhan (perumpamaan) tuladhane "Sega sekepel dirubung tinggi" batangane salak, lan "Pitik walik saba kebon" batangane nanas.'
        ],
        formulasOrRules: [
          'Paugeran Tembang Dhandhanggula (10 Gatra): 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a.',
          'Tri Prakara Patih Suwanda: Guna (pinter/mumpuni) + Kaya (sugih pengalaman/bandha) + Purun (wani mbela negara).'
        ],
        thinkingPattern: 'Apalake urutane paugeran Dhandhanggula kanthi tembang tuladha: "Yogyanira kang para prajurit" (10i), banjur 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a. Ing Serat Tripama, tembung "Guna" tegese pinter utawa mumpuni ing gawe.',
        sources: [
          {
            title: 'Arsip Digital Serat Tripama — Sastra.org',
            url: 'https://www.sastra.org'
          }
        ]
      },
      {
        title: 'Wulangan 3 · Aksara Jawa Lanjutan (Swara, Rekan, Murda, Angka), Wayang Ramayana, & Krama Alus',
        summary: 'Wulangan telu ngrembug tata cara panulisan aksara Jawa tambahan tingkat lanjut (Aksara Swara, Aksara Rekan, Aksara Murda, lan Angka Jawa), crita pewayangan wiracarita Ramayana anggitane Empu Walmiki, sarta trap-trapaning basa Krama Alus marang wong sing luwih tuwa.',
        keyPoints: [
          'Aksara Swara (5 Huruf Vokal: ꦄ A, ꦆ I, ꦈ U, ꦌ E, ꦎ O): Digunakake kanggo nulis tembung manca utawa jeneng wulan/panggonan supaya cetha pangucapane (tuladha: Agustus = ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀, Oktober = ꦎꦏ꧀ꦠꦺꦴꦧꦼꦂ). Aturan bakune yaiku aksara swara ora kena dadi pasangan lan ora kena diwenehi sandhangan swara.',
          'Aksara Rekan (5 Huruf nganggo Cecak Telu): Aksara tambahan sing diwenehi tanda cecak telu ing dhuwure kanggo nulis tembung serapan saka basa Arab utawa manca kaya dene "zakat" (ꦗ꦳ꦏꦠ꧀) lan "fitrah" (ꦥ꦳ꦶꦠꦿꦃ).',
          'Aksara Murda (8 Huruf: Na, Ka, Ta, Sa, Pa, Nya, Ga, Ba): Gunane minangka pakurmatan kanggo nulis jeneng gelar, wong luhur, utawa jeneng kutha. Paugerane cukup ditulis siji wae aksara murdane ing wiwitaning tembung utawa aksara sing bisa dimurdakake (tuladha: Surabaya = ꦯꦸꦫꦧꦪ, Sidoarjo = ꦯꦶꦢꦺꦴꦲꦂꦗ).',
          'Panulisan Angka Jawa: Angka Jawa (꧑, ꧒, ꧓, lan sateruse) saben ditulis ing ukara wajib diapit dening tanda wacan Pada Pangkat (꧇) ing ngarep lan mburine supaya ora kliru diwaca kaya aksara biasa (tuladha: ꦠꦁꦒꦭ꧀꧇꧑꧗꧇ꦄꦒꦸꦱ꧀ꦠꦸꦱ꧀꧇꧑꧙꧔꧕꧇ diwaca Tanggal 17 Agustus 1945).',
          'Crita Wayang Ramayana & Unggah-Ungguh Basa Krama Alus: Wiracarita Ramayana ditulis dening Empu Walmiki. Paraga utamane antarane Raden Kumbakarna (satriya Alengka sing gugur mbela tanah kelairane senajan ora sarujuk karo tumindake kakange), Raden Gunawan Wibisana (jujur wicaksana lan mihak bebener Prabu Rama), lan Anoman/Senggana (kethek putih dutane Prabu Rama menyang Taman Argasoka). Tembung Krama Alus kanggo ngajeni wong liya: lunga dadi tindak, teka dadi rawuh, mangan dadi dhahar, lan ngomong dadi dhawuh.'
        ],
        formulasOrRules: [
          'Aksara Swara = ora kena pasangan lan sandhangan swara | Aksara Rekan = ditandhani cecak telu ing dhuwure.',
          'Aksara Murda = cukup ditulis 1 wae kanggo pakurmatan | Angka Jawa = wajib diapit Pada Pangkat (꧇...꧇).'
        ],
        thinkingPattern: 'Cara cepet mbedakake aksara Jawa: yen ana titik telu (cecak telu) ing dhuwur aksara iku mesthi Aksara Rekan (kanggo basa Arab); yen ana tanda titik loro ganda (꧇) ngapit aksara ing tengah ukara iku mesthi Angka Jawa.',
        sources: [
          {
            title: 'BBGTK Kemendikdasmen — Aksara Jawa Lanjutan: Swara, Rekan, & Murda',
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
    description: 'Bangunan Informatika, Berpikir Komputasional (Tree, Graph, Boolean), Integrasi Office, Blog/Vlog, & Keamanan Siber',
    materiTitle: 'Materi Inti Wajib Paham: Informatika Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa Informatika SMP/MTs Kelas IX Edisi Revisi — Kemendikbudristek (SIBI)',
      url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
    },
    materiSections: [
      {
        title: 'Bab 1 & Bab 2 · Bangunan Informatika dan Berpikir Komputasional (Tree, Graph, Logika Boolean)',
        summary: 'Berpikir Komputasional (Computational Thinking) adalah cara berpikir logis dan terstruktur untuk memecahkan masalah kompleks layaknya ilmuwan komputer. Pada peta konsep Bangunan Informatika Kelas IX, Berpikir Komputasional menjadi fondasi utama yang memadukan seluruh pilar pengetahuan informatika guna menyelesaikan persoalan nyata secara efektif.',
        keyPoints: [
          'Fondasi Bangunan Informatika & Profil Pelajar Pancasila: Pada Fase D (Kelas VII–IX), pilar Berpikir Komputasional menjadi landasan utama, sementara Praktik Lintas Bidang memadukan kemampuan teknis dan sosial. Kerja sama tim yang adil serta menghargai perbedaan pendapat teman mencerminkan karakter Bergotong Royong dan Berkebinekaan Global.',
          'Struktur Data Pohon (Tree): Tree adalah struktur data non-linier yang tersusun secara hierarkis (bertingkat) menyerupai silsilah atau struktur folder komputer, dan tidak membentuk siklus berulang (acyclic). Simpul paling atas yang menjadi asal seluruh cabang disebut Root (akar), sedangkan simpul paling ujung yang tidak memiliki cabang anak lagi disebut Leaf (daun).',
          'Struktur Data Graf (Graph): Graph adalah struktur data non-linier yang menggambarkan hubungan bebas antarobjek (bukan hierarki) dan dapat membentuk lintasan melingkar atau siklus (cycle). Titik atau objek pada graf disebut Vertex (simpul), sedangkan garis penghubung antar-vertex yang bisa memiliki bobot jarak atau waktu tempuh disebut Edge (sisi). Contoh penerapannya adalah jaringan peta rute jalan di Google Maps.',
          'Aljabar dan Logika Boolean: Merupakan operasi logika biner yang hanya menghasilkan dua nilai kebenaran, yaitu TRUE (Benar / 1) atau FALSE (Salah / 0). Operasi utamanya terdiri atas gerbang AND, OR, dan NOT.'
        ],
        formulasOrRules: [
          'Gerbang AND: Menghasilkan nilai TRUE hanya apabila KEDUA masukan bernilai TRUE (contoh: pintu lab terbuka hanya jika kartu valid AND PIN benar).',
          'Gerbang OR: Menghasilkan nilai TRUE apabila SALAH SATU atau kedua masukan bernilai TRUE. Gerbang NOT berfungsi membalikkan nilai kebenaran.',
          'Evaluasi Logika Gabungan: Jika P = BENAR dan Q = SALAH, maka hasil dari (P AND Q) OR (NOT Q) adalah SALAH OR BENAR = BENAR.'
        ],
        thinkingPattern: 'Cara mudah membedakan Tree dan Graph: bayangkan struktur folder komputer atau silsilah keluarga yang bertingkat dari atas ke bawah tanpa berputar kembali = Tree. Jika membayangkan rute persimpangan jalan raya yang saling silang dan boleh berputar = Graph. Pada soal Boolean, selalu hitung operasi di dalam tanda kurung terlebih dahulu.',
        sources: [
          {
            title: 'Buku Informatika Kelas IX Edisi Revisi — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab 3 & Bab 4 · Integrasi Aplikasi Perkantoran, Konten Blog/Vlog, & Analisis Data',
        summary: 'Integrasi aplikasi perkantoran memungkinkan data dari lembar kerja (spreadsheet/Excel) terhubung langsung ke dokumen pengolah kata (Word). Selain itu, siswa mempelajari pengelolaan konten blog dan vlog yang memperhatikan hak cipta, serta teknik mengolah data mentah menjadi informasi visual yang siap diambil keputusannya.',
        keyPoints: [
          'Integrasi Microsoft Word dan Excel: Untuk menyisipkan grafik Excel ke dalam laporan Word agar grafik di Word ikut berubah otomatis saat angka di Excel diubah, gunakan perintah Paste Special lalu pilih Paste Link. Sementara itu, untuk mencetak ratusan surat undangan atau sertifikat peserta secara massal dari satu daftar tabel nama, gunakan fitur Mail Merge.',
          'Mengenal Format Berkas Standar: Ekstensi .docx merupakan dokumen Microsoft Word, .xlsx merupakan buku kerja Microsoft Excel, sedangkan .csv (Comma Separated Values) adalah format berkas teks sederhana yang menyimpan data tabel dengan pemisah tanda koma atau titik koma.',
          'Pengelolaan Blog dan Vlog: Blog (Web Log) adalah jurnal web pribadi tempat menulis artikel berkala pada bagian Posts (diurutkan kronologis dari terbaru), sedangkan halaman statis seperti Profil atau Kontak ditempatkan pada menu Pages. Vlog (Video Blog) menggunakan medium video dengan tiga tahap produksi: Pra-produksi (ide, penulisan naskah, dan storyboard), Produksi (perekaman), dan Pasca-produksi (penyuntingan/editing yang wajib memakai musik bebas royalti atau berizin resmi).',
          'Konsep Data, Informasi, dan Visualisasi Grafik: Data adalah catatan mentah yang belum diolah (misalnya daftar harga satuan 15 jenis buku), sedangkan Informasi adalah hasil pengolahan data yang memiliki makna untuk pengambilan keputusan (misalnya grafik perbandingan penjualan guna menentukan stok). Langkah pertama analisis data adalah menentukan tujuan dan kriteria analisis. Untuk menampilkan persentase proporsi bagian terhadap keseluruhan 100%, jenis grafik paling tepat adalah Diagram Lingkaran (Pie Chart).'
        ],
        formulasOrRules: [
          'Rumus Statistik Spreadsheet: =AVERAGE(B2:B20) untuk mencari nilai rata-rata, =SUM() untuk menjumlahkan total, =MAX() untuk mencari nilai tertinggi, dan =COUNT() untuk menghitung banyaknya sel berisi angka.',
          'Rumus Logika Kondisi: =IF(C2>=75;"Tuntas";"Remedial") akan menampilkan tulisan "Tuntas" apabila nilai pada sel C2 minimal 75.'
        ],
        thinkingPattern: 'Ingat kata kunci fungsi aplikasi: "grafik Word otomatis ikut berubah saat Excel diubah" = Paste Special (Paste Link); "cetak surat/sertifikat massal ratusan nama" = Mail Merge; "menampilkan persentase bagian dari 100%" = Pie Chart (Diagram Lingkaran).',
        sources: [
          {
            title: 'Katalog Informatika Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smpmts-kelas-ix-edisi-revisi'
          }
        ]
      },
      {
        title: 'Bab 5, 6, & 8 · Sistem Komputer, Jaringan Lokal (LAN), & Keamanan Digital',
        summary: 'Pemahaman tentang cara kerja inti perangkat keras komputer, jaringan area lokal di sekolah, tata cara merawat perangkat dengan aman, serta kesadaran menjaga jejak digital dan melindungi diri dari berbagai ancaman kejahatan siber (cybercrime).',
        keyPoints: [
          'Praktik Baik Merawat Komputer: Selalu jauhkan makanan dan minuman cair dari meja komputer untuk mencegah korsleting perangkat keras. Saat selesai menggunakan komputer, matikan lewat menu Shut Down (bukan langsung mencabut kabel listrik) agar sistem operasi dan berkas tidak rusak. Sebelum mencabut flashdisk, klik Safely Remove Hardware / Eject terlebih dahulu.',
          'Perangkat Pemroses & Jaringan Komputer: CPU (Central Processing Unit) merupakan otak komputer yang menerjemahkan instruksi program dan mengendalikan operasi pengolahan data. Jaringan komputer berskala lokal yang menghubungkan puluhan komputer di dalam satu gedung sekolah atau laboratorium melalui kabel UTP atau Wi-Fi disebut LAN (Local Area Network).',
          'Jejak Digital & Etika Ruang Siber: Segala unggahan, komentar, atau foto yang dibagikan ke internet akan meninggalkan Jejak Digital yang sulit dihapus secara permanen. Menghina fisik teman atau menyebarkan foto memalukan orang lain tanpa izin di media sosial termasuk tindakan perundungan maya (Cyberbullying).',
          'Ancaman Kejahatan Siber (Cybercrime) & Mitigasi: Phishing adalah penipuan menggunakan tautan atau situs web tiruan yang menyamar sebagai pihak resmi untuk mencuri data sensitif seperti NIK, kata sandi, atau kode OTP. Malware adalah perangkat lunak berbahaya yang dapat merusak atau mengunci data. Untuk menjaga akun tetap aman, gunakan kata sandi kuat dan aktifkan Autentikasi Dua Faktor (2FA).'
        ],
        formulasOrRules: [
          'Prinsip Keamanan Akun Digital: Gunakan kombinasi password unik yang kuat + aktifkan 2FA (kode verifikasi kedua ke ponsel) + jangan pernah mengisi NIK atau kode OTP pada tautan asing.'
        ],
        thinkingPattern: 'Kenali istilah kejahatan siber: tautan palsu berhadiah yang memancing korban mengisi NIK/password/OTP = Phishing; pengamanan berlapis berupa kode verifikasi tambahan yang dikirim ke HP = 2FA (Two-Factor Authentication).',
        sources: [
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
    description: 'Tema 1 Manusia dan Perubahan (Perubahan Sosial, Globalisasi, Kearifan Lokal) & Tema 2 Perkembangan Ekonomi Digital',
    materiTitle: 'Materi Inti Wajib Paham: IPS Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa IPS SMP/MTs Kelas IX Edisi Revisi PDF — Kemendikbudristek',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_IX_Rev_.pdf'
    },
    materiSections: [
      {
        title: 'Tema 1 · Manusia dan Perubahan (Perubahan Sosial, Modernisasi, Globalisasi, & Kearifan Lokal)',
        summary: 'Perubahan sosial adalah perubahan yang terjadi pada lembaga kemasyarakatan yang memengaruhi sistem sosialnya, termasuk nilai, sikap, dan pola perilaku masyarakat. Tema ini membahas berbagai bentuk perubahan sosial, faktor pendorong dan penghambatnya, perbedaan modernisasi dengan westernisasi, dampak globalisasi, serta cara melestarikan kearifan lokal Nusantara.',
        keyPoints: [
          'Bentuk Perubahan Sosial: Berdasarkan waktunya, Evolusi adalah perubahan yang berlangsung sangat lambat dalam rentang waktu lama (misalnya peralihan masyarakat berburu dan meramu menjadi bercocok tanam), sedangkan Revolusi adalah perubahan cepat yang mengubah sendi pokok kehidupan masyarakat (seperti Revolusi Industri). Berdasarkan perencanaannya, Planned Change adalah perubahan yang sengaja dirancang oleh agen perubahan seperti pemerintah (misalnya pembangunan jalan tol dan program wajib belajar 12 tahun).',
          'Faktor Pendorong & Penghambat Perubahan Sosial: Faktor pendorong yang berasal dari dalam masyarakat (internal) meliputi bertambah atau berkurangnya jumlah penduduk serta lahirnya penemuan-penemuan baru. Sebaliknya, faktor penghambatnya meliputi sikap masyarakat yang mengagungkan tradisi lama secara kaku dan berprasangka buruk terhadap hal baru.',
          'Discovery vs Invention & Akulturasi: Discovery adalah penemuan ide atau alat baru pertama kali di tahap awal penelitian/laboratorium. Apabila penemuan tersebut telah diakui masyarakat, diproduksi massal, dan diterapkan dalam kehidupan sehari-hari, tingkatannya menjadi Invention. Sementara itu, perpaduan dua unsur budaya berbeda yang menghasilkan budaya baru tanpa menghilangkan kepribadian budaya asli disebut Akulturasi.',
          'Cultural Shock vs Cultural Lag: Cultural Shock (gegar budaya) adalah kondisi kebingungan atau keguncangan batin masyarakat saat berhadapan dengan masuknya nilai budaya baru yang sangat berbeda. Cultural Lag (ketertinggalan budaya) terjadi saat perkembangan teknologi materiil melesat cepat, tetapi kesadaran aturan dan perilaku masyarakatnya tertinggal jauh (contoh: jalan tol sudah canggih, tetapi pengendara masih melanggar rambu lalu lintas).',
          'Modernisasi, Westernisasi, Globalisasi, & Kearifan Lokal: Modernisasi berorientasi pada kemajuan ilmu pengetahuan dan teknologi yang rasional tanpa meniru gaya hidup Barat secara buta (Westernisasi). Menurut sosiolog Alex Inkeles, ciri manusia modern adalah terbuka terhadap pengalaman baru dan menghargai waktu. Globalisasi di bidang ekonomi ditandai oleh munculnya perusahaan multinasional dan ekspor produk UMKM ke pasar luar negeri. Di Sidoarjo, tradisi Nyadran (sedekah laut nelayan) merupakan kearifan lokal yang harus dijaga; salah satu cara pelestarian budaya dengan mempraktikkannya secara langsung disebut metode Culture Experience.'
        ],
        formulasOrRules: [
          'Tahapan Penemuan Baru: Discovery (ditemukan pertama kali) → Invention (diakui dan dipakai secara luas oleh masyarakat).',
          'Cultural Shock = bingung menghadapi nilai baru yang berbeda | Cultural Lag = aturan/perilaku masyarakat tertinggal dari kemajuan teknologi.'
        ],
        thinkingPattern: 'Jika soal menggambarkan teknologi fisik sudah sangat canggih tetapi sikap/aturan penggunanya belum siap sehingga menimbulkan masalah, jawabannya adalah Cultural Lag. Jika dua budaya bercampur tanpa menghilangkan jati diri budaya asli, jawabannya adalah Akulturasi.',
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
        title: 'Tema 2 · Perkembangan Ekonomi Digital (Sejarah Uang, Bank/LKBB, Masyarakat Jaringan, & Literasi Finansial)',
        summary: 'Ekonomi digital adalah kegiatan ekonomi yang memanfaatkan jaringan internet, teknologi digital, dan sistem pembayaran elektronik dalam proses produksi, distribusi, hingga konsumsi. Bab ini mengulas evolusi uang dari sistem barter ke pembayaran digital, peran Bank Indonesia dan Lembaga Keuangan Bukan Bank (LKBB), etika dalam Masyarakat Jaringan (Network Society), serta pengelolaan keuangan pribadi yang bijak.',
        keyPoints: [
          'Evolusi Uang, Syarat, dan Fungsinya: Sebelum ada uang, sistem barter sering terhambat karena sulitnya menemukan dua pihak yang memiliki kecocokan kebutuhan ganda (double coincidence of wants). Agar efektif, uang memenuhi syarat Divisibility (dapat dipecah menjadi pecahan nominal kecil hingga besar tanpa mengurangi nilainya). Fungsi asli uang meliputi Alat Tukar dan Satuan Hitung (tampak pada label harga barang yang memudahkan perbandingan nilai antarbarang), sedangkan fungsi turunannya meliputi alat pembayaran sah dan penyimpan nilai.',
          'Bank Sentral dan Lembaga Keuangan Bukan Bank (LKBB): Bank Indonesia (BI) berperan sebagai Bank Sentral independen yang menjaga kestabilan nilai rupiah serta mengatur sistem pembayaran nasional seperti QRIS dan BI-FAST. Di luar bank, masyarakat dapat memanfaatkan LKBB seperti Pegadaian (layanan pinjaman uang cepat dengan jaminan emas atau barang bergerak) serta Perusahaan Asuransi (pemberian jaminan perlindungan risiko sakit atau kecelakaan melalui pembayaran premi bulanan).',
          'Masyarakat Jaringan (Network Society) & Prinsip REP: Menurut sosiolog Manuel Castells, masyarakat modern adalah Masyarakat Jaringan karena pola interaksi sosialnya terhubung jaringan digital lintas ruang waktu dan meninggalkan rekam jejak permanen. Dalam kewarganegaraan digital dikenal prinsip REP: Educate (memeriksa kebenaran berita/hoaks sebelum menyebarkan) dan Protect (melindungi kerahasiaan data pribadi seperti NIK, kata sandi, dan kode OTP).',
          'E-Commerce, Fintech, & Literasi Finansial Pelajar: Penjualan produk UMKM melalui lokapasar (marketplace) tergolong kegiatan E-Commerce, sedangkan pembayaran non-tunai berbasis aplikasi seperti QRIS dan dompet digital termasuk Financial Technology (Fintech). Kemudahan promo daring menuntut pelajar waspada terhadap gaya hidup konsumtif (impulsive buying) dan FOMO. Dalam mengelola uang saku, dahulukan pemenuhan kebutuhan pokok sebelum keinginan pribadi.'
        ],
        formulasOrRules: [
          'Pedoman Anggaran Keuangan 50-30-20: 50% untuk Kebutuhan Pokok, 30% untuk Keinginan/Hiburan, dan 20% dialokasikan untuk Tabungan, Dana Darurat, atau Investasi masa depan.',
          'Prinsip 2L dari OJK: Sebelum memilih produk investasi atau pinjaman daring, pastikan bersifat LEGAL (berizin resmi dan diawasi OJK) serta LOGIS (keuntungan/imbal hasil yang dijanjikan masuk akal).'
        ],
        thinkingPattern: 'Petunjuk cepat Tema 2: memeriksa fakta berita agar bebas hoaks = Educate; menjaga rahasia NIK dan kode OTP = Protect; pinjaman dengan jaminan barang emas = Pegadaian; bayar premi perlindungan sakit/kecelakaan = Asuransi; alokasi anggaran 20% = Tabungan/Investasi.',
        sources: [
          {
            title: 'Ruangguru — Literasi Finansial: Pengertian, Manfaat, & Penerapan',
            url: 'https://www.ruangguru.com/blog/literasi-finansial'
          },
          {
            title: 'OJK Sikapi Uangmu — Edukasi Keuangan & Waspada Investasi 2L',
            url: 'https://sikapiuangmu.ojk.go.id'
          },
          {
            title: 'Bank Indonesia — Edukasi Sistem Pembayaran & QRIS',
            url: 'https://www.bi.go.id'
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
    description: 'Bab 1 Semangat Mencari Ilmu & Waqaf, Bab 2 Iman Hari Akhir, Bab 3 Adab Pergaulan, Bab 4 Penyembelihan, Akikah & Kurban',
    materiTitle: 'Materi Inti Wajib Paham: PAI & Budi Pekerti Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa PAI dan Budi Pekerti SMP/MTs Kelas IX — Kemendikbudristek & Kemenag',
      url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-smpmts-kelas-ix'
    },
    materiSections: [
      {
        title: 'Bab 1 · Al-Qur\'an Menginspirasi: Meraih Kesuksesan dengan Semangat Mencari Ilmu',
        summary: 'Islam memuliakan kedudukan orang yang beriman dan berilmu pengetahuan. Bab ini membahas dalil keutamaan ilmu dalam Al-Qur\'an dan hadis, hukum menuntut ilmu, keteladanan cendekiawan muslim pada masa Daulah Abbasiyah, serta pemahaman hukum bacaan tanda waqaf dalam ilmu tajwid.',
        keyPoints: [
          'Dalil Al-Qur\'an tentang Keutamaan Ilmu: Dalam Q.S. Al-Mujadilah [58] ayat 11, Allah Swt. menegaskan akan mengangkat derajat orang-orang yang beriman dan orang-orang yang diberi ilmu pengetahuan beberapa derajat. Sementara itu, dalam Q.S. Az-Zumar [39] ayat 9 dijelaskan bahwa orang berakal sehat yang mau berpikir dan mengambil pelajaran disebut Ulul Albab.',
          'Hukum & Adab Menuntut Ilmu: Berdasarkan hadis riwayat Ibnu Abdil Barri, menuntut ilmu hukumnya Fardu Ain (wajib bagi setiap individu muslim laki-laki maupun muslimah). Agar ilmu membawa keberkahan, penuntut ilmu wajib bersikap tawadu\' (rendah hati), menghormati guru, bersungguh-sungguh belajar, dan mengamalkan ilmunya untuk kemaslahatan sesama.',
          'Cendekiawan Muslim Daulah Abbasiyah: Pada masa keemasan Islam di Baghdad berdiri pusat penerjemahan dan riset "Baitul Hikmah". Salah satu ilmuwan besarnya adalah Al-Khawarizmi yang dijuluki Bapak Aljabar melalui karya terkenalnya kitab Al-Jabr wal Muqabalah.'
        ],
        formulasOrRules: [
          'Tanda Waqaf Lazim (مـ): Pembaca WAJIB berhenti sejenak pada tanda mim kecil ini agar makna ayat tidak berubah.',
          'Tanda Waqaf Al-Waslu Aula (صلى): Pembaca LEBIH UTAMA menyambung atau meneruskan bacaan ayat.',
          'Tanda Waqaf Al-Waqfu Aula (قلى): Pembaca LEBIH UTAMA berhenti sejenak mengambil napas lalu melanjutkan bacaan.',
          'Tanda Waqaf Jaiz (ج): Pembaca boleh memilih berhenti atau boleh pula langsung menyambung bacaan.'
        ],
        thinkingPattern: 'Agar tanda waqaf tidak tertukar saat membaca atau menjawab soal tajwid: ingat huruf Mim (مـ) singkatan dari Lazim artinya wajib berhenti; tanda Shad-Lam-Ya (صلى) berarti "washal" sehingga lebih utama lanjut; tanda Qaf-Lam-Ya (قلى) berarti "waqaf" sehingga lebih utama berhenti.',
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
        title: 'Bab 2 · Meyakini Hari Akhir & Menggapai Ketenangan Hati',
        summary: 'Beriman kepada Hari Akhir merupakan Rukun Iman yang kelima, yaitu meyakini dengan sepenuh hati bahwa alam semesta beserta isinya suatu saat akan hancur binasa dan dilanjutkan dengan kehidupan akhirat yang kekal sebagai tempat pertanggungjawaban amal manusia.',
        keyPoints: [
          'Perbedaan Kiamat Sugra dan Kiamat Kubra: Kiamat Sugra (kiamat kecil) adalah peristiwa berakhirnya kehidupan sebagian makhluk, seperti wafatnya seseorang, gempa bumi, banjir bandang, atau tsunami. Kiamat Kubra (kiamat besar) adalah kehancuran total seluruh alam semesta secara serentak setelah Malaikat Israfil meniup sangkakala, seperti digambarkan dalam Q.S. Al-Qari\'ah.',
          'Kapan Terjadinya Hari Kiamat? Berdasarkan Q.S. Al-A\'raf [7] ayat 187, tidak ada satu pun makhluk—termasuk nabi dan malaikat—yang mengetahui waktu pasti datangnya Kiamat Kubra selain Allah Swt. Secara ilmiah, para ahli astronomi memprediksi bahwa matahari akan kehabisan bahan bakar hidrogennya sekitar 6,5 miliar tahun lagi lalu mengembang menjadi bintang raksasa merah.',
          'Enam Tahapan Kehidupan di Akhirat Secara Berurutan: (1) Alam Barzakh (alam kubur sebagai batas pemisah dunia dan akhirat); (2) Yaumul Ba\'ats (hari dibangkitkannya seluruh manusia dari alam kubur); (3) Yaumul Mahsyar (hari dikumpulkannya seluruh umat manusia di Padang Mahsyar yang sangat luas); (4) Yaumul Hisab (hari perhitungan detail seluruh amal perbuatan); (5) Yaumul Mizan (hari penimbangan amal kebaikan dan keburukan dengan neraca keadilan); dan (6) Yaumul Jaza\' (hari pembalasan surga bagi yang bertakwa atau neraka bagi yang durhaka).'
        ],
        formulasOrRules: [
          'Urutan 6 Tahapan Alam Akhirat Wajib Hafal: Alam Barzakh → Yaumul Ba\'ats → Yaumul Mahsyar → Yaumul Hisab → Yaumul Mizan → Yaumul Jaza\'.'
        ],
        thinkingPattern: 'Ingat arti masing-masing istilah Arabnya agar urutannya mudah ditebak: Barzakh = kubur/penyekat; Ba\'ats = bangkit; Mahsyar = berkumpul; Hisab = dihitung; Mizan = ditimbang; Jaza\' = dibalas.',
        sources: [
          {
            title: 'Qur\'an Kemenag RI — Q.S. Al-A\'raf: 187 & Al-Qari\'ah',
            url: 'https://quran.kemenag.go.id'
          },
          {
            title: 'Buku Siswa PAI & Budi Pekerti Kelas IX — SIBI Kemendikdasmen',
            url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-smpmts-kelas-ix'
          }
        ]
      },
      {
        title: 'Bab 3 · Menumbuhkan Sikap Peduli & Adab Pergaulan Islami',
        summary: 'Sebagai makhluk sosial, pelajar muslim wajib menerapkan akhlakul karimah dalam berinteraksi dengan sesama manusia, baik di kehidupan sehari-hari maupun di media sosial, sesuai batasan syariat Islam agar tercipta kehidupan yang rukun dan harmonis.',
        keyPoints: [
          'Etika Bermedia Sosial & Prinsip Tabayyun: Berdasarkan perintah Q.S. Al-Hujurat [49] ayat 6, apabila menerima berita atau pesan berantai yang belum jelas kebenarannya, seorang muslim wajib melakukan tabayyun (menyelidiki dan memverifikasi kebenaran sumber berita terlebih dahulu) sebelum memercayai atau menyebarkannya agar tidak menimbulkan fitnah.',
          'Adab Bergaul dengan Teman Sebaya: Menjaga kerahasiaan pribadi teman, menghargai privasi, saling menasihati dengan cara santun, tolong-menolong dalam kebaikan, serta menjauhi ejekan atau perundungan.',
          'Adab terhadap Orang Tua & Guru: Bertutur kata dengan lembut dan sopan, mendengarkan nasihat dengan penuh hormat, mematuhi perintah baik mereka, serta senantiasa mendoakan kebaikan bagi keduanya.',
          'Adab terhadap Anak yang Lebih Muda: Menunjukkan kasih sayang, membimbing dengan sabar, serta memberi teladan perilaku terpuji tanpa bersikap kasar atau merendahkan.',
          'Adab Pergaulan dengan Lawan Jenis: Menjaga pandangan mata (gadhul bashar), menutup aurat dengan rapi, berkata wajar seperlunya, serta dilarang keras melakukan khalwat (berdua-duaan antara laki-laki dan perempuan yang bukan mahram di tempat sunyi) demi menjaga kehormatan diri.'
        ],
        formulasOrRules: [
          'Prinsip Tabayyun (Q.S. Al-Hujurat: 6) = Cek, teliti, dan pastikan keabsahan sumber informasi sebelum menyebarluaskannya.',
          'Larangan Berkhalwat = Berdua-duaan antara pria dan wanita bukan mahram di tempat sepi yang dapat membuka peluang maksiat dan fitnah.'
        ],
        thinkingPattern: 'Jika soal membahas sikap hati-hati memeriksa berita mengejutkan di grup WhatsApp atau media sosial, istilah Islamnya adalah Tabayyun. Jika soal membahas larangan berdua-duaan dengan lawan jenis di tempat sepi, istilahnya adalah Khalwat.',
        sources: [
          {
            title: 'Qur\'an Kemenag RI — Q.S. Al-Hujurat [49]: 6 (Perintah Tabayyun)',
            url: 'https://quran.kemenag.go.id'
          }
        ]
      },
      {
        title: 'Bab 4 · Penyembelihan Hewan, Ibadah Akikah, & Kurban',
        summary: 'Memahami ketentuan syariat Islam dalam penyembelihan hewan agar dagingnya halal dan thayyib dikonsumsi, serta memahami tata cara, jumlah hewan, waktu pelaksanaan, dan hikmah sosial dari ibadah akikah maupun ibadah kurban.',
        keyPoints: [
          'Ketentuan Penyembelihan Hewan Secara Syar\'i: Penyembelih harus beragama Islam, berakal sehat, dan membaca basmalah. Alat sembelih wajib tajam serta DILARANG terbuat dari tulang, kuku, dan gigi agar tidak menyiksa hewan. Penyembelihan wajib memutus tiga saluran di leher hewan secara cepat: saluran pernapasan (tenggorokan/hulqum), saluran makanan (kerongkongan/mari\'), serta dua urat nadi leher (wadajain). Disunahkan menghadapkan hewan ke arah kiblat sambil membaca basmalah, salawat, dan takbir.',
          'Ibadah Akikah: Penyembelihan kambing atau domba sebagai bentuk rasa syukur kepada Allah Swt. atas kelahiran bayi. Waktu paling utama (afdhal) pelaksanaannya adalah pada hari ke-7 setelah kelahiran (atau ke-14/ke-21). Ketentuan jumlah hewannya: untuk anak laki-laki sebanyak 2 ekor kambing dan anak perempuan sebanyak 1 ekor kambing (sehingga jika lahir kembar 1 putra dan 1 putri berjumlah 3 ekor). Daging akikah disunahkan dimasak terlebih dahulu lalu dibagikan dalam keadaan MATANG.',
          'Ibadah Kurban (Q.S. Al-Kautsar: 1–3): Penyembelihan hewan ternak sehat dan cukup umur (kambing, domba, sapi, atau kerbau) untuk mendekatkan diri kepada Allah serta meneladani ketaatan Nabi Ibrahim a.s. dan Nabi Ismail a.s. Dilaksanakan setelah salat Iduladha pada tanggal 10 Zulhijah hingga akhir hari Tasyrik (11, 12, dan 13 Zulhijah). Satu ekor kambing untuk 1 orang, sedangkan satu ekor sapi atau kerbau boleh untuk patungan maksimal 7 orang. Daging kurban dibagikan kepada fakir miskin dalam keadaan MENTAH.'
        ],
        formulasOrRules: [
          'Akikah: Waktu utama hari ke-7 kelahiran | Anak laki-laki = 2 kambing, perempuan = 1 kambing | Daging dibagikan MATANG.',
          'Kurban: Waktu 10–13 Zulhijah | 1 Sapi maksimal patungan 7 orang | Daging dibagikan MENTAH.'
        ],
        thinkingPattern: 'Cara membedakan Akikah dan Kurban paling cepat: Akikah dilaksanakan hari ke-7 kelahiran dengan daging dibagikan MATANG; Kurban dilaksanakan tanggal 10–13 Zulhijah dengan daging dibagikan MENTAH. Untuk alat sembelih yang haram dipakai, hafalkan tiga benda dari tubuh makhluk hidup: tulang, kuku, dan gigi.',
        sources: [
          {
            title: 'Kompas Skola — Materi PAI Kelas 9: Penyembelihan, Akikah, & Kurban',
            url: 'https://www.kompas.com/skola/read/2026/11/03/200000669/kunci-jawaban-pai-kelas-9-halaman-110--penyembelihan-hewan-akikah-dan?page=all'
          },
          {
            title: 'Kompas Skola — Doa Menyembelih Hewan Kurban & Waktu Pelaksanaan',
            url: 'https://www.kompas.com/skola/read/2025/06/06/070000869/doa-menyembelih-hewan-qurban--lafaz-lengkap-dan-waktu-pelaksanaannya?page=all'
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
    description: 'Unit 1 Permainan Invasi, Unit 2 Permainan Net, Unit 3 Permainan Lapangan, & Unit 4 Beladiri (Pencak Silat, Taekwondo, Karate)',
    materiTitle: 'Materi Inti Wajib Paham: PJOK Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Siswa PJOK SMP/MTs Kelas IX PDF — Kemendikbudristek',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Unit 1 · Permainan Invasi (Sepak Bola, Bola Basket, & Bola Tangan)',
        summary: 'Permainan invasi adalah olahraga beregu yang bertujuan menginvasi atau menyerang memasuki daerah pertahanan lawan guna mencetak gol atau angka sebanyak mungkin, sambil mempertahankan daerah sendiri dari serangan lawan.',
        keyPoints: [
          'Sepak Bola (Peraturan Resmi IFAB/FIFA): Untuk memberikan umpan datar jarak pendek hingga menengah dengan tingkat akurasi paling tinggi, pemain menggunakan kaki bagian dalam. Sementara itu, tendangan jarak jauh melambung menggunakan punggung kaki. Saat melakukan lemparan ke dalam (throw-in) setelah bola keluar garis samping, posisi yang sah mewajibkan kedua telapak kaki tetap menapak tanah di belakang atau tepat di garis dan bola dilempar dengan kedua tangan dari belakang melintasi atas kepala.',
          'Bola Basket: Gerakan memutar badan ke segala arah dengan bertumpu pada satu kaki sebagai poros (pivot foot) sambil melindungi bola dari rebutan lawan tanpa melanggar aturan langkah disebut Pivot. Sedangkan teknik tembakan jarak dekat yang diawali dua langkah lebar berirama lalu melompat tinggi menuju ring disebut Lay-up Shoot.',
          'Bola Tangan (Handball): Dalam aturan permainan bola tangan, pemain yang sedang memegang bola tanpa memantulkannya ke lantai hanya diperbolehkan melangkah paling banyak sebanyak 3 langkah sebelum wajib mengoper, mendribel, atau menembak ke arah gawang.'
        ],
        formulasOrRules: [
          'Aturan Bola Tangan = Maksimal 3 langkah saat memegang bola.',
          'Aturan Throw-in Sepak Bola = Kedua kaki wajib tetap menapak tanah + bola dilempar dengan dua tangan dari atas kepala.'
        ],
        thinkingPattern: 'Ciri utama permainan invasi adalah masuk menyerang zona lawan ke gawang atau ring. Jika soal membahas berputar bertumpu 1 kaki di basket = Pivot; jika soal menanyakan batas langkah pegang bola di bola tangan = maksimal 3 langkah.',
        sources: [
          {
            title: 'Buku Siswa PJOK Kelas IX PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
          }
        ]
      },
      {
        title: 'Unit 2 · Permainan Net (Bola Voli, Bulu Tangkis, & Tenis Meja)',
        summary: 'Permainan net adalah cabang olahraga yang mempertandingkan dua pihak yang dipisahkan oleh sebuah jaring (net) di tengah lapangan tanpa adanya kontak fisik langsung. Poin diraih dengan memukul atau mengarahkan bola atau kok melewati atas net agar jatuh di area permainan lawan.',
        keyPoints: [
          'Bola Voli: Teknik serangan paling mematikan di depan net adalah Smash (spike), yang memiliki empat urutan gerak beruntun: (1) Awalan langkah kaki, (2) Tolakan melompat kuat dengan kedua kaki, (3) Pukulan keras saat tubuh melayang di udara, dan (4) Mendarat lentur mengeper dengan kedua kaki agar terhindar dari cedera lutut. Sedangkan teknik bertahan melompat tegak lurus menjulurkan tangan di depan net untuk membendung smash lawan disebut Blocking.',
          'Bulu Tangkis (Badminton): Pegangan raket dasar yang menyerupai posisi orang berjabat tangan dengan ibu jari dan telunjuk membentuk huruf "V" disebut Forehand Grip. Jenis pukulan yang melambungkan kok tinggi dan jatuh jauh di dekat garis belakang lapangan lawan disebut pukulan Lob.',
          'Tenis Meja (Regulasi Internasional ITTF): Saat melakukan servis yang sah, pemain wajib meletakkan bola di telapak tangan terbuka yang diam lalu melambungkannya secara vertikal ke atas minimal setinggi 16 cm sebelum dipukul dengan bet. Sedangkan pukulan bertahan dengan gerakan mengiris bola dari atas ke bawah agar bola memantul dengan putaran balik (backspin) disebut pukulan Chop.'
        ],
        formulasOrRules: [
          'Urutan 4 Fase Smash Bola Voli = Awalan → Tolakan → Pukulan saat Melayang → Mendarat.',
          'Standar Servis Tenis Meja ITTF = Bola dilambungkan vertikal minimal 16 cm dari telapak tangan terbuka.'
        ],
        thinkingPattern: 'Perhatikan urutan gerak smash voli jangan terbalik: Awalan dulu, lalu Tolakan, lalu Pukulan di udara, terakhir Mendarat. Untuk tenis meja, ingat angka standar lambungan servis adalah 16 cm dengan pukulan iris backspin disebut Chop.',
        sources: [
          {
            title: 'Buku Siswa PJOK Kelas IX Unit Net — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
          }
        ]
      },
      {
        title: 'Unit 3 · Permainan Lapangan (Bola Bakar, Bola Kasti, & Rounders)',
        summary: 'Permainan lapangan (striking and fielding games) adalah kelompok olahraga beregu yang menggunakan pemukul dan bola kecil. Keterampilan geraknya meliputi memukul bola, berlari cepat melewati pos atau base untuk mencetak skor, melempar jauh, dan menangkap bola untuk mematikan regu pemukul.',
        keyPoints: [
          'Bola Bakar (Slagball): Regu pemukul akan memperoleh nilai tertinggi sebanyak 2 poin sekaligus (home run) apabila pemukul mampu memukul bola dengan baik lalu berlari mengelilingi seluruh tiang hinggap dan kembali ke ruang bebas tanpa mati dalam satu kesempatan.',
          'Bola Kasti: Cara yang sah bagi regu penjaga untuk mematikan pelari lawan adalah dengan melemparkan bola agar mengenai bagian tubuh pelari (terutama dari pinggang ke bawah) sebelum pelari berhasil mencapai tiang pertolongan atau ruang bebas.',
          'Rounders: Satu babak lengkap di mana kedua regu masing-masing telah bergantian satu kali menjadi regu pemukul dan satu kali menjadi regu penjaga disebut 1 Inning. Selain itu, cara mematikan pelari dengan menyentuhkan bola yang sedang dipegang oleh penjaga langsung ke tubuh pelari sebelum menginjak base disebut Mengetik (mengetik/membakar base).'
        ],
        formulasOrRules: [
          'Home Run Bola Bakar = Lari mengelilingi seluruh tiang langsung pulang memperoleh 2 Poin.',
          'Satu Babak Pergantian Penuh di Rounders = 1 Inning.'
        ],
        thinkingPattern: 'Ciri permainan lapangan adalah memukul lalu lari ke tiang atau base. Ingat istilah khasnya: satu giliran penuh tim pemukul dan penjaga di Rounders = 1 Inning; menyentuhkan bola ke pelari sebelum base = Mengetik.',
        sources: [
          {
            title: 'Buku Siswa PJOK Kelas IX Unit Lapangan — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
          }
        ]
      },
      {
        title: 'Unit 4 · Seni Beladiri (Pencak Silat, Taekwondo, & Karate)',
        summary: 'Pembelajaran seni beladiri pada jenjang SMP Kelas IX melatih kelenturan tubuh, kebugaran jasmani, pengendalian diri, dan sportivitas melalui pengenalan teknik dasar serangan, tangkisan, hindaran, serta induk organisasi resmi dari Pencak Silat, Taekwondo, dan Karate.',
        keyPoints: [
          'Pencak Silat (Warisan Nusantara — Induk Nasional: IPSI): Merupakan seni beladiri asli Indonesia yang bernaung di bawah Ikatan Pencak Silat Indonesia (IPSI). Teknik menghindar dari serangan lawan tanpa adanya kontak fisik maupun benturan tangkisan disebut Elakan. Sementara serangan kaki dengan lintasan melengkung dari samping menggunakan punggung kaki disebut Tendangan Sabit.',
          'Taekwondo (Korea — Induk Nasional: PBTI): Beladiri asal Korea ("Tae" berarti kaki/menendang, "Kwon" berarti tangan/memukul, "Do" berarti seni/jalan hidup) yang bernaung di bawah Pengurus Besar Taekwondo Indonesia (PBTI). Gerakan tendangan lurus ke arah depan disebut Ap Chagi, sedangkan tangkisan ke arah bawah untuk melindungi area paha dan perut bagian bawah disebut Arae Makki.',
          'Karate (Okinawa, Jepang — Induk Nasional: FORKI): Secara harfiah berarti "Tangan Kosong" dan di Indonesia dinaungi oleh Federasi Olahraga Karate-Do Indonesia (FORKI). Pertandingan resminya terdiri atas nomor Kata (peragaan rangkaian jurus baku) dan Kumite (pertarungan berhadapan). Pukulan lurus ke depan sambil melangkahkan kaki dan lengan secara searah disebut Oi Tsuki, sedangkan tendangan lurus ke depan menggunakan pangkal jari kaki (koshi) disebut Mae Geri.'
        ],
        formulasOrRules: [
          'Induk Organisasi Nasional: IPSI = Pencak Silat | PBTI = Taekwondo | FORKI = Karate.',
          'Tendangan Depan Lurus: Taekwondo = Ap Chagi | Karate = Mae Geri.'
        ],
        thinkingPattern: 'Cara mudah agar tidak tertukar antara istilah Korea (Taekwondo) dan Jepang (Karate): istilah yang berakhiran "Chagi" (tendangan) atau "Makki" (tangkisan) milik Taekwondo (Korea). Sedangkan istilah "Geri" (tendangan), "Tsuki" (pukulan), "Kata", dan "Kumite" milik Karate (Jepang).',
        sources: [
          {
            title: 'Kompas Skola — Pencak Silat: Arti, Sejarah, dan Teknik Dasar',
            url: 'https://www.kompas.com/skola/read/2020/03/06/080000569/pencak-silat-arti-sejarahnya-dan-teknik-dasar?page=all'
          },
          {
            title: 'Buku PJOK Kelas IX Unit Beladiri PDF — Kemendikbudristek',
            url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/PJOK_BS_KLS_IX.pdf'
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
    description: 'Unit 1 Kerajinan Tekstil Bahan Alam & Kearifan Lokal, Unit 2 Kerajinan Tekstil Bahan Buatan (Sintetis) & Kewirausahaan',
    materiTitle: 'Materi Inti Wajib Paham: Prakarya Kerajinan Kelas IX (Kurikulum Merdeka)',
    textbookReference: {
      title: 'Buku Panduan Prakarya: Kerajinan SMP/MTs Kelas IX PDF — Kemendikbudristek',
      url: 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Prakarya_Kerajinan_BG_KLS_IX.pdf'
    },
    materiSections: [
      {
        title: 'Unit 1 · Kerajinan Tekstil Bahan Alam & Kearifan Lokal Daerah',
        summary: 'Tekstil adalah bahan fleksibel yang dibuat dari hasil tenunan, rajutan, atau kempaan benang hasil pemintalan serat alam maupun buatan. Unit 1 membahas pengelompokan serat alam dari tumbuhan dan hewan, perbedaan desain struktur (structural design) dan desain permukaan (surface design), teknik penguncian warna alami (mordanting), hingga kerajinan batik khas daerah Sidoarjo.',
        keyPoints: [
          'Klasifikasi Serat Alam Tekstil: Serat alam tumbuhan umumnya tersusun dari senyawa selulosa—contohnya kapas (katun), rami, enceng gondok, dan pelepah pisang. Serat tumbuhan seperti pelepah pisang wajib dijemur hingga kadar airnya sangat rendah untuk mencegah tumbuhnya jamur dan pembusukan. Sedangkan serat alam hewan tersusun dari protein—contohnya wol dari bulu domba serta sutra halus yang dihasilkan dari kepompong ulat sutra (Bombyx mori).',
          'Surface Design vs Structural Design: Surface Design (desain permukaan) adalah teknik menghias permukaan kain yang sudah jadi tanpa mengubah struktur anyaman kainnya, contohnya membatik tulis, menyulam, sablon, dan ecoprint. Sebaliknya, Structural Design (desain struktur) adalah teknik mengolah serat atau benang dari awal hingga terbentuk lembaran kain atau produk utuh, misalnya menenun menggunakan Alat Tenun Bukan Mesin (ATBM), merajut, dan membuat simpul makrame.',
          'Prinsip Perancangan & Potensi Lokal Sidoarjo: Perancangan produk kerajinan yang mengutamakan kenyamanan, keamanan, dan kesesuaian ukuran bagi pemakainya menerapkan Prinsip Ergonomis. Dokumentasi awal berisi sketsa motif dan contoh sampel bahan disebut Jurnal Visual. Di Kabupaten Sidoarjo, sentra kerajinan batik tulis bersejarah yang terkenal dengan motif beras wutah, burung merak, serta tebu-bandeng terletak di Kampung Batik Jetis.',
          'Teknik Pewarnaan Alami & Penguncian Warna (Mordanting): Dalam pewarnaan kain memakai ekstrak tanaman (seperti kunyit, daun indigofera, dan kayu secang), kain perlu dicelupkan ke dalam larutan bahan pengunci warna (fiksasi/mordan) agar warnanya menyerap kuat dan tidak mudah luntur.'
        ],
        formulasOrRules: [
          'Efek Bahan Fiksasi Warna Alam: Larutan TAWAS (aluminium sulfat) mengunci warna menjadi lebih CERAH/TERANG; Kapur Sirih memberi warna sedang; sedangkan larutan TUNJUNG (ferro sulfat) mengunci warna menjadi lebih GELAP/TUA/PEKAT.',
          '4 Tahapan Pembuatan Karya Kerajinan Tekstil: (1) Perencanaan → (2) Pelaksanaan → (3) Penyelesaian Akhir / Finishing (merapikan sisa benang dan kontrol kualitas) → (4) Penyajian / Kemasan dan Display Pameran.'
        ],
        thinkingPattern: 'Cara mudah membedakan Surface Design dan Structural Design: jika bahannya berupa kain lembaran yang sudah jadi lalu tinggal dihias (seperti dibatik, disablon, atau disulam), itu Surface Design. Jika bahannya dimulai dari serat atau benang mentah yang disilang/dirajut/disimpul (seperti menenun dengan ATBM, merajut, atau makrame), itu Structural Design.',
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
        title: 'Unit 2 · Kerajinan Tekstil Bahan Buatan (Sintetis) & Kewirausahaan',
        summary: 'Serat sintetis dibuat oleh manusia melalui proses polimerisasi bahan kimia (minyak bumi atau batu bara) maupun regenerasi selulosa kayu. Unit 2 mengulas sifat unggul dan tantangan lingkungan serat buatan, pemanfaatan limbah botol plastik PET menjadi serat tekstil, ragam teknik kerajinan modern (sublimasi, quilting, patchwork, makrame), serta penyusunan Rancangan Anggaran Biaya (RAB).',
        keyPoints: [
          'Jenis & Sifat Serat Buatan (Sintetis & Semisintetis): Serat poliester, nilon, dan akrilik bersifat sangat kuat, tidak mudah kusut, dan cepat kering, tetapi mudah meleleh apabila disetrika dengan suhu terlalu panas serta bersifat non-biodegradable (sangat sulit terurai alami di tanah). Adapun Spandeks (lycra) sangat elastis untuk baju olahraga dan pakaian renang. Sementara Rayon (viskosa) tergolong serat semisintetis karena berasal dari selulosa bubur kayu yang diolah kimiawi, sehingga terasa lembut, dingin, dan mampu menyerap keringat.',
          'Inovasi Daur Ulang Ramah Lingkungan (rPET): Untuk mengurangi timbunan sampah plastik, industri tekstil modern mendaur ulang botol plastik minuman bekas berbahan PET (Polyethylene Terephthalate) menjadi serat poliester daur ulang (recycled polyester) untuk bahan tas atau jaket.',
          'Ragam Teknik Kerajinan Tekstil Modern: (1) Sablon Sublimasi Digital mencetak gambar ke kain poliester memakai tinta khusus dan mesin pemanas (heat press); (2) Quilting menyatukan dua lapis kain yang diisi lembaran dakron di tengahnya lalu dijahit tindas hingga bertekstur timbul dan empuk; (3) Patchwork dan Aplikasi memanfaatkan potongan sisa kain perca yang disambung atau ditempel menjadi sarung bantal hias maupun selimut; (4) Makrame membuat tas atau hiasan dinding dengan menyimpul tali nilon/kur secara berulang tanpa jarum; sedangkan (5) Bros dan gantungan kunci dari kain flanel (felt sintetis) berfungsi sebagai benda hias pelengkap penampilan.',
          'Kemasan, Display Pameran, dan Rancangan Anggaran Biaya (RAB): Kemasan berbahan karton kraft atau tas kain blacu berfungsi melindungi produk sekaligus menambah daya tarik jual. Penataan karya yang estetis di ruang pameran kelas disebut Display. Dalam menyusun RAB produksi tas kain kanvas, komponen biaya bahan baku utamanya meliputi kain kanvas, benang jahit, dan resleting.'
        ],
        formulasOrRules: [
          'Perawatan Kain Sintetis (Nilon/Poliester): Wajib disetrika dengan suhu RENDAH agar serat plastiknya tidak meleleh.',
          'Ciri Khas Teknik: Quilting = 2 kain + dakron empuk | Patchwork = menyambung kain perca | Makrame = seni menyimpul tali | Sublimasi = tinta dipress panas pada poliester.'
        ],
        thinkingPattern: 'Kenali kata kunci tiap teknik: ada isian dakron empuk dan jahit tindas = Quilting; memanfaatkan sisa potongan kain perca = Patchwork; menyimpul tali tanpa jarum = Makrame; cetak gambar pakai mesin heat press pada kain poliester = Sablon Sublimasi.',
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
  }
};

// 240 Total Questions (30 per subject)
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
    "topic": "Teks Prosedur, Kata Serapan, & Esai",
    "difficulty": "Mudah",
    "text": "Perhatikan kalimat dalam teks prosedur berikut: \"Catatlah judul setiap buku yang disumbangkan warga dengan rapi ke dalam buku induk inventaris!\" Unsur kebahasaan yang tampak pada kalimat tersebut adalah ....",
    "options": {
      "A": "Kalimat deklaratif dan keterangan tempat",
      "B": "Kalimat imperatif dan keterangan cara",
      "C": "Kalimat interogatif dan keterangan waktu",
      "D": "Kalimat majemuk dan keterangan sebab"
    },
    "correctAnswer": "B",
    "explanation": "\"Catatlah\" adalah kalimat imperatif, sedangkan \"dengan rapi\" adalah keterangan cara."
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
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "HOTS",
    "text": "Warga mengirimkan tulisan singkat ke rubrik surat pembaca surat kabar daring untuk memberikan saran perbaikan layanan jaringan internet publik dengan bahasa baku, santun, dan mencantumkan nama pengirim. Ciri utama surat pembaca yang baik adalah ....",
    "options": {
      "A": "Panjang bertele-tele tanpa identitas pengirim",
      "B": "Lugas, santun, dan beridentitas jelas",
      "C": "Menggunakan bahasa gaul dan emosi",
      "D": "Berisi iklan jual beli barang"
    },
    "correctAnswer": "B",
    "explanation": "Surat pembaca harus ditulis dengan bahasa baku, lugas, santun, serta mencantumkan identitas pengirim yang jelas."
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
    "bab": "Bab 3 · Komunikasi Ujung Jari",
    "topic": "Teks Rekon, Fakta-Opini, & Netiket",
    "difficulty": "HOTS",
    "text": "Dalam teks rekon, bagian akhir yang memuat kesan pribadi, rangkuman nilai, atau komentar penulis setelah seluruh rangkaian peristiwa selesai diceritakan disebut reorientasi yang sifatnya ....",
    "options": {
      "A": "Memuat alamat lengkap kantor redaksi",
      "B": "Wajib ada sebelum bagian orientasi",
      "C": "Berisi daftar alat dan bahan",
      "D": "Opsional atau boleh tidak dicantumkan"
    },
    "correctAnswer": "D",
    "explanation": "Bagian reorientasi (komentar/kesan penutup) dalam teks rekon bersifat opsional."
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
    "topic": "Narrative Text & Simple Past",
    "difficulty": "Sedang",
    "text": "Which group of words consists entirely of saying and thinking verbs commonly used in narrative texts?",
    "options": {
      "A": "Beautiful, wise, greedy, brave, and cruel",
      "B": "Walked, jumped, ran, climbed, and swam",
      "C": "Said, told, asked, thought, and promised",
      "D": "Yesterday, suddenly, finally, meanwhile, and there"
    },
    "correctAnswer": "C",
    "explanation": "Said, told, asked, thought, dan promised merupakan saying and thinking verbs."
  },
  {
    "id": 38,
    "subjectId": "english",
    "bab": "Chapter 1 · Exploring Fauna & Legends",
    "topic": "Narrative Text & Simple Past",
    "difficulty": "HOTS",
    "text": "During a literature discussion about Ken Arok, Rina asks: \"What is your opinion of Mpu Gandring's decision to make the keris?\" Budi replies: \"From my point of view, he tried to keep his promise even though he knew the danger.\" What is Budi doing?",
    "options": {
      "A": "Giving a command to close book",
      "B": "Asking for help to finish homework",
      "C": "Expressing strong disagreement with his friend",
      "D": "Giving his personal opinion about character"
    },
    "correctAnswer": "D",
    "explanation": "Frasa \"From my point of view...\" digunakan untuk menyampaikan pendapat (giving opinion)."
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
    "topic": "Narrative Text & Simple Past",
    "difficulty": "HOTS",
    "text": "When a classmate says, \"I believe the villain in the story acted fairly,\" and you politely disagree, which expression is most appropriate to use?",
    "options": {
      "A": "That's a really great point indeed",
      "B": "I'm afraid I have to disagree",
      "C": "I totally agree with your statement",
      "D": "You are completely right about that"
    },
    "correctAnswer": "B",
    "explanation": "\"I'm afraid I have to disagree\" adalah ungkapan ketidaksetujuan secara sopan."
  },
  {
    "id": 41,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Sedang",
    "text": "Dika asks: \"Do you think the prince will return to the kingdom?\" Tari answers: \"It's hard to say. Maybe he will, but I'm still uncertain.\" Tari's response expresses ....",
    "options": {
      "A": "Clear instruction on how to read",
      "B": "Strong agreement with Dika's prediction today",
      "C": "Doubt or uncertainty about the situation",
      "D": "Anger toward the prince in story"
    },
    "correctAnswer": "C",
    "explanation": "\"It's hard to say. Maybe...\" menyatakan keraguan (doubt)."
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
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Mudah",
    "text": "Read this text: \"Lusi Island, short for Lumpur Sidoarjo Island, is an artificial island located in Tlocor, Jabon District, Sidoarjo. It was formed from mudflow sediments and has now been transformed into a lush mangrove conservation area.\" What is the social function of this text?",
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
      "A": "To persuade people to buy boats",
      "B": "To tell an amusing fictional fable",
      "C": "To explain steps of planting mangrove",
      "D": "To describe Lusi Island specifically clearly"
    },
    "correctAnswer": "D",
    "explanation": "Tujuan teks deskripsi adalah menggambarkan tempat tertentu secara spesifik (to describe Lusi Island specifically)."
  },
  {
    "id": 47,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "Sedang",
    "text": "In a descriptive text about Lusi Island, the paragraph that explains the lush green mangrove trees, flocks of white egrets, wooden tracking paths, and exciting boat rides belongs to ....",
    "options": {
      "A": "Description detailing parts, features, and attractions",
      "B": "Identification introducing the name and location",
      "C": "Complication describing problems with river boats",
      "D": "Resolution explaining how island was cleaned"
    },
    "correctAnswer": "A",
    "explanation": "Perincian bagian, flora/fauna, fasilitas, dan aktivitas wisata termasuk struktur Description."
  },
  {
    "id": 48,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "HOTS",
    "text": "Complete this Simple Present Tense sentence in a descriptive text: \"Lusi Island ... many local tourists on weekends, and the mangrove trees ... as a habitat for coastal birds.\"",
    "options": {
      "A": "Attract many tourists and serves habitat",
      "B": "Attracts many tourists and serve habitat",
      "C": "Attracted many tourists and served habitat",
      "D": "Attracting many tourists and serving habitat"
    },
    "correctAnswer": "B",
    "explanation": "Simple Present Tense: subjek tunggal (Lusi Island) memakai V1+s (\"attracts\"); subjek jamak (the mangrove trees) memakai V1 (\"serve\")."
  },
  {
    "id": 49,
    "subjectId": "english",
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "HOTS",
    "text": "Which sentence from a descriptive text uses relating/linking verbs and adjectives correctly to describe a tourist spot?",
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
    "bab": "Chapter 2 · Taking Trips",
    "topic": "Reported Speech & Imperatives",
    "difficulty": "HOTS",
    "text": "Look at the sentence: \"Does the boat trip from Tlocor Pier to Lusi Island take twenty minutes?\" Which short answer is grammatically correct?",
    "options": {
      "A": "Yes, it did took twenty minutes",
      "B": "Yes, it do take twenty minutes",
      "C": "Yes, it is take twenty minutes",
      "D": "Yes, it does take twenty minutes"
    },
    "correctAnswer": "D",
    "explanation": "Pertanyaan dengan auxiliary \"Does... it\" dijawab dengan \"Yes, it does\"."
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
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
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
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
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
    "bab": "Wulangan 1 · Upacara Adat Penganten Jawa",
    "topic": "Prosesi Mantu & Ubarampe Tarub",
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
    "topic": "Paugeran Macapat & Cangkriman",
    "difficulty": "Sedang",
    "text": "Tegese tembung \"guna\" ing piwulang Tri Prakara Patih Suwanda sajrone tembang Dhandhanggula Serat Tripama yaiku ....",
    "options": {
      "A": "Pinter lan mumpuni olah kaprajuritan",
      "B": "Sugih bandha donya lan emas",
      "C": "Wani maju perang nganti gugur",
      "D": "Setya marang garwa lan anak"
    },
    "correctAnswer": "A",
    "explanation": "Guna tegese pinter/mumpuni ing babagan ilmu lan kaprajuritan."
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
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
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
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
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
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
    "difficulty": "Sedang",
    "text": "Aksara tambahan sing diwenehi tanda cecak telu ing dhuwure kanggo nulis tembung serapan saka basa Arab utawa manca kaya \"zakat\", \"fitrah\", lan \"khatib\" diarani ....",
    "options": {
      "A": "Aksara swara cacahe ana lima",
      "B": "Aksara murda cacahe ana wolu",
      "C": "Aksara rekan cacahe ana lima",
      "D": "Aksara nglegena cacahe rong puluh"
    },
    "correctAnswer": "C",
    "explanation": "Aksara rekan (5 aksara) nduweni tanda cecak telu ing dhuwure kanggo tembung serapan."
  },
  {
    "id": 78,
    "subjectId": "jawa",
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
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
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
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
    "bab": "Wulangan 2 · Tembang Dhandhanggula & Tripama",
    "topic": "Paugeran Macapat & Cangkriman",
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
    "topic": "Struktur Data Tree, Graph, & Boolean",
    "difficulty": "Mudah",
    "text": "Pembelajaran Informatika pada Fase D (kelas VII, VIII, dan IX) memiliki benang merah yang berjenjang. Fokus utama pembelajaran Informatika di kelas IX dibandingkan kelas VII dan VIII adalah ....",
    "options": {
      "A": "Mengenal tombol dasar papan ketik",
      "B": "Memadukan seluruh elemen menyelesaikan masalah",
      "C": "Menghafal sejarah penemuan mesin hitung",
      "D": "Menggambar bebas menggunakan aplikasi cat"
    },
    "correctAnswer": "B",
    "explanation": "Di kelas IX, siswa memadukan/mengintegrasikan seluruh elemen Informatika untuk menyelesaikan masalah kompleks."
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
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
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
    "bab": "Bab 1 & 2 · Bangunan Informatika & Berpikir Komputasional",
    "topic": "Struktur Data Tree, Graph, & Boolean",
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
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "Sedang",
    "text": "Di laboratorium komputer sekolah, guru mengingatkan siswa agar tidak meletakkan botol air minum maupun makanan ringan di dekat papan ketik dan unit komputer. Tujuan utama praktik baik merawat sistem komputer tersebut adalah ....",
    "options": {
      "A": "Mencegah korsleting listrik dan kerusakan",
      "B": "Mempercepat kecepatan koneksi jaringan internet",
      "C": "Menambah kapasitas penyimpanan memori RAM",
      "D": "Memperbarui versi sistem operasi otomatis"
    },
    "correctAnswer": "A",
    "explanation": "Menjauhkan cairan dan makanan dari komputer mencegah korsleting listrik serta kerusakan papan ketik/komponen."
  },
  {
    "id": 108,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
    "difficulty": "HOTS",
    "text": "Setelah selesai menggunakan komputer di laboratorium, Raka langsung mencabut kabel listrik dari stopkontak tanpa melakukan prosedur Shut Down pada sistem operasi. Dampak buruk kebiasaan tersebut terhadap sistem komputer adalah ....",
    "options": {
      "A": "Memperpanjang umur baterai perangkat laptop",
      "B": "Merusak sistem operasi dan berkas",
      "C": "Membersihkan virus dari dalam harddisk",
      "D": "Meningkatkan kecepatan prosesor CPU komputer"
    },
    "correctAnswer": "B",
    "explanation": "Mematikan komputer tanpa Shut Down berisiko merusak sistem file pada sistem operasi dan perangkat penyimpanan."
  },
  {
    "id": 109,
    "subjectId": "informatics",
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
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
    "bab": "Bab 3 & 4 · Integrasi Office & Analisis Data",
    "topic": "Mail Merge, Rumus Excel, & Blog/Vlog",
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
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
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
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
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
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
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
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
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
    "bab": "Bab 5, 6, & 8 · Sistem Komputer & Keamanan Siber",
    "topic": "CPU, LAN, Phishing, & 2FA",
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
    "topic": "CPU, LAN, Phishing, & 2FA",
    "difficulty": "HOTS",
    "text": "Dalam sistem komputer, perangkat yang bertugas menerjemahkan instruksi program dan mengendalikan seluruh operasi pengolahan data sehingga sering disebut sebagai otak komputer adalah ....",
    "options": {
      "A": "Uninterruptible Power Supply atau UPS",
      "B": "Random Access Memory atau RAM",
      "C": "Solid State Drive atau SSD",
      "D": "Central Processing Unit atau CPU"
    },
    "correctAnswer": "D",
    "explanation": "CPU (Central Processing Unit) adalah pusat pemroses dan pengendali instruksi komputer."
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
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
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
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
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
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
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
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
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
    "bab": "Tema 1 · Manusia dan Perubahan",
    "topic": "Perubahan Sosial, Globalisasi, & Kearifan Lokal",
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
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Sedang",
    "text": "Dalam literasi finansial, Dika menerima uang saku bulanan dari orang tuanya. Prioritas pertama yang harus didahulukan Dika sebelum membeli barang-barang keinginan adalah memenuhi ....",
    "options": {
      "A": "Keinginan membeli aksesori gim daring",
      "B": "Kebutuhan pokok dan perlengkapan sekolah",
      "C": "Traktiran mewah bersama seluruh teman",
      "D": "Koleksi barang bermerek mahal terbaru"
    },
    "correctAnswer": "B",
    "explanation": "Kebutuhan pokok (needs) wajib diprioritaskan sebelum keinginan (wants)."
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
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
    "difficulty": "Sedang",
    "text": "Berikut ini yang termasuk wujud perilaku literasi finansial yang bijak bagi seorang pelajar SMP adalah ....",
    "options": {
      "A": "Mencatat pemasukan pengeluaran dan menabung",
      "B": "Menghabiskan seluruh uang saku seketika",
      "C": "Meminjam uang melalui aplikasi ilegal",
      "D": "Membeli barang karena ikut-ikutan tren"
    },
    "correctAnswer": "A",
    "explanation": "Mencatat arus kas (pemasukan-pengeluaran) dan rutin menabung mencerminkan literasi finansial yang baik."
  },
  {
    "id": 148,
    "subjectId": "ips",
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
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
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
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
    "bab": "Tema 2 · Perkembangan Ekonomi Digital",
    "topic": "Fungsi Uang, Bank/LKBB, & Literasi Finansial",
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
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
    "difficulty": "Mudah",
    "text": "Perbedaan cara membaca tanda waqaf \"صلى\" (Al-Waslu Aula) dengan tanda waqaf \"قلى\" (Al-Waqfu Aula) saat tilawah Al-Qur'an adalah ....",
    "options": {
      "A": "Lebih utama lanjut dan lebih berhenti",
      "B": "Wajib berhenti dan dilarang keras berhenti",
      "C": "Berhenti sejenak tanpa mengambil napas baru",
      "D": "Wajib mengulang ayat dari awal surah"
    },
    "correctAnswer": "A",
    "explanation": "Al-Waslu Aula (صلى) berarti lebih utama menyambung bacaan, sedangkan Al-Waqfu Aula (قلى) lebih utama berhenti."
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
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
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
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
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
    "bab": "Bab 1 · Meraih Kesuksesan dengan Semangat Mencari Ilmu",
    "topic": "Keutamaan Menuntut Ilmu & Tanda Waqaf",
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
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Mudah",
    "text": "Sebelum menyembelih hewan ternak, penyembelih disunahkan menghadapkan hewan ke arah kiblat pada lambung kirinya, menajamkan pisau di luar pandangan hewan, serta membaca ....",
    "options": {
      "A": "Surah al-Fatihah dan doa qunut subuh",
      "B": "Doa berbuka puasa dan doa tidur",
      "C": "Basmalah, salawat nabi, dan takbir",
      "D": "Istigfar dan doa masuk kamar mandi"
    },
    "correctAnswer": "C",
    "explanation": "Saat menyembelih disunahkan membaca Basmalah, salawat kepada Nabi, dan takbir."
  },
  {
    "id": 174,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Sedang",
    "text": "Ibadah penyembelihan hewan kambing atau domba sebagai wujud rasa syukur orang tua kepada Allah Swt. atas kelahiran seorang anak yang disertai pencukuran rambut dan pemberian nama disebut ....",
    "options": {
      "A": "Ibadah dam denda pelanggaran ihram",
      "B": "Ibadah kurban pada bulan Zulhijah",
      "C": "Ibadah fidyah pengganti puasa Ramadan",
      "D": "Ibadah akikah atas kelahiran anak"
    },
    "correctAnswer": "D",
    "explanation": "Akikah adalah penyembelihan kambing/domba sebagai rasa syukur atas kelahiran anak."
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
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "Sedang",
    "text": "Ibadah kurban (udhiyah) dilaksanakan untuk mendekatkan diri kepada Allah Swt. serta meneladani ketaatan Nabi Ibrahim a.s. dan Nabi Ismail a.s. Rentang waktu sah penyembelihan hewan kurban adalah ....",
    "options": {
      "A": "Pada hari ketujuh kelahiran seorang anak",
      "B": "Mulai tanggal satu sampai sembilan Zulhijah",
      "C": "Setelah salat Iduladha hingga hari Tasyrik",
      "D": "Sepanjang bulan suci Ramadan hingga syawal"
    },
    "correctAnswer": "C",
    "explanation": "Waktu kurban dimulai setelah salat Iduladha (10 Zulhijah) hingga terbenam matahari akhir hari Tasyrik (13 Zulhijah)."
  },
  {
    "id": 178,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "HOTS",
    "text": "Dalam ketentuan ibadah kurban, satu ekor sapi atau kerbau yang sehat, tidak cacat, dan telah berumur minimal dua tahun dapat digunakan untuk berkurban secara patungan maksimal sebanyak ....",
    "options": {
      "A": "Dua belas orang peserta kurban",
      "B": "Satu orang peserta kurban saja",
      "C": "Sepuluh orang peserta kurban sekaligus",
      "D": "Tujuh orang peserta kurban sekaligus"
    },
    "correctAnswer": "D",
    "explanation": "Satu ekor sapi/kerbau atau unta berlaku untuk patungan maksimal 7 orang."
  },
  {
    "id": 179,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "HOTS",
    "text": "Perbedaan utama dalam cara pendistribusian daging hewan akikah dengan daging hewan kurban kepada masyarakat dan fakir miskin adalah ....",
    "options": {
      "A": "Akikah dibagikan matang, kurban dibagikan mentah",
      "B": "Akikah dibagikan mentah, kurban dibagikan matang",
      "C": "Akikah khusus orang kaya, kurban keluarga",
      "D": "Akikah wajib dijual, kurban disimpan sendiri"
    },
    "correctAnswer": "A",
    "explanation": "Daging akikah sunah dibagikan dalam keadaan sudah dimasak (matang), sedangkan daging kurban dibagikan mentah."
  },
  {
    "id": 180,
    "subjectId": "pai",
    "bab": "Bab 4 · Penyembelihan Hewan, Akikah, & Kurban",
    "topic": "Syariat Sembelih, Akikah, & Kurban",
    "difficulty": "HOTS",
    "text": "Dalil Al-Qur'an yang secara tegas memerintahkan umat Islam untuk mendirikan salat dan menyembelih hewan kurban semata-mata karena Allah Swt. adalah ....",
    "options": {
      "A": "Surah Al-Mujadilah ayat sebelas tentang ilmu",
      "B": "Surah Al-Kautsar ayat satu sampai tiga",
      "C": "Surah Al-Hajj ayat tujuh tentang kiamat",
      "D": "Surah Al-Hujurat ayat tiga belas persaudaraan"
    },
    "correctAnswer": "B",
    "explanation": "Perintah salat dan berkurban terdapat dalam Q.S. Al-Kautsar [108]: 1–3."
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
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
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
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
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
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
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
    "bab": "Unit 1 · Permainan Invasi",
    "topic": "Sepak Bola, Bola Basket, & Bola Tangan",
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
    "bab": "Unit 2 & 3 · Permainan Net & Lapangan",
    "topic": "Bola Voli, Bulu Tangkis, Tenis Meja, & Kasti",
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
    "bab": "Unit 4 · Seni Beladiri",
    "topic": "Pencak Silat, Taekwondo, & Karate",
    "difficulty": "HOTS",
    "text": "Manfaat utama mempelajari variasi dan kombinasi gerak spesifik dalam berbagai cabang olahraga permainan dan beladiri bagi peserta didik kelas IX adalah ....",
    "options": {
      "A": "Menggantikan waktu belajar mata pelajaran",
      "B": "Menguasai teknik untuk menyakiti teman",
      "C": "Menghindari seluruh kegiatan kerja sama",
      "D": "Meningkatkan keterampilan gerak, kebugaran, sportivitas"
    },
    "correctAnswer": "D",
    "explanation": "Pembelajaran olahraga melatih keterampilan gerak, kebugaran jasmani, sportivitas, dan kerja sama tim."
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
    "topic": "Serat Sintetis, Quilting/Patchwork, & RAB",
    "difficulty": "HOTS",
    "text": "Dalam menyusun Rancangan Anggaran Biaya (RAB) produksi kerajinan tekstil di kelas IX, komponen biaya yang termasuk ke dalam biaya bahan baku utama pembuatan tas kain kanvas adalah ....",
    "options": {
      "A": "Biaya transportasi pengiriman paket kurir",
      "B": "Biaya sewa stan pameran sekolah",
      "C": "Biaya cetak brosur promosi daring",
      "D": "Kain kanvas, benang jahit, resleting"
    },
    "correctAnswer": "D",
    "explanation": "Kain kanvas, benang jahit, dan resleting merupakan bahan baku langsung pembuatan tas."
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
  }
];

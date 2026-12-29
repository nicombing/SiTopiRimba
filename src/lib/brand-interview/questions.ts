export type OptionKey = "A" | "B" | "C" | "D";

export interface QuestionOption {
  key: "A" | "B" | "C";
  title: string;
  description: string;
  recommended?: boolean;
}

export interface ExtraFieldDef {
  key: string;
  label: string;
  placeholder: string;
}

export interface InterviewSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export interface InterviewQuestion {
  id: string;
  number: number;
  sectionId: string;
  title: string;
  context: string;
  kind: "single" | "multi";
  options: QuestionOption[];
  manualOptionTitle: string;
  manualOptionPlaceholder: string;
  recommendedKeys: ("A" | "B" | "C")[];
  recommendationReason: string;
  extraFields?: ExtraFieldDef[];
}

export interface QuestionAnswer {
  /** For single-choice questions: "A" | "B" | "C" | "D" */
  selectedOption?: OptionKey;
  /** For multi-choice questions (e.g. Q15): list of chosen keys including optional "D" */
  selectedOptions?: OptionKey[];
  /** Manual free-text answer when Option D is selected (or custom elaboration) */
  manualText?: string;
  /** Optional structured fact fields (e.g. PT/CV name, WA number, KTH name) */
  extraFields?: Record<string, string>;
}

export type AnswersMap = Record<string, QuestionAnswer>;

export interface InterviewSubmissionPayload {
  respondentName: string;
  respondentRole?: string;
  summaryCorrection?: string;
  answers: AnswersMap;
  additionalNotes?: string;
}

export interface RecordedInterviewResponse {
  id: string;
  respondent_name: string;
  respondent_role: string | null;
  summary_correction: string | null;
  answers: AnswersMap;
  additional_notes: string | null;
  markdown_summary: string;
  created_at: string;
  source?: "supabase" | "local";
}

export const INITIAL_UNDERSTANDING = [
  {
    label: "Nama & Tagline",
    value: 'SiTopiRimba — "Dari Hutan ke Cangkir"',
  },
  {
    label: "Fokus Layanan Utama",
    value:
      "Survei, rehabilitasi, dan pendampingan kebun kopi pegunungan skala 0,5 – 2 Ha di Lembang, Cisarua, Cipanas, dan Sukajaya (Jabodetabek & Bandung).",
  },
  {
    label: "Alur Teknis (SOP)",
    value:
      "1A (Pembibitan & Persiapan Lahan: 5 tahap) dan 1B (Perawatan Kebun Sampai Panen Cherry Merah: 5 tahap), dilengkapi Portal Klien digital (/portal) dengan foto bertanggal & status tagihan.",
  },
  {
    label: "Layanan Pendukung",
    value:
      "Kelas & Modul SOP Jarak Jauh (luar area survei) serta Kemitraan Bagi Hasil Panen green bean.",
  },
  {
    label: "Tampilan Visual Saat Ini",
    value:
      "Logo siluet orang bertopi rimba; palet Hijau Hutan (#1B3B2B), Krem (#F8F6F0), Cokelat Tanah (#4A3525), Pasir (#C8B69E), & Hijau WA (#25D366); font Fraunces & Plus Jakarta Sans.",
  },
  {
    label: "Prinsip Komunikasi",
    value:
      "Bahasa Indonesia yang tenang, jujur, berbasis bukti lapangan (pembibitan & sertifikasi Kemnaker/BPVP, kolaborasi KTH), tanpa klaim panen berlebihan, dengan strategi pemasaran organik Rp 0.",
  },
] as const;

export const INTERVIEW_SECTIONS: InterviewSection[] = [
  {
    id: "sec-1",
    number: "Bagian 01",
    title: "Fondasi Identitas, Penulisan Resmi & Legalitas",
    subtitle:
      "Mengunci nama resmi, struktur legalitas, peran founder, kredensial, dan kontak aktif.",
  },
  {
    id: "sec-2",
    number: "Bagian 02",
    title: "Positioning, Arah Bisnis & Target Audiens",
    subtitle:
      "Menentukan arah 3–5 tahun ke depan, prioritas audiens, dan persepsi kelas merek.",
  },
  {
    id: "sec-3",
    number: "Bagian 03",
    title: "Kepribadian Brand, Gaya Bahasa & Batasan",
    subtitle:
      "Menyeragamkan sapaan, pemakaian istilah teknis kopi, dan garis merah komunikasi.",
  },
  {
    id: "sec-4",
    number: "Bagian 04",
    title: "Identitas Visual (Logo, Warna & Tipografi)",
    subtitle:
      "Memastikan logo, palet warna, dan jenis huruf yang akan dikunci lintas semua media.",
  },
  {
    id: "sec-5",
    number: "Bagian 05",
    title: "Fotografi, Privasi Klien & Atribut Lapangan",
    subtitle:
      "Menyepakati gaya dokumentasi nyata, etika privasi kebun klien, dan identitas fisik tim.",
  },
  {
    id: "sec-6",
    number: "Bagian 06",
    title: "Prioritas Eksekusi",
    subtitle:
      "Menentukan urutan dokumen dan pembaruan yang paling mendesak dikerjakan lebih dulu.",
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "q1",
    number: 1,
    sectionId: "sec-1",
    title: "Standar Penulisan Nama Brand",
    context:
      "Di website dan domain tertulis 'SiTopiRimba' (tanpa spasi), sedangkan di teks filosofi/profil tertulis 'Si Topi Rimba' (dengan spasi). Mana standar resmi yang ingin dipakai?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "SiTopiRimba untuk resmi, Si Topi Rimba untuk cerita",
        description:
          "Gunakan 'SiTopiRimba' (tanpa spasi) untuk logo, judul, domain, dan dokumen resmi; pakai 'Si Topi Rimba' hanya saat menyebut filosofi/julukan orang kebun dalam cerita.",
        recommended: true,
      },
      {
        key: "B",
        title: "Si Topi Rimba (dengan spasi) di semua teks & logo",
        description:
          "Gunakan spasi di seluruh teks dan logo resmi; 'sitopirimba' hanya dipakai untuk domain dan username media sosial.",
      },
      {
        key: "C",
        title: "SiTopiRimba tanpa spasi di semua tempat",
        description:
          "Konsisten memakai 'SiTopiRimba' tanpa pengecualian di seluruh tulisan maupun cerita.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis format penulisan nama brand yang Bapak/Ibu inginkan...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Menjaga keunikan merek agar mudah diingat & dicari di Google/sosmed (@sitopirimba), sambil tetap terasa natural saat bercerita dalam Bahasa Indonesia.",
  },
  {
    id: "q2",
    number: 2,
    sectionId: "sec-1",
    title: "Identitas Badan Usaha & Peran Sosok Founder",
    context:
      "Di website saat ini belum tercantum nama badan usaha legal (PT/CV), tahun berdiri, maupun apakah sosok pemilik/founder ingin ditampilkan sebagai wajah utama brand.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Badan Usaha + Founder sebagai Wajah Praktisi Utama",
        description:
          "Tampilkan nama PT/CV di footer & proposal, dan posisikan founder sebagai wajah praktisi utama di video/profil untuk membangun kepercayaan personal.",
        recommended: true,
      },
      {
        key: "B",
        title: "Murni Brand Institusi / Tim",
        description:
          "Fokus penuh pada nama SiTopiRimba dan badan usahanya tanpa menonjolkan satu nama individu secara dominan.",
      },
      {
        key: "C",
        title: "Personal Brand Murni",
        description:
          "Mengedepankan nama dan cerita pribadi founder sebagai poros utama seluruh komunikasi.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Jelaskan bagaimana Bapak/Ibu ingin menampilkan badan usaha & peran founder...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Untuk jasa pengelolaan lahan bernilai tinggi, pemilik lahan dan investor jauh lebih cepat percaya saat melihat legalitas usaha sekaligus wajah praktisi nyata.",
    extraFields: [
      {
        key: "legalEntity",
        label: "Nama Badan Usaha Resmi (PT / CV / UD)",
        placeholder: "Contoh: PT Rimba Kopi Nusantara / masih dalam proses",
      },
      {
        key: "foundingYear",
        label: "Tahun Berdiri",
        placeholder: "Contoh: 2024",
      },
      {
        key: "founderInfo",
        label: "Nama & Jabatan Founder / Praktisi Utama",
        placeholder: "Contoh: Saeful Arifin — Founder & Praktisi Lapangan",
      },
      {
        key: "basecamp",
        label: "Lokasi Basecamp / Area Operasional Utama",
        placeholder: "Contoh: Cisarua / Lembang, Jawa Barat",
      },
    ],
  },
  {
    id: "q3",
    number: 3,
    sectionId: "sec-1",
    title: "Kredensial Resmi, Sertifikasi & Mitra KTH yang Boleh Dipublikasikan",
    context:
      "Website menyebut pelatihan resmi pertanian/kopi (Kemnaker/BPVP) dan kolaborasi bersama Kelompok Tani Hutan (KTH). Bagaimana cara penyebutan yang paling akurat dan aman secara etika/hukum?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Tulis nama sertifikasi resmi persis dokumen + sebut KTH secara umum",
        description:
          "Cantumkan nama resmi pelatihan/sertifikasi sesuai dokumen asli, dan sebut 'Kelompok Tani Hutan (KTH) setempat di Jawa Barat' hingga ada izin tertulis penyebutan nama KTH spesifik.",
        recommended: true,
      },
      {
        key: "B",
        title: "Sebutkan nama sertifikasi sekaligus nama KTH mitra secara spesifik",
        description:
          "Sudah ada izin dari pengurus KTH terkait untuk menampilkan nama kelompoknya di website dan proposal.",
      },
      {
        key: "C",
        title: "Sebutkan secara umum saja tanpa nama lembaga/kelompok spesifik",
        description:
          "Cukup menulis 'praktisi tersertifikasi' dan 'kolaborasi petani lokal' di halaman publik, detail hanya saat meeting langsung.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Jelaskan aturan penyebutan sertifikasi, BPVP/Kemnaker, atau mitra KTH...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Tetap menunjukkan bukti kompetensi resmi secara presisi sambil menjaga etika & izin publikasi bersama mitra KTH di lapangan.",
    extraFields: [
      {
        key: "certName",
        label: "Nama Resmi Sertifikasi / Pelatihan (jika ada)",
        placeholder: "Contoh: Sertifikat Pelatihan Budidaya Kopi — BPVP / Kemnaker",
      },
      {
        key: "kthName",
        label: "Nama KTH / Wilayah Mitra (jika boleh ditulis)",
        placeholder: "Contoh: KTH ... di Kecamatan ...",
      },
    ],
  },
  {
    id: "q4",
    number: 4,
    sectionId: "sec-1",
    title: "Kontak Resmi & Handle Media Sosial",
    context:
      "Saat ini nomor WhatsApp di website masih placeholder (6281234567890) dan belum ada tautan media sosial maupun email bisnis resmi.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "1 WA Business khusus kerja + 1 email resmi + handle seragam @sitopirimba",
        description:
          "Kunci satu nomor WA Business operasional, satu email bisnis resmi, dan seragamkan handle @sitopirimba di Instagram, TikTok, YouTube, & LinkedIn.",
        recommended: true,
      },
      {
        key: "B",
        title: "Gunakan nomor WA pribadi owner dulu + buat email & medsos bertahap",
        description:
          "Untuk tahap awal seluruh konsultasi masuk ke nomor WA aktif owner sambil menyiapkan akun medsos.",
      },
      {
        key: "C",
        title: "Fokus WhatsApp saja dulu tanpa menampilkan link media sosial",
        description:
          "Website cukup mengarahkan pengunjung ke WhatsApp sampai akun medsos siap terisi konten.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis skema kontak resmi atau pembagian admin yang Bapak/Ibu rencanakan...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Memisahkan WA kerja dan menyeragamkan handle @sitopirimba mempermudah calon klien menemukan & memverifikasi keaslian brand.",
    extraFields: [
      {
        key: "whatsapp",
        label: "Nomor WhatsApp Business Resmi",
        placeholder: "Contoh: 0812-xxxx-xxxx",
      },
      {
        key: "email",
        label: "Email Bisnis Resmi",
        placeholder: "Contoh: halo@sitopirimba.my.id atau Gmail resmi",
      },
      {
        key: "socials",
        label: "Akun / Handle Media Sosial yang Sudah Ada (jika ada)",
        placeholder: "Contoh: IG @sitopirimba, TikTok @sitopirimba",
      },
    ],
  },
  {
    id: "q5",
    number: 5,
    sectionId: "sec-2",
    title: "Arah Bisnis 3–5 Tahun ke Depan (Brand Architecture)",
    context:
      "Tagline 'Dari Hutan ke Cangkir' membuka ruang dari hulu (kebun) sampai hilir (cangkir kopi). Bagaimana rencana perluasan bisnis SiTopiRimba dalam 3–5 tahun ke depan?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Fokus Hulu & B2B (Jasa Kebun, SOP & Green Bean)",
        description:
          "Fokus tajam pada rehabilitasi/pengelolaan kebun kopi (1A/1B), modul SOP jarak jauh, dan perdagangan green bean hasil panen mitra. Jika kelak rilis roasted bean ritel, jadikan sub-lini terpisah.",
        recommended: true,
      },
      {
        key: "B",
        title: "Hulu + Produk Ritel Kopi (Roasted Bean / Kedai)",
        description:
          "Selain jasa pengelolaan kebun, SiTopiRimba juga berencana menjual produk kopi kemasan (roasted bean/drip bag) atau membuka kedai dengan merek yang sama.",
      },
      {
        key: "C",
        title: "Agrowisata & Ekosistem Edukasi Kopi Pegunungan",
        description:
          "Menggabungkan jasa kebun dengan kelas lapangan tatap muka, kebun percontohan, atau wisata edukasi kopi.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Ceritakan visi bisnis SiTopiRimba 3–5 tahun ke depan menurut Bapak/Ibu...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Menjaga positioning 1–2 tahun pertama tetap tajam sebagai spesialis manajemen kebun agar tidak tercampur dengan ribuan merek kedai/kopi kemasan biasa.",
  },
  {
    id: "q6",
    number: 6,
    sectionId: "sec-2",
    title: "Urutan Prioritas Target Audiens Utama",
    context:
      "Saat ini ada 3 kelompok audiens di website: (1) Pemilik Lahan Urban Sibuk (Jabodetabek & Bandung, 0,5–2 Ha), (2) Calon Mitra Strategis / Investor (halaman /about), dan (3) Pemilik Kebun Luar Jabar / Petani Mandiri (SOP Jarak Jauh). Mana urutan prioritas komunikasinya?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "#1 Pemilik Lahan Urban → #2 Mitra/Investor → #3 Luar Jabar (SOP)",
        description:
          "Utamakan pemilik lahan Jakarta/Bandung sebagai sumber proyek & pemasukan tercepat, yang sekaligus menjadi bukti nyata bagi investor.",
        recommended: true,
      },
      {
        key: "B",
        title: "#1 Mitra/Investor Strategis → #2 Pemilik Lahan Urban → #3 Luar Jabar",
        description:
          "Fokus utama saat ini menggaet pendanaan, lahan kemitraan besar, atau proyek institusional terlebih dahulu.",
      },
      {
        key: "C",
        title: "#1 Pemilik Kebun & Petani Mandiri (Nasional) → #2 Pemilik Lahan Urban → #3 Investor",
        description:
          "Fokus menjangkau sebanyak mungkin pekebun lewat edukasi & modul SOP sebelum ekspansi survei lapangan.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis urutan prioritas audiens atau segmen khusus lain yang Bapak/Ibu sasar...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Pemasukan jasa paling konkret datang dari pemilik lahan urban, sementara kredibilitas dari proyek nyata itulah yang paling memperkuat daya tarik di mata investor.",
  },
  {
    id: "q7",
    number: 7,
    sectionId: "sec-2",
    title: "Persepsi Kelas & Posisi Harga Brand",
    context:
      "Saat seseorang pertama kali membuka website, Instagram, atau proposal SiTopiRimba, kesan kelas apa yang ingin langsung ditangkap?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Boutique & Profesional namun Membumi (Grounded Premium)",
        description:
          "Terasa rapi, modern, dan meyakinkan bagi pemilik lahan kelas menengah-atas & investor, tapi tetap jujur ala orang lapangan (bukan gaya mewah yang dibuat-buat).",
        recommended: true,
      },
      {
        key: "B",
        title: "Korporat / Institusional Formal",
        description:
          "Sangat formal, terstruktur, dan bergaya konsultan agribisnis skala besar.",
      },
      {
        key: "C",
        title: "Komunitas & Merakyat (Grassroots)",
        description:
          "Sangat santai, akrab, harga terasa ekonomis, dan dekat dengan keseharian sesama petani.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Gambarkan kesan atau contoh brand/gaya yang Bapak/Ibu bayangkan...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Paling selaras dengan profil pemilik lahan Jakarta/Bandung yang bersedia membayar jasa profesional selama laporannya transparan dan hasilnya nyata.",
  },
  {
    id: "q8",
    number: 8,
    sectionId: "sec-3",
    title: "Sapaan & Sudut Pandang Bahasa",
    context:
      "Di website saat ini ada sedikit ketidakkonsistenan: tombol utama Hero menulis 'Cek Kondisi Kebunmu, Gratis' (santai), sedangkan teks lain memakai 'Anda' (profesional). Bagaimana standar sapaan yang ingin dikunci?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Website/Proposal: 'Anda' | WhatsApp: 'Bapak/Ibu' | Diri: 'Kami / Tim SiTopiRimba'",
        description:
          "Seragam, sopan, dan menghormati target audiens usia 30–55 tahun (tombol Hero disesuaikan menjadi 'Cek Kondisi Kebun Anda, Gratis').",
        recommended: true,
      },
      {
        key: "B",
        title: "Semua kanal seragam memakai 'Anda'",
        description:
          "Netral dan modern di website, WhatsApp, maupun konten media sosial.",
      },
      {
        key: "C",
        title: "Website/WA: 'Anda / Bapak/Ibu', khusus TikTok/Reels boleh santai ('Kamu / Kang')",
        description:
          "Membedakan nada formal di web/proposal dengan gaya lebih akrab saat berbicara langsung di kamera lapangan.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis gaya sapaan atau panggilan khas yang Bapak/Ibu inginkan...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Menyeragamkan sapaan menjadi 'Anda' dan 'Bapak/Ibu' langsung meningkatkan kesan profesional untuk audiens pemilik lahan urban & investor.",
  },
  {
    id: "q9",
    number: 9,
    sectionId: "sec-3",
    title: "Penggunaan Istilah Teknis Kebun & Kopi",
    context:
      "Banyak pemilik lahan di kota belum akrab dengan istilah lapangan seperti babat, piringan, tunas air, pruning, cherry merah, MDPL, atau paranet. Bagaimana pendekatan bahasanya?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Pakai istilah asli lapangan + penjelasan singkat untuk awam",
        description:
          "Contoh: 'pembuatan piringan (pembersihan gulma melingkar di sekitar batang agar pupuk terserap optimal)'.",
        recommended: true,
      },
      {
        key: "B",
        title: "Hindari istilah teknis, pakai bahasa sehari-hari sepenuhnya",
        description:
          "Utamakan kesederhanaan total agar siapa pun langsung paham tanpa istilah kebun.",
      },
      {
        key: "C",
        title: "Gunakan istilah teknis agronomi penuh",
        description:
          "Tampilkan terminologi teknis lengkap untuk menegaskan otoritas keahlian agronomi.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis preferensi gaya bahasa atau contoh kalimat yang Bapak/Ibu sukai...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Istilah lapangan membuktikan tim benar-benar praktisi asli, sementara penjelasan singkatnya membuat pemilik lahan awam merasa dibimbing dengan nyaman.",
  },
  {
    id: "q10",
    number: 10,
    sectionId: "sec-3",
    title: "Garis Merah & Pantangan Komunikasi (Brand Don'ts)",
    context:
      "Website sudah menekankan 'tanpa klaim panen berlebihan'. Kami menyiapkan 4 garis merah dasar: (1) Dilarang menjanjikan angka panen/ROI pasti, (2) Dilarang merendahkan petani/pekerja lokal, (3) Dilarang menampilkan foto kebun orang lain/AI seolah hasil proyek sendiri, (4) Dilarang gaya hard-sell/clickbait.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Setuju 4 garis merah di atas + tambah prinsip kelestarian lingkungan",
        description:
          "Tambahkan larangan mempromosikan pembukaan hutan ilegal atau pemakaian bahan kimia berlebihan yang merusak tanah pegunungan.",
        recommended: true,
      },
      {
        key: "B",
        title: "Cukup 4 garis merah dasar di atas",
        description:
          "Keempat aturan tersebut sudah mencukupi sebagai batasan komunikasi SiTopiRimba.",
      },
      {
        key: "C",
        title: "Perlu melonggarkan estimasi angka panen (boleh tampilkan rentang realistis)",
        description:
          "Boleh mencantumkan estimasi kisaran hasil panen asalkan jelas tertulis sebagai proyeksi/contoh, bukan jaminan.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya / Tambahan Pantangan (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis pantangan tambahan (mis. topik sensitif, merek tertentu, atau hal yang tidak boleh diklaim)...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Menjaga reputasi jangka panjang SiTopiRimba sebagai praktisi yang jujur, etis terhadap petani lokal, dan selaras dengan tagline 'Dari Hutan ke Cangkir'.",
  },
  {
    id: "q11",
    number: 11,
    sectionId: "sec-4",
    title: "Status Logo Siluet Topi Rimba Saat Ini",
    context:
      "Logo saat ini berupa gambar raster (PNG/JPEG) siluet profil samping bertopi rimba warna cokelat di latar krem.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Pertahankan desain siluet ini, lalu buat versi vektor (SVG) & 4 varian resmi",
        description:
          "Vektorisasi agar tajam di semua ukuran, dan siapkan varian Horizontal (dengan tulisan SiTopiRimba), Kotak/Avatar, Ikon saja, serta Monokrom (Putih/Hijau Tua) untuk cetak/bordir.",
        recommended: true,
      },
      {
        key: "B",
        title: "Pertahankan konsep Topi Rimba, tapi sedikit rapikan/sederhanakan garisnya",
        description:
          "Haluskan detail kecil (seperti rambut/tali) agar lebih rapi saat dibordir di topi atau dicetak di stempel ukuran kecil.",
      },
      {
        key: "C",
        title: "Ingin eksplorasi ulang desain logo dari awal",
        description:
          "Ingin mencoba alternatif bentuk logo lain sebelum dikunci secara resmi.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis masukan atau keinginan spesifik terkait bentuk/elemen logo...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Siluet saat ini sudah punya karakter sangat kuat, personal, dan langsung menjelaskan nama brand; langkah terpenting adalah vektorisasi agar siap cetak & digital.",
  },
  {
    id: "q12",
    number: 12,
    sectionId: "sec-4",
    title: "Penguncian Palet Warna Resmi",
    context:
      "Website memakai Hijau Hutan (#1B3B2B / #11261C), Krem & Batu Hangat (#F8F6F0 / #EFECE3), Cokelat Tanah (#4A3525), Pasir (#C8B69E), serta Hijau WhatsApp (#25D366) khusus tombol aksi.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Kunci palet ini penuh; batasi #25D366 khusus tombol CTA digital/WA saja",
        description:
          "Hijau Hutan + Krem + Cokelat Tanah menjadi warna paten lintas website, sosmed, PDF, dan seragam; hijau cerah WA tidak dipakai dominan di media cetak.",
        recommended: true,
      },
      {
        key: "B",
        title: "Setuju warna utamanya, tapi tambahkan 1 warna aksen baru",
        description:
          "Pertahankan Hijau Hutan & Krem, namun tambah aksen tertentu (misalnya merah cherry kopi untuk highlight panen).",
      },
      {
        key: "C",
        title: "Masih ingin meninjau ulang kombinasi warna utama",
        description:
          "Ingin mencoba alternatif nuansa warna lain sebelum dijadikan standar tetap.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Sebutkan warna tambahan atau perubahan palet warna yang Bapak/Ibu inginkan...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Hijau Hutan + Krem + Cokelat Tanah memberi kesan tenang, premium, dan organik; membatasi hijau terang khusus tombol WA menjaga wibawa visual di media cetak.",
  },
  {
    id: "q13",
    number: 13,
    sectionId: "sec-4",
    title: "Tipografi (Jenis Huruf Resmi)",
    context:
      "Saat ini website memakai 'Fraunces' (huruf berkait/serif untuk judul yang hangat & editorial) dipadukan dengan 'Plus Jakarta Sans' (huruf modern bersih untuk teks isi). Keduanya gratis di Google Fonts & Canva.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Pertahankan Fraunces (Judul) + Plus Jakarta Sans (Isi)",
        description:
          "Jadikan standar resmi untuk website, slide presentasi, proposal PDF, dan template media sosial.",
        recommended: true,
      },
      {
        key: "B",
        title: "Gunakan Plus Jakarta Sans saja (semua modern tanpa kait/sans-serif)",
        description:
          "Lebih minimalis, tegas, dan seragam tanpa font serif pada judul.",
      },
      {
        key: "C",
        title: "Ingin lihat alternatif pasangan font lain",
        description:
          "Ingin membandingkan 2–3 pilihan kombinasi font lain yang tetap gratis.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis nama font atau gaya tulisan yang Bapak/Ibu sukai...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Perpaduan Fraunces + Plus Jakarta Sans membedakan SiTopiRimba dari kompetitor agribisnis biasa, terasa editorial & tepercaya, serta 100% gratis.",
  },
  {
    id: "q14",
    number: 14,
    sectionId: "sec-5",
    title: "Gaya Dokumentasi Foto/Video & Aturan Privasi Klien",
    context:
      "Foto pembibitan & Kemnaker sudah foto asli, sedangkan 2 foto Before/After kebun masih placeholder yang perlu diganti foto asli. Selain itu, dokumentasi dari Portal Klien berpotensi dipakai sebagai bahan konten publik.",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Gaya Dokumenter Asli + Wajib izin klien & anonimkan nama/koordinat",
        description:
          "Foto/video wajib asli lapangan dengan cahaya natural pegunungan; publikasi kebun klien wajib izin dulu dan cukup sebut kecamatan & luas (mis. 'Kebun 1 Ha — Cisarua').",
        recommended: true,
      },
      {
        key: "B",
        title: "Gaya Dokumenter Asli + Boleh tayang otomatis (anonim) lewat klausul kontrak",
        description:
          "Cantumkan di kontrak bahwa dokumentasi kebun boleh dipakai untuk portofolio tanpa menyebut nama pemilik dan lokasi persis.",
      },
      {
        key: "C",
        title: "Hanya tampilkan dokumentasi kebun sendiri / pembibitan / percontohan",
        description:
          "Dokumentasi kebun klien hanya masuk Portal Klien pribadi dan tidak dipublikasikan ke media sosial/website.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Jelaskan preferensi gaya foto/video atau aturan privasi kebun klien...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Bukti foto nyata adalah aset kepercayaan terkuat SiTopiRimba, sementara menjaga privasi kepemilikan lahan adalah syarat mutlak bagi pemilik lahan urban.",
  },
  {
    id: "q15",
    number: 15,
    sectionId: "sec-5",
    title: "Atribut Fisik & Ciri Khas Visual Prioritas (Boleh Pilih Lebih dari Satu)",
    context:
      "Aset fisik di kebun dan dokumen resmi adalah iklan organik terkuat saat direkam untuk Portal Klien, Reels, maupun saat meeting. Pilih prioritas yang ingin distandarkan aturannya di Brand Guidelines:",
    kind: "multi",
    options: [
      {
        key: "A",
        title: "Topi Rimba Resmi & Kaos/Kemeja Lapangan Tim",
        description:
          "Topi rimba hijau hutan/khaki berbordir logo sebagai ciri khas wajib di setiap foto/video + seragam lapangan earth-tone.",
        recommended: true,
      },
      {
        key: "B",
        title: "Template Proposal, Company Profile & Invoice PDF Ber-kop Resmi",
        description:
          "Format dokumen rapi untuk dikirim ke pemilik lahan, mitra, maupun investor.",
        recommended: true,
      },
      {
        key: "C",
        title: "Template Konten Sosmed & Watermark Halus Foto Lapangan",
        description:
          "Template Carousel IG/LinkedIn, sampul Reels, dan penanda halus untuk dokumentasi kebun.",
        recommended: true,
      },
    ],
    manualOptionTitle: "Lainnya / Tambahan Atribut Fisik (Tulis Manual)",
    manualOptionPlaceholder:
      "Contoh: Papan penanda blok kebun di lokasi klien, stiker polybag pembibitan, kartu nama, stempel resmi...",
    recommendedKeys: ["A", "B", "C"],
    recommendationReason:
      "Ketiganya memberikan dampak visual dan kepercayaan paling besar baik secara digital (website/sosmed) maupun saat survei/meeting langsung.",
  },
  {
    id: "q16",
    number: 16,
    sectionId: "sec-6",
    title: "Urutan Pengerjaan Setelah Jawaban Diterima",
    context:
      "Begitu seluruh jawaban Bapak/Ibu tercatat di halaman Ringkasan, urutan pengerjaan mana yang paling dibutuhkan terlebih dahulu?",
    kind: "single",
    options: [
      {
        key: "A",
        title: "Lengkap & Bertahap: Brand Guidelines → Update Website → PDF Ringkas & Kit Sosmed",
        description:
          "Kunci dokumen induk Brand Guidelines dulu, lalu langsung rapikan website sitopirimba.my.id (WA resmi, legalitas, sapaan), baru buat PDF ringkas & starter kit @sitopirimba.",
        recommended: true,
      },
      {
        key: "B",
        title: "Fokus Dokumen Brand Guidelines Internal Dulu",
        description:
          "Selesaikan dan rapikan panduan merek lengkapnya dulu sebelum menyentuh website atau media sosial.",
      },
      {
        key: "C",
        title: "Prioritaskan Company Profile / Pitch Deck & Update Website untuk Meeting Terdekat",
        description:
          "Kejar materi presentasi meeting dan pembaruan website dulu, baru susun dokumen Brand Guidelines lengkapnya.",
      },
    ],
    manualOptionTitle: "Jawaban Lainnya (Tulis Manual)",
    manualOptionPlaceholder:
      "Tulis target deadline atau urutan prioritas yang paling mendesak saat ini...",
    recommendedKeys: ["A"],
    recommendationReason:
      "Mengunci dokumen induk terlebih dahulu memastikan website, media sosial, dan materi meeting berbicara dengan satu suara yang seragam.",
  },
];

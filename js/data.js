/**
 * Centralized Portfolio Content & Configuration for aryandita.cv
 * Style: Guest Folio & Stationery
 * Primary focus: Hospitality & Front Office career.
 * Secondary chapter: Writing & personal apps framed strictly as hobbies.
 */

export const PORTFOLIO_DATA = {
  meta: {
    name: 'I Gede Aryandita Praftian',
    shortName: 'Arya',
    brand: 'ARYANDITA.CV',
    domain: 'aryandita.cv',
    email: 'paryandita@gmail.com',
    timezone: 'Asia/Makassar',
    location: {
      en: 'Badung, Bali',
      id: 'Badung, Bali',
    },
    links: {
      github: 'https://github.com/Aryandita',
      linkedin: 'https://www.linkedin.com/in/aryandita-praftian-00032732a/',
      nauraRepo: 'https://github.com/Aryandita/Naura-Hoshino-V2',
    },
    assets: {
      avatar: './assets/spotlight-portrait.png',
      cvPdf: './assets/CV-I-Gede-Aryandita-Praftian.pdf',
      ogImage: './assets/og-image.png',
      omAudio: './assets/audio/om-swastyastu.mp3',
    },
  },

  ui: {
    en: {
      metaTitle: 'I Gede Aryandita Praftian · Front Office & Hospitality | aryandita.cv',
      metaDescription:
        'Personal portfolio of I Gede Aryandita Praftian from Badung, Bali, a Front Office hospitality trainee with two OJT terms at Holiday Inn Resort Bali Canggu, plus personal writing and hobby apps.',
      skipLink: 'Skip to main content',
      nav: {
        about: '/about',
        experience: '/experience',
        skills: '/skills',
        gallery: '/gallery',
        hobbies: '/after-hours',
        contact: '/contact',
        resume: 'Resume / CV',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu',
      },
      controls: {
        themeToggle: 'Switch between Daylight and Evening Desk theme',
        langToggle: 'Switch language between English and Bahasa Indonesia',
        motionToggle: 'Cycle animation level: Full, Gentle, or Off',
        motionToast: 'Motion: ',
        motionModes: {
          full: 'Full',
          gentle: 'Gentle',
          off: 'Off',
        },
        backToTop: 'Top',
      },
      hero: {
        kicker: 'Front Office Trainee · Bellman & Concierge · Two 6-month OJT terms in Canggu',
        tagline: 'Front Office Trainee · Welcoming every guest with a warm smile and clear solutions.',
        bioPrimary:
          "I'm Arya, born and raised in Badung, Bali. I completed two 6-month Front Office training terms at Holiday Inn Resort Bali Canggu (a 144-room IHG resort) through SMK and LPK Pratama Widya Mandala.",
        bioSecondary:
          'Open to Front Office, Bellman, Concierge, or Daily Worker shifts across Bali. I care about clear handovers, careful luggage handling, and welcoming guests calmly across all three shifts.',
        ctaDownload: 'Download CV (PDF)',
        ctaContact: 'Contact Me',
        ctaCopy: 'Copy email',
        ctaCopied: 'Copied',
        ctaLinkedin: 'LinkedIn',
      },
      regSlip: {
        title: 'Registration Slip',
        code: 'NO. 02-OJT',
        rows: [
          { label: 'Available', value: 'Jan 2027 (Immediate)' },
          { label: 'Area', value: 'Badung · Canggu · Seminyak · Kuta' },
          { label: 'Roles', value: 'Front Office · Bellman · Concierge' },
          { label: 'Schedule', value: '3-Shift & Weekends · DW / Full-Time' },
          { label: 'Training', value: '2× 6-Mo OJT · Holiday Inn Canggu' },
          { label: 'Languages', value: 'ID · EN (Intermediate) · Basa Bali' },
        ],
        ctaCv: 'Preview & Print CV',
      },
      about: {
        heading: 'About Me',
        handTitle: 'About\nArya',
        sub: 'Hospitality values & journey · Badung, Bali',
        audioVoice: 'Om Swastyastu (Voice)',
        audioVoiceStop: 'Stop Voice',
        audioRindik: 'Rindik Chime',
        audioHint: 'Optional desk audio · click to play',
        paragraphs: [
          'Born and raised in Badung, Bali, I discovered my passion for hospitality through the quiet discipline of making guests feel genuinely welcomed from their very first step into the lobby.',
          'Through SMK and LPK Pratama Widya Mandala and two completed 6-month Front Office OJT terms at Holiday Inn Resort Bali Canggu, I learned that great service comes down to calm communication, careful luggage handling, and accurate shift handovers.',
          'Starting January 2027, I am ready to contribute as a Front Office, Bellman, Concierge, or Daily Worker team member across Bali while continuing my evening hobbies in writing and personal apps.',
        ],
      },
      experience: {
        heading: 'Experience',
        meta: 'Front Office OJT Timeline · Holiday Inn Canggu',
      },
      skills: {
        heading: 'Skills',
        meta: 'Hard Skills · Soft Skills · Languages',
        tab: 'Record · Front Office Competencies',
      },
      highlights: {
        heading: 'Highlights & Achievements',
        meta: 'Service Continuity & Recognition',
      },
      education: {
        heading: 'Education & Training',
        meta: 'Hospitality Schooling & OJT Placements',
        tab: 'Record · Education & OJT Credentials',
        eduCol: 'Formal & Vocational Education',
        credCol: 'OJT Placements & Recognition',
      },
      gallery: {
        heading: 'Gallery',
        meta: 'Badung Roots · Industry Visit · School Milestones',
      },
      hobbies: {
        heading: 'After Hours',
        meta: 'Personal Hobbies & Writing',
        note: 'Writing and apps below are personal hobbies done in my free time. They are not listed as professional technical credentials on my Front Office CV.',
        visitRepo: 'View on GitHub',
        rindikHint: 'Tap a Balinese character to hear a soft Pelog Rindik tone:',
        demoLabel: 'Demo Gallery',
        prevBtn: 'Prev',
        nextBtn: 'Next',
        zoomHint: 'Click screenshot to enlarge',
        writingLabel: 'Writing',
        appLabel: 'Personal App',
        nauraNote: 'Discord community bot & updated multi-page web dashboard repository.',
        closeLightbox: 'Close preview',
      },
      contact: {
        note: 'For Front Office, Bellman, Concierge, or Daily Worker interviews in Bali, email is the fastest way to reach me.',
        copyBtn: 'Copy email',
        toastCopied: 'Email copied: ',
        cvBtn: 'CV / Resume',
      },
      cv: {
        eyebrow: 'Curriculum Vitae · Front Office Hospitality',
        printBtn: 'Print / Save PDF',
        downloadBtn: 'Download PDF',
        linkedinBtn: 'LinkedIn',
        close: 'Close resume modal',
        sections: {
          summary: 'Profile Summary',
          experience: 'Hospitality Experience',
          education: 'Education & Training',
          competencies: 'Hospitality & Office Skills',
          languages: 'Languages',
          interests: 'Personal Hobbies & Life Journey',
        },
      },
      footer: {
        rights: '© 2026 I Gede Aryandita Praftian · Badung, Bali',
        timeLabel: 'Bali time',
      },
    },

    id: {
      metaTitle: 'I Gede Aryandita Praftian · Front Office & Perhotelan | aryandita.cv',
      metaDescription:
        'Portofolio pribadi I Gede Aryandita Praftian asal Badung, Bali, Trainee Front Office berpengalaman dua kali OJT di Holiday Inn Resort Bali Canggu, disertai hobi menulis dan aplikasi pribadi.',
      skipLink: 'Langsung ke konten utama',
      nav: {
        about: '/about',
        experience: '/experience',
        skills: '/skills',
        gallery: '/gallery',
        hobbies: '/after-hours',
        contact: '/contact',
        resume: 'Resume / CV',
        menuOpen: 'Buka menu navigasi',
        menuClose: 'Tutup menu navigasi',
      },
      controls: {
        themeToggle: 'Ganti tema Meja Siang atau Meja Malam',
        langToggle: 'Ganti bahasa antara English dan Bahasa Indonesia',
        motionToggle: 'Ubah level animasi: Penuh, Halus, atau Mati',
        motionToast: 'Animasi: ',
        motionModes: {
          full: 'Penuh',
          gentle: 'Halus',
          off: 'Mati',
        },
        backToTop: 'Atas',
      },
      hero: {
        kicker: 'Trainee Front Office · Bellman & Concierge · Dua kali OJT 6 bulan di Canggu',
        tagline: 'Trainee Front Office · Menyambut setiap tamu dengan senyum hangat dan solusi yang jelas.',
        bioPrimary:
          'Saya Arya, lahir dan besar di Badung, Bali. Saya menuntaskan dua periode pelatihan Front Office masing-masing 6 bulan di Holiday Inn Resort Bali Canggu (resor IHG 144 kamar) melalui SMK dan LPK Pratama Widya Mandala.',
        bioSecondary:
          'Terbuka untuk posisi Front Office, Bellman, Concierge, atau Daily Worker di Bali. Saya fokus pada serah terima shift yang rapi, penanganan bagasi teliti, dan menyambut tamu dengan tenang di ketiga shift.',
        ctaDownload: 'Unduh CV (PDF)',
        ctaContact: 'Hubungi Saya',
        ctaCopy: 'Salin email',
        ctaCopied: 'Tersalin',
        ctaLinkedin: 'LinkedIn',
      },
      regSlip: {
        title: 'Slip Registrasi',
        code: 'NO. 02-OJT',
        rows: [
          { label: 'Siap Mulai', value: 'Jan 2027 (Segera)' },
          { label: 'Area', value: 'Badung · Canggu · Seminyak · Kuta' },
          { label: 'Posisi', value: 'Front Office · Bellman · Concierge' },
          { label: 'Jadwal', value: '3 Shift & Akhir Pekan · DW / Full-Time' },
          { label: 'Pelatihan', value: '2× OJT 6 Bln · Holiday Inn Canggu' },
          { label: 'Bahasa', value: 'ID · EN (Menengah) · Basa Bali' },
        ],
        ctaCv: 'Pratinjau & Cetak CV',
      },
      about: {
        heading: 'Tentang Saya',
        handTitle: 'Tentang\nSaya',
        sub: 'Nilai layanan & perjalanan · Badung, Bali',
        audioVoice: 'Om Swastyastu (Suara)',
        audioVoiceStop: 'Hentikan Suara',
        audioRindik: 'Nada Rindik',
        audioHint: 'Audio meja opsional · klik untuk memutar',
        paragraphs: [
          'Lahir dan besar di Badung, Bali, saya menemukan minat di dunia perhotelan melalui kedisiplinan sederhana dalam menyambut setiap tamu dengan tulus sejak langkah pertama mereka memasuki lobi.',
          'Melalui SMK dan LPK Pratama Widya Mandala serta dua periode OJT Front Office masing-masing 6 bulan di Holiday Inn Resort Bali Canggu, saya belajar bahwa pelayanan terbaik lahir dari komunikasi yang tenang, penanganan bagasi teliti, dan serah terima shift yang akurat.',
          'Mulai Januari 2027, saya siap bergabung di posisi Front Office, Bellman, Concierge, atau Daily Worker di Bali sambil tetap menjaga hobi menulis dan membuat aplikasi pribadi di luar jam kerja.',
        ],
      },
      experience: {
        heading: 'Pengalaman',
        meta: 'Lini Masa OJT Front Office · Holiday Inn Canggu',
      },
      skills: {
        heading: 'Keahlian',
        meta: 'Hard Skill · Soft Skill · Bahasa',
        tab: 'Arsip · Kompetensi Front Office',
      },
      highlights: {
        heading: 'Pencapaian & Sorotan',
        meta: 'Konsistensi Layanan & Pencapaian',
      },
      education: {
        heading: 'Pendidikan & Pelatihan',
        meta: 'Sekolah Perhotelan & Penempatan OJT',
        tab: 'Arsip · Pendidikan & Rekam Pelatihan',
        eduCol: 'Pendidikan Formal & Vokasi',
        credCol: 'Penempatan OJT & Penghargaan',
      },
      gallery: {
        heading: 'Galeri',
        meta: 'Akar Bali · Kunjungan Industri · Momen Sekolah',
      },
      hobbies: {
        heading: 'Di Luar Shift',
        meta: 'Hobi Pribadi & Tulisan',
        note: 'Tulisan cerita dan aplikasi di bawah ini murni hobi pribadi di waktu luang, bukan daftar keahlian teknis profesional di CV Front Office saya.',
        visitRepo: 'Lihat di GitHub',
        rindikHint: 'Klik aksara Bali di bawah untuk mendengar nada Rindik Pelog lembut:',
        demoLabel: 'Galeri Demo',
        prevBtn: 'Sebelumnya',
        nextBtn: 'Berikutnya',
        zoomHint: 'Klik gambar untuk memperbesar',
        writingLabel: 'Tulisan',
        appLabel: 'Aplikasi Pribadi',
        nauraNote: 'Repositori bot komunitas Discord dan pembaruan dashboard web multi-halaman.',
        closeLightbox: 'Tutup pratinjau',
      },
      contact: {
        note: 'Untuk wawancara posisi Front Office, Bellman, Concierge, atau Daily Worker di Bali, silakan hubungi langsung lewat email.',
        copyBtn: 'Salin email',
        toastCopied: 'Email tersalin: ',
        cvBtn: 'CV / Resume',
      },
      cv: {
        eyebrow: 'Curriculum Vitae · Front Office Perhotelan',
        printBtn: 'Cetak / Simpan PDF',
        downloadBtn: 'Unduh PDF',
        linkedinBtn: 'LinkedIn',
        close: 'Tutup jendela resume',
        sections: {
          summary: 'Ringkasan Profil',
          experience: 'Pengalaman Perhotelan',
          education: 'Pendidikan & Pelatihan',
          competencies: 'Keahlian Perhotelan & Administrasi',
          languages: 'Bahasa',
          interests: 'Hobi & Jejak Pribadi',
        },
      },
      footer: {
        rights: '© 2026 I Gede Aryandita Praftian · Badung, Bali',
        timeLabel: 'Waktu Bali',
      },
    },
  },

  experience: [
    {
      period: { en: 'Jun 2026 – Dec 2026', id: 'Jun 2026 – Des 2026' },
      tab: { en: 'OJT 02 · Holiday Inn Resort Bali Canggu', id: 'OJT 02 · Holiday Inn Resort Bali Canggu' },
      role: {
        en: 'Front Office Trainee (Bellman & Concierge)',
        id: 'Front Office Trainee (Bellman & Concierge)',
      },
      org: 'Holiday Inn Resort Bali Canggu · via LPK Pratama Widya Mandala',
      tone: 'sand',
      summary: {
        en: 'Completed a 6-month LPK On-the-Job Training term at a 144-room IHG resort in Canggu, supporting daily 3-shift reception, bell desk, and concierge operations.',
        id: 'Menuntaskan On-the-Job Training LPK selama 6 bulan di resor IHG berkapasitas 144 kamar di Canggu, mendukung operasional harian 3 shift resepsionis, bell desk, dan concierge.',
      },
      responsibilities: {
        en: [
          'Greeted arriving resort guests warmly and escorted them to rooms with facility briefings',
          'Handled guest luggage carefully during check-in, check-out, and bell desk storage',
          'Supported 3-shift reception and concierge desk coordination with clear handovers',
          'Assisted international and domestic guests with hotel facilities and Canggu/Bali directions',
        ],
        id: [
          'Menyambut tamu yang tiba dengan hangat dan mengantar ke kamar beserta pengenalan fasilitas',
          'Menangani bagasi tamu dengan teliti saat check-in, check-out, dan penitipan bell desk',
          'Mendukung operasional meja resepsionis dan concierge 3 shift dengan serah terima rapi',
          'Membantu tamu domestik dan mancanegara terkait fasilitas resor serta petunjuk arah Canggu/Bali',
        ],
      },
    },
    {
      period: { en: 'Dec 2024 – Jun 2025', id: 'Des 2024 – Jun 2025' },
      tab: { en: 'OJT 01 · Holiday Inn Resort Bali Canggu', id: 'OJT 01 · Holiday Inn Resort Bali Canggu' },
      role: {
        en: 'Front Office Trainee (Vocational Prakerin)',
        id: 'Front Office Trainee (Prakerin SMK)',
      },
      org: 'Holiday Inn Resort Bali Canggu · via SMK Pratama Widya Mandala',
      tone: 'sage',
      summary: {
        en: 'First 6-month hospitality industrial training during vocational high school, building core Front Office habits in warm arrival care and daily desk discipline.',
        id: 'Praktik kerja industri pertama selama 6 bulan di jenjang SMK, membentuk dasar kerja Front Office dalam penyambutan tamu dan kedisiplinan operasional meja depan.',
      },
      responsibilities: {
        en: [
          'Practiced core Front Office check-in, check-out, and guest welcome procedures',
          'Built familiarity with basic hotel Front Office systems including Opera PMS',
          'Maintained international hotel grooming standards and telephone courtesy',
          'Assisted lobby guests with day-to-day stay inquiries alongside senior Front Office staff',
        ],
        id: [
          'Mempraktikkan prosedur dasar check-in, check-out, dan penyambutan tamu Front Office',
          'Mempelajari pengoperasian dasar sistem Front Office hotel termasuk pengenalan Opera PMS',
          'Menjaga standar grooming hotel internasional dan etika penerimaan telepon',
          'Membantu kebutuhan harian tamu di area lobi bersama staf senior Front Office',
        ],
      },
    },
  ],

  education: [
    {
      period: { en: '2026 – Present', id: '2026 – Sekarang' },
      program: {
        en: 'Job Training Center · Front Office',
        id: 'Lembaga Pelatihan Kerja (LPK) · Front Office',
      },
      institution: 'LPK Pratama Widya Mandala, Badung, Bali',
    },
    {
      period: { en: '2023 – 2026', id: '2023 – 2026' },
      program: {
        en: 'Vocational High School (SMK) · Hospitality',
        id: 'SMK · Perhotelan',
      },
      institution: 'SMK Pratama Widya Mandala Badung, Bali',
    },
    {
      period: { en: '2020 – 2023', id: '2020 – 2023' },
      program: {
        en: 'Junior High School',
        id: 'SMP',
      },
      institution: 'SMP Negeri 3 Mengwi, Badung, Bali',
    },
  ],

  capabilities: [
    {
      title: { en: 'Hard Skills', id: 'Hard Skill' },
      items: {
        en: [
          'Front Office SOPs & check-in / check-out support',
          'Basic hotel Front Office systems (Opera PMS familiarity)',
          'Bellman duties, luggage tagging & room escorting',
          'Guest information, local directions & concierge support',
          'Microsoft Office (Word, Excel, PowerPoint)',
        ],
        id: [
          'SOP Front Office & dukungan check-in / check-out',
          'Dasar sistem Front Office hotel (pengenalan Opera PMS)',
          'Tugas Bellman, pelabelan bagasi & pengantaran kamar',
          'Informasi fasilitas, arah lokal & dukungan concierge',
          'Microsoft Office (Word, Excel, PowerPoint)',
        ],
      },
    },
    {
      title: { en: 'Soft Skills', id: 'Soft Skill' },
      items: {
        en: [
          'Warm, calm guest communication & active listening',
          'Practical problem solving for everyday lobby requests',
          'Hospitality grooming & professional posture',
          'Telephone courtesy & accurate 3-shift handovers',
          'Dependable teamwork across Front Office & Bell Desk',
        ],
        id: [
          'Komunikasi tamu yang hangat, tenang & mendengarkan aktif',
          'Pemecahan masalah praktis untuk kebutuhan harian di lobi',
          'Standar grooming perhotelan & sikap tubuh profesional',
          'Etika telepon & serah terima 3 shift yang akurat',
          'Kerja sama tim andal di Front Office & Bell Desk',
        ],
      },
    },
    {
      title: { en: 'Languages', id: 'Bahasa' },
      items: {
        en: [
          'Bahasa Indonesia (Native · fluent written & spoken)',
          'Basa Bali (Native · local cultural fluency)',
          'English (Intermediate · guest greeting, directions & stay support)',
        ],
        id: [
          'Bahasa Indonesia (Penutur asli · lisan & tulisan fasih)',
          'Basa Bali (Penutur asli · pemahaman budaya lokal)',
          'Bahasa Inggris (Menengah · sapaan tamu, arah & informasi menginap)',
        ],
      },
    },
  ],

  highlights: [
    {
      tone: 'sand',
      tag: { en: 'Holiday Inn Canggu · 2× OJT', id: 'Holiday Inn Canggu · 2× OJT' },
      title: {
        en: '12 Months Total at One 144-Room IHG Resort',
        id: 'Total 12 Bulan di Resor IHG 144 Kamar',
      },
      desc: {
        en: 'Returned to the same international resort for a second 6-month Front Office OJT term (SMK Prakerin + LPK OJT), demonstrating reliable grooming, punctuality, and team trust.',
        id: 'Kembali ke resor internasional yang sama untuk periode OJT Front Office kedua selama 6 bulan (Prakerin SMK + OJT LPK), mencerminkan konsistensi grooming, ketepatan waktu, dan kepercayaan tim.',
      },
    },
    {
      tone: 'sage',
      tag: { en: 'Guest Care · 3 Shifts', id: 'Layanan Tamu · 3 Shift' },
      title: {
        en: 'Calm Trilingual Lobby & Arrival Support',
        id: 'Penyambutan Lobi Tenang dalam 3 Bahasa',
      },
      desc: {
        en: 'Welcomed international and domestic guests across morning, afternoon, and night shifts in Indonesian, English, and Basa Bali with attentive luggage handling and clear local guidance.',
        id: 'Menyambut tamu mancanegara dan domestik di shift pagi, sore, dan malam menggunakan Bahasa Indonesia, Inggris, dan Basa Bali dengan penanganan bagasi teliti serta arahan lokal yang jelas.',
      },
    },
    {
      tone: 'linen',
      tag: { en: 'Recognition & Discipline', id: 'Penghargaan & Kedisiplinan' },
      title: {
        en: 'School Achievement Medal & Published Anthology',
        id: 'Medali Penghargaan Sekolah & Buku Antologi',
      },
      desc: {
        en: 'Earned school recognition during hospitality education and contributed a published essay to the Halo Penulis anthology (Aku dan Pilihan Terbaikku), reflecting steady follow-through and clear communication.',
        id: 'Meraih penghargaan sekolah selama menempuh pendidikan perhotelan serta menerbitkan tulisan dalam antologi Halo Penulis (Aku dan Pilihan Terbaikku), cerminan ketekunan dan komunikasi yang rapi.',
      },
    },
  ],

  credentials: [
    {
      period: { en: 'Jun – Dec 2026', id: 'Jun – Des 2026' },
      title: { en: 'LPK Front Office OJT (6 Months)', id: 'OJT Front Office LPK (6 Bulan)' },
      org: 'Holiday Inn Resort Bali Canggu',
    },
    {
      period: { en: 'Dec 2024 – Jun 2025', id: 'Des 2024 – Jun 2025' },
      title: { en: 'SMK Prakerin Front Office OJT (6 Months)', id: 'Prakerin Front Office SMK (6 Bulan)' },
      org: 'Holiday Inn Resort Bali Canggu',
    },
    {
      period: { en: 'Hospitality School', id: 'Pendidikan Vokasi' },
      title: { en: 'School Achievement Medal', id: 'Medali Penghargaan Sekolah' },
      org: 'SMK Pratama Widya Mandala Badung',
    },
    {
      period: { en: 'Published Work', id: 'Karya Terbit' },
      title: { en: 'Published Anthology Contributor', id: 'Kontributor Buku Antologi' },
      org: 'Halo Penulis · Aku dan Pilihan Terbaikku',
    },
  ],

  snapshots: [
    {
      src: './assets/cutout-bali-adat.png',
      tone: 'sand',
      tag: { en: 'Roots', id: 'Akar Budaya' },
      caption: {
        en: 'Balinese traditional attire & Badung roots',
        id: 'Busana adat Bali & akar budaya Badung',
      },
      alt: {
        en: 'Arya in Balinese traditional attire',
        id: 'Arya mengenakan busana adat Bali',
      },
    },
    {
      src: './assets/cutout-smk-visit.png',
      tone: 'sage',
      tag: { en: 'Hospitality', id: 'Perhotelan' },
      caption: {
        en: 'SMK Pratama Widya Mandala industry visit',
        id: 'Kunjungan industri SMK Pratama Widya Mandala',
      },
      alt: {
        en: 'Arya during SMK Pratama Widya Mandala hospitality visit',
        id: 'Arya saat kunjungan industri SMK Pratama Widya Mandala',
      },
    },
    {
      src: './assets/cutout-medal.png',
      tone: 'linen',
      tag: { en: 'Milestone', id: 'Pencapaian' },
      caption: {
        en: 'School milestone & achievement medal',
        id: 'Momen penghargaan & medali sekolah',
      },
      alt: {
        en: 'Arya holding his school achievement medal',
        id: 'Arya memegang medali penghargaan sekolah',
      },
    },
    {
      src: './assets/cutout-casual-kuta.png',
      tone: 'sand',
      tag: { en: 'Off Shift', id: 'Di Luar Shift' },
      caption: {
        en: 'Evening break around Kuta & Badung',
        id: 'Waktu santai sore di sekitar Kuta & Badung',
      },
      alt: {
        en: 'Arya in casual shirt during an evening break',
        id: 'Arya berbaju santai di sore hari',
      },
    },
  ],

  hobbies: [
    {
      id: 'pasraman',
      kind: 'app',
      shortLabel: 'Pasraman Aksara Bali',
      year: '2026 · v1.2.0',
      title: 'Pasraman Aksara Bali',
      logo: './assets/logo-pasraman.png',
      demoBg: 'warm',
      summary: {
        en: 'Updated to v1.2.0 (Prada Lontar edition) as an offline-capable PWA, Android app, and Windows desktop build. Covers 18 Wreastra, 16 Gantungan, 2 Gempelan, 10 Pangangge, Sanggar Nyurat Lontar ink canvas (Tingkih, Prada Mas, Arang), 4 Kalangan Pasanggihan challenge modes, guides Bagus Sastra & Sekar Laksmi, 424 passing automated tests, and an offline Pelog Selisir Rindik synth.',
        id: 'Diperbarui ke v1.2.0 (edisi Prada Lontar) sebagai PWA offline, aplikasi Android, dan build desktop Windows. Mencakup 18 Wreastra, 16 Gantungan, 2 Gempelan, 10 Pangangge, kanvas Sanggar Nyurat Lontar (Tingkih, Prada Mas, Arang), 4 mode Kalangan Pasanggihan, pemandu Bagus Sastra & Sekar Laksmi, 424 pengujian otomatis lulus, serta synth Rindik Pelog Selisir offline.',
      },
      facts: ['v1.2.0 Prada Lontar', '424 Passing Tests', 'Offline PWA · Android · Windows', 'Offline Pelog Rindik Audio'],
      links: [
        { label: { en: 'Live Web App (PWA)', id: 'Buka Web App (PWA)' }, url: 'https://aryandita.cv/pasraman-aksara-bali/', primary: true },
        { label: { en: 'itch.io', id: 'itch.io' }, url: 'https://aryandita-praftian.itch.io/pasraman-aksara-bali' },
        { label: { en: 'v1.2.0 Release', id: 'Rilis v1.2.0' }, url: 'https://github.com/Aryandita/pasraman-aksara-bali/releases/tag/v1.2.0' },
        { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/Aryandita/pasraman-aksara-bali' },
      ],
      demos: [
        {
          src: './assets/demo-pasraman-1.png',
          label: { en: 'Showcase', id: 'Ringkasan' },
          caption: {
            en: 'Prada Lontar multi-screen overview across Cakepan, Nyurat, and Pasanggihan.',
            id: 'Ringkasan multi-layar Prada Lontar meliputi Cakepan, Nyurat, dan Pasanggihan.',
          },
        },
        {
          src: './assets/demo-pasraman-2.png',
          label: { en: 'Desktop Home', id: 'Beranda Desktop' },
          caption: {
            en: 'Desktop layout featuring Balinese script lessons, daily progress, and quick study modules.',
            id: 'Tampilan desktop berisi pelajaran aksara Bali, progres harian, dan modul belajar cepat.',
          },
        },
        {
          src: './assets/demo-pasraman-3.png',
          label: { en: 'Sanggar Nyurat', id: 'Sanggar Nyurat' },
          caption: {
            en: 'Interactive Lontar ink writing canvas with Tingkih, Prada Mas, and Arang brushes.',
            id: 'Kanvas menulis lontar interaktif dengan kuas Tingkih, Prada Mas, dan Arang.',
          },
        },
        {
          src: './assets/demo-pasraman-4.png',
          label: { en: 'Mobile PWA', id: 'PWA Mobile' },
          caption: {
            en: 'Installable offline mobile view for learning 18 Wreastra, 16 Gantungan, and Basa Bali anywhere.',
            id: 'Tampilan mobile offline yang dapat dipasang untuk belajar 18 Wreastra, 16 Gantungan, dan Basa Bali di mana saja.',
          },
        },
      ],
      glyphs: [
        { char: 'ᬳ', latin: 'Ha', freq: 523.25 },
        { char: 'ᬦ', latin: 'Na', freq: 587.33 },
        { char: 'ᬘ', latin: 'Ca', freq: 659.25 },
        { char: 'ᬭ', latin: 'Ra', freq: 783.99 },
        { char: 'ᬓ', latin: 'Ka', freq: 880.0 },
      ],
    },
    {
      id: 'sitwithme',
      kind: 'app',
      shortLabel: 'Sit With Me',
      year: '2026 · v0.18.18',
      title: 'Sit With Me',
      logo: './assets/logo-sitwithme.png',
      summary: {
        en: 'Released at v0.18.18 (~1.3 MB portable Windows x64 C# 5.0 / WinForms app, zero NuGet dependencies, 22/22 mandatory WACK MSIX checks passing). Features Nara & Raka with a 74-pose 20-layer 2D rig, 11 themed work booths plus Cafe Corner upgrades, 250+ shop items, craving buffs, 27-page Memory Album, 6 custom 2D PNG skin slots, and optional offline or BYOK AI Chat.',
        id: 'Rilis v0.18.18 (berkas portabel Windows x64 ~1,3 MB C# 5.0 / WinForms tanpa dependensi NuGet, lulus 22/22 uji wajib WACK MSIX). Menghadirkan Nara & Raka dengan rig 2D 74 pose 20 lapis, 11 meja kerja beserta Pojok Kafe, 250+ item toko, mekanik ngidam, 27 halaman Album Kenangan, 6 slot skin 2D kustom, serta obrolan offline atau AI BYOK opsional.',
      },
      facts: ['v0.18.18 (~1.3 MB portable)', '11 Work Booths + Cafe Corner', '74-Pose Rig · 27 Album Pages', '22/22 WACK MSIX Pass'],
      links: [
        { label: { en: 'Play / Get on itch.io', id: 'Unduh di itch.io' }, url: 'https://aryandita-praftian.itch.io/sit-with-me', primary: true },
        { label: { en: 'Devlog 0.18.18', id: 'Devlog 0.18.18' }, url: 'https://aryandita-praftian.itch.io/sit-with-me/devlog/1879518/sit-with-me-01818-11-work-booths-auto-pet-27-page-album-stability-hardening' },
        { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/Aryandita/SitWithMe' },
      ],
      demos: [
        {
          src: './assets/demo-sitwithme-1.png',
          label: { en: 'Work Booths', id: 'Meja Kerja' },
          caption: {
            en: '11 themed work booths including Chef and Cafe Barista with Lv. 1–3 tool upgrades.',
            id: '11 meja kerja bertema termasuk Chef dan Cafe Barista lengkap dengan peningkatan alat Lv. 1–3.',
          },
        },
        {
          src: './assets/demo-sitwithme-2.png',
          label: { en: 'Care & Menu', id: 'Perawatan' },
          caption: {
            en: 'Main panel with Fullness, Hydration, Health, Mood bars, craving bubbles, and compact Quick Menu.',
            id: 'Panel utama dengan status Kenyang, Hidrasi, Sehat, Mood, gelembung ngidam, dan Menu Cepat.',
          },
        },
        {
          src: './assets/demo-sitwithme-3.png',
          label: { en: 'Themes & Shop', id: 'Tema & Toko' },
          caption: {
            en: '250+ shop items, 8 mix-and-match UI color themes, 5 button styles, and 4 icon packs.',
            id: '250+ item toko, 8 tema warna UI, 5 gaya tombol, dan 4 paket ikon.',
          },
        },
        {
          src: './assets/demo-sitwithme-4.png',
          label: { en: 'Memory Album', id: 'Album' },
          caption: {
            en: '27-page illustrated Memories Album capturing Tea Moments and keepsakes.',
            id: 'Album Kenangan 27 halaman berisi ilustrasi Momen Teh dan kenang-kenangan.',
          },
        },
        {
          src: './assets/demo-sitwithme-5.png',
          label: { en: 'Skins & Chat', id: 'Skin & Chat' },
          caption: {
            en: '6 custom 2D PNG skin slots plus optional Bring-Your-Own-Key AI Chat with Test Connection.',
            id: '6 slot skin PNG 2D kustom serta Chat AI opsional dengan tombol Uji Koneksi.',
          },
        },
      ],
    },
    {
      id: 'naura-v2',
      kind: 'app',
      shortLabel: 'Naura Hoshino V2',
      year: '2023 – 2026',
      title: 'Naura Hoshino V2',
      logo: './assets/logo-naura.png',
      summary: {
        en: 'Personal Discord community bot repository on GitHub (@Aryandita), recently updated with a multi-page web dashboard, refreshed Story Mode updates, and cleaner community leaderboards.',
        id: 'Repositori bot komunitas Discord pribadi di GitHub (@Aryandita) yang baru diperbarui dengan dashboard web multi-halaman, pembaruan Story Mode, dan papan peringkat komunitas yang lebih rapi.',
      },
      facts: ['Discord Community Bot', 'Multi-Page Web Dashboard', 'Story Mode & Leaderboards'],
      links: [
        { label: { en: 'View on GitHub', id: 'Lihat di GitHub' }, url: 'https://github.com/Aryandita/Naura-Hoshino-V2', primary: true },
      ],
    },
    {
      id: 'lucian-trilogy',
      kind: 'writing',
      shortLabel: "Lucian's Trilogy",
      year: '2021 – 2026',
      title: "Lucian's Magic Journey",
      subtitle: {
        en: 'Three-book fantasy trilogy · 53,944 words across 297 A5 pages',
        id: 'Trilogi fantasi 3 buku · 53.944 kata dalam 297 halaman A5',
      },
      summary: {
        en: 'Started in 6th grade and finished in 8th grade. Later revisited and edited into three clean A5 manuscripts with tables of contents: Book I Qioulet Disaster (23,433 words, 128 pages), Book II Eclipse Magic (14,892 words, 84 pages), and Book III Fractured Horizon (15,619 words, 85 pages).',
        id: 'Dimulai sejak kelas 6 SD dan tuntas di kelas 8 SMP. Disunting kembali menjadi tiga naskah A5 lengkap dengan daftar isi: Jilid I Qioulet Disaster (23.433 kata, 128 hal), Jilid II Eclipse Magic (14.892 kata, 84 hal), dan Jilid III Fractured Horizon (15.619 kata, 85 hal).',
      },
      facts: ['Qioulet Disaster · 128p', 'Eclipse Magic · 84p', 'Fractured Horizon · 85p', '53,944 words total'],
      volumes: [
        { vol: 'Book I', title: 'Qioulet Disaster', detail: '23,433 words · 128 A5 pages' },
        { vol: 'Book II', title: 'Eclipse Magic', detail: '14,892 words · 84 A5 pages' },
        { vol: 'Book III', title: 'Fractured Horizon', detail: '15,619 words · 85 A5 pages' },
      ],
      link: '',
    },
    {
      id: 'journey-anthology',
      kind: 'writing',
      shortLabel: "Agni's & Lisa's",
      year: '2024 – 2026',
      title: "Agni's Journey, Lisa's Journey & Anthology",
      subtitle: {
        en: 'Ongoing stories & Halo Penulis published contribution',
        id: 'Naskah lanjutan & kontribusi buku antologi Halo Penulis',
      },
      summary: {
        en: "Ongoing personal drafts exploring two different moods: Nusantara agrarian fantasy set in Desa Adhill (Agni's Journey) and a quiet psychological mystery (Lisa's Journey). Previously contributed a published piece to the Halo Penulis anthology book Aku dan Pilihan Terbaikku.",
        id: "Draf cerita pribadi dengan dua suasana berbeda: fantasi agraris Nusantara di Desa Adhill (Agni's Journey) dan misteri psikologis tenang (Lisa's Journey). Sebelumnya ikut menerbitkan tulisan dalam antologi Halo Penulis berjudul Aku dan Pilihan Terbaikku.",
      },
      facts: ["Agni's Journey (Desa Adhill)", "Lisa's Journey", 'Aku dan Pilihan Terbaikku'],
      volumes: [
        { vol: 'Draft I', title: "Agni's Journey", detail: 'Nusantara agrarian fantasy · Desa Adhill' },
        { vol: 'Draft II', title: "Lisa's Journey", detail: 'Quiet psychological mystery' },
        { vol: 'Published', title: 'Aku dan Pilihan Terbaikku', detail: 'Halo Penulis anthology book' },
      ],
      link: '',
    },
  ],

  resume: {
    en: {
      headline: 'Front Office & Guest Relations Trainee · Badung, Bali',
      location: 'Badung, Bali, Indonesia (WITA / UTC+8)',
      summary:
        'Hospitality Front Office trainee with two completed 6-month On-the-Job Training terms at Holiday Inn Resort Bali Canggu (144-room IHG resort). Experienced in warm guest greeting and escorting, Bellman & Concierge duties, telephone courtesy, Opera PMS basics, and disciplined 3-shift handovers. Communicates comfortably in Bahasa Indonesia, English, and Basa Bali.',
      education: [
        {
          period: '2026 – Present',
          program: 'Job Training Center · Front Office',
          institution: 'LPK Pratama Widya Mandala, Badung, Bali',
          detail: 'Completed a 6-month Front Office OJT term (Jun 2026 – Dec 2026) at Holiday Inn Resort Bali Canggu.',
        },
        {
          period: '2023 – 2026',
          program: 'Vocational High School (SMK) · Hospitality',
          institution: 'SMK Pratama Widya Mandala Badung, Bali',
          detail: 'Completed a 6-month Prakerin Front Office OJT term (Dec 2024 – Jun 2025) at Holiday Inn Resort Bali Canggu.',
        },
        {
          period: '2020 – 2023',
          program: 'Junior High School',
          institution: 'SMP Negeri 3 Mengwi, Badung, Bali',
          detail: 'General secondary education.',
        },
      ],
      languages: [
        { name: 'Bahasa Indonesia', level: 'Native' },
        { name: 'English', level: 'Intermediate (Spoken & Written)' },
        { name: 'Basa Bali', level: 'Native' },
      ],
      competencies: [
        'Warm Guest Greeting, Luggage Handling & Room Escort Procedures',
        'Basic Operation of Hotel Front Office Systems & Guest Administration',
        'Check-in / Check-out Support & 3-Shift Reception / Concierge Teamwork',
        'Guest Information, Local Directions & Clear English / Indonesian Communication',
        'Telephone Courtesy, Grooming & Hospitality SOP Standards',
        'Microsoft Office (Word, Excel, PowerPoint) for Daily Front Office Tasks',
      ],
      interests:
        "Personal hobbies outside work: writing fantasy fiction (Lucian's Magic Journey trilogy, Agni's & Lisa's Journey, and Halo Penulis anthology contributor) and small personal apps (Pasraman Aksara Bali v1.2.0, Sit With Me v0.18.18).",
    },
    id: {
      headline: 'Trainee Front Office & Layanan Tamu · Badung, Bali',
      location: 'Badung, Bali, Indonesia (WITA / UTC+8)',
      summary:
        'Kandidat Front Office perhotelan dengan dua periode On-the-Job Training masing-masing 6 bulan di Holiday Inn Resort Bali Canggu (resor IHG 144 kamar). Berpengalaman dalam menyambut dan mengantar tamu, tugas Bellman & Concierge, etika telepon, dasar Opera PMS, serta kesiapan kerja 3 shift menggunakan Bahasa Indonesia, Inggris, dan Basa Bali.',
      education: [
        {
          period: '2026 – Sekarang',
          program: 'Lembaga Pelatihan Kerja (LPK) · Front Office',
          institution: 'LPK Pratama Widya Mandala, Badung, Bali',
          detail: 'Menuntaskan OJT Front Office selama 6 bulan (Jun 2026 – Des 2026) di Holiday Inn Resort Bali Canggu.',
        },
        {
          period: '2023 – 2026',
          program: 'Sekolah Menengah Kejuruan (SMK) · Perhotelan',
          institution: 'SMK Pratama Widya Mandala Badung, Bali',
          detail: 'Menuntaskan Prakerin Front Office selama 6 bulan (Des 2024 – Jun 2025) di Holiday Inn Resort Bali Canggu.',
        },
        {
          period: '2020 – 2023',
          program: 'Sekolah Menengah Pertama (SMP)',
          institution: 'SMP Negeri 3 Mengwi, Badung, Bali',
          detail: 'Pendidikan menengah pertama.',
        },
      ],
      languages: [
        { name: 'Bahasa Indonesia', level: 'Penutur Asli' },
        { name: 'Bahasa Inggris', level: 'Menengah (Lisan & Tulisan)' },
        { name: 'Basa Bali', level: 'Penutur Asli' },
      ],
      competencies: [
        'Penyambutan Tamu, Penanganan Bagasi & Prosedur Pengantaran ke Kamar',
        'Pengoperasian Dasar Sistem Front Office Hotel & Administrasi Tamu',
        'Dukungan Check-in / Check-out & Kerja Sama Tim Resepsionis / Concierge 3 Shift',
        'Informasi Fasilitas Hotel, Petunjuk Arah Lokal & Komunikasi Jelas (ID / EN / Bali)',
        'Etika Telepon, Standar Grooming & Kedisiplinan SOP Perhotelan',
        'Microsoft Office (Word, Excel, PowerPoint) untuk Tugas Harian Front Office',
      ],
      interests:
        "Hobi di waktu luang: menulis cerita fantasi (trilogi Lucian's Magic Journey, Agni's & Lisa's Journey, dan kontributor antologi Halo Penulis) serta aplikasi pribadi (Pasraman Aksara Bali v1.2.0, Sit With Me v0.18.18).",
    },
  },
};

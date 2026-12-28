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
    // Isi angka internasional tanpa '+' atau spasi (contoh: '6281234567890') untuk mengaktifkan tombol WhatsApp
    whatsappNumber: '',
    whatsappPrefill: {
      en: 'Hello Arya, I viewed your Front Office portfolio at aryandita.cv and would like to discuss a hospitality opportunity in Bali.',
      id: 'Halo Arya, saya melihat portofolio Front Office Anda di aryandita.cv dan ingin berdiskusi mengenai peluang kerja perhotelan di Bali.',
    },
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
      avatar: './assets/spotlight-portrait.webp',
      cvPdf: './assets/CV-I-Gede-Aryandita-Praftian.pdf',
      cvAtsPdf: './assets/CV-I-Gede-Aryandita-Praftian-ATS.pdf',
      cvIdPdf: './assets/CV-I-Gede-Aryandita-Praftian-ID.pdf',
      ogImage: './assets/og-registration-slip.png',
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
        certificates: '/certificates',
        hobbies: '/after-hours',
        contact: '/contact',
        resume: 'Resume / CV',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu',
      },
      aria: {
        preloader: 'Om Swastyastu greeting',
        navPrimary: 'Primary Navigation',
        navMobile: 'Mobile Navigation',
        regSlip: 'Front Desk Registration Slip',
        hobbyTabs: 'Hobby Projects',
        demoThumbs: 'Demo screenshots',
        lightbox: 'Certificate or screenshot preview',
      },
      controls: {
        themeToggle: 'Switch between Daylight and Evening Desk theme',
        langToggle: 'EN / ID: switch language between English and Bahasa Indonesia',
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
      conciergePicks: {
        heading: 'Concierge Picks',
        meta: 'Canggu & Badung · Local Desk Notes',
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
      certificates: {
        heading: 'Certificates & Awards',
        meta: 'IHG Academy · LSP\u00A0DMI · Achievements & Publications',
        zoomHint: 'Click to inspect',
      },
      hobbies: {
        heading: 'After Hours',
        meta: 'Personal Hobbies & Writing',
        note: 'Writing and apps below are personal hobbies done in my free time. They are not listed as professional technical credentials on my Front Office CV.',
        visitRepo: 'View on GitHub',
        rindikHint: 'Tap a Balinese character to hear a soft Pelog Rindik tone:',
        demoLabel: 'App Preview',
        prevBtn: 'Prev',
        nextBtn: 'Next',
        zoomHint: 'Click screenshot to enlarge',
        writingLabel: 'Writing',
        appLabel: 'Personal App',
        gameLabel: 'Roblox Game',
        tryLiveBtn: 'Try Live Here',
        backToGalleryBtn: 'Screenshots',
        openFullscreenBtn: 'Fullscreen',
        theaterExpandBtn: 'Expand View',
        theaterCollapseBtn: 'Compact View',
        liveHint: 'Live interactive app from aryandita.cv/pasraman-aksara-bali/',
        nauraNote: 'Naura Hoshino V2 (v2.12.0) · Node.js 24 & discord.js v14 bot, 34-page web dashboard, 2.5D/3D Benua Adisha maps, Naura Wilds RPG, and 3D VRM mascot.',
        closeLightbox: 'Close preview',
      },
      contact: {
        note: 'For Front Office, Bellman, Concierge, or Daily Worker interviews in Bali, email is the fastest way to reach me.',
        copyBtn: 'Copy email',
        whatsappBtn: 'WhatsApp',
        toastCopied: 'Email copied: ',
        cvBtn: 'Resume / CV',
      },
      cv: {
        eyebrow: 'Curriculum Vitae · Front Office Hospitality',
        modeLabel: 'Choose CV format',
        tabHospitality: 'Hospitality CV (With Photo)',
        tabAts: 'ATS 1-Page CV (No Photo)',
        printBtn: 'Print / Save PDF',
        downloadBtn: 'Download PDF',
        downloadHospitality: 'Download Hospitality PDF',
        downloadAts: 'Download ATS PDF',
        whatsappBtn: 'WhatsApp',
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
        about: '/tentang',
        experience: '/pengalaman',
        skills: '/keahlian',
        certificates: '/sertifikat',
        hobbies: '/di-luar-shift',
        contact: '/kontak',
        resume: 'Lihat CV',
        menuOpen: 'Buka menu navigasi',
        menuClose: 'Tutup menu navigasi',
      },
      aria: {
        preloader: 'Salam pembuka Om Swastyastu',
        navPrimary: 'Navigasi Utama',
        navMobile: 'Navigasi Mobile',
        regSlip: 'Slip Registrasi Resepsionis',
        hobbyTabs: 'Proyek Hobi',
        demoThumbs: 'Tangkapan layar demo',
        lightbox: 'Pratinjau sertifikat atau tangkapan layar',
      },
      controls: {
        themeToggle: 'Ganti tema Meja Siang atau Meja Malam',
        langToggle: 'EN / ID: ganti bahasa antara English dan Bahasa Indonesia',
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
      conciergePicks: {
        heading: 'Rekomendasi Concierge',
        meta: 'Canggu & Badung · Catatan Meja Lokal',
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
      certificates: {
        heading: 'Sertifikat & Penghargaan',
        meta: 'IHG Academy · LSP\u00A0DMI · Prestasi & Publikasi',
        zoomHint: 'Klik untuk memperbesar',
      },
      hobbies: {
        heading: 'Di Luar Shift',
        meta: 'Hobi Pribadi & Tulisan',
        note: 'Tulisan cerita dan aplikasi di bawah ini murni hobi pribadi di waktu luang, bukan daftar keahlian teknis profesional di CV Front Office saya.',
        visitRepo: 'Lihat di GitHub',
        rindikHint: 'Klik aksara Bali di bawah untuk mendengar nada Rindik Pelog lembut:',
        demoLabel: 'Pratinjau Aplikasi',
        prevBtn: 'Sebelumnya',
        nextBtn: 'Berikutnya',
        zoomHint: 'Klik gambar untuk memperbesar',
        writingLabel: 'Tulisan',
        appLabel: 'Aplikasi Pribadi',
        gameLabel: 'Game Roblox',
        tryLiveBtn: 'Coba Langsung',
        backToGalleryBtn: 'Galeri',
        openFullscreenBtn: 'Layar Penuh',
        theaterExpandBtn: 'Mode Teater',
        theaterCollapseBtn: 'Ukuran Normal',
        liveHint: 'Aplikasi web interaktif langsung dari aryandita.cv/pasraman-aksara-bali/',
        nauraNote: 'Naura Hoshino V2 (v2.12.0) · Bot Node.js 24 & discord.js v14, dasbor web 34 halaman, peta 2.5D/3D Benua Adisha, RPG Naura Wilds, dan maskot 3D VRM.',
        closeLightbox: 'Tutup pratinjau',
      },
      contact: {
        note: 'Untuk wawancara posisi Front Office, Bellman, Concierge, atau Daily Worker di Bali, silakan hubungi langsung lewat email.',
        copyBtn: 'Salin email',
        whatsappBtn: 'WhatsApp',
        toastCopied: 'Email tersalin: ',
        cvBtn: 'Lihat CV',
      },
      cv: {
        eyebrow: 'Curriculum Vitae · Front Office Perhotelan',
        modeLabel: 'Pilih format CV',
        tabHospitality: 'CV Perhotelan (Dengan Foto)',
        tabAts: 'CV ATS 1 Halaman (Tanpa Foto)',
        printBtn: 'Cetak / Simpan PDF',
        downloadBtn: 'Unduh PDF',
        downloadHospitality: 'Unduh PDF (ID)',
        downloadAts: 'Unduh PDF ATS',
        whatsappBtn: 'WhatsApp',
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
        en: 'Completed a 6-month LPK On-the-Job Training term at a 144-room IHG resort in Canggu, supporting daily 3-shift reception, bell desk, motorbike valet, and concierge operations.',
        id: 'Menuntaskan On-the-Job Training LPK selama 6 bulan di resor IHG berkapasitas 144 kamar di Canggu, mendukung operasional harian 3 shift resepsionis, bell desk, valet khusus sepeda motor, dan concierge.',
      },
      responsibilities: {
        en: [
          'Greeted arriving resort guests warmly, handled luggage carefully during check-in/check-out, and escorted guests to rooms with facility briefings',
          'Managed motorbike valet parking service (motorbikes only) neatly and safely at the lobby entrance',
          'Compiled daily guest transportation recaps in Microsoft Excel to support accurate concierge records and shift handovers',
          'Handled guest inquiries promptly via WhatsApp and email, and conducted courtesy phone calls to check guest comfort',
        ],
        id: [
          'Menyambut tamu dengan hangat, menangani bagasi secara teliti saat check-in/check-out, dan mengantar ke kamar beserta pengenalan fasilitas',
          'Menangani layanan valet khusus sepeda motor secara tertib dan aman di area lobi resor',
          'Membuat rekap harian transportasi tamu di Microsoft Excel untuk mendukung pencatatan concierge dan serah terima shift',
          'Menangani pertanyaan tamu melalui WhatsApp dan email serta melakukan courtesy phone calls untuk memastikan kenyamanan tamu',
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
      period: { en: '2026 – Dec 2026', id: '2026 – Des 2026' },
      program: {
        en: 'Job Training Center · Front Office (Completed)',
        id: 'Lembaga Pelatihan Kerja (LPK) · Front Office (Selesai)',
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
  ],

  capabilities: [
    {
      title: { en: 'Hard Skills', id: 'Hard Skill' },
      items: {
        en: [
          'Front Office SOPs & check-in / check-out support',
          'Basic hotel Front Office systems (Opera PMS familiarity)',
          'Bellman duties, luggage tagging, room escorting & motorbike valet',
          'Guest inquiries via WhatsApp, email & courtesy phone calls',
          'Daily guest transportation recap in Microsoft Excel (plus Word & PowerPoint)',
        ],
        id: [
          'SOP Front Office & dukungan check-in / check-out',
          'Dasar sistem Front Office hotel (pengenalan Opera PMS)',
          'Tugas Bellman, pelabelan bagasi, pengantaran kamar & valet khusus sepeda motor',
          'Penanganan pertanyaan tamu via WhatsApp, email & courtesy phone calls',
          'Rekap harian transportasi tamu di Microsoft Excel (serta Word & PowerPoint)',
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

  conciergePicks: [
    {
      tag: { en: '01 · Airport & Traffic', id: '01 · Bandara & Lalu Lintas' },
      title: {
        en: 'Airport & Traffic Timing',
        id: 'Waktu Tempuh & Bandara',
      },
      desc: {
        en: 'Leave Canggu 3–3.5 hrs before domestic flights (4 hrs international). Sunset Road and Kerobokan tighten between 15:00–19:30; departures before 07:30 usually clear in ~50–60 minutes.',
        id: 'Sarankan tamu berangkat dari Canggu 3–3,5 jam sebelum penerbangan domestik (4 jam internasional). Sunset Road dan Kerobokan padat pukul 15.00–19.30; sebelum 07.30 biasanya ~50–60 menit.',
      },
    },
    {
      tag: { en: '02 · Remote Work', id: '02 · Kerja Jarak Jauh' },
      title: {
        en: 'Quiet Work & Coffee',
        id: 'Kerja Tenang & Kopi',
      },
      desc: {
        en: 'For guests taking morning calls, point them toward calmer cafés with steady Wi-Fi along Pererenan, Seseh, and Berawa side lanes between 08:00–11:30 instead of busy Batu Bolong.',
        id: 'Bagi tamu yang bekerja atau rapat pagi, arahkan ke kafe tenang ber-Wi-Fi stabil di jalur dalam Pererenan, Seseh, dan Berawa pukul 08.00–11.30 agar terhindar dari keramaian Batu Bolong.',
      },
    },
    {
      tag: { en: '03 · Golden Hour', id: '03 · Sore Hari' },
      title: {
        en: 'Sunset Beyond the Crowd',
        id: 'Senja Lebih Santai',
      },
      desc: {
        en: 'When Batu Bolong and Echo Beach peak near dusk, suggest Pererenan Beach, Cemagi, or Seseh around 17:30 for wider ocean horizons and a calmer late-afternoon pace.',
        id: 'Saat Batu Bolong dan Echo Beach mulai penuh menjelang magrib, rekomendasikan Pantai Pererenan, Cemagi, atau Seseh sekitar 17.30 untuk pandangan laut lepas dan suasana yang lebih tenang.',
      },
    },
    {
      tag: { en: '04 · Cultural Care', id: '04 · Etika Budaya' },
      title: {
        en: 'Temple & Cultural Etiquette',
        id: 'Etika & Busana Pura',
      },
      desc: {
        en: 'Remind guests to wear a kamen (sarong) and selendang (waist sash) with covered shoulders, speak softly during prayers, avoid stepping over canang sari, and check entry notices.',
        id: 'Ingatkan tamu mengenakan kamen (sarung) dan selendang dengan bahu tertutup, menjaga suara tenang saat sembahyang, tidak melangkahi canang sari, serta mematuhi papan etika pura.',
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
        en: 'School Achievement & Published Anthology',
        id: 'Prestasi Sekolah & Antologi Nasional',
      },
      desc: {
        en: 'Earned hospitality recognition during vocational school and was selected as a published author in the Halo Penulis anthology "Dia Sahabatku" (Batch 19, Detak Pustaka & Halo Penulis, Mar 2024), reflecting steady follow-through and clear communication.',
        id: 'Meraih penghargaan sekolah selama menempuh pendidikan perhotelan serta terpilih sebagai penulis antologi Halo Penulis "Dia Sahabatku" (Batch 19, Detak Pustaka & Halo Penulis, Mar 2024), cerminan ketekunan dan komunikasi yang rapi.',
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
      period: { en: 'Mar 2024', id: 'Mar 2024' },
      title: { en: 'Selected National Anthology Author', id: 'Penulis Terpilih Antologi Nasional' },
      org: 'Detak Pustaka & Halo Penulis · "Dia Sahabatku" (Batch 19)',
    },
  ],

  certificates: [
    {
      id: 'ihg-academy-front-office-2025',
      thumb: './assets/certificates/ihg-academy-front-office-2025-thumb.webp',
      full: './assets/certificates/ihg-academy-front-office-2025.webp',
      category: { en: 'IHG Academy', id: 'IHG Academy' },
      title: {
        en: 'Certificate of Graduation — Front Office',
        id: 'Sertifikat Kelulusan — Front Office',
      },
      issuer: 'Holiday Inn Resort Bali Canggu (IHG)',
      year: { en: 'Dec 2024 – Jun 2025', id: 'Des 2024 – Jun 2025' },
      caption: {
        en: 'IHG Academy Certificate of Graduation — Front Office, Holiday Inn Resort Bali Canggu (Dec 2024 – Jun 2025)',
        id: 'Sertifikat Kelulusan IHG Academy — Front Office, Holiday Inn Resort Bali Canggu (Des 2024 – Jun 2025)',
      },
    },
    {
      id: 'lsp-dmi-competency-perhotelan-2026',
      thumb: './assets/certificates/lsp-dmi-competency-perhotelan-2026-thumb.webp',
      full: './assets/certificates/lsp-dmi-competency-perhotelan-2026.webp',
      category: { en: 'Competency', id: 'Kompetensi' },
      title: {
        en: 'Certificate of Competency in Hospitality',
        id: 'Sertifikat Kompetensi Perhotelan',
      },
      issuer: 'LSP Dharma Mandala International · Competent',
      year: { en: 'May 2026', id: 'Mei 2026' },
      caption: {
        en: 'Certificate of Competency in Hospitality (Competent) — LSP Dharma Mandala International, May 2026',
        id: 'Sertifikat Kompetensi Perhotelan (Kompeten) — LSP Dharma Mandala International, Mei 2026',
      },
    },
    {
      id: 'lsp-dmi-daftar-kompetensi-2026',
      thumb: './assets/certificates/lsp-dmi-daftar-kompetensi-2026-thumb.webp',
      full: './assets/certificates/lsp-dmi-daftar-kompetensi-2026.webp',
      category: { en: 'Competency Units', id: 'Unit Kompetensi' },
      title: {
        en: 'Hospitality Competency Units Breakdown',
        id: 'Rincian Nilai Unit Kompetensi Perhotelan',
      },
      issuer: 'Front Office 86/87/88 · Housekeeping 83/83/83 (LSP\u00A0DMI)',
      year: { en: 'May 2026', id: 'Mei 2026' },
      caption: {
        en: 'Hospitality Competency Units Breakdown — Front Office 86/87/88 & Housekeeping 83/83/83, LSP\u00A0DMI, May 2026',
        id: 'Daftar Nilai Unit Kompetensi Perhotelan — Front Office 86/87/88 & Housekeeping 83/83/83, LSP\u00A0DMI, Mei 2026',
      },
    },
    {
      id: 'osp-2024-juara-harapan-1-english',
      thumb: './assets/certificates/osp-2024-juara-harapan-1-english-thumb.webp',
      full: './assets/certificates/osp-2024-juara-harapan-1-english.webp',
      category: { en: 'English Olympiad', id: 'Olimpiade Bahasa Inggris' },
      title: {
        en: '1st Honorable Mention / 4th National Rank',
        id: 'Juara Harapan 1 / Peringkat 4 Nasional',
      },
      issuer: 'National English Olympiad · Score 85 (A+), OSP 2024',
      year: { en: 'Jul 2024', id: 'Jul 2024' },
      caption: {
        en: 'National English Olympiad — 1st Honorable Mention / 4th National Rank (Score 85 / A+), OSP 2024, Jul 2024',
        id: 'Olimpiade Siswa Prestasi Nasional Bahasa Inggris — Juara Harapan 1 / Peringkat 4 Nasional (Skor 85 / A+), Jul 2024',
      },
    },
    {
      id: 'english-practice-tourism-site-2023',
      thumb: './assets/certificates/english-practice-tourism-site-2023-thumb.webp',
      full: './assets/certificates/english-practice-tourism-site-2023.webp',
      category: { en: 'English Fieldwork', id: 'Praktik Inggris' },
      title: {
        en: 'English Practice at Tourism Site',
        id: 'Praktik Bahasa Inggris di Daya Tarik Wisata',
      },
      issuer: 'Pantai Perancak, Canggu · Badung',
      year: { en: 'Dec 2023', id: 'Des 2023' },
      caption: {
        en: 'English Practice at Tourism Site — Pantai Perancak, Canggu (Dec 2023)',
        id: 'Praktik Bahasa Inggris di Daya Tarik Wisata — Pantai Perancak, Canggu (Des 2023)',
      },
    },
    {
      id: 'fire-safety-damkar-badung-2023',
      thumb: './assets/certificates/fire-safety-damkar-badung-2023-thumb.webp',
      full: './assets/certificates/fire-safety-damkar-badung-2023.webp',
      category: { en: 'Safety Training', id: 'Pelatihan K3' },
      title: {
        en: 'Fire Emergency & Safety Response Training',
        id: 'Pelatihan Tanggap Darurat & Keselamatan Kebakaran',
      },
      issuer: 'Badung Fire Department (Damkar Badung)',
      year: { en: 'Dec 2023', id: 'Des 2023' },
      caption: {
        en: 'Fire Emergency & Safety Response Training — Badung Fire Department (Damkar), Dec 2023',
        id: 'Pelatihan Tanggap Darurat & Keselamatan Kebakaran — Dinas Pemadam Kebakaran Badung, Des 2023',
      },
    },
    {
      id: 'juara-1-cerpen-bulan-bahasa-bali-2024',
      thumb: './assets/certificates/juara-1-cerpen-bulan-bahasa-bali-2024-thumb.webp',
      full: './assets/certificates/juara-1-cerpen-bulan-bahasa-bali-2024.webp',
      category: { en: '1st Place Award', id: 'Juara 1' },
      title: {
        en: '1st Place Short Story Writing — Bulan Bahasa Bali',
        id: 'Juara 1 Menulis Cerpen — Bulan Bahasa Bali',
      },
      issuer: 'SMK Pratama Widya Mandala Badung',
      year: { en: 'Feb 2024', id: 'Feb 2024' },
      caption: {
        en: '1st Place Short Story Writing — Bulan Bahasa Bali, SMK Pratama Widya Mandala Badung (Feb 2024)',
        id: 'Juara 1 Lomba Menulis Cerpen — Bulan Bahasa Bali, SMK Pratama Widya Mandala Badung (Feb 2024)',
      },
    },
    {
      id: 'halo-penulis-dia-sahabatku-2024',
      thumb: './assets/certificates/halo-penulis-dia-sahabatku-2024-thumb.webp',
      full: './assets/certificates/halo-penulis-dia-sahabatku-2024.webp',
      category: { en: 'Publication', id: 'Publikasi' },
      title: {
        en: 'Selected National Anthology Author — "Dia Sahabatku"',
        id: 'Penulis Terpilih Antologi Nasional — "Dia Sahabatku"',
      },
      issuer: 'Detak Pustaka & Halo Penulis',
      year: { en: 'Mar 2024', id: 'Mar 2024' },
      caption: {
        en: 'Selected National Anthology Author — "Dia Sahabatku" (Detak Pustaka & Halo Penulis, Mar 2024)',
        id: 'Penulis Terpilih Antologi Nasional — "Dia Sahabatku" (Detak Pustaka & Halo Penulis, Mar 2024)',
      },
    },
    {
      id: 'gsmb-nyalanesia-writing-2022',
      thumb: './assets/certificates/gsmb-nyalanesia-writing-2022-thumb.webp',
      full: './assets/certificates/gsmb-nyalanesia-writing-2022.webp',
      category: { en: 'Writing Certificate', id: 'Sertifikat Menulis' },
      title: {
        en: 'Writing Competency E-Certificate — GSMB 2022',
        id: 'E-Sertifikat Kompetensi Menulis — GSMB 2022',
      },
      issuer: 'Nyalanesia (Gerakan Sekolah Menulis Buku)',
      year: { en: 'Jul 2022', id: 'Jul 2022' },
      caption: {
        en: 'Writing Competency E-Certificate — GSMB 2022 (Nyalanesia, Jul 2022)',
        id: 'E-Sertifikat Kompetensi Menulis — GSMB 2022 (Nyalanesia, Jul 2022)',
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
      logo: './assets/logo-pasraman.webp',
      demoBg: 'warm',
      liveUrl: 'https://aryandita.cv/pasraman-aksara-bali/?embed=1',
      summary: {
        en: 'Published at v1.2.0 (Prada Lontar edition) with Basa Bali Alus copy, built using React, Capacitor (Android/iOS), Electron Windows, and an offline Service Worker PWA. Covers 18 Wreastra, 16 Gantungan, 2 Gempelan, 10 Pangangge, the Sanggar Nyurat Lontar ink canvas (Tingkih, Prada Mas, Arang) with a lazy-loaded Rust/WASM Tri Angga geometry engine, 4 Kalangan Pasanggihan modes, guides Bagus Sastra & Sekar Laksmi, 424+ passing tests, and an offline Pelog Selisir Rindik synth.',
        id: 'Dirilis pada v1.2.0 (edisi Prada Lontar) bernuansa Basa Bali Alus, dibangun dengan React, Capacitor (Android/iOS), desktop Windows, serta PWA dengan Service Worker offline. Mencakup 18 Wreastra, 16 Gantungan, 2 Gempelan, 10 Pangangge, kanvas Sanggar Nyurat Lontar (Tingkih, Prada Mas, Arang) dengan engine geometri Tri Angga Rust/WASM (lazy-load), 4 mode Kalangan Pasanggihan, maskot pemandu Bagus Sastra & Sekar Laksmi, 424+ uji otomatis lulus, serta synth Rindik Pelog Selisir offline.',
      },
      facts: {
        en: ['v1.2.0 Prada Lontar', 'Basa Bali Alus · Capacitor', 'Offline Service Worker PWA', 'Rust/WASM Geometry Engine'],
        id: ['v1.2.0 Prada Lontar', 'Basa Bali Alus · Capacitor', 'PWA Service Worker Offline', 'Engine Geometri Rust/WASM'],
      },
      links: [
        { label: { en: 'Open in Browser', id: 'Buka di Browser' }, url: 'https://aryandita.cv/pasraman-aksara-bali/', primary: true },
        { label: { en: 'itch.io', id: 'itch.io' }, url: 'https://aryandita-praftian.itch.io/pasraman-aksara-bali' },
        { label: { en: 'v1.2.0 Release', id: 'Rilis v1.2.0' }, url: 'https://github.com/Aryandita/pasraman-aksara-bali/releases/tag/v1.2.0' },
        { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/Aryandita/pasraman-aksara-bali' },
      ],
      demos: [
        {
          src: { en: './assets/demo-pasraman-1-en.webp', id: './assets/demo-pasraman-1.webp' },
          label: { en: 'Showcase', id: 'Ringkasan' },
          caption: {
            en: 'Prada Lontar multi-screen overview across Cakepan, Nyurat, and Pasanggihan.',
            id: 'Ringkasan multi-layar Prada Lontar meliputi Cakepan, Nyurat, dan Pasanggihan.',
          },
        },
        {
          src: './assets/demo-pasraman-2.webp',
          label: { en: 'Desktop Home', id: 'Beranda Desktop' },
          caption: {
            en: 'Desktop layout featuring Balinese script lessons, daily progress, and quick study modules.',
            id: 'Tampilan desktop berisi pelajaran aksara Bali, progres harian, dan modul belajar cepat.',
          },
        },
        {
          src: './assets/demo-pasraman-3.webp',
          label: { en: 'Sanggar Nyurat', id: 'Sanggar Nyurat' },
          caption: {
            en: 'Interactive Lontar ink writing canvas with Tingkih, Prada Mas, and Arang brushes.',
            id: 'Kanvas menulis lontar interaktif dengan kuas Tingkih, Prada Mas, dan Arang.',
          },
        },
        {
          src: './assets/demo-pasraman-4.webp',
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
      logo: './assets/logo-sitwithme.webp',
      summary: {
        en: 'Released at v0.18.18 (~1.3 MB portable Windows x64 C# 5.0 / WinForms app, zero NuGet dependencies, 22/22 mandatory WACK MSIX checks passing). Features Nara & Raka with a 74-pose 20-layer 2D rig, 11 themed work booths plus Cafe Corner upgrades, 250+ shop items, craving buffs, 27-page Memory Album, 6 custom 2D PNG skin slots, and optional offline or BYOK AI Chat.',
        id: 'Rilis v0.18.18 (berkas portabel Windows x64 ~1,3 MB C# 5.0 / WinForms tanpa dependensi NuGet, lulus 22/22 uji wajib WACK MSIX). Menghadirkan Nara & Raka dengan rig 2D 74 pose 20 lapis, 11 meja kerja beserta Pojok Kafe, 250+ item toko, mekanik ngidam, 27 halaman Album Kenangan, 6 slot skin 2D kustom, serta obrolan offline atau AI BYOK opsional.',
      },
      facts: {
        en: ['v0.18.18 (~1.3 MB portable)', '11 Work Booths + Cafe Corner', '74-Pose Rig · 27 Album Pages', '22/22 WACK MSIX Pass'],
        id: ['v0.18.18 (~1,3 MB portabel)', '11 Meja Kerja + Pojok Kafe', 'Rig 74 Pose · 27 Hal. Album', 'Lulus 22/22 Uji WACK MSIX'],
      },
      links: [
        { label: { en: 'Play / Get on itch.io', id: 'Unduh di itch.io' }, url: 'https://aryandita-praftian.itch.io/sit-with-me', primary: true },
        { label: { en: 'Devlog 0.18.18', id: 'Devlog 0.18.18' }, url: 'https://aryandita-praftian.itch.io/sit-with-me/devlog/1879518/sit-with-me-01818-11-work-booths-auto-pet-27-page-album-stability-hardening' },
        { label: { en: 'GitHub', id: 'GitHub' }, url: 'https://github.com/Aryandita/SitWithMe' },
      ],
      demos: [
        {
          src: './assets/demo-sitwithme-1.webp',
          label: { en: 'Work Booths', id: 'Meja Kerja' },
          caption: {
            en: '11 themed work booths including Chef and Cafe Barista with Lv. 1–3 tool upgrades.',
            id: '11 meja kerja bertema termasuk Chef dan Cafe Barista lengkap dengan peningkatan alat Lv. 1–3.',
          },
        },
        {
          src: './assets/demo-sitwithme-2.webp',
          label: { en: 'Care & Menu', id: 'Perawatan' },
          caption: {
            en: 'Main panel with Fullness, Hydration, Health, Mood bars, craving bubbles, and compact Quick Menu.',
            id: 'Panel utama dengan status Kenyang, Hidrasi, Sehat, Mood, gelembung ngidam, dan Menu Cepat.',
          },
        },
        {
          src: './assets/demo-sitwithme-3.webp',
          label: { en: 'Themes & Shop', id: 'Tema & Toko' },
          caption: {
            en: '250+ shop items, 8 mix-and-match UI color themes, 5 button styles, and 4 icon packs.',
            id: '250+ item toko, 8 tema warna UI, 5 gaya tombol, dan 4 paket ikon.',
          },
        },
        {
          src: './assets/demo-sitwithme-4.webp',
          label: { en: 'Memory Album', id: 'Album' },
          caption: {
            en: '27-page illustrated Memories Album capturing Tea Moments and keepsakes.',
            id: 'Album Kenangan 27 halaman berisi ilustrasi Momen Teh dan kenang-kenangan.',
          },
        },
        {
          src: './assets/demo-sitwithme-5.webp',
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
      year: '2023 – 2026 · v2.12.0',
      title: 'Naura Hoshino V2',
      logo: './assets/logo-naura.webp',
      summary: {
        en: 'Version v2.12.0 built with Node.js >=24 and discord.js v14 (Components V2) on a polyglot database (Supabase PostgreSQL, MongoDB, Redis, SQLite fallback). Features a 34-page Vite/Tailwind web dashboard with 3-pillar themes, the Naura Wilds survival RPG (closed-loop 5-currency economy, P2P auction hub, Kedai Kopitiam Adisha, 32 Achievement V2 tiers, 30-day login calendar), interactive 2.5D & 3D Benua Adisha dioramas across 7 regions, Lavalink v4 audio with Fish Audio AI DJ, and a 3D VRM mascot.',
        id: 'Versi v2.12.0 yang dibangun dengan Node.js >=24 dan discord.js v14 (Components V2) di atas arsitektur polyglot database (Supabase PostgreSQL, MongoDB, Redis, dan fallback SQLite). Dilengkapi dasbor web 34 halaman (Vite/Tailwind) dengan 3 pilar tema, RPG survival Naura Wilds (ekonomi 5 mata uang tertutup, lelang P2P, Kedai Kopitiam Adisha, 32 tingkat Achievement V2, kalender login 30 hari), diorama 2.5D & 3D Benua Adisha di 7 wilayah, pemutar musik Lavalink v4 dengan AI DJ Fish Audio, serta maskot 3D VRM.',
      },
      facts: {
        en: ['v2.12.0 · Node.js 24 & discord.js v14', '34-Page Dashboard · 3 Themes', 'Naura Wilds · 5-Currency RPG', '3D Benua Adisha & VRM Mascot'],
        id: ['v2.12.0 · Node.js 24 & discord.js v14', 'Dasbor 34 Hal. · 3 Pilar Tema', 'Naura Wilds · RPG 5 Mata Uang', 'Benua Adisha 3D & Maskot VRM'],
      },
      links: [
        { label: { en: 'View on GitHub', id: 'Lihat di GitHub' }, url: 'https://github.com/Aryandita/Naura-Hoshino-V2', primary: true },
      ],
    },
    {
      id: 'lost-archive',
      kind: 'game',
      shortLabel: 'The Lost Archive',
      year: '2026 · Roblox Studio',
      title: 'The Lost Archive (HRD Shift Malam)',
      summary: {
        en: 'Singleplayer 1940s post-WWII analog horror interview game built in Roblox Studio with strict Luau (--!strict). Play as a Night Shift HRD Officer across 7 shifts (23:00–04:00) screening semi-procedural applicants to meet daily quotas while detecting 9 escalating anomaly traits (from CV year mismatches and mutating resumes to Voice Stress Meter spikes, UV Speculum Lamp reflections, doppelgängers, and a Day-7 player-avatar clone) across 4 endings. Features server-authoritative validation, 7 custom Blender 3D desk props, 3 interrogation tones, bilingual ID/EN dialogue, and 26 voiced MP3 lines.',
        id: 'Game horror wawancara analog berlatar Eropa akhir PD II (1945–1946) yang dibangun di Roblox Studio menggunakan Luau strict (--!strict). Pemain berperan sebagai staf HRD Shift Malam selama 7 hari (23.00–04.00), menyaring pelamar semi-prosedural demi kuota harian sambil mendeteksi 9 trait anomali bertingkat (mulai dari kejanggalan tahun CV dan CV bermutasi hingga jarum Voice Meter, pantulan Speculum Lamp UV, doppelgänger, serta kloningan avatar pemain di Hari 7) dengan 4 ending. Dilengkapi validasi otoritas server penuh, 7 prop meja 3D Blender kustom, 3 nada interogasi, dialog dwibahasa ID/EN, dan 26 rekaman suara MP3.',
      },
      facts: {
        en: ['Roblox Studio · Luau --!strict', '7 Shifts · 9 Anomalies · 4 Endings', '7 Custom Blender 3D Props', 'Bilingual ID/EN · 26 Voiced Lines'],
        id: ['Roblox Studio · Luau --!strict', '7 Shift · 9 Anomali · 4 Ending', '7 Prop 3D Blender Kustom', 'Dwibahasa ID/EN · 26 Suara MP3'],
      },
      demos: [
        {
          src: './assets/demo-lost-archive-1.webp',
          label: { en: '1940s HRD Desk Props (Blender 3D)', id: 'Prop Meja HRD 1940-an (Blender 3D)' },
          caption: {
            en: 'Seven custom Blender 3D hero props: Hanging Lamp, Rotary Phone, Voice Stress Meter (dB), Speculum UV Lamp, Accept/Reject Stamps, and Containment Switch.',
            id: 'Tujuh prop meja 3D buatan Blender: Lampu Gantung, Telepon Putar, Voice Stress Meter (dB), Speculum Lamp UV, Stempel Terima/Tolak, dan Sakelar Containment.',
          },
        },
      ],
      link: '',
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
      facts: {
        en: ['Qioulet Disaster · 128p', 'Eclipse Magic · 84p', 'Fractured Horizon · 85p', '53,944 words total'],
        id: ['Qioulet Disaster · 128 hal', 'Eclipse Magic · 84 hal', 'Fractured Horizon · 85 hal', 'Total 53.944 kata'],
      },
      volumes: [
        { vol: { en: 'Book I', id: 'Buku I' }, title: 'Qioulet Disaster', detail: { en: '23,433 words · 128 A5 pages', id: '23.433 kata · 128 halaman A5' } },
        { vol: { en: 'Book II', id: 'Buku II' }, title: 'Eclipse Magic', detail: { en: '14,892 words · 84 A5 pages', id: '14.892 kata · 84 halaman A5' } },
        { vol: { en: 'Book III', id: 'Buku III' }, title: 'Fractured Horizon', detail: { en: '15,619 words · 85 A5 pages', id: '15.619 kata · 85 halaman A5' } },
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
        en: "Ongoing personal drafts exploring two different moods: Nusantara agrarian fantasy set in Desa Adhill (Agni's Journey) and a quiet psychological mystery (Lisa's Journey). Previously selected as a published author in the Halo Penulis anthology \"Dia Sahabatku\" (Writing Competition Batch 19, Detak Pustaka & Halo Penulis, Mar 2024).",
        id: "Draf cerita pribadi dengan dua suasana berbeda: fantasi agraris Nusantara di Desa Adhill (Agni's Journey) dan misteri psikologis tenang (Lisa's Journey). Sebelumnya terpilih sebagai penulis dalam antologi Halo Penulis berjudul \"Dia Sahabatku\" (Lomba Menulis Batch 19, Detak Pustaka & Halo Penulis, Mar 2024).",
      },
      facts: {
        en: ["Agni's Journey (Desa Adhill)", "Lisa's Journey", 'Dia Sahabatku (Batch 19)'],
        id: ["Agni's Journey (Desa Adhill)", "Lisa's Journey", 'Dia Sahabatku (Batch 19)'],
      },
      volumes: [
        { vol: { en: 'Draft I', id: 'Draf I' }, title: "Agni's Journey", detail: { en: 'Nusantara agrarian fantasy · Desa Adhill', id: 'Fantasi agraris Nusantara · Desa Adhill' } },
        { vol: { en: 'Draft II', id: 'Draf II' }, title: "Lisa's Journey", detail: { en: 'Quiet psychological mystery', id: 'Misteri psikologis tenang' } },
        { vol: { en: 'Published', id: 'Terbit' }, title: 'Dia Sahabatku', detail: { en: 'Detak Pustaka & Halo Penulis · Batch 19 (Mar 2024)', id: 'Detak Pustaka & Halo Penulis · Batch 19 (Mar 2024)' } },
      ],
      link: '',
    },
  ],

  resume: {
    en: {
      headline: 'Front Office & Guest Relations Trainee · Badung, Bali',
      location: 'Badung, Bali, Indonesia',
      linkedinDisplay: 'linkedin.com/in/aryandita-praftian-00032732a',
      availability: 'Availability: Immediate (Jan 2027) · Ready for 3-Shift & Weekends · Daily Worker / Full-Time',
      summary:
        'Hospitality Front Office trainee with two completed 6-month On-the-Job Training terms at Holiday Inn Resort Bali Canggu (144-room IHG resort). Experienced in warm guest greeting and escorting, Bellman & Concierge duties (including motorbike valet), daily guest transportation recaps in Microsoft Excel, guest inquiries via WhatsApp and email, courtesy phone calls, Opera PMS basics, and disciplined 3-shift handovers in Bahasa Indonesia, English, and Basa Bali.',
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
      ],
      languages: [
        { name: 'Bahasa Indonesia', level: 'Native' },
        { name: 'English', level: 'Intermediate (Spoken/Written)' },
        { name: 'Basa Bali', level: 'Native' },
      ],
      competencies: [
        'Warm Guest Greeting, Luggage Handling, Room Escort & Motorbike Valet',
        'Daily Guest Transportation Recap in Microsoft Excel (plus Word & PowerPoint)',
        'Guest Inquiries via WhatsApp & Email, plus Courtesy Phone Calls',
        'Check-in / Check-out Support & 3-Shift Reception / Concierge Teamwork',
        'Basic Operation of Hotel Front Office Systems (Opera PMS Familiarity)',
        'Guest Information, Local Directions & Grooming / Hospitality SOP Standards',
      ],
      interests:
        "Personal hobbies outside work: writing fantasy fiction (Lucian's Magic Journey trilogy, Agni's & Lisa's Journey, and Halo Penulis \"Dia Sahabatku\" anthology author) and small personal apps (Pasraman Aksara Bali v1.2.0, Sit With Me v0.18.18).",
    },
    id: {
      headline: 'Trainee Front Office & Layanan Tamu · Badung, Bali',
      location: 'Badung, Bali, Indonesia',
      linkedinDisplay: 'linkedin.com/in/aryandita-praftian-00032732a',
      availability: 'Ketersediaan: Segera (Jan 2027) · Siap 3 Shift & Akhir Pekan · Daily Worker / Full-Time',
      summary:
        'Kandidat Front Office perhotelan dengan dua periode On-the-Job Training masing-masing 6 bulan di Holiday Inn Resort Bali Canggu (resor IHG 144 kamar). Berpengalaman dalam menyambut dan mengantar tamu, tugas Bellman & Concierge (termasuk valet khusus sepeda motor), rekap harian transportasi tamu di Microsoft Excel, pertanyaan tamu via WhatsApp & email, courtesy phone calls, dasar Opera PMS, serta kesiapan kerja 3 shift menggunakan Bahasa Indonesia, Inggris, dan Basa Bali.',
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
      ],
      languages: [
        { name: 'Bahasa Indonesia', level: 'Penutur Asli' },
        { name: 'Bahasa Inggris', level: 'Menengah (Lisan/Tulisan)' },
        { name: 'Basa Bali', level: 'Penutur Asli' },
      ],
      competencies: [
        'Penyambutan Tamu, Penanganan Bagasi, Pengantaran Kamar & Valet Khusus Sepeda Motor',
        'Rekap Harian Transportasi Tamu di Microsoft Excel (serta Word & PowerPoint)',
        'Penanganan Pertanyaan Tamu via WhatsApp & Email serta Courtesy Phone Calls',
        'Dukungan Check-in / Check-out & Kerja Sama Tim Resepsionis / Concierge 3 Shift',
        'Pengoperasian Dasar Sistem Front Office Hotel (Pengenalan Opera PMS)',
        'Informasi Fasilitas Hotel, Petunjuk Arah Lokal & Standar Grooming / SOP Perhotelan',
      ],
      interests:
        "Hobi di waktu luang: menulis cerita fantasi (trilogi Lucian's Magic Journey, Agni's & Lisa's Journey, serta penulis antologi Halo Penulis \"Dia Sahabatku\") dan aplikasi pribadi (Pasraman Aksara Bali v1.2.0, Sit With Me v0.18.18).",
    },
  },
};

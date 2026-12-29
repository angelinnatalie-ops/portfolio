/* ==========================================================================
   Content & Bilingual Data (ID / EN) — Angelin Natalia Napitupulu
   Polished HR-focused copywriting · 100% synced with verified CV/Jira/QA facts.
   Skills & Tools embedded directly inside each Project card and detail modal.
   ========================================================================== */

window.SITE_DATA = {
  email: "napitupuluangelin@gmail.com",
  phone: "+62 813-6072-6474",
  waUrl: "https://wa.me/6281360726474",
  linkedinUrl: "https://www.linkedin.com/in/angelinataliee",
  linkedinLabel: "linkedin.com/in/angelinataliee",

  i18n: {
    id: {
      brand_txt: "PORTOFOLIO",
      nav_home: "Beranda",
      nav_exp: "Pengalaman",
      nav_proj: "Proyek",
      nav_contact: "Kontak",
      theme_dark: "Dark",
      theme_light: "Light",
      footer_note: "© 2026 Angelin Natalia Napitupulu · Binjai / Medan, Sumatera Utara",
      footer_updated: "Terakhir diperbarui: Des 2026",
      toast_copied: "Email berhasil disalin",

      // HOME
      hero_role: "IT Project Management · Software QA · Project Operations",
      hero_desc: "Mengawal sprint mingguan dan workflow Jira proyek DiGASSS (TIF Regional I), memvalidasi kualitas rilis web & mobile, serta menjaga pelaporan klien tetap rapi dan terukur.",
      hero_cta_proj: "Lihat Proyek →",
      hero_cta_contact: "Hubungi Saya",
      hero_cta_copy: "Salin Email",
      profile_loc: "Binjai, Sumatera Utara",
      profile_org: "Proyek DiGASSS · TIF Regional I",
      m1_lbl: "Story Selesai",
      m1_sub: "40 Rekon · 4 Live",
      m2_lbl: "Capaian Okt 2026",
      m2_sub: "Target 160 SP TIF",
      m3_lbl: "Test Case Manual",
      m3_sub: "599 Positif · 66 Negatif",
      m4_lbl: "Bug Pre-Release",
      m4_sub: "dari 23 Fail Report",

      home_proj_eyebrow: "Sorotan Proyek",
      home_proj_title: "Karya Utama & Bukti Kerja",
      home_proj_sub: "Setiap studi kasus memuat alur kerja, tools yang digunakan, hasil terukur, dan bukti aman NDA.",
      other_lbl: "Proyek Lainnya:",
      other_all: "Lihat Semua Proyek (5) →",

      // PROJECT CARDS (with project-linked skills & tools)
      p1_tag: "01 · IT PM",
      p1_role: "IT PM Intern · TIF Reg I",
      p1_title: "DiGASSS: Standardisasi Jira & Sprint",
      p1_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Masalah</span><span class='proj-pr-val'>Tiket tanpa DoD &amp; panduan uji; sprint awal Okt overload (101 SP).</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Hasil</span><span class='proj-pr-val res'><strong>357/434 tiket</strong> terstandar · <strong>40 Rekon, 4 Live</strong> · <strong>171/160 SP</strong>.</span></div>",
      p1_tools: "<span class='proj-chip'>Jira</span><span class='proj-chip'>PRD Breakdown</span><span class='proj-chip'>Sprint Control</span><span class='proj-chip'>Client Reporting</span>",
      p1_period: "Agu 2026 – Sekarang",

      p2_tag: "02 · Manual QA",
      p2_role: "QA Intern · 3 Bulan",
      p2_title: "DiGASSS: Validasi Web & Mobile",
      p2_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Masalah</span><span class='proj-pr-val'>Risiko bug akses, dokumen &amp; UI sebelum rilis klien.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Hasil</span><span class='proj-pr-val res'><strong>669 test case</strong> · <strong>20 High bug</strong> tertangkap (<strong>14 fixed</strong>).</span></div>",
      p2_tools: "<span class='proj-chip'>Web &amp; Mobile</span><span class='proj-chip'>RBAC</span><span class='proj-chip'>Figma</span><span class='proj-chip'>UAT</span>",
      p2_period: "Apr – Jun 2026",

      p3_tag: "03 · Playwright",
      p3_role: "QA Intern · 1 Bulan",
      p3_title: "DiGASSS: Optimasi Login OTP E2E",
      p3_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Masalah</span><span class='proj-pr-val'>Login, CAPTCHA &amp; OTP diulang manual di tiap run test.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Hasil</span><span class='proj-pr-val res'><strong>3 script E2E (76 assertion)</strong> · OTP cukup <strong>1× per sesi</strong>.</span></div>",
      p3_tools: "<span class='proj-chip'>Playwright</span><span class='proj-chip'>JavaScript</span><span class='proj-chip'>Node.js</span><span class='proj-chip'>storageState</span>",
      p3_period: "Jul 2026",

      p4_tag: "04 · Tugas Akhir",
      p4_role: "Developer & Tester · USU",
      p4_title: "Sistem Informasi LKP BEST Binjai",
      p4_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Masalah</span><span class='proj-pr-val'>Butuh media info kursus web bebas error saat digunakan.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Hasil</span><span class='proj-pr-val res'>Website selesai dengan <strong>manual testing</strong> &amp; <strong>perbaikan bug login</strong>.</span></div>",
      p4_tools: "<span class='proj-chip'>Web Dev</span><span class='proj-chip'>Manual Testing</span><span class='proj-chip'>Bug Report</span>",
      p4_period: "2022 – 2023",

      p5_tag: "05 · Administrasi",
      p5_role: "Admin Intern · Bengkel Meter",
      p5_title: "Data Uji Meter PDAM Tirtanadi",
      p5_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Masalah</span><span class='proj-pr-val'>Data uji meter &amp; arsip surat butuh pencatatan rapi dan cepat dicari.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Hasil</span><span class='proj-pr-val res'>Rekap Excel tervalidasi &amp; <strong>systematic filing</strong> divisi tertata.</span></div>",
      p5_tools: "<span class='proj-chip'>Microsoft Excel</span><span class='proj-chip'>Data Validation</span><span class='proj-chip'>Filing</span>",
      p5_period: "Jun – Jul 2022",
      open_detail: "Lihat Detail →",

      // EXPERIENCE PAGE (2-Column Timeline)
      exp_eyebrow: "Riwayat Karier",
      exp_title: "Pengalaman Kerja",
      exp_lead: "Tiga peran nyata dari administrasi operasional, QA manual dan automation, hingga pengelolaan sprint di proyek DiGASSS.",
      lbl_outcomes: "Hasil utama",
      lbl_see_proof: "Lihat detail proyek →",

      exp1_role: "IT Project Manager Intern",
      exp1_period: "Agustus 2026 – Sekarang",
      exp1_org: "PT Qansa Solusi Indonesia, Medan (Proyek DiGASSS, TIF Regional I)",
      exp1_sum: "Memecah PRD menjadi backlog Jira yang siap dikerjakan, memantau sprint 2 Developer dan 2 QA, serta menjaga laporan klien tetap transparan.",
      exp1_b1: "<strong>Delivery Fitur:</strong> Mengawal <strong>10 modul dan fitur bisnis</strong> hingga <strong>40 Story Rekon</strong> dan <strong>4 Live Production (765 SP)</strong>.",
      exp1_b2: "<strong>Standardisasi Jira:</strong> Melengkapi <strong>357 dari 434 tiket</strong> sejak Sep 2026 dengan Definition of Done, PIC, Story Point, dan panduan uji QA agar serah tugas jelas.",
      exp1_b3: "<strong>Kontrol Kapasitas:</strong> Menetapkan batas <strong>40–45 SP/minggu</strong> setelah evaluasi overload awal Oktober (101 SP, 0 SP Rekon), menghasilkan <strong>171/160 SP</strong> pada Oktober 2026.",
      exp1_b4: "<strong>Pelaporan &amp; Rekap:</strong> Menyusun <strong>daily update</strong> tim, <strong>weekly report klien</strong> setiap Jumat, evaluasi bulanan, dan rekap SP Rekon untuk <strong>payroll 2 Developer</strong>.",

      exp2_role: "Software Quality Assurance Intern",
      exp2_period: "April – Juli 2026",
      exp2_org: "PT Qansa Solusi Indonesia, Medan (Proyek DiGASSS)",
      exp2_sum: "Menggabungkan 3 bulan manual testing web & mobile dengan 1 bulan dasar Playwright automation pada modul operasional utama.",
      exp2_b1: "<strong>Manual Testing (3 Bulan):</strong> Mengeksekusi <strong>669 test case</strong> (599 positif, 66 negatif) lintas user role, termasuk regression testing saat alur bisnis berubah.",
      exp2_b2: "<strong>Pelaporan &amp; Retest Bug:</strong> Mencatat <strong>23 Fail Report</strong> (<strong>20 Severity High</strong>, 3 Low), melaporkan isu harian ke tim, dan melakukan retest hingga <strong>14 temuan fixed</strong> sebelum rilis.",
      exp2_b3: "<strong>UI/UX Mobile &amp; UAT:</strong> Memeriksa kesesuaian layar mobile terhadap Figma, menyiapkan <strong>User Acceptance Testing (UAT)</strong>, dan mengirim <strong>weekly report QA setiap Jumat</strong>.",
      exp2_b4: "<strong>Dasar Playwright (1 Bulan):</strong> Membangun <strong>3 script happy path E2E</strong> (JavaScript, Node.js, <strong>76 assertion</strong>) dengan auth.setup.js (storageState) agar CAPTCHA dan OTP cukup sekali per sesi.",

      exp3_role: "Admin Intern (Unit Bengkel Meter)",
      exp3_period: "Juni – Juli 2022",
      exp3_org: "PDAM Tirtanadi Medan Kota",
      exp3_sum: "Menjaga akurasi data uji meter, tertib administrasi surat, dan kerapian arsip harian Unit Bengkel Meter.",
      exp3_b1: "<strong>Validasi Data &amp; Arsip:</strong> Memvalidasi catatan uji meter di Microsoft Excel serta menerapkan systematic filing surat masuk/keluar agar laporan akurat dan dokumen cepat ditemukan.",

      edu_title: "Pendidikan",
      edu_deg: "D3 Teknik Informatika, IPK 3,70 / 4,00",
      edu_fp: "Tugas Akhir: Website Sistem Informasi LKP BEST Binjai (2022 – 2023)",
      lang_title: "Bahasa",
      lang_v: "Bahasa Indonesia (Native) · Bahasa Inggris (Basic, mampu membaca dokumentasi teknis)",

      // PROJECTS PAGE
      proj_eyebrow: "Bukti Kerja",
      proj_title: "Proyek & Dokumentasi",
      proj_lead: "Lima studi kasus ringkas lengkap dengan tools yang dipakai di lapangan dan bukti aman NDA.",
      f_all: "Semua (5)",
      f_pm: "IT PM (1)",
      f_qa: "QA & Automation (2)",
      f_other: "Lainnya (2)",

      art_eyebrow: "Artifacts Vault",
      art_title: "Contoh Format Dokumentasi",
      art_sub: "Template kerja harian yang disamarkan dari seluruh data sensitif klien.",
      tab_jira: "Template Tiket Jira",
      tab_bug: "Contoh Bug Report",
      tab_weekly: "Format Weekly Report",
      art_jira_html: "<div class='jira-ba'><div class='jira-card'><div class='jira-head'><span class='jira-key'>CONTOH · SEBELUM</span><span class='pill'>Tanpa Standar</span></div><div style='font-weight:600; margin-bottom:6px;'>Update halaman filter laporan</div><p style='font-size:12.8px; color:var(--muted);'>Catatan singkat Developer saja. Belum ada Definition of Done, PIC/SP, maupun langkah uji untuk QA.</p></div><div class='jira-card after'><div class='jira-head'><span class='jira-key'>PRJ-104 · Subtask · 2 SP</span><span class='pill'>Format Baru (357/434)</span></div><div style='font-weight:700; margin-bottom:6px;'>Validasi filter &amp; export laporan (Disamarkan)</div><div class='jira-sec'><div class='jira-sec-title'>Action Items &amp; Target File</div><p style='font-size:12.8px; color:var(--muted);'>Sesuaikan parameter filter tanggal/status dan kolom export mengikuti spesifikasi resmi klien.</p></div><div class='jira-sec'><div class='jira-sec-title'>Definition of Done (DoD)</div><ul class='jira-todo'><li>Filter berjalan tanpa error 500 di staging.</li><li>Kolom file export sesuai spesifikasi.</li></ul></div><div class='jira-sec'><div class='jira-sec-title'>Panduan QA Testing</div><p style='font-size:12.8px; color:var(--muted);'>Uji filter valid &amp; kosong → <strong>Pass</strong> jika data akurat dan file terbuka utuh; <strong>Revisi</strong> jika kolom hilang atau error.</p></div></div></div>",
      art_bug_html: "<div class='table-wrap'><table class='data-table'><thead><tr><th>Tipe</th><th>Skenario (Disamarkan)</th><th>Expected Result</th><th>Status</th></tr></thead><tbody><tr><td><strong>RBAC · High</strong></td><td>Akses tombol tambah data memakai role tanpa izin.</td><td>Tombol tersembunyi atau aksi ditolak sesuai hak akses.</td><td style='color:var(--text); font-weight:700;'>Fixed</td></tr><tr><td><strong>Sync · High</strong></td><td>Ubah status di mobile lalu periksa tampilan web.</td><td>Timeline mobile dan web menampilkan status yang sama.</td><td style='color:var(--text); font-weight:700;'>Fixed</td></tr></tbody></table></div>",
      art_weekly_html: "<div class='table-wrap'><table class='data-table'><thead><tr><th>Bagian Laporan (Jumat)</th><th>Isi Utama</th><th>Format Ringkas</th></tr></thead><tbody><tr><td><strong>1. Status Sprint</strong></td><td>Ringkasan makro sprint berjalan.</td><td>On Progress / Done</td></tr><tr><td><strong>2. Matriks Status Tiket</strong></td><td>Posisi item dari To Do hingga Rekon.</td><td>To Do · In Progress · Revisi · Rekon</td></tr><tr><td><strong>3. Kendala &amp; Solusi</strong></td><td>Diisi hanya jika ada blocker nyata.</td><td>Blocker A → Solusi B (atau &quot;-&quot;)</td></tr><tr><td><strong>4. Rekap SP Rekon</strong></td><td>Capaian per Developer vs kuota SPK.</td><td>Dev A / Dev B · Total SP Rekon</td></tr></tbody></table></div>",

      bts_eyebrow: "Standar Kerja",
      bts_title: "Fokus Utama Eksekusi",
      bts_sub: "Tiga kebiasaan kerja yang dijaga di setiap sprint.",
      bts1_tag: "Spec Audit",
      bts1_t: "Cocokkan ke Dokumen Klien",
      bts1_d: "Memastikan tiket Jira selalu selaras dengan dokumen resmi klien sebelum dikerjakan dan diuji.",
      bts2_tag: "Delivery Flow",
      bts2_t: "Cegah Antrean & Bottleneck",
      bts2_d: "Menyiapkan task berikutnya dan panduan uji lebih awal agar waktu tim tidak terbuang menunggu.",
      bts3_tag: "Quality Mindset",
      bts3_t: "Prioritaskan Risiko Utama",
      bts3_d: "Memeriksa hak akses, validasi data, dokumen, dan alur bisnis inti lebih dulu sebelum rilis.",

      // CONTACT PAGE
      ct_eyebrow: "Kontak",
      ct_title: "Mari Berdiskusi",
      ct_lead: "Terbuka untuk peluang kerja dan diskusi di bidang IT Project Management, Software QA, maupun Project Operations.",
      ct_email_lbl: "Email",
      ct_email_btn: "Kirim Email ↗",
      ct_wa_lbl: "WhatsApp",
      ct_wa_btn: "Buka WhatsApp ↗",
      ct_li_lbl: "LinkedIn",
      ct_li_btn: "Buka LinkedIn ↗",
      ct_loc_title: "Lokasi & Preferensi Kerja",
      ct_loc_val: "Binjai / Medan, Sumatera Utara · Fleksibel untuk onsite, hybrid, maupun remote."
    },

    en: {
      brand_txt: "PORTFOLIO",
      nav_home: "Home",
      nav_exp: "Experience",
      nav_proj: "Projects",
      nav_contact: "Contact",
      theme_dark: "Dark",
      theme_light: "Light",
      footer_note: "© 2026 Angelin Natalia Napitupulu · Binjai / Medan, Indonesia",
      footer_updated: "Last updated: Dec 2026",
      toast_copied: "Email copied to clipboard",

      // HOME
      hero_role: "IT Project Management · Software QA · Project Operations",
      hero_desc: "Coordinates weekly sprints and Jira workflows on DiGASSS (TIF Regional I), validates web & mobile releases, and keeps client reporting sharp and measurable.",
      hero_cta_proj: "View Projects →",
      hero_cta_contact: "Contact Me",
      hero_cta_copy: "Copy Email",
      profile_loc: "Binjai, North Sumatra",
      profile_org: "DiGASSS Project · TIF Regional I",
      m1_lbl: "Stories Delivered",
      m1_sub: "40 Rekon · 4 Live",
      m2_lbl: "Oct 2026 Output",
      m2_sub: "160 SP TIF Target",
      m3_lbl: "Manual Test Cases",
      m3_sub: "599 Positive · 66 Negative",
      m4_lbl: "Pre-Release Bugs",
      m4_sub: "of 23 Fail Reports",

      home_proj_eyebrow: "Featured Projects",
      home_proj_title: "Key Work & Evidence",
      home_proj_sub: "Each case study pairs the workflow, tools used, measurable results, and NDA-safe proof.",
      other_lbl: "Other Projects:",
      other_all: "View All Projects (5) →",

      // PROJECT CARDS
      p1_tag: "01 · IT PM",
      p1_role: "IT PM Intern · TIF Reg I",
      p1_title: "DiGASSS: Jira Standardization & Sprint",
      p1_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Problem</span><span class='proj-pr-val'>Tickets lacked DoD &amp; QA guides; early Oct sprint overloaded (101 SP).</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Result</span><span class='proj-pr-val res'><strong>357/434 tickets</strong> standardized · <strong>40 Rekon, 4 Live</strong> · <strong>171/160 SP</strong>.</span></div>",
      p1_tools: "<span class='proj-chip'>Jira</span><span class='proj-chip'>PRD Breakdown</span><span class='proj-chip'>Sprint Control</span><span class='proj-chip'>Client Reporting</span>",
      p1_period: "Aug 2026 – Present",

      p2_tag: "02 · Manual QA",
      p2_role: "QA Intern · 3 Months",
      p2_title: "DiGASSS: Web & Mobile Validation",
      p2_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Problem</span><span class='proj-pr-val'>Risk of role-access, file &amp; mobile UI bugs reaching client release.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Result</span><span class='proj-pr-val res'><strong>669 test cases</strong> · <strong>20 High bugs</strong> caught (<strong>14 fixed</strong>).</span></div>",
      p2_tools: "<span class='proj-chip'>Web &amp; Mobile</span><span class='proj-chip'>RBAC</span><span class='proj-chip'>Figma</span><span class='proj-chip'>UAT</span>",
      p2_period: "Apr – Jun 2026",

      p3_tag: "03 · Playwright",
      p3_role: "QA Intern · 1 Month",
      p3_title: "DiGASSS: Reusable OTP E2E Setup",
      p3_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Problem</span><span class='proj-pr-val'>Manual login, CAPTCHA &amp; OTP repeated on every test run.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Result</span><span class='proj-pr-val res'><strong>3 E2E scripts (76 assertions)</strong> · OTP run <strong>1× per session</strong>.</span></div>",
      p3_tools: "<span class='proj-chip'>Playwright</span><span class='proj-chip'>JavaScript</span><span class='proj-chip'>Node.js</span><span class='proj-chip'>storageState</span>",
      p3_period: "Jul 2026",

      p4_tag: "04 · Final Project",
      p4_role: "Developer & Tester · USU",
      p4_title: "Web Info System — LKP BEST Binjai",
      p4_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Problem</span><span class='proj-pr-val'>Course info site needed to be built and verified error-free.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Result</span><span class='proj-pr-val res'>Completed with <strong>manual testing</strong> &amp; <strong>login bug fixes</strong>.</span></div>",
      p4_tools: "<span class='proj-chip'>Web Dev</span><span class='proj-chip'>Manual Testing</span><span class='proj-chip'>Bug Report</span>",
      p4_period: "2022 – 2023",

      p5_tag: "05 · Administration",
      p5_role: "Admin Intern · Meter Unit",
      p5_title: "Meter Test Data — PDAM Tirtanadi",
      p5_pr: "<div class='proj-pr-row'><span class='proj-pr-lbl'>Problem</span><span class='proj-pr-val'>Meter records and letters needed accurate tracking and quick lookup.</span></div><div class='proj-pr-row'><span class='proj-pr-lbl'>Result</span><span class='proj-pr-val res'>Validated Excel recaps &amp; <strong>systematic filing</strong> in place.</span></div>",
      p5_tools: "<span class='proj-chip'>Microsoft Excel</span><span class='proj-chip'>Data Validation</span><span class='proj-chip'>Filing</span>",
      p5_period: "Jun – Jul 2022",
      open_detail: "View Details →",

      // EXPERIENCE PAGE
      exp_eyebrow: "Career Journey",
      exp_title: "Experience",
      exp_lead: "Three roles spanning operations admin, manual & automated QA, and sprint coordination on DiGASSS.",
      lbl_outcomes: "Key outcomes",
      lbl_see_proof: "View project details →",

      exp1_role: "IT Project Manager Intern",
      exp1_period: "Aug 2026 – Present",
      exp1_org: "PT Qansa Solusi Indonesia, Medan (DiGASSS Project, TIF Regional I)",
      exp1_sum: "Turns approved PRDs into ready-to-build Jira backlogs, coordinates sprints for 2 Developers and 2 QA testers, and keeps client updates transparent.",
      exp1_b1: "<strong>Feature Delivery:</strong> Tracked <strong>10 business modules and features</strong> through <strong>40 Stories to Rekon</strong> and <strong>4 to Live Production (765 SP)</strong>.",
      exp1_b2: "<strong>Jira Standardization:</strong> Upgraded <strong>357 of 434 tickets</strong> since Sep 2026 with Definition of Done, PIC, Story Points, and QA test guides to clarify handoffs.",
      exp1_b3: "<strong>Capacity Control:</strong> Set a <strong>40–45 SP/week</strong> cap after an early October overload (101 SP, 0 SP Rekon), reaching <strong>171/160 SP</strong> in October 2026.",
      exp1_b4: "<strong>Reporting &amp; Recap:</strong> Delivers <strong>daily internal updates</strong>, <strong>Friday client reports</strong>, monthly team reviews, and Rekon SP recaps for <strong>2 Developers' payroll</strong>.",

      exp2_role: "Software Quality Assurance Intern",
      exp2_period: "Apr – Jul 2026",
      exp2_org: "PT Qansa Solusi Indonesia, Medan (DiGASSS Project)",
      exp2_sum: "Paired 3 months of manual web & mobile testing with 1 month of basic Playwright automation across core operational modules.",
      exp2_b1: "<strong>Manual Testing (3 Months):</strong> Executed <strong>669 test cases</strong> (599 positive, 66 negative) across user roles, plus regression testing after workflow changes.",
      exp2_b2: "<strong>Bug Reporting &amp; Retest:</strong> Logged <strong>23 Fail Reports</strong> (<strong>20 High</strong>, 3 Low), flagged daily issues early, and retested fixes until <strong>14 were verified fixed</strong> pre-release.",
      exp2_b3: "<strong>Mobile UI/UX &amp; UAT:</strong> Checked mobile screens against Figma, prepared <strong>User Acceptance Testing (UAT)</strong>, and sent <strong>Friday QA weekly reports</strong>.",
      exp2_b4: "<strong>Basic Playwright (1 Month):</strong> Built <strong>3 happy path E2E scripts</strong> (JavaScript, Node.js, <strong>76 assertions</strong>) using auth.setup.js (storageState) for once-per-session CAPTCHA and OTP.",

      exp3_role: "Admin Intern (Meter Workshop Unit)",
      exp3_period: "Jun – Jul 2022",
      exp3_org: "PDAM Tirtanadi Medan Kota",
      exp3_sum: "Kept meter test records accurate, correspondence organized, and unit files easy to retrieve.",
      exp3_b1: "<strong>Data Validation &amp; Filing:</strong> Validated meter testing records in Microsoft Excel and applied systematic filing for incoming/outgoing letters, keeping reports accurate and retrieval fast.",

      edu_title: "Education",
      edu_deg: "Associate Degree (D3) in Informatics Engineering, GPA 3.70 / 4.00",
      edu_fp: "Final Project: Web Information System for LKP BEST Binjai (2022 – 2023)",
      lang_title: "Languages",
      lang_v: "Indonesian (Native) · English (Basic, technical reading proficiency)",

      // PROJECTS PAGE
      proj_eyebrow: "Proof of Work",
      proj_title: "Projects & Documentation",
      proj_lead: "Five concise case studies pairing real tools used on the job with NDA-safe proof.",
      f_all: "All (5)",
      f_pm: "IT PM (1)",
      f_qa: "QA & Automation (2)",
      f_other: "Others (2)",

      art_eyebrow: "Artifacts Vault",
      art_title: "Documentation Formats",
      art_sub: "Daily working templates stripped of all sensitive client data.",
      tab_jira: "Jira Ticket Template",
      tab_bug: "Bug Report Sample",
      tab_weekly: "Weekly Report Format",
      art_jira_html: "<div class='jira-ba'><div class='jira-card'><div class='jira-head'><span class='jira-key'>SAMPLE · BEFORE</span><span class='pill'>Unstructured</span></div><div style='font-weight:600; margin-bottom:6px;'>Update report filter page</div><p style='font-size:12.8px; color:var(--muted);'>Brief Developer note only. No Definition of Done, PIC/SP allocation, or QA test steps.</p></div><div class='jira-card after'><div class='jira-head'><span class='jira-key'>PRJ-104 · Subtask · 2 SP</span><span class='pill'>New Format (357/434)</span></div><div style='font-weight:700; margin-bottom:6px;'>Validate filter &amp; report export (Redacted)</div><div class='jira-sec'><div class='jira-sec-title'>Action Items &amp; Target File</div><p style='font-size:12.8px; color:var(--muted);'>Align date/status filters and export columns with official client specification.</p></div><div class='jira-sec'><div class='jira-sec-title'>Definition of Done (DoD)</div><ul class='jira-todo'><li>Filters run without HTTP 500 on staging.</li><li>Exported columns match approved spec.</li></ul></div><div class='jira-sec'><div class='jira-sec-title'>QA Testing Guide</div><p style='font-size:12.8px; color:var(--muted);'>Test valid &amp; empty filters → <strong>Pass</strong> if accurate and file opens cleanly; <strong>Revise</strong> if missing columns or error.</p></div></div></div>",
      art_bug_html: "<div class='table-wrap'><table class='data-table'><thead><tr><th>Type</th><th>Scenario (Redacted)</th><th>Expected Result</th><th>Status</th></tr></thead><tbody><tr><td><strong>RBAC · High</strong></td><td>Click add-data action using an unauthorized role.</td><td>Button is hidden or blocked per role permissions.</td><td style='color:var(--text); font-weight:700;'>Fixed</td></tr><tr><td><strong>Sync · High</strong></td><td>Update status in mobile app, then check web view.</td><td>Mobile and web timelines display the same status.</td><td style='color:var(--text); font-weight:700;'>Fixed</td></tr></tbody></table></div>",
      art_weekly_html: "<div class='table-wrap'><table class='data-table'><thead><tr><th>Report Section (Friday)</th><th>Core Content</th><th>Sample Format</th></tr></thead><tbody><tr><td><strong>1. Sprint Status</strong></td><td>Macro overview of the active sprint.</td><td>On Progress / Done</td></tr><tr><td><strong>2. Task Status Matrix</strong></td><td>Item breakdown from To Do through Rekon.</td><td>To Do · In Progress · Revise · Rekon</td></tr><tr><td><strong>3. Blockers &amp; Solutions</strong></td><td>Added only when real blockers exist.</td><td>Blocker A → Action B (or &quot;-&quot;)</td></tr><tr><td><strong>4. Rekon SP Recap</strong></td><td>Per Developer output vs SPK quota.</td><td>Dev A / Dev B · Total Rekon SP</td></tr></tbody></table></div>",

      bts_eyebrow: "Working Standards",
      bts_title: "Core Execution Focus",
      bts_sub: "Three habits kept consistent across every sprint.",
      bts1_tag: "Spec Audit",
      bts1_t: "Verify Against Client Specs",
      bts1_d: "Keep every Jira ticket aligned with approved client docs before coding and testing begin.",
      bts2_tag: "Delivery Flow",
      bts2_t: "Prevent Bottlenecks Early",
      bts2_d: "Prepare upcoming tasks and QA guides ahead of time so the team avoids waiting idle.",
      bts3_tag: "Quality Mindset",
      bts3_t: "Test Highest Risks First",
      bts3_d: "Prioritize permissions, data validation, billing files, and core rules ahead of every release.",

      // CONTACT PAGE
      ct_eyebrow: "Contact",
      ct_title: "Let's Connect",
      ct_lead: "Open to roles and project discussions in IT Project Management, Software QA, and Project Operations.",
      ct_email_lbl: "Email",
      ct_email_btn: "Send Email ↗",
      ct_wa_lbl: "WhatsApp",
      ct_wa_btn: "Open WhatsApp ↗",
      ct_li_lbl: "LinkedIn",
      ct_li_btn: "Open LinkedIn ↗",
      ct_loc_title: "Location & Work Preference",
      ct_loc_val: "Binjai / Medan, North Sumatra · Flexible for onsite, hybrid, or remote."
    }
  },

  modals: {
    id: {
      pm: {
        eyebrow: "PROYEK 01 · IT PM",
        title: "DiGASSS: Standardisasi Jira & Kontrol Sprint",
        meta: "IT Project Manager Intern · PT Qansa Solusi Indonesia (TIF Regional I) · Agu 2026 – Sekarang",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Kompetensi &amp; Tools di Proyek Ini</div>
            <div class="chip-wrap">
              <span class="skill-chip">Jira</span><span class="skill-chip">PRD Breakdown</span><span class="skill-chip">Agile / Scrum Sprint</span><span class="skill-chip">Capacity Planning</span><span class="skill-chip">Risk &amp; Blocker Tracking</span><span class="skill-chip">Scope Alignment</span><span class="skill-chip">SPK Target Tracking</span><span class="skill-chip">Client Reporting</span><span class="skill-chip">Story Point Recap</span><span class="skill-chip">Monthly Evaluation</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Alur Delivery (5 Langkah)</div>
            <div class="flow-grid">
              <div class="flow-step"><div class="step-num">01 · PRD</div>Acuan kebutuhan resmi klien TIF</div>
              <div class="flow-step"><div class="step-num">02 · Jira</div>DoD, SP, PIC &amp; QA guide (357/434)</div>
              <div class="flow-step"><div class="step-num">03 · Sprint</div>Batas 40–45 SP/minggu</div>
              <div class="flow-step"><div class="step-num">04 · QA</div>Hasil uji &amp; bug di komentar Jira</div>
              <div class="flow-step final"><div class="step-num">05 · Hasil</div>40 Rekon · 4 Live · 171/160 SP</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Before vs After</div>
            <div class="ba-grid">
              <div class="ba-card"><div style="font-weight:700; margin-bottom:6px;">Sebelum</div>Tiket hanya memuat catatan teknis Developer tanpa panduan uji QA. Sprint awal Oktober sempat overload (101 SP, 0 SP Rekon).</div>
              <div class="ba-card after"><div style="font-weight:700; color:var(--text); margin-bottom:6px;">Sesudah</div>357/434 tiket terstandar, beban terjaga di 40–45 SP/minggu, dan target Oktober tercapai 171/160 SP.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Perbaikan Alur Kerja &amp; Ruang Lingkup</div>
            <ul class="clean-list">
              <li><strong>Percepatan Pengujian QA:</strong> Menerapkan metode sampling uji bersama Lead agar QA cukup menguji 1–2 fitur perwakilan, bukan semua halaman satu per satu.</li>
              <li><strong>Pemisahan Laporan:</strong> Membedakan daily update teknis tim dari weekly report klien (PDF setiap Jumat) serta rekap Story Point payroll 2 Developer.</li>
              <li><strong>Cakupan Pekerjaan:</strong> Mengawal <strong>10 modul bisnis + 1 area fondasi</strong> (Auth, RBAC &amp; sistem inti) dengan total <strong>44 Story (765 Story Point)</strong> — nama modul internal disamarkan demi menjaga kerahasiaan klien.</li>
            </ul>
          </div>`
      },
      qa: {
        eyebrow: "PROYEK 02 · MANUAL QA",
        title: "DiGASSS: Validasi Web & Mobile (Recovery, QE & Rekon)",
        meta: "Software QA Intern · PT Qansa Solusi Indonesia · Apr – Jun 2026",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Kompetensi &amp; Tools di Proyek Ini</div>
            <div class="chip-wrap">
              <span class="skill-chip">Functional Testing</span><span class="skill-chip">Regression Testing</span><span class="skill-chip">UAT Preparation</span><span class="skill-chip">Test Case Design</span><span class="skill-chip">Positive &amp; Negative</span><span class="skill-chip">Web &amp; Mobile</span><span class="skill-chip">RBAC Testing</span><span class="skill-chip">Figma</span><span class="skill-chip">Google Sheets</span><span class="skill-chip">Bug Reporting</span><span class="skill-chip">Retesting</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Masalah → Aksi → Hasil</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Masalah</strong>Risiko bug hak akses, file teknis, sinkronisasi mobile–web, dan UI terpotong lolos ke rilis klien.</div>
              <div class="case-item"><strong class="case-lbl">Aksi</strong>Menjalankan 669 test case (599 positif, 66 negatif), cek UI Figma, regression testing, dan persiapan UAT pada Recovery, QE (Opex), dan Rekon.</div>
              <div class="case-item result"><strong class="case-lbl">Hasil</strong>23 Fail Report tercatat (<strong>20 Severity High</strong>, 3 Low) dan <strong>14 temuan fixed</strong> terverifikasi sebelum rilis.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Contoh Skenario Uji (Disamarkan)</div>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>Tipe</th><th>Modul</th><th>Skenario</th><th>Hasil</th></tr></thead>
              <tbody>
                <tr><td><strong>Positif</strong></td><td>QE (Opex)</td><td>Tambah multi item BOQ lalu ubah kuantitas.</td><td>Pass</td></tr>
                <tr><td><strong>Negatif / RBAC</strong></td><td>Rekon</td><td>Akses tombol Validasi BOQ memakai role tanpa izin.</td><td>Bug · High</td></tr>
                <tr><td><strong>UI Mobile</strong></td><td>Ubah Kata Sandi</td><td>Cek tombol Simpan pada layar mobile standar.</td><td>Bug · High</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Antarmuka Publik (Disamarkan)</div>
            <div class="gallery-item" style="max-width:560px;">
              <img src="assets/digasss_login.png" alt="Halaman Login DiGASSS" onclick="zoomImg(this.src)" />
              <div class="gallery-cap">Halaman login publik dengan placeholder email sudah diblur (klik untuk memperbesar).</div>
            </div>
          </div>`
      },
      auto: {
        eyebrow: "PROYEK 03 · AUTOMATION",
        title: "DiGASSS: Playwright E2E & Optimasi Login OTP",
        meta: "Software QA Intern · PT Qansa Solusi Indonesia · Jul 2026 (1 Bulan)",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Kompetensi &amp; Tools di Proyek Ini</div>
            <div class="chip-wrap">
              <span class="skill-chip">Playwright</span><span class="skill-chip">JavaScript</span><span class="skill-chip">Node.js</span><span class="skill-chip">E2E Testing</span><span class="skill-chip">auth.setup.js</span><span class="skill-chip">storageState</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Cakupan Automation</div>
            <ul class="clean-list">
              <li>Membangun <strong>3 script happy path E2E</strong> (<strong>76 assertion</strong>) dari pembuatan Request Tiket hingga Analisa Tiket Gamas.</li>
              <li>Memisahkan login ke auth.setup.js (storageState) agar CAPTCHA dan OTP cukup diinput <strong>satu kali per sesi testing</strong>.</li>
            </ul>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Before vs After &amp; Cuplikan Konsep</div>
            <div class="ba-grid" style="margin-bottom:12px;">
              <div class="ba-card"><div style="font-weight:700; margin-bottom:4px;">Sebelum</div>Login, CAPTCHA, dan OTP diulang manual setiap kali test dijalankan.</div>
              <div class="ba-card after"><div style="font-weight:700; color:var(--text); margin-bottom:4px;">Sesudah</div>Sekali login &amp; OTP, simpan sesi ke storageState, lalu jalankan test berikutnya.</div>
            </div>
            <pre class="code-block">// Ilustrasi konsep (tanpa URL, kredensial, maupun OTP)
await page.context().storageState({ path: 'session.json' });
use: { storageState: 'session.json' };</pre>
          </div>`
      },
      lkpbest: {
        eyebrow: "PROYEK 04 · TUGAS AKHIR",
        title: "Sistem Informasi Kursus — LKP BEST Binjai",
        meta: "D3 Teknik Informatika USU · Pengembang & Manual Tester · 2022 – 2023",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Kompetensi &amp; Tools di Proyek Ini</div>
            <div class="chip-wrap">
              <span class="skill-chip">Web Development</span><span class="skill-chip">Manual Testing</span><span class="skill-chip">Bug Reporting</span><span class="skill-chip">Debugging</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Masalah → Aksi → Hasil</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Masalah</strong>LKP BEST membutuhkan website informasi kursus yang berfungsi stabil dan bebas bug alur utama.</div>
              <div class="case-item"><strong class="case-lbl">Aksi</strong>Mengembangkan website tugas akhir lalu melakukan pengujian manual menyeluruh dan mencatat bug form login.</div>
              <div class="case-item result"><strong class="case-lbl">Hasil</strong>Error form login (gagal redirect tanpa pesan error) teridentifikasi dan diperbaiki hingga tugas akhir selesai.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Contoh Bug Report Manual (Form Login)</div>
            <div class="table-wrap" style="margin-bottom:12px;"><table class="data-table"><tbody>
              <tr><th style="width:150px;">Skenario</th><td>Login memakai username dan password valid.</td></tr>
              <tr><th>Expected</th><td>Berhasil masuk dan diarahkan ke halaman utama.</td></tr>
              <tr><th>Actual</th><td>Kembali ke form login tanpa pesan error.</td></tr>
            </tbody></table></div>
            <div class="gallery-grid">
              <div class="gallery-item"><img src="assets/lkpbest_bug_filled.png" alt="Form Login Terisi" onclick="zoomImg(this.src)" /><div class="gallery-cap">1. Input username &amp; password valid</div></div>
              <div class="gallery-item"><img src="assets/lkpbest_bug_blank.png" alt="Tetap di Form Login" onclick="zoomImg(this.src)" /><div class="gallery-cap">2. Kembali ke form login tanpa pesan error</div></div>
            </div>
          </div>`
      },
      pdam: {
        eyebrow: "PROYEK 05 · ADMINISTRASI",
        title: "Data Uji Meter & Arsip — PDAM Tirtanadi Medan Kota",
        meta: "Admin Intern (PKL) · Unit Bengkel Meter · Jun – Jul 2022",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Kompetensi &amp; Tools di Proyek Ini</div>
            <div class="chip-wrap">
              <span class="skill-chip">Microsoft Excel</span><span class="skill-chip">Data Validation</span><span class="skill-chip">Correspondence Admin</span><span class="skill-chip">Systematic Filing</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Masalah → Aksi → Hasil</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Masalah</strong>Catatan hasil uji meter dan surat menyurat harian rentan tidak akurat dan lambat dicari bila tidak tertata.</div>
              <div class="case-item"><strong class="case-lbl">Aksi</strong>Memvalidasi data uji meter di Microsoft Excel, mencatat surat masuk/keluar, dan menata systematic filing divisi.</div>
              <div class="case-item result"><strong class="case-lbl">Hasil</strong>Laporan unit lebih akurat dan pencarian dokumen operasional menjadi jauh lebih cepat.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Dokumentasi PKL (Klik untuk memperbesar)</div>
            <div class="gallery-grid three">
              <div class="gallery-item"><img src="assets/pdam_1.jpeg" alt="PDAM 1" onclick="zoomImg(this.src)" /><div class="gallery-cap">Unit Bengkel Meter</div></div>
              <div class="gallery-item"><img src="assets/pdam_3.png" alt="PDAM 3" onclick="zoomImg(this.src)" /><div class="gallery-cap">Lembar Uji Meter</div></div>
              <div class="gallery-item"><img src="assets/pdam_4.png" alt="PDAM 4" onclick="zoomImg(this.src)" /><div class="gallery-cap">Rekap Pencatatan</div></div>
            </div>
          </div>`
      }
    },

    en: {
      pm: {
        eyebrow: "PROJECT 01 · IT PM",
        title: "DiGASSS: Jira Standardization & Sprint Control",
        meta: "IT Project Manager Intern · PT Qansa Solusi Indonesia (TIF Regional I) · Aug 2026 – Present",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Skills &amp; Tools Used</div>
            <div class="chip-wrap">
              <span class="skill-chip">Jira</span><span class="skill-chip">PRD Breakdown</span><span class="skill-chip">Agile / Scrum Sprint</span><span class="skill-chip">Capacity Planning</span><span class="skill-chip">Risk &amp; Blocker Tracking</span><span class="skill-chip">Scope Alignment</span><span class="skill-chip">SPK Target Tracking</span><span class="skill-chip">Client Reporting</span><span class="skill-chip">Story Point Recap</span><span class="skill-chip">Monthly Evaluation</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">5-Step Delivery Flow</div>
            <div class="flow-grid">
              <div class="flow-step"><div class="step-num">01 · PRD</div>Approved TIF client specifications</div>
              <div class="flow-step"><div class="step-num">02 · Jira</div>DoD, SP, PIC &amp; QA guide (357/434)</div>
              <div class="flow-step"><div class="step-num">03 · Sprint</div>40–45 SP/week capacity limit</div>
              <div class="flow-step"><div class="step-num">04 · QA</div>Test proof &amp; bugs in Jira comments</div>
              <div class="flow-step final"><div class="step-num">05 · Result</div>40 Rekon · 4 Live · 171/160 SP</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Before vs After</div>
            <div class="ba-grid">
              <div class="ba-card"><div style="font-weight:700; margin-bottom:6px;">Before</div>Tickets held only Developer notes without QA guides. Early October sprint hit overload (101 SP, 0 SP Rekon).</div>
              <div class="ba-card after"><div style="font-weight:700; color:var(--text); margin-bottom:6px;">After</div>357/434 tickets standardized, weekly load held at 40–45 SP, and October hit 171/160 SP target.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Workflow Improvements &amp; Scope</div>
            <ul class="clean-list">
              <li><strong>Faster QA Testing:</strong> Applied sampling-based testing with the Lead so QA validated 1–2 representative features instead of checking every page one by one.</li>
              <li><strong>Separate Reporting Channels:</strong> Kept internal daily technical updates distinct from Friday client PDF reports and payroll Story Point recaps for 2 Developers.</li>
              <li><strong>Module Scope:</strong> Covered <strong>10 business modules + 1 foundation area</strong> (Auth, RBAC &amp; core system) totaling <strong>44 Stories (765 Story Points)</strong> — internal module names redacted for client confidentiality.</li>
            </ul>
          </div>`
      },
      qa: {
        eyebrow: "PROJECT 02 · MANUAL QA",
        title: "DiGASSS: Web & Mobile Validation (Recovery, QE & Rekon)",
        meta: "Software QA Intern · PT Qansa Solusi Indonesia · Apr – Jun 2026",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Skills &amp; Tools Used</div>
            <div class="chip-wrap">
              <span class="skill-chip">Functional Testing</span><span class="skill-chip">Regression Testing</span><span class="skill-chip">UAT Preparation</span><span class="skill-chip">Test Case Design</span><span class="skill-chip">Positive &amp; Negative</span><span class="skill-chip">Web &amp; Mobile</span><span class="skill-chip">RBAC Testing</span><span class="skill-chip">Figma</span><span class="skill-chip">Google Sheets</span><span class="skill-chip">Bug Reporting</span><span class="skill-chip">Retesting</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Problem → Action → Result</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Problem</strong>Risk of role-access, technical file, mobile–web sync, and UI defects reaching client release.</div>
              <div class="case-item"><strong class="case-lbl">Action</strong>Executed 669 test cases (599 positive, 66 negative), Figma UI checks, regression testing, and UAT prep on Recovery, QE (Opex), and Rekon.</div>
              <div class="case-item result"><strong class="case-lbl">Result</strong>Logged 23 Fail Reports (<strong>20 High</strong>, 3 Low) with <strong>14 verified fixed</strong> before release.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Sample Test Scenarios (Redacted)</div>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>Type</th><th>Module</th><th>Scenario</th><th>Outcome</th></tr></thead>
              <tbody>
                <tr><td><strong>Positive</strong></td><td>QE (Opex)</td><td>Add multiple BOQ items and edit quantities.</td><td>Pass</td></tr>
                <tr><td><strong>Negative / RBAC</strong></td><td>Rekon</td><td>Click Validate BOQ using an unauthorized role.</td><td>Bug · High</td></tr>
                <tr><td><strong>Mobile UI</strong></td><td>Change Password</td><td>Check Save button visibility on standard mobile screen.</td><td>Bug · High</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Public Interface (Redacted)</div>
            <div class="gallery-item" style="max-width:560px;">
              <img src="assets/digasss_login.png" alt="DiGASSS Login Page" onclick="zoomImg(this.src)" />
              <div class="gallery-cap">Public login screen with placeholder email blurred (click to zoom).</div>
            </div>
          </div>`
      },
      auto: {
        eyebrow: "PROJECT 03 · AUTOMATION",
        title: "DiGASSS: Playwright E2E & OTP Login Optimization",
        meta: "Software QA Intern · PT Qansa Solusi Indonesia · Jul 2026 (1 Month)",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Skills &amp; Tools Used</div>
            <div class="chip-wrap">
              <span class="skill-chip">Playwright</span><span class="skill-chip">JavaScript</span><span class="skill-chip">Node.js</span><span class="skill-chip">E2E Testing</span><span class="skill-chip">auth.setup.js</span><span class="skill-chip">storageState</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Automation Scope</div>
            <ul class="clean-list">
              <li>Built <strong>3 happy path E2E scripts</strong> (<strong>76 assertions</strong>) covering Ticket Request creation through Gamas Ticket Analysis.</li>
              <li>Isolated login inside auth.setup.js (storageState) so CAPTCHA and OTP ran <strong>once per test session</strong>.</li>
            </ul>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Before vs After &amp; Concept Snippet</div>
            <div class="ba-grid" style="margin-bottom:12px;">
              <div class="ba-card"><div style="font-weight:700; margin-bottom:4px;">Before</div>Login, CAPTCHA, and OTP repeated manually on every test run.</div>
              <div class="ba-card after"><div style="font-weight:700; color:var(--text); margin-bottom:4px;">After</div>Single login &amp; OTP saved via storageState for subsequent tests.</div>
            </div>
            <pre class="code-block">// Concept illustration (no URL, credentials, or OTP)
await page.context().storageState({ path: 'session.json' });
use: { storageState: 'session.json' };</pre>
          </div>`
      },
      lkpbest: {
        eyebrow: "PROJECT 04 · FINAL PROJECT",
        title: "Web Information System — LKP BEST Binjai",
        meta: "D3 Informatics Engineering USU · Developer & Manual Tester · 2022 – 2023",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Skills &amp; Tools Used</div>
            <div class="chip-wrap">
              <span class="skill-chip">Web Development</span><span class="skill-chip">Manual Testing</span><span class="skill-chip">Bug Reporting</span><span class="skill-chip">Debugging</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Problem → Action → Result</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Problem</strong>The course site needed to be built and verified free of core flow defects.</div>
              <div class="case-item"><strong class="case-lbl">Action</strong>Developed the final-project website, ran manual testing, and documented the login form defect.</div>
              <div class="case-item result"><strong class="case-lbl">Result</strong>Login redirect bug (silent return to login form) caught and fixed prior to project completion.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Sample Manual Bug Report (Login Form)</div>
            <div class="table-wrap" style="margin-bottom:12px;"><table class="data-table"><tbody>
              <tr><th style="width:150px;">Scenario</th><td>Log in with valid username and password.</td></tr>
              <tr><th>Expected</th><td>User logs in and redirects to the main page.</td></tr>
              <tr><th>Actual</th><td>Returns to login form without any error message.</td></tr>
            </tbody></table></div>
            <div class="gallery-grid">
              <div class="gallery-item"><img src="assets/lkpbest_bug_filled.png" alt="Filled Login Form" onclick="zoomImg(this.src)" /><div class="gallery-cap">1. Valid credentials entered</div></div>
              <div class="gallery-item"><img src="assets/lkpbest_bug_blank.png" alt="Stuck on Login Form" onclick="zoomImg(this.src)" /><div class="gallery-cap">2. Returns to login form without error</div></div>
            </div>
          </div>`
      },
      pdam: {
        eyebrow: "PROJECT 05 · ADMINISTRATION",
        title: "Meter Test Data & Filing — PDAM Tirtanadi Medan Kota",
        meta: "Admin Intern · Meter Workshop Unit · Jun – Jul 2022",
        html: `
          <div class="modal-box">
            <div class="modal-box-title">Skills &amp; Tools Used</div>
            <div class="chip-wrap">
              <span class="skill-chip">Microsoft Excel</span><span class="skill-chip">Data Validation</span><span class="skill-chip">Correspondence Admin</span><span class="skill-chip">Systematic Filing</span>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Problem → Action → Result</div>
            <div class="case-grid">
              <div class="case-item"><strong class="case-lbl">Problem</strong>Daily meter test records and correspondence risked errors and slow retrieval without structured filing.</div>
              <div class="case-item"><strong class="case-lbl">Action</strong>Validated meter records in Microsoft Excel, logged incoming/outgoing letters, and applied systematic filing.</div>
              <div class="case-item result"><strong class="case-lbl">Result</strong>Improved reporting accuracy and made unit documents faster to retrieve.</div>
            </div>
          </div>
          <div class="modal-box">
            <div class="modal-box-title">Internship Photos (Click to zoom)</div>
            <div class="gallery-grid three">
              <div class="gallery-item"><img src="assets/pdam_1.jpeg" alt="PDAM 1" onclick="zoomImg(this.src)" /><div class="gallery-cap">Meter Workshop Unit</div></div>
              <div class="gallery-item"><img src="assets/pdam_3.png" alt="PDAM 3" onclick="zoomImg(this.src)" /><div class="gallery-cap">Meter Test Sheet</div></div>
              <div class="gallery-item"><img src="assets/pdam_4.png" alt="PDAM 4" onclick="zoomImg(this.src)" /><div class="gallery-cap">Record Recap</div></div>
            </div>
          </div>`
      }
    }
  }
};

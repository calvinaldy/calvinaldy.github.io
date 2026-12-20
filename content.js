// ISI PORTOFOLIO / PORTFOLIO CONTENT
// Ubah teks di file ini untuk memperbarui website. Bagian "id" untuk Bahasa Indonesia, "en" untuk English.
// Untuk menambah layanan, industri, klien, proyek, keahlian, atau sertifikat: salin satu baris { ... }, tempel, lalu ganti isinya.
// Angka "count" di industries menentukan panjang batang grafik.

var CONTENT = {
id: {
nav: { about: "Tentang", services: "Layanan", exp: "Pengalaman", proj: "Proyek", contact: "Kontak" },
eyebrow: "Profesional Pajak & Akuntansi",
role: "Pajak, Laporan Keuangan & Audit · Lulus UKP Tingkat C",
summary: "Hampir lima tahun menangani pajak, laporan keuangan, dan audit untuk hampir 50 entitas dari 9 sektor industri, mulai dari tambang dan pelayaran sampai platform digital.",
wa: "Chat WhatsApp", email: "Kirim Email", li: "LinkedIn",
stats: [
{ n: "43", l: "entitas yang pernah saya audit" },
{ n: "7", l: "klien tax service" },
{ n: "9", l: "sektor industri" },
{ n: "20", l: "payment gateway yang direkonsiliasi" }
],
aboutTitle: "Tentang saya",
about: "Saya profesional pajak dan akuntansi yang senang membuat urusan pajak dan laporan keuangan menjadi rapi, tepat waktu, dan mudah dipahami. Saya terbuka untuk peluang kerja maupun proyek, dan menerima jasa pembukuan, laporan keuangan, perpajakan, serta pembuatan konten dan animasi. Saya juga aktif membuat konten seputar pajak, audit, akuntansi, soal-soal UKP, kehidupan konsultan, dan dunia korporat lewat video animasi Detektif Cuan.",
facts: [
{ k: "Lokasi", v: "Jakarta, Indonesia" },
{ k: "Pengalaman", v: "Hampir 5 tahun di pajak dan audit" },
{ k: "Klien", v: "Hampir 50 entitas dari 9 sektor" },
{ k: "Sertifikasi", v: "UKP C, Brevet A & B, CAFB" }
],
servicesTitle: "Yang bisa saya bantu",
services: [
{ title: "Tax Compliance Bulanan", desc: "PPh 21, PPh Unifikasi, dan PPN: hitung, buat bukti potong dan faktur, setor, lalu lapor SPT Masa." },
{ title: "Pembukuan & Laporan Keuangan", desc: "Pencatatan bulanan, rekonsiliasi bank dan payment gateway, sampai laporan keuangan tahunan." },
{ title: "SPT Tahunan Badan & Pribadi", desc: "Termasuk ekualisasi dan rekonsiliasi fiskal untuk PT dan CV." },
{ title: "Tanggapan SP2DK", desc: "Menyusun penjelasan dan dokumen pendukung untuk menanggapi SP2DK." },
{ title: "Bantuan Coretax", desc: "Aktivasi akun, pengaturan akses, faktur, dan bukti potong." },
{ title: "Pembuatan Konten & Animasi", desc: "Konten edukasi dan video animasi seputar pajak, akuntansi, dan bisnis untuk media sosial atau perusahaan." }
],
industriesTitle: "Pengalaman audit lintas industri",
industriesLead: "43 entitas dari 9 sektor, mulai dari perusahaan keluarga sampai grup usaha besar.",
industries: [
{ name: "Makanan & minuman", count: 13, types: "Grup industri makanan-minuman dan produsen olahan kelor (teh, biskuit, bubuk)" },
{ name: "Perdagangan & distribusi", count: 11, types: "Distributor keramik dan granit, ekspor-impor, pengadaan barang dan jasa, perdagangan umum" },
{ name: "Pertambangan", count: 5, types: "Timah, batu bara, dan jasa penunjang pertambangan" },
{ name: "Pelayaran & logistik", count: 4, types: "Pelayaran, galangan kapal, logistik ekspor-impor, dan pergudangan" },
{ name: "Energi & migas", count: 3, types: "BUMD migas, pengadaan listrik dan gas, serta kendaraan listrik" },
{ name: "Manufaktur", count: 2, types: "Industri plastik dan profil aluminium" },
{ name: "Properti", count: 2, types: "Pengembang perumahan dan kawasan pariwisata" },
{ name: "Keuangan & investasi", count: 2, types: "Exchange aset kripto berizin OJK dan perusahaan investasi" },
{ name: "Pendidikan", count: 1, types: "Yayasan sekolah internasional di tiga kota" }
],
taxTitle: "Klien tax service",
taxLead: "Tujuh perusahaan yang kepatuhan pajaknya saya tangani langsung.",
taxClients: [
{ sector: "Pengadaan barang & jasa", note: "2 perusahaan, termasuk grup koperasi pekerja perusahaan migas", services: ["PPh 21", "PPh Unifikasi", "PPN", "PPh Badan"] },
{ sector: "Outsourcing tenaga kerja & pengemudi", note: "", services: ["Faktur & SPT Masa PPN", "Bupot Unifikasi", "Laporan keuangan", "Tanggapan SP2DK", "PPh Badan"] },
{ sector: "Platform kreator konten & influencer marketing", note: "20 payment gateway, 7 mata uang", services: ["Pendapatan dari data payment gateway", "Pajak yang dipotong", "Jurnal di Jurnal.id"] },
{ sector: "Logistik B2B: kurir & pengiriman", note: "", services: ["Faktur & SPT Masa PPN", "PPh Badan"] },
{ sector: "Konstruksi space frame, atap & panel", note: "", services: ["Bukti potong s.d. lapor", "Faktur & SPT Masa PPN"] },
{ sector: "Pengadaan barang", note: "", services: ["PPN", "PPh Badan"] }
],
projTitle: "Proyek pilihan",
proj: [
{ tag: "Pajak", title: "Ekualisasi & persiapan pemeriksaan", desc: "Kertas kerja ekualisasi PPh dan PPN, rekonsiliasi PPh 23 tiga arah, dan dokumen pendukung pemeriksaan pajak." },
{ tag: "Akuntansi", title: "Rekonsiliasi 20 payment gateway", desc: "Mencocokkan transaksi bulanan 20 payment gateway lokal dan internasional dalam tujuh mata uang, lalu mencatat jurnalnya di Jurnal.id." },
{ tag: "Excel", title: "Template keuangan & studi kelayakan", desc: "Template Excel untuk HPP, persediaan, dan anggaran, serta model studi kelayakan waralaba untuk klinik kesehatan." },
{ tag: "Excel", title: "Tool cek jenis pajak & faktur", desc: "Tool Excel swalayan yang membantu tim lain menentukan jenis pajak, ketentuan P3B, dan keabsahan faktur pajak." },
{ tag: "Riset", title: "Analisis koreksi PPh Pasal 23", desc: "Riset koreksi PPh Pasal 23 hasil pemeriksaan dengan metode ekualisasi." },
{ tag: "Konten", title: "Konten edukasi pajak, audit & akuntansi", desc: "Video animasi Detektif Cuan seputar pajak, audit, akuntansi, soal-soal UKP, kehidupan konsultan, dan dunia korporat di Threads, Instagram, TikTok, dan Facebook." }
],
skillsTitle: "Keahlian", certTitle: "Sertifikasi",
skills: ["Tax compliance (PPh & PPN)", "PPh Badan", "PPN & e-Faktur", "Ekualisasi & rekonsiliasi", "Tanggapan SP2DK", "Pemeriksaan pajak", "P3B", "Laporan keuangan (SAK)", "Audit laporan keuangan", "Rekonsiliasi bank & payment gateway", "Aset tetap & persediaan", "Template Excel & studi kelayakan", "Coretax", "ERP Acumatica", "Jurnal.id", "Accurate", "MYOB", "Microsoft Excel", "Konten edukasi & animasi"],
certs: [
{ name: "UKP Tingkat C", org: "Uji Kompetensi Perpajakan, BPPK Kemenkeu", year: "2026" },
{ name: "UKP Tingkat A", org: "Uji Kompetensi Perpajakan, BPPK Kemenkeu", year: "2026" },
{ name: "CAFB", org: "Ikatan Akuntan Indonesia", year: "2026" },
{ name: "Brevet Pajak Terapan A & B", org: "Ikatan Akuntan Indonesia", year: "2025" }
],
contactTitle: "Mari berdiskusi",
contactText: "Terbuka untuk peluang kerja, proyek, serta jasa pembukuan, laporan keuangan, perpajakan, dan pembuatan konten & animasi.",
footer: "© 2026 Calvin Aldy · Jakarta"
},
en: {
nav: { about: "About", services: "Services", exp: "Experience", proj: "Projects", contact: "Contact" },
eyebrow: "Tax & Accounting Professional",
role: "Tax, Financial Reporting & Audit · Passed UKP Level C",
summary: "Nearly five years of tax, financial reporting and audit work for close to 50 entities across 9 industries, from mining and shipping to digital platforms.",
wa: "Chat on WhatsApp", email: "Send an Email", li: "LinkedIn",
stats: [
{ n: "43", l: "entities audited" },
{ n: "7", l: "tax service clients" },
{ n: "9", l: "industries" },
{ n: "20", l: "payment gateways reconciled" }
],
aboutTitle: "About me",
about: "I am a tax and accounting professional who enjoys making tax and financial reporting tidy, on time and easy to understand. I am open to job opportunities and projects, and I offer bookkeeping, financial reporting, tax, and content and animation services. I also create content on tax, audit, accounting, UKP exam questions, consultant life and the corporate world through my Detektif Cuan animated videos.",
facts: [
{ k: "Location", v: "Jakarta, Indonesia" },
{ k: "Experience", v: "Nearly 5 years in tax and audit" },
{ k: "Clients", v: "Close to 50 entities in 9 industries" },
{ k: "Certifications", v: "UKP Level C, Brevet A & B, CAFB" }
],
servicesTitle: "How I can help",
services: [
{ title: "Monthly Tax Compliance", desc: "Article 21, unified withholding tax and VAT: calculate, issue slips and invoices, pay, and file monthly returns." },
{ title: "Bookkeeping & Financial Statements", desc: "Monthly bookkeeping, bank and payment gateway reconciliations, through annual financial statements." },
{ title: "Annual Tax Returns", desc: "Corporate and individual returns, including equalization and fiscal reconciliation." },
{ title: "SP2DK Responses", desc: "Preparing explanations and supporting documents in response to tax office inquiries (SP2DK)." },
{ title: "Coretax Assistance", desc: "Account activation, access setup, tax invoices and withholding slips." },
{ title: "Content & Animation", desc: "Educational content and animated videos on tax, accounting and business for social media or companies." }
],
industriesTitle: "Audit experience across industries",
industriesLead: "43 entities in 9 industries, from family businesses to large business groups.",
industries: [
{ name: "Food & beverage", count: 13, types: "A food and beverage group and moringa product makers (tea, biscuits, powder)" },
{ name: "Trading & distribution", count: 11, types: "Ceramic and granite distribution, export-import, procurement and general trading" },
{ name: "Mining", count: 5, types: "Tin, coal and mining support services" },
{ name: "Shipping & logistics", count: 4, types: "Shipping, a shipyard, export-import logistics and warehousing" },
{ name: "Energy, oil & gas", count: 3, types: "A regional oil and gas company, power and gas supply, and electric vehicles" },
{ name: "Manufacturing", count: 2, types: "Plastics and aluminium profiles" },
{ name: "Property", count: 2, types: "A housing developer and a tourism estate" },
{ name: "Finance & investment", count: 2, types: "An OJK-licensed crypto asset exchange and an investment company" },
{ name: "Education", count: 1, types: "An international school foundation in three cities" }
],
taxTitle: "Tax service clients",
taxLead: "Seven companies whose tax compliance I handled directly.",
taxClients: [
{ sector: "Goods & services procurement", note: "2 companies, including an oil and gas workers’ cooperative group", services: ["Article 21", "Unified withholding", "VAT", "Corporate income tax"] },
{ sector: "Labor and driver outsourcing", note: "", services: ["VAT invoices & returns", "Unified withholding slips", "Financial statements", "SP2DK response", "Corporate income tax"] },
{ sector: "Creator monetization & influencer platform", note: "20 payment gateways, 7 currencies", services: ["Revenue from gateway data", "Tax withheld", "Journals in Jurnal.id"] },
{ sector: "B2B logistics: courier & delivery", note: "", services: ["VAT invoices & returns", "Corporate income tax"] },
{ sector: "Space frame, roofing & panel construction", note: "", services: ["Withholding slips to filing", "VAT invoices & returns"] },
{ sector: "Goods procurement", note: "", services: ["VAT", "Corporate income tax"] }
],
projTitle: "Selected projects",
proj: [
{ tag: "Tax", title: "Equalization & tax audit preparation", desc: "Income tax and VAT equalization workpapers, three-way Article 23 reconciliation and tax audit support documents." },
{ tag: "Accounting", title: "Reconciling 20 payment gateways", desc: "Matched monthly transactions across 20 local and international payment gateways in seven currencies and booked the journals in Jurnal.id." },
{ tag: "Excel", title: "Finance templates & feasibility study", desc: "Excel templates for cost of goods sold, inventory and budgets, plus a franchise feasibility model for a health clinic." },
{ tag: "Excel", title: "Tax type & invoice checker", desc: "A self-service Excel tool that helps other teams determine tax types, tax treaty rules and tax invoice validity." },
{ tag: "Research", title: "Article 23 tax correction analysis", desc: "Research on Article 23 income tax audit corrections using the equalization method." },
{ tag: "Content", title: "Tax, audit & accounting education content", desc: "Detektif Cuan animated videos on tax, audit, accounting, UKP exam questions, consultant life and the corporate world on Threads, Instagram, TikTok and Facebook." }
],
skillsTitle: "Skills", certTitle: "Certifications",
skills: ["Tax compliance (income tax & VAT)", "Corporate income tax", "VAT & e-Faktur", "Tax equalization & reconciliation", "SP2DK responses", "Tax audits", "Tax treaties (P3B)", "Financial statements (SAK)", "Financial statement audit", "Bank & payment gateway reconciliation", "Fixed assets & inventory", "Excel templates & feasibility studies", "Coretax", "Acumatica ERP", "Jurnal.id", "Accurate", "MYOB", "Microsoft Excel", "Educational content & animation"],
certs: [
{ name: "UKP Level C", org: "Tax Competency Exam, BPPK Ministry of Finance", year: "2026" },
{ name: "UKP Level A", org: "Tax Competency Exam, BPPK Ministry of Finance", year: "2026" },
{ name: "CAFB", org: "Indonesian Institute of Accountants", year: "2026" },
{ name: "Applied Tax Brevet A & B", org: "Indonesian Institute of Accountants", year: "2025" }
],
contactTitle: "Let’s talk",
contactText: "Open to job opportunities, projects, and bookkeeping, financial reporting, tax, and content and animation services.",
footer: "© 2026 Calvin Aldy · Jakarta"
}
};

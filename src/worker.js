<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0B0908" />
  <title>HSE Environment</title>
  <link rel="manifest" href="manifest.json" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #0B0908;
      color: #ffffff;
      overflow-x: hidden;
    }
    .font-serif-display {
      font-family: 'Playfair Display', serif;
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    .gold-btn {
      background: linear-gradient(90deg, #E2C275 0%, #C59B43 100%);
      color: #111827;
    }
    .gold-btn:hover {
      filter: brightness(1.08);
    }
    .carousel-card {
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, box-shadow 0.45s ease;
      will-change: transform, opacity;
      user-select: none;
      -webkit-user-select: none;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="min-h-screen bg-[#0B0908] text-white antialiased">

  <!-- =========================================================
       VIEW 1: HALAMAN LOGIN (Split White Card ala Voyger)
       ========================================================= -->
  <section id="loginView" class="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 overflow-hidden">
    <!-- Background alam hijau blur -->
    <div class="absolute inset-0 bg-cover bg-center scale-105 blur-sm brightness-50"
         style="background-image: url('https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1600&q=80');"></div>
    <div class="absolute inset-0 bg-[#0B0908]/45"></div>

    <!-- Card Login -->
    <div class="relative z-10 w-full max-w-4xl rounded-[32px] bg-white text-gray-900 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 p-3 sm:p-4 gap-4">
      <!-- Sisi Kiri: Form Login -->
      <div class="flex flex-col justify-center px-5 py-8 sm:px-10 sm:py-10">
        <div class="flex items-center gap-2.5 mb-6">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#345646] text-white shadow-md">
            <i data-lucide="leaf" class="h-5 w-5"></i>
          </div>
          <span class="text-sm font-bold tracking-wider uppercase text-[#345646]">HSE Environment</span>
        </div>

        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 leading-tight">
          Monitoring lingkungan<br />lebih rapi
        </h1>
        <p class="mt-2 text-sm text-gray-500">
          Masuk untuk mengelola data Produksi, Water, LB3, Energy &amp; Emission.
        </p>

        <div id="loginError" class="hidden mt-4 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-medium text-rose-700"></div>

        <form id="loginForm" class="mt-6 space-y-4">
          <div>
            <input id="loginUsername" type="text" required autocomplete="username"
                   placeholder="Username (contoh: admin)"
                   value="admin"
                   class="w-full min-h-[46px] rounded-full bg-[#F1F3F2] px-5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#345646]/40 transition" />
          </div>
          <div class="relative">
            <input id="loginPassword" type="password" required autocomplete="current-password"
                   placeholder="Password"
                   value="admin123"
                   class="w-full min-h-[46px] rounded-full bg-[#F1F3F2] px-5 pr-12 text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#345646]/40 transition" />
            <button id="btnTogglePwd" type="button" aria-label="Tampilkan password"
                    class="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-500 hover:text-gray-800">
              <i data-lucide="eye" class="h-4 w-4"></i>
            </button>
          </div>
          <button id="btnLoginSubmit" type="submit"
                  class="w-full min-h-[48px] rounded-full bg-[#345646] text-white text-sm font-semibold shadow-lg hover:bg-[#2a4639] active:scale-[0.99] transition flex items-center justify-center gap-2">
            <span>Masuk</span>
            <i data-lucide="arrow-right" class="h-4 w-4"></i>
          </button>
        </form>

        <div class="mt-6 text-[11px] text-gray-400">
          Mode Preview: <span class="font-semibold text-gray-600">admin</span> (full), <span class="font-semibold text-gray-600">operator1</span> (input), <span class="font-semibold text-gray-600">viewer1</span> (lihat).
        </div>
      </div>

      <!-- Sisi Kanan: Foto Hijau & Floating Glass Badges -->
      <div class="relative hidden md:block min-h-[420px] rounded-[24px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
             alt="HSE Nature" class="h-full w-full object-cover"
             onerror="this.src='https://placehold.co/600x800/1E3A2F/E2C275?text=HSE+Environment'" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"></div>

        <!-- Floating Badge 1 -->
        <div class="absolute top-8 left-6 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2.5 text-white shadow-lg flex items-center gap-2.5">
          <div class="h-8 w-8 rounded-full bg-white/25 flex items-center justify-center">
            <i data-lucide="droplets" class="h-4 w-4"></i>
          </div>
          <div>
            <p class="text-[11px] font-semibold">Water &amp; Waste</p>
            <p class="text-[10px] text-white/80">Clean • Waste • Recycle</p>
          </div>
        </div>

        <!-- Floating Badge 2 -->
        <div class="absolute top-1/2 -translate-y-1/2 right-6 rounded-2xl bg-black/35 backdrop-blur-md border border-white/25 px-4 py-2.5 text-white shadow-lg">
          <p class="text-xs font-bold text-[#E2C275]">Energy &amp; Emission</p>
          <p class="text-[10px] text-gray-200">Monitoring real-time</p>
        </div>

        <!-- Floating Badge 3 -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/90 text-gray-900 px-5 py-2 text-xs font-semibold shadow-lg whitespace-nowrap">
          LB3 &amp; Produksi Terintegrasi
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================
       VIEW 2: APLIKASI UTAMA (Dark Glassmorphism 3D Carousel)
       ========================================================= -->
  <div id="appView" class="hidden min-h-screen w-full relative overflow-hidden">
    <!-- Background Ambient -->
    <div class="fixed inset-0 -z-10 bg-cover bg-center brightness-[0.28] blur-[2px] scale-105"
         style="background-image: url('https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1600&q=80');"></div>
    <div class="fixed inset-0 -z-10 bg-gradient-to-br from-[#0B0908]/95 via-[#0B0908]/75 to-[#1a1410]/90"></div>

    <!-- HEADER / TOP BAR -->
    <header class="sticky top-0 z-30 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <!-- Logo Kiri -->
        <button id="btnLogoHome" type="button" class="flex items-center gap-3 text-left group">
          <div class="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E2C275] bg-white text-[#1B4332] shadow-md group-hover:scale-105 transition">
            <i data-lucide="leaf" class="h-5 w-5"></i>
          </div>
          <div class="hidden sm:block">
            <p class="text-sm font-bold tracking-wide text-white leading-none">HSE Environment</p>
            <p id="userBadge" class="text-[11px] text-[#E2C275] mt-1 leading-none">admin • admin</p>
          </div>
        </button>

        <!-- Navigasi Kanan -->
        <div class="flex items-center gap-2">
          <button id="btnTopMenu" type="button" class="min-h-[40px] rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 text-xs font-medium text-white hover:bg-white/20 transition flex items-center gap-1.5">
            <i data-lucide="layout-grid" class="h-4 w-4"></i>
            <span class="hidden sm:inline">Menu</span>
          </button>
          <button id="btnAdminNav" type="button" class="hidden min-h-[40px] rounded-full border border-[#E2C275]/40 bg-[#E2C275]/15 px-3 sm:px-4 text-xs font-medium text-[#E2C275] hover:bg-[#E2C275]/25 transition flex items-center gap-1.5">
            <i data-lucide="users" class="h-4 w-4"></i>
            <span class="hidden sm:inline">Admin</span>
          </button>
          <button id="btnLogout" type="button" class="min-h-[40px] rounded-full border border-rose-400/30 bg-rose-500/15 px-3 sm:px-4 text-xs font-medium text-rose-300 hover:bg-rose-500/25 transition flex items-center gap-1.5">
            <i data-lucide="log-out" class="h-4 w-4"></i>
            <span class="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>

    <!-- MAIN CONTENT -->
    <main class="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 min-h-[calc(100vh-4rem)] flex flex-col">

      <!-- VIEW A: MENU UTAMA (3D Carousel Slider) -->
      <section id="mainMenuView" class="flex-1 flex flex-col justify-between gap-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
          <!-- Hero Kiri -->
          <div class="lg:col-span-4 space-y-4 text-center lg:text-left">
            <span class="inline-flex items-center gap-2 rounded-full border border-[#E2C275]/40 bg-[#E2C275]/10 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#E2C275]">
              <i data-lucide="shield-check" class="h-3.5 w-3.5"></i> Environmental System
            </span>
            <h2 class="font-serif-display text-3xl sm:text-5xl font-bold tracking-wide uppercase leading-tight text-white">
              HSE<br class="hidden lg:block" /> Environment
            </h2>
            <p class="text-sm text-gray-300 max-w-md mx-auto lg:mx-0">
              Monitoring terintegrasi untuk Produksi, Water (Clean, Waste, Recycle), LB3, Energy, dan Emission. Geser kartu atau pilih menu di bawah.
            </p>
            <div class="pt-2 flex justify-center lg:justify-start">
              <button id="btnOpenFocusedMenu" type="button" class="gold-btn min-h-[46px] rounded-full px-7 text-xs font-bold tracking-wider uppercase shadow-lg transition flex items-center gap-2">
                <span>Buka Menu</span>
                <i data-lucide="arrow-right" class="h-4 w-4"></i>
              </button>
            </div>
          </div>

          <!-- 3D Carousel Stage (Swipeable di HP) -->
          <div class="lg:col-span-8 flex flex-col items-center">
            <div id="carouselStage" class="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden">
              <!-- Kartu dirender oleh JS -->
            </div>

            <!-- Floating Bottom Dock -->
            <div class="mt-4 flex items-center gap-2 sm:gap-3 rounded-full glass-card px-3 py-2 shadow-xl">
              <button id="btnPrevSlide" type="button" aria-label="Sebelumnya"
                      class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition">
                <i data-lucide="chevron-left" class="h-4 w-4"></i>
              </button>
              <div id="carouselDock" class="flex items-center gap-2 sm:gap-3">
                <!-- Thumbnail bulat dirender oleh JS -->
              </div>
              <button id="btnNextSlide" type="button" aria-label="Berikutnya"
                      class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition">
                <i data-lucide="chevron-right" class="h-4 w-4"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW B: SUB-MENU WATER HUB -->
      <section id="waterHubView" class="hidden flex-1 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button id="btnBackFromWater" type="button" class="inline-flex items-center gap-1.5 text-xs text-[#E2C275] hover:underline mb-2">
              <i data-lucide="arrow-left" class="h-3.5 w-3.5"></i> Kembali ke Menu Utama
            </button>
            <h2 class="font-serif-display text-2xl sm:text-3xl font-bold text-white">HSE Environment / Water</h2>
            <p class="text-sm text-gray-300">Pilih sub-menu pengolahan air untuk melihat atau menginput data.</p>
          </div>
        </div>

        <div id="waterCardsGrid" class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <!-- Kartu Water dirender oleh JS -->
        </div>
      </section>

      <!-- VIEW C: TABEL DATA MODUL -->
      <section id="moduleView" class="hidden flex-1 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <button id="btnBackFromModule" type="button" class="inline-flex items-center gap-1.5 text-xs text-[#E2C275] hover:underline mb-2">
              <i data-lucide="arrow-left" class="h-3.5 w-3.5"></i> Kembali
            </button>
            <h2 id="moduleTitle" class="font-serif-display text-2xl sm:text-3xl font-bold text-white">Modul</h2>
            <p id="moduleSubtitle" class="text-sm text-gray-300">Daftar catatan data</p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <div class="relative flex-1 sm:flex-initial">
              <i data-lucide="search" class="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
              <input id="searchInput" type="text" placeholder="Cari data..."
                     class="w-full sm:w-56 min-h-[42px] rounded-full bg-black/40 border border-white/20 pl-10 pr-4 text-sm text-white placeholder-gray-400 outline-none focus:border-[#E2C275]" />
            </div>
            <button id="btnAddMasterTop" type="button" class="hidden min-h-[42px] rounded-full border border-white/30 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20 transition flex items-center gap-1.5">
              <i data-lucide="plus-circle" class="h-4 w-4"></i>
              <span id="btnAddMasterTopLabel">Tambah Opsi</span>
            </button>
            <button id="btnInputData" type="button" class="gold-btn min-h-[42px] rounded-full px-5 text-xs font-bold shadow-lg transition flex items-center gap-1.5">
              <i data-lucide="plus" class="h-4 w-4"></i>
              <span>Input Data</span>
            </button>
          </div>
        </div>

        <!-- Tabel Data Glass -->
        <div class="glass-card rounded-3xl overflow-hidden shadow-2xl">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead id="tableHead" class="bg-white/10 text-xs uppercase tracking-wider text-[#E2C275] border-b border-white/15">
              </thead>
              <tbody id="tableBody" class="divide-y divide-white/10 text-gray-100">
              </tbody>
            </table>
          </div>
          <div id="tableEmpty" class="hidden p-10 text-center text-sm text-gray-400">
            Belum ada data untuk modul ini.
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- MODAL 1: INPUT / EDIT DATA -->
  <div id="inputModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
    <div class="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-white/25 bg-[#161210] p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-5">
        <h3 id="inputModalTitle" class="text-lg font-bold text-white">Input Data</h3>
        <button id="btnCloseInputModal" type="button" class="p-2 rounded-full hover:bg-white/10 text-gray-300">
          <i data-lucide="x" class="h-5 w-5"></i>
        </button>
      </div>
      <form id="dataForm" class="space-y-4">
        <div id="dynamicFormFields" class="space-y-4"></div>
        <div class="pt-3 flex gap-3">
          <button type="button" onclick="closeInputModal()" class="flex-1 min-h-[44px] rounded-full border border-white/25 bg-white/10 text-sm font-medium text-white hover:bg-white/20 transition">
            Batal
          </button>
          <button type="submit" class="flex-1 gold-btn min-h-[44px] rounded-full text-sm font-bold shadow-lg transition">
            Simpan Data
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL 2: TAMBAH MASTER (Nama_Mesin / Kategori) -->
  <div id="masterModal" class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
    <div class="w-full max-w-sm rounded-3xl border border-white/25 bg-[#161210] p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-4">
        <h3 id="masterModalTitle" class="text-lg font-bold text-white">Tambah Opsi Baru</h3>
        <button type="button" onclick="closeMasterModal()" class="p-2 rounded-full hover:bg-white/10 text-gray-300">
          <i data-lucide="x" class="h-5 w-5"></i>
        </button>
      </div>
      <form id="masterForm" class="space-y-4">
        <input id="masterLabelInput" type="text" required placeholder="Masukkan nama baru..."
               class="w-full min-h-[44px] rounded-2xl bg-black/40 border border-white/25 px-4 text-sm text-white placeholder-gray-400 outline-none focus:border-[#E2C275]" />
        <div class="flex gap-3">
          <button type="button" onclick="closeMasterModal()" class="flex-1 min-h-[44px] rounded-full border border-white/25 bg-white/10 text-sm font-medium text-white hover:bg-white/20 transition">
            Batal
          </button>
          <button type="submit" class="flex-1 gold-btn min-h-[44px] rounded-full text-sm font-bold transition">
            Tambahkan
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL 3: ADMIN KELOLA USER -->
  <div id="adminModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
    <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/25 bg-[#161210] p-6 shadow-2xl space-y-5">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-bold text-white">Kelola User (Admin)</h3>
          <p class="text-xs text-gray-400">Admin: edit/tambah/hapus • Operator: input &amp; lihat • User: lihat saja</p>
        </div>
        <button type="button" onclick="closeAdminModal()" class="p-2 rounded-full hover:bg-white/10 text-gray-300">
          <i data-lucide="x" class="h-5 w-5"></i>
        </button>
      </div>

      <form id="adminUserForm" class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
        <input id="adminUsername" type="text" required placeholder="Username" class="min-h-[42px] rounded-xl bg-black/40 border border-white/20 px-3 text-sm text-white outline-none focus:border-[#E2C275]" />
        <input id="adminNama" type="text" required placeholder="Nama Lengkap" class="min-h-[42px] rounded-xl bg-black/40 border border-white/20 px-3 text-sm text-white outline-none focus:border-[#E2C275]" />
        <input id="adminPassword" type="password" required placeholder="Password" class="min-h-[42px] rounded-xl bg-black/40 border border-white/20 px-3 text-sm text-white outline-none focus:border-[#E2C275]" />
        <select id="adminRole" class="min-h-[42px] rounded-xl bg-black/60 border border-white/20 px-3 text-sm text-white outline-none focus:border-[#E2C275]">
          <option value="operator">Operator (Input &amp; Lihat)</option>
          <option value="user">User (Lihat Saja)</option>
          <option value="admin">Admin (Full Akses)</option>
        </select>
        <button type="submit" class="sm:col-span-2 gold-btn min-h-[42px] rounded-full text-sm font-bold transition">
          + Tambah User
        </button>
      </form>

      <div class="overflow-x-auto rounded-2xl border border-white/15">
        <table class="w-full text-left text-sm">
          <thead class="bg-white/10 text-xs uppercase text-[#E2C275]">
            <tr>
              <th class="px-4 py-3">Username</th>
              <th class="px-4 py-3">Nama</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody id="adminUsersTable" class="divide-y divide-white/10"></tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- MODAL 4: WARNING KELUAR APLIKASI (TOMBOL BACK HP) -->
  <div id="exitConfirmModal" class="hidden fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
    <div class="w-full max-w-sm rounded-3xl border border-white/25 bg-[#161210]/95 p-6 shadow-2xl text-center">
      <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
        <i data-lucide="alert-triangle" class="h-6 w-6"></i>
      </div>
      <h3 class="text-lg font-semibold text-white">Keluar dari Aplikasi?</h3>
      <p class="mt-2 text-sm text-gray-300">Apakah Anda yakin ingin menutup aplikasi? Jika tidak, Anda akan tetap berada di halaman ini.</p>
      <div class="mt-6 flex gap-3">
        <button id="btnCancelExit" type="button" class="flex-1 min-h-[44px] rounded-full border border-white/30 bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20 transition">
          Tetap di Sini
        </button>
        <button id="btnConfirmExit" type="button" class="flex-1 min-h-[44px] rounded-full bg-gradient-to-r from-[#E2C275] to-[#C59B43] px-4 text-sm font-semibold text-gray-900 hover:brightness-110 transition">
          Ya, Tutup
        </button>
      </div>
    </div>
  </div>

  <!-- TOAST NOTIFICATION -->
  <div id="toast" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] rounded-full bg-[#161210] border border-[#E2C275]/50 px-5 py-2.5 text-xs font-medium text-white shadow-2xl"></div>

  <script>
    // =========================================================
    // KONFIGURASI APLIKASI (100% BEBAS API_KEY DI CLIENT)
    // Ubah IS_PREVIEW ke false saat deploy live dengan Cloudflare Worker
    // =========================================================
    const IS_PREVIEW = true;
    const API_URL = '/api';

    // =========================================================
    // DEFINISI MENU UTAMA & SUB-MENU WATER
    // =========================================================
    const MAIN_MENUS = [
      {
        key: 'produksi',
        label: 'Produksi',
        icon: 'settings',
        desc: 'Monitoring output mesin produksi',
        image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80'
      },
      {
        key: 'water',
        label: 'Water',
        icon: 'droplets',
        desc: 'Clean Water, Waste Water & Recycle Water',
        image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80'
      },
      {
        key: 'lb3',
        label: 'LB3',
        icon: 'biohazard',
        desc: 'Pengelolaan limbah B3, 3R B3 & Third Party',
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80'
      },
      {
        key: 'energy',
        label: 'Energy',
        icon: 'zap',
        desc: 'Konsumsi energi & konversi GJ',
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80'
      },
      {
        key: 'emission',
        label: 'Emission',
        icon: 'wind',
        desc: 'Pemantauan emisi udara & cerobong',
        image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=900&q=80'
      }
    ];

    const WATER_SUBMENUS = [
      {
        key: 'water_clean',
        label: 'Clean Water',
        icon: 'droplet',
        desc: 'Penggunaan air bersih per sumur',
        image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80'
      },
      {
        key: 'water_waste',
        label: 'Waste Water',
        icon: 'waves',
        desc: 'Debit & pH air limbah',
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80'
      },
      {
        key: 'water_recycle',
        label: 'Recycle Water',
        icon: 'recycle',
        desc: 'Pemanfaatan ulang air domestik',
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80'
      }
    ];

    // Skema Tabel & Form per Modul
    const MODULE_SCHEMAS = {
      produksi: {
        title: 'Produksi',
        parent: 'main',
        subtitle: 'Data produksi harian per mesin',
        masterGroup: 'mesin_produksi',
        masterLabel: 'Nama_Mesin',
        fields: [
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'nama_mesin', label: 'Nama_Mesin', type: 'select', masterGroup: 'mesin_produksi', required: true },
          { name: 'jumlah', label: 'Jumlah', type: 'number', step: '0.01', required: true }
        ]
      },
      water_clean: {
        title: 'Clean Water',
        parent: 'water',
        subtitle: 'Monitoring air bersih & sumur',
        fields: [
          { name: 'nama_sumur', label: 'Nama_Sumur', type: 'text', required: true },
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'jumlah', label: 'Jumlah', type: 'number', step: '0.01', required: true },
          { name: 'harga', label: 'Harga', type: 'number', step: '0.01', required: true }
        ]
      },
      water_waste: {
        title: 'Waste Water',
        parent: 'water',
        subtitle: 'Monitoring volume & pH air limbah',
        masterGroup: 'kategori_waste',
        masterLabel: 'Kategori',
        fields: [
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'kategori', label: 'Kategori', type: 'select', masterGroup: 'kategori_waste', required: true },
          { name: 'volume_m3', label: 'Volume/m3', type: 'number', step: '0.01', required: true },
          { name: 'ph', label: 'pH', type: 'number', step: '0.01', required: true }
        ]
      },
      water_recycle: {
        title: 'Recycle Water',
        parent: 'water',
        subtitle: 'Monitoring volume & harga air daur ulang',
        masterGroup: 'kategori_recycle',
        masterLabel: 'Kategori',
        fields: [
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'kategori', label: 'Kategori', type: 'select', masterGroup: 'kategori_recycle', required: true },
          { name: 'volume_m3', label: 'Volume/m3', type: 'number', step: '0.01', required: true },
          { name: 'harga', label: 'Harga', type: 'number', step: '0.01', required: true }
        ]
      },
      lb3: {
        title: 'LB3',
        parent: 'main',
        subtitle: 'Pengelolaan limbah bahan berbahaya & beracun',
        masterGroup: 'kategori_lb3',
        masterLabel: 'Kategori',
        fields: [
          { name: 'nama_limbah', label: 'Nama_Limbah', type: 'text', required: true },
          { name: 'kategori', label: 'Kategori', type: 'select', masterGroup: 'kategori_lb3', required: true },
          { name: 'code', label: 'Code', type: 'text', required: true },
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'quantity', label: 'Quantity', type: 'number', step: '0.01', required: true },
          { name: 'harga', label: 'Harga', type: 'number', step: '0.01', required: true }
        ]
      },
      energy: {
        title: 'Energy',
        parent: 'main',
        subtitle: 'Monitoring konsumsi energi & GJ',
        fields: [
          { name: 'nama_energy', label: 'Nama_Energy', type: 'text', required: true },
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'volume_m3', label: 'Volume/m3', type: 'number', step: '0.01', required: true },
          { name: 'gj', label: 'GJ', type: 'number', step: '0.01', required: true }
        ]
      },
      emission: {
        title: 'Emission',
        parent: 'main',
        subtitle: 'Monitoring emisi udara & cerobong',
        fields: [
          { name: 'sumber_emisi', label: 'Sumber_Emisi', type: 'text', required: true },
          { name: 'tanggal', label: 'Tanggal', type: 'date', required: true },
          { name: 'parameter', label: 'Parameter', type: 'text', required: true },
          { name: 'nilai', label: 'Nilai', type: 'number', step: '0.01', required: true }
        ]
      }
    };

    // Data Dummy untuk Mode Preview
    let masterOptions = {
      mesin_produksi: ['CZL1', 'CZL2'],
      kategori_waste: ['Waste Input', 'Waste Output'],
      kategori_recycle: ['Domestik 1', 'Domestik 2', 'Domestik 3'],
      kategori_lb3: ['B3', '3R B3', 'Third Party']
    };

    let mockDb = {
      produksi: [
        { id: 1, tanggal: '2026-12-20', nama_mesin: 'CZL1', jumlah: 1250 },
        { id: 2, tanggal: '2026-12-21', nama_mesin: 'CZL2', jumlah: 980 }
      ],
      water_clean: [
        { id: 1, nama_sumur: 'Sumur 1', tanggal: '2026-12-20', jumlah: 320, harga: 1500000 }
      ],
      water_waste: [
        { id: 1, tanggal: '2026-12-20', kategori: 'Waste Input', volume_m3: 210, ph: 7.1 },
        { id: 2, tanggal: '2026-12-21', kategori: 'Waste Output', volume_m3: 195, ph: 7.0 }
      ],
      water_recycle: [
        { id: 1, tanggal: '2026-12-20', kategori: 'Domestik 1', volume_m3: 85, harga: 425000 }
      ],
      lb3: [
        { id: 1, nama_limbah: 'Oli Bekas', kategori: 'B3', code: 'B105d', tanggal: '2026-12-19', quantity: 2.5, harga: 1200000 }
      ],
      energy: [
        { id: 1, nama_energy: 'Gas Alam', tanggal: '2026-12-20', volume_m3: 4500, gj: 175.5 }
      ],
      emission: [
        { id: 1, sumber_emisi: 'Cerobong 1', tanggal: '2026-12-20', parameter: 'CO2', nilai: 42.3 }
      ]
    };

    let mockUsers = [
      { id: 1, username: 'admin', nama_lengkap: 'Administrator HSE', role: 'admin' },
      { id: 2, username: 'operator1', nama_lengkap: 'Operator Lapangan', role: 'operator' },
      { id: 3, username: 'viewer1', nama_lengkap: 'Staff Monitoring', role: 'user' }
    ];

    // State Aplikasi
    let currentUser = null;
    let currentModuleKey = null;
    let currentModuleRows = [];
    let currentMasterGroup = null;
    let editingId = null;
    let activeSlideIndex = 1; // Fokus ke Water
    let isHandlingPopState = false;
    let allowExit = false;

    // =========================================================
    // HELPER TOAST
    // =========================================================
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
    }

    // =========================================================
    // LOGIN & LOGOUT
    // =========================================================
    document.getElementById('btnTogglePwd').addEventListener('click', () => {
      const pwd = document.getElementById('loginPassword');
      pwd.type = pwd.type === 'password' ? 'text' : 'password';
    });

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('loginUsername').value.trim();
      const password = document.getElementById('loginPassword').value;
      const errBox = document.getElementById('loginError');
      errBox.classList.add('hidden');

      if (IS_PREVIEW) {
        const found = mockUsers.find(u => u.username === username);
        currentUser = found || { id: 99, username, nama_lengkap: username, role: username.includes('op') ? 'operator' : (username.includes('view') ? 'user' : 'admin') };
        enterApp();
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Login gagal');
        }
        currentUser = data.user;
        await loadMasterOptions();
        enterApp();
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
      }
    });

    document.getElementById('btnLogout').addEventListener('click', async () => {
      if (!IS_PREVIEW) {
        await fetch(`${API_URL}/auth/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
      }
      currentUser = null;
      allowExit = false;
      document.getElementById('appView').classList.add('hidden');
      document.getElementById('loginView').classList.remove('hidden');
    });

    function enterApp() {
      document.getElementById('loginView').classList.add('hidden');
      document.getElementById('appView').classList.remove('hidden');
      document.getElementById('userBadge').textContent = `${currentUser.username} • ${currentUser.role}`;
      document.getElementById('btnAdminNav').classList.toggle('hidden', currentUser.role !== 'admin');
      renderMainMenuCards();
      renderWaterCards();
      showMainMenu(false);
      // Sentinel state agar tombol Back pertama di Menu Utama memunculkan warning keluar
      history.replaceState({ view: 'exit_guard' }, '');
      history.pushState({ view: 'main' }, '');
      lucide.createIcons();
    }

    // =========================================================
    // 3D CAROUSEL MENU UTAMA + TOUCH SWIPE
    // =========================================================
    function renderMainMenuCards() {
      const stage = document.getElementById('carouselStage');
      const dock = document.getElementById('carouselDock');
      stage.innerHTML = '';
      dock.innerHTML = '';

      MAIN_MENUS.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'carousel-card absolute w-[220px] sm:w-[250px] h-[310px] sm:h-[360px] rounded-3xl overflow-hidden border border-white/30 shadow-2xl cursor-pointer';
        card.innerHTML = `
          <img src="${item.image}" alt="${item.label}" class="h-full w-full object-cover"
               onerror="this.src='https://placehold.co/400x600/161210/E2C275?text=${encodeURIComponent(item.label)}'" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"></div>
          <div class="absolute bottom-4 left-4 right-4 flex items-end gap-3">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/50 border border-[#E2C275]/60 text-[#E2C275] backdrop-blur-md">
              <i data-lucide="${item.icon}" class="h-5 w-5"></i>
            </div>
            <div class="min-w-0">
              <h3 class="text-lg font-bold text-white leading-tight truncate">${item.label}</h3>
              <p class="text-[11px] text-gray-300 line-clamp-2">${item.desc}</p>
            </div>
          </div>
        `;
        card.addEventListener('click', () => {
          if (idx === activeSlideIndex) {
            handleMenuClick(item.key);
          } else {
            activeSlideIndex = idx;
            updateCarouselPositions();
          }
        });
        stage.appendChild(card);

        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border-2 transition';
        thumb.innerHTML = `<img src="${item.image}" alt="${item.label}" class="h-full w-full object-cover" />`;
        thumb.addEventListener('click', () => {
          activeSlideIndex = idx;
          updateCarouselPositions();
        });
        dock.appendChild(thumb);
      });

      updateCarouselPositions();
      lucide.createIcons();
    }

    function updateCarouselPositions() {
      const cards = document.querySelectorAll('#carouselStage .carousel-card');
      const thumbs = document.querySelectorAll('#carouselDock button');
      const total = MAIN_MENUS.length;

      cards.forEach((card, idx) => {
        let offset = idx - activeSlideIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);
        const translateX = offset * 140;
        const scale = abs === 0 ? 1 : (abs === 1 ? 0.84 : 0.68);
        const opacity = abs === 0 ? 1 : (abs === 1 ? 0.72 : 0.35);
        const rotateY = offset * -14;
        const zIndex = 20 - abs;

        card.style.transform = `translateX(${translateX}px) scale(${scale}) perspective(900px) rotateY(${rotateY}deg)`;
        card.style.opacity = opacity;
        card.style.zIndex = zIndex;
        card.style.borderColor = abs === 0 ? 'rgba(226,194,117,0.9)' : 'rgba(255,255,255,0.28)';
      });

      thumbs.forEach((t, idx) => {
        if (idx === activeSlideIndex) {
          t.classList.add('border-[#E2C275]', 'scale-110');
          t.classList.remove('border-white/25', 'opacity-60');
        } else {
          t.classList.remove('border-[#E2C275]', 'scale-110');
          t.classList.add('border-white/25', 'opacity-60');
        }
      });
    }

    document.getElementById('btnPrevSlide').addEventListener('click', () => {
      activeSlideIndex = (activeSlideIndex - 1 + MAIN_MENUS.length) % MAIN_MENUS.length;
      updateCarouselPositions();
    });
    document.getElementById('btnNextSlide').addEventListener('click', () => {
      activeSlideIndex = (activeSlideIndex + 1) % MAIN_MENUS.length;
      updateCarouselPositions();
    });
    document.getElementById('btnOpenFocusedMenu').addEventListener('click', () => {
      handleMenuClick(MAIN_MENUS[activeSlideIndex].key);
    });

    // Touch Swipe Support di HP
    (function setupTouchSwipe() {
      const stage = document.getElementById('carouselStage');
      let startX = 0;
      let startY = 0;

      stage.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });

      stage.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const diffX = endX - startX;
        const diffY = endY - startY;
        if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX < 0) {
            activeSlideIndex = (activeSlideIndex + 1) % MAIN_MENUS.length;
          } else {
            activeSlideIndex = (activeSlideIndex - 1 + MAIN_MENUS.length) % MAIN_MENUS.length;
          }
          updateCarouselPositions();
        }
      }, { passive: true });
    })();

    // =========================================================
    // NAVIGASI ANTAR VIEW
    // =========================================================
    function handleMenuClick(key) {
      if (key === 'water') {
        openWaterHub(true);
      } else {
        openModule(key, true);
      }
    }

    function showMainMenu(pushHistory = true) {
      document.getElementById('mainMenuView').classList.remove('hidden');
      document.getElementById('waterHubView').classList.add('hidden');
      document.getElementById('moduleView').classList.add('hidden');
      if (pushHistory && !isHandlingPopState) {
        history.pushState({ view: 'main' }, '');
      }
      lucide.createIcons();
    }

    function renderWaterCards() {
      const grid = document.getElementById('waterCardsGrid');
      grid.innerHTML = '';
      WATER_SUBMENUS.forEach(sub => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'group relative h-64 rounded-3xl overflow-hidden border border-white/25 text-left shadow-xl transition hover:-translate-y-1 hover:border-[#E2C275]/80';
        card.innerHTML = `
          <img src="${sub.image}" alt="${sub.label}" class="h-full w-full object-cover group-hover:scale-105 transition duration-500"
               onerror="this.src='https://placehold.co/600x400/161210/E2C275?text=${encodeURIComponent(sub.label)}'" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
          <div class="absolute bottom-4 left-4 right-4 flex items-end gap-3">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/55 border border-[#E2C275]/60 text-[#E2C275] backdrop-blur-md">
              <i data-lucide="${sub.icon}" class="h-5 w-5"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white leading-tight">${sub.label}</h3>
              <p class="text-xs text-gray-300">${sub.desc}</p>
            </div>
          </div>
        `;
        card.addEventListener('click', () => openModule(sub.key, true));
        grid.appendChild(card);
      });
      lucide.createIcons();
    }

    function openWaterHub(pushHistory = true) {
      document.getElementById('mainMenuView').classList.add('hidden');
      document.getElementById('waterHubView').classList.remove('hidden');
      document.getElementById('moduleView').classList.add('hidden');
      if (pushHistory && !isHandlingPopState) {
        history.pushState({ view: 'water' }, '');
      }
      lucide.createIcons();
    }

    async function openModule(key, pushHistory = true) {
      currentModuleKey = key;
      const schema = MODULE_SCHEMAS[key];
      if (!schema) return;

      document.getElementById('mainMenuView').classList.add('hidden');
      document.getElementById('waterHubView').classList.add('hidden');
      document.getElementById('moduleView').classList.remove('hidden');

      document.getElementById('moduleTitle').textContent = schema.title;
      document.getElementById('moduleSubtitle').textContent = schema.subtitle;
      document.getElementById('searchInput').value = '';

      // Kontrol hak akses tombol Input & Tambah Master
      const canInput = currentUser.role === 'admin' || currentUser.role === 'operator';
      document.getElementById('btnInputData').classList.toggle('hidden', !canInput);

      const btnMasterTop = document.getElementById('btnAddMasterTop');
      if (schema.masterGroup && canInput) {
        btnMasterTop.classList.remove('hidden');
        document.getElementById('btnAddMasterTopLabel').textContent = `Tambah ${schema.masterLabel}`;
      } else {
        btnMasterTop.classList.add('hidden');
      }

      if (pushHistory && !isHandlingPopState) {
        history.pushState({ view: 'module', key }, '');
      }

      await loadModuleRows(key);
      lucide.createIcons();
    }

    document.getElementById('btnLogoHome').addEventListener('click', () => showMainMenu(true));
    document.getElementById('btnTopMenu').addEventListener('click', () => showMainMenu(true));
    document.getElementById('btnBackFromWater').addEventListener('click', () => showMainMenu(true));
    document.getElementById('btnBackFromModule').addEventListener('click', () => {
      const schema = MODULE_SCHEMAS[currentModuleKey];
      if (schema && schema.parent === 'water') {
        openWaterHub(true);
      } else {
        showMainMenu(true);
      }
    });

    // =========================================================
    // LOAD & RENDER DATA TABEL
    // =========================================================
    async function loadMasterOptions() {
      if (IS_PREVIEW) return;
      const res = await fetch(`${API_URL}/master`, { credentials: 'include' });
      const data = await res.json();
      if (data.success && data.data) {
        masterOptions = { ...masterOptions, ...data.data };
      }
    }

    async function loadModuleRows(key) {
      if (IS_PREVIEW) {
        currentModuleRows = [...(mockDb[key] || [])];
        renderTable();
        return;
      }
      try {
        const res = await fetch(`${API_URL}/data/${key}`, { credentials: 'include' });
        if (res.status === 401) {
          showToast('Sesi berakhir. Silakan login kembali.');
          document.getElementById('btnLogout').click();
          return;
        }
        const data = await res.json();
        currentModuleRows = data.data || [];
        renderTable();
      } catch (err) {
        showToast('Gagal memuat data: ' + err.message);
      }
    }

    function renderTable() {
      const schema = MODULE_SCHEMAS[currentModuleKey];
      const q = document.getElementById('searchInput').value.trim().toLowerCase();
      const thead = document.getElementById('tableHead');
      const tbody = document.getElementById('tableBody');
      const empty = document.getElementById('tableEmpty');
      const isAdmin = currentUser.role === 'admin';

      // Header
      let hHtml = '<tr>';
      schema.fields.forEach(f => {
        hHtml += `<th class="px-4 py-3 whitespace-nowrap">${f.label}</th>`;
      });
      if (isAdmin) {
        hHtml += `<th class="px-4 py-3 text-right whitespace-nowrap">Aksi</th>`;
      }
      hHtml += '</tr>';
      thead.innerHTML = hHtml;

      // Filter
      const filtered = currentModuleRows.filter(row => {
        if (!q) return true;
        return schema.fields.some(f => String(row[f.name] ?? '').toLowerCase().includes(q));
      });

      if (!filtered.length) {
        tbody.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }
      empty.classList.add('hidden');

      tbody.innerHTML = filtered.map(row => {
        let cells = schema.fields.map(f => `<td class="px-4 py-3 whitespace-nowrap">${row[f.name] ?? '-'}</td>`).join('');
        if (isAdmin) {
          cells += `
            <td class="px-4 py-3 text-right whitespace-nowrap space-x-1">
              <button type="button" onclick="openEditModal(${row.id})" class="inline-flex items-center justify-center rounded-lg bg-white/10 px-2.5 py-1.5 text-xs text-[#E2C275] hover:bg-white/20">Edit</button>
              <button type="button" onclick="deleteRow(${row.id})" class="inline-flex items-center justify-center rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/25">Hapus</button>
            </td>
          `;
        }
        return `<tr class="hover:bg-white/5 transition">${cells}</tr>`;
      }).join('');
    }

    document.getElementById('searchInput').addEventListener('input', renderTable);

    // =========================================================
    // MODAL INPUT / EDIT DATA & TAMBAH MASTER
    // =========================================================
    document.getElementById('btnInputData').addEventListener('click', () => {
      editingId = null;
      openInputModal(null);
    });
    document.getElementById('btnCloseInputModal').addEventListener('click', closeInputModal);

    function openEditModal(id) {
      const row = currentModuleRows.find(r => r.id === id);
      if (!row) return;
      editingId = id;
      openInputModal(row);
    }

    function openInputModal(existingRow) {
      const schema = MODULE_SCHEMAS[currentModuleKey];
      document.getElementById('inputModalTitle').textContent = existingRow ? `Edit ${schema.title}` : `Input ${schema.title}`;
      const container = document.getElementById('dynamicFormFields');
      container.innerHTML = '';

      schema.fields.forEach(f => {
        const val = existingRow ? (existingRow[f.name] ?? '') : (f.type === 'date' ? new Date().toISOString().slice(0, 10) : '');
        const wrap = document.createElement('div');
        wrap.innerHTML = `<label class="block text-xs font-medium text-gray-300 mb-1.5">${f.label}</label>`;

        if (f.type === 'select') {
          const opts = masterOptions[f.masterGroup] || [];
          const row = document.createElement('div');
          row.className = 'flex gap-2';
          const sel = document.createElement('select');
          sel.name = f.name;
          sel.required = f.required;
          sel.className = 'flex-1 min-h-[44px] rounded-2xl bg-black/50 border border-white/25 px-3 text-sm text-white outline-none focus:border-[#E2C275]';
          sel.innerHTML = opts.map(o => `<option value="${o}" ${o === val ? 'selected' : ''}>${o}</option>`).join('');
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'min-h-[44px] rounded-2xl border border-[#E2C275]/50 bg-[#E2C275]/15 px-3 text-xs font-semibold text-[#E2C275] hover:bg-[#E2C275]/25 whitespace-nowrap';
          addBtn.textContent = '+ Tambah';
          addBtn.addEventListener('click', () => openMasterModal(f.masterGroup, f.label));
          row.appendChild(sel);
          row.appendChild(addBtn);
          wrap.appendChild(row);
        } else {
          const inp = document.createElement('input');
          inp.type = f.type;
          inp.name = f.name;
          inp.value = val;
          if (f.step) inp.step = f.step;
          inp.required = f.required;
          inp.className = 'w-full min-h-[44px] rounded-2xl bg-black/50 border border-white/25 px-4 text-sm text-white outline-none focus:border-[#E2C275]';
          wrap.appendChild(inp);
        }
        container.appendChild(wrap);
      });

      document.getElementById('inputModal').classList.remove('hidden');
    }

    function closeInputModal() {
      document.getElementById('inputModal').classList.add('hidden');
    }

    document.getElementById('dataForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const payload = Object.fromEntries(formData.entries());

      if (IS_PREVIEW) {
        if (!mockDb[currentModuleKey]) mockDb[currentModuleKey] = [];
        if (editingId) {
          const idx = mockDb[currentModuleKey].findIndex(r => r.id === editingId);
          if (idx > -1) mockDb[currentModuleKey][idx] = { ...mockDb[currentModuleKey][idx], ...payload };
          showToast('Data berhasil diperbarui (Preview)');
        } else {
          mockDb[currentModuleKey].unshift({ id: Date.now(), ...payload });
          showToast('Data berhasil ditambahkan (Preview)');
        }
        closeInputModal();
        await loadModuleRows(currentModuleKey);
        return;
      }

      const url = editingId ? `${API_URL}/data/${currentModuleKey}/${editingId}` : `${API_URL}/data/${currentModuleKey}`;
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || 'Gagal menyimpan data');
        return;
      }
      showToast('Data berhasil disimpan');
      closeInputModal();
      await loadModuleRows(currentModuleKey);
    });

    async function deleteRow(id) {
      if (IS_PREVIEW) {
        mockDb[currentModuleKey] = (mockDb[currentModuleKey] || []).filter(r => r.id !== id);
        showToast('Data dihapus (Preview)');
        await loadModuleRows(currentModuleKey);
        return;
      }
      const res = await fetch(`${API_URL}/data/${currentModuleKey}/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Data berhasil dihapus');
        await loadModuleRows(currentModuleKey);
      } else {
        showToast(data.error || 'Gagal menghapus data');
      }
    }

    // Master Modal
    document.getElementById('btnAddMasterTop').addEventListener('click', () => {
      const schema = MODULE_SCHEMAS[currentModuleKey];
      if (schema.masterGroup) openMasterModal(schema.masterGroup, schema.masterLabel);
    });

    function openMasterModal(groupKey, label) {
      currentMasterGroup = groupKey;
      document.getElementById('masterModalTitle').textContent = `Tambah ${label}`;
      document.getElementById('masterLabelInput').value = '';
      document.getElementById('masterModal').classList.remove('hidden');
    }

    function closeMasterModal() {
      document.getElementById('masterModal').classList.add('hidden');
    }

    document.getElementById('masterForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const label = document.getElementById('masterLabelInput').value.trim();
      if (!label || !currentMasterGroup) return;

      if (!IS_PREVIEW) {
        await fetch(`${API_URL}/master`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ group_key: currentMasterGroup, label })
        });
      }
      if (!masterOptions[currentMasterGroup]) masterOptions[currentMasterGroup] = [];
      if (!masterOptions[currentMasterGroup].includes(label)) {
        masterOptions[currentMasterGroup].push(label);
      }
      showToast(`${label} ditambahkan`);
      closeMasterModal();
      // Refresh dropdown jika modal input sedang terbuka
      if (!document.getElementById('inputModal').classList.contains('hidden')) {
        const schema = MODULE_SCHEMAS[currentModuleKey];
        const selectField = schema.fields.find(f => f.masterGroup === currentMasterGroup);
        if (selectField) {
          const sel = document.querySelector(`#dynamicFormFields select[name="${selectField.name}"]`);
          if (sel) {
            sel.innerHTML = masterOptions[currentMasterGroup].map(o => `<option value="${o}" ${o === label ? 'selected' : ''}>${o}</option>`).join('');
          }
        }
      }
    });

    // =========================================================
    // ADMIN KELOLA USER
    // =========================================================
    document.getElementById('btnAdminNav').addEventListener('click', () => {
      renderAdminUsers();
      document.getElementById('adminModal').classList.remove('hidden');
    });

    function closeAdminModal() {
      document.getElementById('adminModal').classList.add('hidden');
    }

    async function renderAdminUsers() {
      const tbody = document.getElementById('adminUsersTable');
      let users = mockUsers;
      if (!IS_PREVIEW) {
        const res = await fetch(`${API_URL}/users`, { credentials: 'include' });
        const data = await res.json();
        users = data.data || [];
      }
      tbody.innerHTML = users.map(u => `
        <tr>
          <td class="px-4 py-2.5">${u.username}</td>
          <td class="px-4 py-2.5">${u.nama_lengkap}</td>
          <td class="px-4 py-2.5"><span class="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] uppercase text-[#E2C275]">${u.role}</span></td>
          <td class="px-4 py-2.5 text-right">
            ${u.username !== currentUser.username ? `<button type="button" onclick="deleteUser(${u.id})" class="text-xs text-rose-300 hover:underline">Hapus</button>` : '<span class="text-[11px] text-gray-500">Aktif</span>'}
          </td>
        </tr>
      `).join('');
    }

    document.getElementById('adminUserForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        username: document.getElementById('adminUsername').value.trim(),
        nama_lengkap: document.getElementById('adminNama').value.trim(),
        password: document.getElementById('adminPassword').value,
        role: document.getElementById('adminRole').value
      };
      if (IS_PREVIEW) {
        mockUsers.push({ id: Date.now(), username: payload.username, nama_lengkap: payload.nama_lengkap, role: payload.role });
      } else {
        await fetch(`${API_URL}/users`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }
      e.target.reset();
      showToast('User berhasil ditambahkan');
      renderAdminUsers();
    });

    async function deleteUser(id) {
      if (IS_PREVIEW) {
        mockUsers = mockUsers.filter(u => u.id !== id);
      } else {
        await fetch(`${API_URL}/users/${id}`, { method: 'DELETE', credentials: 'include' });
      }
      showToast('User dihapus');
      renderAdminUsers();
    }

    // =========================================================
    // HANDLER TOMBOL BACK HP + WARNING KONFIRMASI KELUAR
    // =========================================================
    const exitConfirmModal = document.getElementById('exitConfirmModal');
    document.getElementById('btnCancelExit').addEventListener('click', () => {
      exitConfirmModal.classList.add('hidden');
      history.pushState({ view: 'main' }, '');
    });
    document.getElementById('btnConfirmExit').addEventListener('click', () => {
      allowExit = true;
      exitConfirmModal.classList.add('hidden');
      history.back();
    });

    window.addEventListener('popstate', (e) => {
      if (!currentUser || allowExit) return;

      if (!exitConfirmModal.classList.contains('hidden')) {
        allowExit = true;
        exitConfirmModal.classList.add('hidden');
        history.back();
        return;
      }

      const masterModal = document.getElementById('masterModal');
      if (!masterModal.classList.contains('hidden')) {
        closeMasterModal();
        history.pushState(e.state || { view: 'main' }, '');
        return;
      }
      const inputModal = document.getElementById('inputModal');
      if (!inputModal.classList.contains('hidden')) {
        closeInputModal();
        history.pushState(e.state || { view: 'main' }, '');
        return;
      }
      const adminModal = document.getElementById('adminModal');
      if (!adminModal.classList.contains('hidden')) {
        closeAdminModal();
        history.pushState(e.state || { view: 'main' }, '');
        return;
      }

      const state = e.state;
      if (!state || state.view === 'exit_guard') {
        exitConfirmModal.classList.remove('hidden');
        lucide.createIcons();
        return;
      }

      isHandlingPopState = true;
      if (state.view === 'main') {
        showMainMenu(false);
      } else if (state.view === 'water') {
        openWaterHub(false);
      } else if (state.view === 'module' && state.key) {
        openModule(state.key, false);
      } else {
        showMainMenu(false);
      }
      isHandlingPopState = false;
    });

    lucide.createIcons();
  </script>
</body>
</html>

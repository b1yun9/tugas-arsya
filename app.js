/**
 * SIM-TKJ INVENTARIS LAB - CORE APPLICATION JAVASCRIPT
 * Siswa: M. Arsya'fin (12 TKJ 2 / Absen 19)
 * Lab: Lab Komputer & Jaringan Terpadu
 * Struktur: Root Level File
 */

// Global App State
const state = {
  items: [],
  systemInfo: {},
  filteredItems: [],
  currentPage: 1,
  pageSize: 8,
  activeFilter: {
    search: '',
    category: 'all',
    condition: 'all',
    brand: 'all',
    sortBy: 'newest'
  },
  editingId: null
};

// Storage Key
const STORAGE_KEY = 'simtkj_inventory_items_v1';
const INFO_STORAGE_KEY = 'simtkj_system_info_v1';

// Fallback Default Dataset (if data.json cannot be fetched due to file protocol)
const fallbackDataset = {
  system_info: {
    app_name: "SIM-TKJ Inventaris",
    lab_name: "Lab Komputer & Jaringan Terpadu",
    student_name: "M. Arsya'fin",
    student_class: "12 TKJ 2",
    student_number: "19"
  },
  items: [
    {
      id: "TKJ-001",
      kode_aset: "TKJ/RTR/23/001",
      nama_alat: "MikroTik Cloud Core Router CCR1009-7G-1C-1S+",
      kategori: "Router",
      merk: "MikroTik",
      lokasi: "Rak Utama - U12",
      tahun: 2023,
      kondisi: "Baik",
      jumlah: 2,
      keterangan: "Core Gateway Lab TKJ, 7 Gigabit LAN, 1 Combo SFP, 1 SFP+ 10G"
    },
    {
      id: "TKJ-002",
      kode_aset: "TKJ/SWT/22/002",
      nama_alat: "Cisco Catalyst 2960-X 24 GigE PoE+ 4x1G SFP",
      kategori: "Switch",
      merk: "Cisco",
      lokasi: "Rak 01 - U10",
      tahun: 2022,
      kondisi: "Baik",
      jumlah: 4,
      keterangan: "Managed Switch Distribution Layer, VLAN ID 10-50, PoE Active"
    },
    {
      id: "TKJ-003",
      kode_aset: "TKJ/RTR/21/003",
      nama_alat: "Cisco 2911 Integrated Services Router (ISR)",
      kategori: "Router",
      merk: "Cisco",
      lokasi: "Rak 01 - U06",
      tahun: 2021,
      kondisi: "Baik",
      jumlah: 3,
      keterangan: "Simulasi Routing BGP & OSPF, Modul HWIC 2T Serial terpasang"
    },
    {
      id: "TKJ-004",
      kode_aset: "TKJ/RTR/23/004",
      nama_alat: "MikroTik RB750Gr3 (hEX) Dual Core Gigabit",
      kategori: "Router",
      merk: "MikroTik",
      lokasi: "Meja Praktek 01-06",
      tahun: 2023,
      kondisi: "Baik",
      jumlah: 12,
      keterangan: "Routerboard praktek harian siswa, Hotspot & Bandwidth Limiter"
    },
    {
      id: "TKJ-005",
      kode_aset: "TKJ/WAP/23/005",
      nama_alat: "Ubiquiti UniFi AP AC Pro Dual-Band 3x3 MIMO",
      kategori: "Wireless AP",
      merk: "Ubiquiti",
      lokasi: "Plafon Lab Barat",
      tahun: 2023,
      kondisi: "Baik",
      jumlah: 2,
      keterangan: "SSID Guru & Siswa, Controller Cloud Managed, Tx Power 22dBm"
    },
    {
      id: "TKJ-006",
      kode_aset: "TKJ/SRV/22/006",
      nama_alat: "Server Dell PowerEdge R440 Xeon Silver 16-Core",
      kategori: "Server",
      merk: "Dell",
      lokasi: "Rak Server - U20",
      tahun: 2022,
      kondisi: "Baik",
      jumlah: 1,
      keterangan: "Host Proxmox VE 8, Virtualisasi Server Debian, DNS, Web, Mail"
    },
    {
      id: "TKJ-007",
      kode_aset: "TKJ/FOB/23/007",
      nama_alat: "Fujikura 70S+ Core Alignment Fusion Splicer",
      kategori: "Alat Fiber Optik",
      merk: "Fujikura",
      lokasi: "Lemari Khusus FO - Box 1",
      tahun: 2023,
      kondisi: "Baik",
      jumlah: 1,
      keterangan: "Praktek Penyambungan Fiber Single-mode / Multi-mode, Loss < 0.02dB"
    },
    {
      id: "TKJ-008",
      kode_aset: "TKJ/FOB/24/008",
      nama_alat: "Optical Time Domain Reflectometer (OTDR) Touchscreen",
      kategori: "Alat Fiber Optik",
      merk: "Tribrer",
      lokasi: "Lemari Khusus FO - Box 2",
      tahun: 2024,
      kondisi: "Baik",
      jumlah: 1,
      keterangan: "Pengujian redaman serat optik, rentang dinamis 32dB, event dead zone 1.5m"
    },
    {
      id: "TKJ-009",
      kode_aset: "TKJ/SWT/23/009",
      nama_alat: "MikroTik Cloud Router Switch CRS326-24G-2S+RM",
      kategori: "Switch",
      merk: "MikroTik",
      lokasi: "Rak 02 - U14",
      tahun: 2023,
      kondisi: "Baik",
      jumlah: 2,
      keterangan: "Dual Boot SwOS/RouterOS, 2 Port SFP+ 10G Uplink ke Core"
    },
    {
      id: "TKJ-010",
      kode_aset: "TKJ/RTR/20/010",
      nama_alat: "Cisco 1941 Modular Router Gigabit",
      kategori: "Router",
      merk: "Cisco",
      lokasi: "Rak 02 - U04",
      tahun: 2020,
      kondisi: "Rusak Ringan",
      jumlah: 2,
      keterangan: "Kipas internal pendingin berbunyi bising, modul WIC normal"
    },
    {
      id: "TKJ-011",
      kode_aset: "TKJ/WAP/21/011",
      nama_alat: "TP-Link CPE210 2.4GHz 300Mbps Outdoor CPE",
      kategori: "Wireless AP",
      merk: "TP-Link",
      lokasi: "Lemari A - Rak 2",
      tahun: 2021,
      kondisi: "Rusak Ringan",
      jumlah: 3,
      keterangan: "Port PoE LAN kadang flapping bila kabel panjang > 30 meter"
    },
    {
      id: "TKJ-012",
      kode_aset: "TKJ/SWT/19/012",
      nama_alat: "D-Link DGS-1016D 16-Port Gigabit Unmanaged",
      kategori: "Switch",
      merk: "D-Link",
      lokasi: "Lemari B - Rak Bawah",
      tahun: 2019,
      kondisi: "Rusak Berat",
      jumlah: 1,
      keterangan: "Power supply internal mati total terkena lonjakan petir"
    },
    {
      id: "TKJ-013",
      kode_aset: "TKJ/TLS/22/013",
      nama_alat: "Noyafa NF-8601S Multifunction Network Cable Tester",
      kategori: "Tools Jaringan",
      merk: "Noyafa",
      lokasi: "Meja Instruktur",
      tahun: 2022,
      kondisi: "Baik",
      jumlah: 2,
      keterangan: "Tes panjang kabel, PoE ping, port flash, wiremap LCD warna"
    },
    {
      id: "TKJ-014",
      kode_aset: "TKJ/WAP/24/014",
      nama_alat: "Ruijie Reyee RG-RAP2200(E) AC1300 Wi-Fi 5 AP",
      kategori: "Wireless AP",
      merk: "Ruijie",
      lokasi: "Plafon Lab Timur",
      tahun: 2024,
      kondisi: "Baik",
      jumlah: 2,
      keterangan: "Cloud Mesh Auto-Organizing Network, 1167Mbps throughput"
    }
  ]
};

// ================= DOM ELEMENT REFERENCES =================
const elements = {
  // Header Actions (Import & Export)
  btnHeaderImport: document.getElementById('btnHeaderImport'),
  headerImportFile: document.getElementById('headerImportFile'),
  btnHeaderExport: document.getElementById('btnHeaderExport'),
  exportDropdownMenu: document.getElementById('exportDropdownMenu'),
  menuExportExcel: document.getElementById('menuExportExcel'),
  menuExportCSV: document.getElementById('menuExportCSV'),
  menuExportJSON: document.getElementById('menuExportJSON'),

  // Stats
  statTotalItems: document.getElementById('statTotalItems'),
  statTotalQty: document.getElementById('statTotalQty'),
  statGoodItems: document.getElementById('statGoodItems'),
  statGoodPct: document.getElementById('statGoodPct'),
  statMinorItems: document.getElementById('statMinorItems'),
  statMinorPct: document.getElementById('statMinorPct'),
  statMajorItems: document.getElementById('statMajorItems'),
  statMajorPct: document.getElementById('statMajorPct'),
  statHealthIndex: document.getElementById('statHealthIndex'),
  
  // Progress Bar
  barGood: document.getElementById('barGood'),
  barMinor: document.getElementById('barMinor'),
  barMajor: document.getElementById('barMajor'),
  legendGood: document.getElementById('legendGood'),
  legendMinor: document.getElementById('legendMinor'),
  legendMajor: document.getElementById('legendMajor'),

  // Donut Ring
  donutSegmentGood: document.getElementById('donutSegmentGood'),
  donutSegmentMinor: document.getElementById('donutSegmentMinor'),
  donutSegmentMajor: document.getElementById('donutSegmentMajor'),
  donutCenterPct: document.getElementById('donutCenterPct'),
  statBrandCount: document.getElementById('statBrandCount'),
  statCategoryCount: document.getElementById('statCategoryCount'),

  // Table & Controls
  searchInput: document.getElementById('searchInput'),
  btnClearSearch: document.getElementById('btnClearSearch'),
  filterCategory: document.getElementById('filterCategory'),
  filterCondition: document.getElementById('filterCondition'),
  filterBrand: document.getElementById('filterBrand'),
  sortBy: document.getElementById('sortBy'),
  btnResetFilters: document.getElementById('btnResetFilters'),
  btnResetData: document.getElementById('btnResetData'),
  btnExportExcel: document.getElementById('btnExportExcel'),
  btnExportCSV: document.getElementById('btnExportCSV'),
  btnPrint: document.getElementById('btnPrint'),

  // Table View
  inventoryTableBody: document.getElementById('inventoryTableBody'),
  emptyState: document.getElementById('emptyState'),
  showingCount: document.getElementById('showingCount'),
  totalFilterCount: document.getElementById('totalFilterCount'),
  paginationControls: document.getElementById('paginationControls'),

  // Slide Drawer
  btnOpenDrawer: document.getElementById('btnOpenDrawer'),
  btnCloseDrawer: document.getElementById('btnCloseDrawer'),
  btnCancelDrawer: document.getElementById('btnCancelDrawer'),
  drawerOverlay: document.getElementById('drawerOverlay'),
  slideDrawer: document.getElementById('slideDrawer'),
  drawerTitle: document.getElementById('drawerTitle'),
  drawerSubtitle: document.getElementById('drawerSubtitle'),
  btnSaveText: document.getElementById('btnSaveText'),
  btnGenCode: document.getElementById('btnGenCode'),

  // Form Fields
  itemForm: document.getElementById('itemForm'),
  editItemId: document.getElementById('editItemId'),
  inputCode: document.getElementById('inputCode'),
  inputName: document.getElementById('inputName'),
  inputCategory: document.getElementById('inputCategory'),
  inputBrand: document.getElementById('inputBrand'),
  inputLocation: document.getElementById('inputLocation'),
  inputYear: document.getElementById('inputYear'),
  inputCondition: document.getElementById('inputCondition'),
  inputQty: document.getElementById('inputQty'),
  inputNotes: document.getElementById('inputNotes'),

  // Detail Modal
  detailModalOverlay: document.getElementById('detailModalOverlay'),
  btnCloseModal: document.getElementById('btnCloseModal'),
  btnModalClose: document.getElementById('btnModalClose'),
  btnModalEdit: document.getElementById('btnModalEdit'),
  modalName: document.getElementById('modalName'),
  modalCategory: document.getElementById('modalCategory'),
  modalCode: document.getElementById('modalCode'),
  modalBrand: document.getElementById('modalBrand'),
  modalLocation: document.getElementById('modalLocation'),
  modalYear: document.getElementById('modalYear'),
  modalQty: document.getElementById('modalQty'),
  modalCondition: document.getElementById('modalCondition'),
  modalNotes: document.getElementById('modalNotes'),

  // Toast
  toastContainer: document.getElementById('toastContainer')
};

// Current active viewing item for modal
let currentModalItem = null;

// ================= INITIAL PRELOADER ANIMATION =================
function runInitialPreloaderAnimation() {
  const preloaderEl = document.getElementById('appPreloader');
  const preloaderBar = document.getElementById('preloaderProgressBar');
  const preloaderStatus = document.getElementById('preloaderStatusText');

  if (!preloaderEl) return;

  // Step 1: 35% Loading
  setTimeout(() => {
    if (preloaderBar) preloaderBar.style.width = '35%';
    if (preloaderStatus) {
      preloaderStatus.innerHTML = '<i class="fa-solid fa-server me-1 text-teal"></i> Membaca database perangkat TKJ...';
    }
  }, 200);

  // Step 2: 80% Loading
  setTimeout(() => {
    if (preloaderBar) preloaderBar.style.width = '80%';
    if (preloaderStatus) {
      preloaderStatus.innerHTML = '<i class="fa-solid fa-network-wired me-1 text-teal"></i> Menyiapkan modul statistik &amp; dashboard...';
    }
  }, 600);

  // Step 3: 100% Ready
  setTimeout(() => {
    if (preloaderBar) preloaderBar.style.width = '100%';
    if (preloaderStatus) {
      preloaderStatus.innerHTML = '<i class="fa-solid fa-circle-check me-1 text-green"></i> Sistem inventaris siap!';
    }
  }, 950);

  // Step 4: Smooth Fade Out & Remove
  setTimeout(() => {
    preloaderEl.classList.add('fade-out');
    setTimeout(() => {
      if (preloaderEl.parentNode) {
        preloaderEl.parentNode.removeChild(preloaderEl);
      }
    }, 600);
  }, 1250);
}

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
  runInitialPreloaderAnimation();
});

/**
 * Load data from LocalStorage or data.json
 */
async function loadData() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  
  if (savedData) {
    try {
      state.items = JSON.parse(savedData);
      const savedInfo = localStorage.getItem(INFO_STORAGE_KEY);
      if (savedInfo) state.systemInfo = JSON.parse(savedInfo);
      initApp();
      return;
    } catch (e) {
      console.warn("Error parsing stored data, fetching fresh json:", e);
    }
  }

  // Fetch from data.json in root
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Network response was not ok');
    const json = await res.json();
    state.items = json.items || [];
    state.systemInfo = json.system_info || {};
    saveToLocalStorage();
  } catch (err) {
    console.info("Using embedded fallback data due to fetch error / local file protocol:", err);
    state.items = fallbackDataset.items;
    state.systemInfo = fallbackDataset.system_info;
    saveToLocalStorage();
  }

  initApp();
}

/**
 * Initialize components and populate UI
 */
function initApp() {
  populateFilterDropdowns();
  applyFiltersAndRender();
  updateDashboardStats();
}

/**
 * Save current state to localStorage
 */
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  localStorage.setItem(INFO_STORAGE_KEY, JSON.stringify(state.systemInfo));
}

// ================= FILTER & SEARCH LOGIC =================
function populateFilterDropdowns() {
  // Categories
  const categories = [...new Set(state.items.map(i => i.kategori))].sort();
  elements.filterCategory.innerHTML = '<option value="all">Semua Kategori</option>';
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    elements.filterCategory.appendChild(opt);
  });

  // Brands
  const brands = [...new Set(state.items.map(i => i.merk))].sort();
  elements.filterBrand.innerHTML = '<option value="all">Semua Merk</option>';
  brands.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b;
    opt.textContent = b;
    elements.filterBrand.appendChild(opt);
  });
}

function applyFiltersAndRender() {
  const { search, category, condition, brand, sortBy } = state.activeFilter;
  const q = search.trim().toLowerCase();

  state.filteredItems = state.items.filter(item => {
    // Search query match
    const matchSearch = !q || 
      item.nama_alat.toLowerCase().includes(q) ||
      item.merk.toLowerCase().includes(q) ||
      item.kode_aset.toLowerCase().includes(q) ||
      item.lokasi.toLowerCase().includes(q) ||
      item.kategori.toLowerCase().includes(q) ||
      (item.keterangan && item.keterangan.toLowerCase().includes(q));

    // Category match
    const matchCat = category === 'all' || item.kategori === category;

    // Condition match
    const matchCond = condition === 'all' || item.kondisi === condition;

    // Brand match
    const matchBrand = brand === 'all' || item.merk === brand;

    return matchSearch && matchCat && matchCond && matchBrand;
  });

  // Sorting
  state.filteredItems.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        // Maintains insertion/unshift order (newest on top)
        return 0;
      case 'name_asc':
        return a.nama_alat.localeCompare(b.nama_alat);
      case 'name_desc':
        return b.nama_alat.localeCompare(a.nama_alat);
      case 'year_desc':
        return b.tahun - a.tahun;
      case 'year_asc':
        return a.tahun - b.tahun;
      case 'qty_desc':
        return b.jumlah - a.jumlah;
      case 'cond_asc': {
        const order = { 'Baik': 1, 'Rusak Ringan': 2, 'Rusak Berat': 3 };
        return (order[a.kondisi] || 99) - (order[b.kondisi] || 99);
      }
      default:
        return 0;
    }
  });

  // Check page range
  const totalPages = Math.ceil(state.filteredItems.length / state.pageSize) || 1;
  if (state.currentPage > totalPages) {
    state.currentPage = totalPages;
  }

  renderTable();
  renderPagination();
}

// ================= TABLE RENDERING =================
function renderTable() {
  const tbody = elements.inventoryTableBody;
  tbody.innerHTML = '';

  const total = state.filteredItems.length;
  elements.totalFilterCount.textContent = total;

  if (total === 0) {
    elements.emptyState.classList.remove('hidden');
    elements.showingCount.textContent = '0';
    return;
  }

  elements.emptyState.classList.add('hidden');

  const startIndex = (state.currentPage - 1) * state.pageSize;
  const endIndex = Math.min(startIndex + state.pageSize, total);
  elements.showingCount.textContent = `${startIndex + 1}-${endIndex}`;

  const currentSlice = state.filteredItems.slice(startIndex, endIndex);

  currentSlice.forEach((item, index) => {
    const tr = document.createElement('tr');
    if (item._isNew) {
      tr.className = 'row-newly-added';
    }

    // Condition Badge Style with Font Awesome Icons
    let condBadge = '<span class="badge badge-green"><i class="fa-solid fa-circle-check me-1"></i> Baik</span>';
    if (item.kondisi === 'Rusak Ringan') {
      condBadge = '<span class="badge badge-amber"><i class="fa-solid fa-triangle-exclamation me-1"></i> Rusak Ringan</span>';
    } else if (item.kondisi === 'Rusak Berat') {
      condBadge = '<span class="badge badge-rose"><i class="fa-solid fa-circle-xmark me-1"></i> Rusak Berat</span>';
    }

    tr.innerHTML = `
      <td style="text-align: center; color: var(--text-light); font-weight: 500;">
        ${startIndex + index + 1}
      </td>
      <td>
        <span class="cell-code"><i class="fa-solid fa-barcode me-1 text-teal"></i>${escapeHtml(item.kode_aset)}</span>
      </td>
      <td>
        <span class="cell-name">
          ${escapeHtml(item.nama_alat)}
          ${item._isNew ? '<span class="badge badge-teal" style="font-size: 0.7rem; margin-left: 0.35rem;"><i class="fa-solid fa-star me-1"></i>Baru</span>' : ''}
        </span>
        <span class="cell-sub">${escapeHtml(item.keterangan ? item.keterangan.slice(0, 55) + (item.keterangan.length > 55 ? '...' : '') : '-')}</span>
      </td>
      <td>
        <span class="badge badge-teal"><i class="fa-solid fa-layer-group me-1"></i>${escapeHtml(item.kategori)}</span>
      </td>
      <td>
        <strong style="color: var(--text-primary);"><i class="fa-solid fa-tag text-teal me-1 text-xs"></i>${escapeHtml(item.merk)}</strong>
      </td>
      <td>
        <div class="cell-location">
          <i class="fa-solid fa-location-dot text-teal"></i>
          <span>${escapeHtml(item.lokasi)}</span>
        </div>
      </td>
      <td style="text-align: center; font-weight: 500;">
        ${item.tahun}
      </td>
      <td style="text-align: center;">
        <span class="badge badge-gray font-semibold">${item.jumlah}</span>
      </td>
      <td style="text-align: center;">
        ${condBadge}
      </td>
      <td style="text-align: center;" class="no-print">
        <div class="table-actions">
          <button class="btn-action" title="Lihat Detail" onclick="showItemDetail('${item.id}')">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="btn-action btn-action-edit" title="Edit Data" onclick="openEditDrawer('${item.id}')">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button class="btn-action btn-action-del" title="Hapus Data" onclick="deleteItem('${item.id}')">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderPagination() {
  const container = elements.paginationControls;
  container.innerHTML = '';

  const totalPages = Math.ceil(state.filteredItems.length / state.pageSize);
  if (totalPages <= 1) return;

  // Prev Button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'page-btn';
  prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left text-xs"></i>';
  prevBtn.disabled = state.currentPage === 1;
  prevBtn.title = 'Halaman Sebelumnya';
  prevBtn.onclick = () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderTable();
      renderPagination();
    }
  };
  container.appendChild(prevBtn);

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = `page-btn ${i === state.currentPage ? 'active' : ''}`;
    btn.textContent = i;
    btn.onclick = () => {
      state.currentPage = i;
      renderTable();
      renderPagination();
    };
    container.appendChild(btn);
  }

  // Next Button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'page-btn';
  nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right text-xs"></i>';
  nextBtn.disabled = state.currentPage === totalPages;
  nextBtn.title = 'Halaman Selanjutnya';
  nextBtn.onclick = () => {
    if (state.currentPage < totalPages) {
      state.currentPage++;
      renderTable();
      renderPagination();
    }
  };
  container.appendChild(nextBtn);
}

// ================= DASHBOARD STATISTICS (Selected B & C) =================
function updateDashboardStats() {
  const items = state.items;
  const totalCount = items.length;
  
  if (totalCount === 0) {
    elements.statTotalItems.textContent = '0';
    elements.statTotalQty.textContent = '0';
    elements.statGoodItems.textContent = '0';
    elements.statGoodPct.textContent = '0%';
    elements.statMinorItems.textContent = '0';
    elements.statMinorPct.textContent = '0%';
    elements.statMajorItems.textContent = '0';
    elements.statMajorPct.textContent = '0%';
    return;
  }

  // Calculations
  const totalQty = items.reduce((acc, curr) => acc + (parseInt(curr.jumlah) || 1), 0);
  const goodItems = items.filter(i => i.kondisi === 'Baik');
  const minorItems = items.filter(i => i.kondisi === 'Rusak Ringan');
  const majorItems = items.filter(i => i.kondisi === 'Rusak Berat');

  const goodCount = goodItems.length;
  const minorCount = minorItems.length;
  const majorCount = majorItems.length;

  const goodPct = Math.round((goodCount / totalCount) * 100);
  const minorPct = Math.round((minorCount / totalCount) * 100);
  const majorPct = Math.max(0, 100 - goodPct - minorPct);

  // Update KPI Cards
  elements.statTotalItems.textContent = totalCount;
  elements.statTotalQty.textContent = totalQty;
  elements.statGoodItems.textContent = goodCount;
  elements.statGoodPct.innerHTML = `<i class="fa-solid fa-arrow-trend-up text-xs me-1"></i> ${goodPct}% dari total alat`;
  elements.statMinorItems.textContent = minorCount;
  elements.statMinorPct.innerHTML = `<i class="fa-solid fa-wrench text-xs me-1"></i> ${minorPct}% perlu perbaikan`;
  elements.statMajorItems.textContent = majorCount;
  elements.statMajorPct.innerHTML = `<i class="fa-solid fa-ban text-xs me-1"></i> ${majorPct}% rusak berat`;

  // Update Stacked Progress Bar (Selected B)
  elements.barGood.style.width = `${goodPct}%`;
  elements.barMinor.style.width = `${minorPct}%`;
  elements.barMajor.style.width = `${majorPct}%`;

  elements.legendGood.textContent = `${goodPct}%`;
  elements.legendMinor.textContent = `${minorPct}%`;
  elements.legendMajor.textContent = `${majorPct}%`;

  elements.statHealthIndex.innerHTML = `<i class="fa-solid fa-shield-heart me-1"></i> Siap Pakai: ${goodPct}%`;

  // Update Mini Donut Visual (Selected C)
  elements.donutSegmentGood.setAttribute('stroke-dasharray', `${goodPct}, 100`);
  elements.donutSegmentGood.setAttribute('stroke-dashoffset', '0');

  elements.donutSegmentMinor.setAttribute('stroke-dasharray', `${minorPct}, 100`);
  elements.donutSegmentMinor.setAttribute('stroke-dashoffset', `-${goodPct}`);

  elements.donutSegmentMajor.setAttribute('stroke-dasharray', `${majorPct}, 100`);
  elements.donutSegmentMajor.setAttribute('stroke-dashoffset', `-${goodPct + minorPct}`);

  elements.donutCenterPct.textContent = `${goodPct}%`;

  // Extra mini stats
  const uniqueBrands = new Set(items.map(i => i.merk)).size;
  const uniqueCats = new Set(items.map(i => i.kategori)).size;
  elements.statBrandCount.textContent = `${uniqueBrands} Brand`;
  elements.statCategoryCount.textContent = `${uniqueCats} Kategori`;
}

// ================= SLIDE DRAWER LOGIC (Selected B) =================
function openDrawer(mode = 'add', itemData = null) {
  state.editingId = itemData ? itemData.id : null;

  if (mode === 'add') {
    elements.drawerTitle.innerHTML = '<i class="fa-solid fa-circle-plus text-teal me-2"></i>Tambah Perangkat Baru';
    elements.drawerSubtitle.textContent = 'Masukkan data inventaris laboratorium TKJ baru';
    elements.btnSaveText.textContent = 'Simpan Perangkat';
    elements.itemForm.reset();
    elements.editItemId.value = '';
    elements.inputYear.value = new Date().getFullYear();
    elements.inputQty.value = 1;
    generateAutoCode();
  } else {
    elements.drawerTitle.innerHTML = '<i class="fa-solid fa-pen-to-square text-teal me-2"></i>Edit Data Perangkat';
    elements.drawerSubtitle.textContent = `Memperbarui data: ${itemData.nama_alat}`;
    elements.btnSaveText.textContent = 'Perbarui Data';
    
    // Fill fields
    elements.editItemId.value = itemData.id;
    elements.inputCode.value = itemData.kode_aset;
    elements.inputName.value = itemData.nama_alat;
    elements.inputCategory.value = itemData.kategori;
    elements.inputBrand.value = itemData.merk;
    elements.inputLocation.value = itemData.lokasi;
    elements.inputYear.value = itemData.tahun;
    elements.inputCondition.value = itemData.kondisi;
    elements.inputQty.value = itemData.jumlah;
    elements.inputNotes.value = itemData.keterangan || '';
  }

  elements.drawerOverlay.classList.add('active');
  elements.slideDrawer.classList.add('active');
  document.body.style.overflow = 'hidden';
  elements.inputName.focus();
}

function closeDrawer() {
  elements.drawerOverlay.classList.remove('active');
  elements.slideDrawer.classList.remove('active');
  document.body.style.overflow = '';
  state.editingId = null;
}

function generateAutoCode() {
  const cat = elements.inputCategory.value || 'ALAT';
  const prefixMap = {
    'Router': 'RTR',
    'Switch': 'SWT',
    'Wireless AP': 'WAP',
    'Server': 'SRV',
    'Alat Fiber Optik': 'FOB',
    'Tools Jaringan': 'TLS',
    'Kabel & Aksesoris': 'KBL'
  };
  const catCode = prefixMap[cat] || 'TKJ';
  const yearCode = String(elements.inputYear.value || new Date().getFullYear()).slice(-2);
  const nextNum = String(state.items.length + 1).padStart(3, '0');
  elements.inputCode.value = `TKJ/${catCode}/${yearCode}/${nextNum}`;
}

// Global functions for inline action buttons
window.openEditDrawer = function(id) {
  const item = state.items.find(i => i.id === id);
  if (item) {
    openDrawer('edit', item);
  }
};

window.deleteItem = function(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  const confirmed = confirm(`Apakah Anda yakin ingin menghapus perangkat "${item.nama_alat}" (${item.kode_aset}) dari inventaris?`);
  if (!confirmed) return;

  state.items = state.items.filter(i => i.id !== id);
  saveToLocalStorage();
  populateFilterDropdowns();
  applyFiltersAndRender();
  updateDashboardStats();
  showToast(`Perangkat "${item.nama_alat}" berhasil dihapus.`, 'warning');
};

window.showItemDetail = function(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  currentModalItem = item;
  elements.modalName.textContent = item.nama_alat;
  elements.modalCategory.innerHTML = `<i class="fa-solid fa-layer-group me-1"></i> ${escapeHtml(item.kategori)}`;
  elements.modalCode.textContent = item.kode_aset;
  elements.modalBrand.textContent = item.merk;
  elements.modalLocation.textContent = item.lokasi;
  elements.modalYear.textContent = item.tahun;
  elements.modalQty.textContent = `${item.jumlah} Unit`;
  
  let condBadge = '<span class="badge badge-green"><i class="fa-solid fa-circle-check me-1"></i> Baik</span>';
  if (item.kondisi === 'Rusak Ringan') {
    condBadge = '<span class="badge badge-amber"><i class="fa-solid fa-triangle-exclamation me-1"></i> Rusak Ringan</span>';
  } else if (item.kondisi === 'Rusak Berat') {
    condBadge = '<span class="badge badge-rose"><i class="fa-solid fa-circle-xmark me-1"></i> Rusak Berat</span>';
  }
  elements.modalCondition.innerHTML = condBadge;
  
  elements.modalNotes.textContent = item.keterangan || 'Tidak ada catatan tambahan untuk perangkat ini.';

  elements.detailModalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

function closeModal() {
  elements.detailModalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
  currentModalItem = null;
}

// ================= IMPORT & EXPORT LOGIC (HEADER FEATURES) =================

/**
 * Handle Import Data from JSON or CSV
 */
function handleFileImport(e) {
  const file = e.target.files[0];
  if (!file) return;

  const fileName = file.name.toLowerCase();
  const reader = new FileReader();

  reader.onload = function(event) {
    const fileContent = event.target.result;

    if (fileName.endsWith('.json')) {
      try {
        const parsed = JSON.parse(fileContent);
        let importedItems = [];

        if (Array.isArray(parsed)) {
          importedItems = parsed;
        } else if (parsed.items && Array.isArray(parsed.items)) {
          importedItems = parsed.items;
          if (parsed.system_info) {
            state.systemInfo = { ...state.systemInfo, ...parsed.system_info };
          }
        } else {
          throw new Error('Format data JSON tidak memiliki array item.');
        }

        processImportedItems(importedItems, file.name);
      } catch (err) {
        showToast(`Gagal membaca file JSON: ${err.message}`, 'danger');
      }
    } else if (fileName.endsWith('.csv')) {
      try {
        const importedItems = parseCSVContent(fileContent);
        processImportedItems(importedItems, file.name);
      } catch (err) {
        showToast(`Gagal membaca file CSV: ${err.message}`, 'danger');
      }
    } else {
      showToast('Format file tidak didukung. Harap pilih .json atau .csv.', 'warning');
    }

    // Reset input file value
    elements.headerImportFile.value = '';
  };

  reader.onerror = function() {
    showToast('Terjadi kesalahan saat membaca file.', 'danger');
  };

  reader.readAsText(file);
}

/**
 * Process Imported items with replace/merge dialog
 */
function processImportedItems(importedItems, fileName) {
  if (!importedItems || importedItems.length === 0) {
    showToast('File tidak berisi data perangkat yang valid.', 'warning');
    return;
  }

  // Validate and normalize fields
  const cleanItems = importedItems.map((item, idx) => ({
    id: item.id || `TKJ-${Date.now().toString().slice(-4)}-${idx}`,
    kode_aset: item.kode_aset || `TKJ/IMP/${idx + 1}`,
    nama_alat: item.nama_alat || item.nama || 'Perangkat Tanpa Nama',
    kategori: item.kategori || 'Lainnya',
    merk: item.merk || item.brand || 'Umum',
    lokasi: item.lokasi || item.rak || 'Rak Utama',
    tahun: parseInt(item.tahun) || new Date().getFullYear(),
    kondisi: item.kondisi || 'Baik',
    jumlah: parseInt(item.jumlah) || 1,
    keterangan: item.keterangan || ''
  }));

  const replace = confirm(
    `Berhasil mendeteksi ${cleanItems.length} perangkat dari "${fileName}".\n\nKlik OK untuk MENGGANTIKAN seluruh data saat ini, atau CANCEL untuk MENGGABUNGKAN (Merge) data baru ini.`
  );

  if (replace) {
    state.items = cleanItems;
  } else {
    // Merge: check existing codes
    const existingCodes = new Set(state.items.map(i => i.kode_aset));
    let addedCount = 0;
    cleanItems.forEach(item => {
      if (existingCodes.has(item.kode_aset)) {
        item.kode_aset = item.kode_aset + '-IMP';
      }
      state.items.push(item);
      addedCount++;
    });
  }

  saveToLocalStorage();
  populateFilterDropdowns();
  applyFiltersAndRender();
  updateDashboardStats();
  showToast(`Sukses mengimpor ${cleanItems.length} data perangkat!`, 'success');
}

/**
 * Simple CSV parser
 */
function parseCSVContent(text) {
  const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const items = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === 0) continue;

    const rowObj = {};
    headers.forEach((h, idx) => {
      rowObj[h] = values[idx] || '';
    });

    items.push({
      kode_aset: rowObj['kode aset'] || rowObj['kode_aset'] || rowObj['kode'] || `TKJ/CSV/${i}`,
      nama_alat: rowObj['nama perangkat'] || rowObj['nama_alat'] || rowObj['nama alat'] || rowObj['nama'] || `Perangkat ${i}`,
      kategori: rowObj['kategori'] || 'Lainnya',
      merk: rowObj['merk / brand'] || rowObj['merk'] || rowObj['brand'] || 'Generic',
      lokasi: rowObj['nomor rak / meja'] || rowObj['lokasi'] || rowObj['rak'] || 'Lab',
      tahun: parseInt(rowObj['tahun'] || rowObj['tahun pengadaan']) || new Date().getFullYear(),
      jumlah: parseInt(rowObj['qty'] || rowObj['jumlah']) || 1,
      kondisi: rowObj['kondisi'] || 'Baik',
      keterangan: rowObj['keterangan'] || rowObj['catatan'] || ''
    });
  }

  return items;
}

function parseCSVLine(line) {
  const values = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  values.push(current.trim());
  return values;
}

/**
 * Export data to JSON file
 */
function exportToJSON() {
  const exportPayload = {
    system_info: {
      ...state.systemInfo,
      exported_at: new Date().toISOString(),
      total_records: state.items.length
    },
    items: state.items
  };

  const jsonStr = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
  downloadBlob(blob, `Inventaris_Lab_TKJ_Arsyafin_${new Date().toISOString().slice(0, 10)}.json`);
  showToast('File backup JSON berhasil diunduh!', 'success');
}

/**
 * Export data to Excel (.xls) with professional styling, Kop Surat, and summary
 */
function exportToExcel() {
  if (state.items.length === 0) {
    showToast('Tidak ada data inventaris untuk di-export.', 'warning');
    return;
  }

  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const totalQty = state.items.reduce((sum, item) => sum + (parseInt(item.jumlah) || 1), 0);
  const totalBaik = state.items.filter(i => i.kondisi === 'Baik').length;
  const totalRusakRingan = state.items.filter(i => i.kondisi === 'Rusak Ringan').length;
  const totalRusakBerat = state.items.filter(i => i.kondisi === 'Rusak Berat').length;

  const tableRows = state.items.map((item, idx) => {
    let condBg = '#ECFDF5';
    let condColor = '#065F46';
    if (item.kondisi === 'Rusak Ringan') {
      condBg = '#FFFBEB';
      condColor = '#92400E';
    } else if (item.kondisi === 'Rusak Berat') {
      condBg = '#FEF2F2';
      condColor = '#991B1B';
    }

    return `
      <tr>
        <td style="text-align: center; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${idx + 1}</td>
        <td style="text-align: center; font-family: 'Consolas', 'Courier New', monospace; font-size: 9pt; border: 0.5pt solid #CBD5E1; padding: 6px 8px; background-color: #F8FAFC;">${escapeHtml(item.kode_aset)}</td>
        <td style="font-weight: bold; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${escapeHtml(item.nama_alat)}</td>
        <td style="text-align: center; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${escapeHtml(item.kategori)}</td>
        <td style="text-align: center; border: 0.5pt solid #CBD5E1; padding: 6px 8px; font-weight: 500;">${escapeHtml(item.merk)}</td>
        <td style="border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${escapeHtml(item.lokasi)}</td>
        <td style="text-align: center; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${item.tahun}</td>
        <td style="text-align: center; font-weight: bold; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${item.jumlah}</td>
        <td style="text-align: center; font-weight: bold; background-color: ${condBg}; color: ${condColor}; border: 0.5pt solid #CBD5E1; padding: 6px 8px;">${escapeHtml(item.kondisi)}</td>
        <td style="border: 0.5pt solid #CBD5E1; padding: 6px 8px; color: #475569;">${escapeHtml(item.keterangan || '-')}</td>
      </tr>
    `;
  }).join('');

  const excelHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
      <!--[if gte mso 9]>
      <xml>
        <x:ExcelWorkbook>
          <x:ExcelWorksheets>
            <x:ExcelWorksheet>
              <x:Name>Inventaris Lab TKJ</x:Name>
              <x:WorksheetOptions>
                <x:DisplayGridlines/>
              </x:WorksheetOptions>
            </x:ExcelWorksheet>
          </x:ExcelWorksheets>
        </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; }
        .title { font-size: 15pt; font-weight: bold; color: #0F172A; text-align: left; }
        .meta-line { font-size: 10pt; color: #334155; }
        .meta-sub { font-size: 9.5pt; color: #64748B; }
        th { background-color: #0D9488; color: #FFFFFF; font-weight: bold; font-size: 10.5pt; text-align: center; border: 0.5pt solid #0F766E; padding: 8px 6px; }
        td { font-size: 9.5pt; vertical-align: middle; }
        .summary-row { background-color: #F0FDFA; font-weight: bold; border: 0.5pt solid #99F6E4; color: #0F766E; }
      </style>
    </head>
    <body>
      <table style="border-collapse: collapse; width: 100%;">
        <tr>
          <td colspan="10" class="title">LAPORAN DATA INVENTARIS LABORATORIUM KOMPUTER &amp; JARINGAN</td>
        </tr>
        <tr>
          <td colspan="10" class="meta-line">
            <strong>Laboratorium:</strong> Lab Komputer &amp; Jaringan Terpadu (TKJ 2) &nbsp;|&nbsp; 
            <strong>Siswa:</strong> M. Arsya'fin &nbsp;|&nbsp; 
            <strong>Kelas / Absen:</strong> 12 TKJ 2 / 19
          </td>
        </tr>
        <tr>
          <td colspan="10" class="meta-sub">
            Tanggal Unduh: ${currentDate} &nbsp;|&nbsp; 
            Total: ${state.items.length} Jenis Perangkat (${totalQty} Unit Fisik) &nbsp;|&nbsp; 
            Kondisi: ${totalBaik} Baik, ${totalRusakRingan} Rusak Ringan, ${totalRusakBerat} Rusak Berat
          </td>
        </tr>
        <tr><td colspan="10" style="height: 10px;"></td></tr>
        <thead>
          <tr>
            <th style="width: 45px;">No</th>
            <th style="width: 140px;">Kode Aset</th>
            <th style="width: 280px;">Nama Perangkat</th>
            <th style="width: 130px;">Kategori</th>
            <th style="width: 120px;">Merk / Brand</th>
            <th style="width: 160px;">Nomor Rak / Meja</th>
            <th style="width: 80px;">Tahun</th>
            <th style="width: 70px;">Jumlah</th>
            <th style="width: 120px;">Kondisi</th>
            <th style="width: 300px;">Keterangan &amp; Spesifikasi</th>
          </tr>
        </thead>
        <tbody>
          ${tableRows}
          <tr><td colspan="10" style="height: 6px;"></td></tr>
          <tr class="summary-row">
            <td colspan="7" style="text-align: right; padding: 8px; border: 0.5pt solid #99F6E4;">TOTAL UNIT PERANGKAT:</td>
            <td style="text-align: center; padding: 8px; border: 0.5pt solid #99F6E4; font-size: 11pt;">${totalQty}</td>
            <td colspan="2" style="padding: 8px; border: 0.5pt solid #99F6E4; font-size: 9pt;">${totalBaik} Baik &bull; ${totalRusakRingan} Rusak Ringan &bull; ${totalRusakBerat} Rusak Berat</td>
          </tr>
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob(['\uFEFF' + excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  downloadBlob(blob, `Inventaris_Lab_TKJ_Arsyafin_${new Date().toISOString().slice(0, 10)}.xls`);
  showToast('File Excel (.xls) rapi berformat berhasil diunduh!', 'success');
}

/**
 * Export data to CSV file (Excel-ready with UTF-8 BOM and sep=, directive)
 */
function exportToCSV() {
  if (state.items.length === 0) {
    showToast('Tidak ada data inventaris untuk di-export.', 'warning');
    return;
  }

  const headers = ['No', 'Kode Aset', 'Nama Perangkat', 'Kategori', 'Merk / Brand', 'Nomor Rak / Meja', 'Tahun Pengadaan', 'Jumlah (Qty)', 'Kondisi', 'Keterangan'];
  
  const rows = state.items.map((item, idx) => [
    idx + 1,
    `"${item.kode_aset}"`,
    `"${item.nama_alat.replace(/"/g, '""')}"`,
    `"${item.kategori}"`,
    `"${item.merk}"`,
    `"${item.lokasi}"`,
    item.tahun,
    item.jumlah,
    `"${item.kondisi}"`,
    `"${(item.keterangan || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`
  ]);

  // UTF-8 BOM (\uFEFF) + sep=,\r\n ensures Excel opens columns perfectly on all regional Windows settings
  const csvContent = '\uFEFFsep=,\r\n' + [headers.map(h => `"${h}"`).join(','), ...rows.map(e => e.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadBlob(blob, `Inventaris_Lab_TKJ_Arsyafin_${new Date().toISOString().slice(0, 10)}.csv`);
  showToast('File CSV rapi berhasil diunduh untuk Excel!', 'success');
}

function downloadBlob(blob, filename) {
  // Support for IE/Edge legacy
  if (window.navigator && window.navigator.msSaveOrOpenBlob) {
    window.navigator.msSaveOrOpenBlob(blob, filename);
    return;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.style.display = 'none';
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);

  // Trigger download click
  link.click();

  // Delay revokeObjectURL so browser starts download before URL is revoked
  setTimeout(() => {
    if (document.body.contains(link)) {
      document.body.removeChild(link);
    }
    URL.revokeObjectURL(url);
  }, 2000);
}

// Global export handlers
window.exportToExcel = exportToExcel;
window.exportToCSV = exportToCSV;
window.exportToJSON = exportToJSON;

// ================= TOAST SYSTEM =================
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconHtml = '<i class="fa-solid fa-circle-check text-green fa-lg"></i>';
  if (type === 'warning') {
    iconHtml = '<i class="fa-solid fa-triangle-exclamation text-amber fa-lg"></i>';
  } else if (type === 'danger') {
    iconHtml = '<i class="fa-solid fa-circle-xmark text-rose fa-lg"></i>';
  }

  toast.innerHTML = `
    ${iconHtml}
    <span class="toast-message">${escapeHtml(message)}</span>
  `;

  elements.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Helper HTML escape
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  // Header Import Trigger
  elements.btnHeaderImport.addEventListener('click', () => {
    elements.headerImportFile.click();
  });
  elements.headerImportFile.addEventListener('change', handleFileImport);

  // Header Export Dropdown Toggle
  elements.btnHeaderExport.addEventListener('click', (e) => {
    e.stopPropagation();
    elements.exportDropdownMenu.classList.toggle('hidden');
  });

  // Export Menu Items
  if (elements.menuExportExcel) {
    elements.menuExportExcel.addEventListener('click', (e) => {
      e.preventDefault();
      elements.exportDropdownMenu.classList.add('hidden');
      exportToExcel();
    });
  }

  elements.menuExportCSV.addEventListener('click', (e) => {
    e.preventDefault();
    elements.exportDropdownMenu.classList.add('hidden');
    exportToCSV();
  });

  elements.menuExportJSON.addEventListener('click', (e) => {
    e.preventDefault();
    elements.exportDropdownMenu.classList.add('hidden');
    exportToJSON();
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!elements.btnHeaderExport.contains(e.target) && !elements.exportDropdownMenu.contains(e.target)) {
      elements.exportDropdownMenu.classList.add('hidden');
    }
  });

  // Drawer triggers
  elements.btnOpenDrawer.addEventListener('click', () => openDrawer('add'));
  elements.btnCloseDrawer.addEventListener('click', closeDrawer);
  elements.btnCancelDrawer.addEventListener('click', closeDrawer);
  elements.drawerOverlay.addEventListener('click', closeDrawer);

  // Auto Code Generator button
  elements.btnGenCode.addEventListener('click', generateAutoCode);
  elements.inputCategory.addEventListener('change', () => {
    if (!state.editingId) generateAutoCode();
  });

  // Modal triggers
  elements.btnCloseModal.addEventListener('click', closeModal);
  elements.btnModalClose.addEventListener('click', closeModal);
  elements.detailModalOverlay.addEventListener('click', (e) => {
    if (e.target === elements.detailModalOverlay) closeModal();
  });
  elements.btnModalEdit.addEventListener('click', () => {
    if (currentModalItem) {
      const item = { ...currentModalItem };
      closeModal();
      openDrawer('edit', item);
    }
  });

  // Keyboard navigation (Escape key closes drawer/modal/dropdown)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
      elements.exportDropdownMenu.classList.add('hidden');
    }
  });

  // Form Submit (Add / Edit)
  elements.itemForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = elements.editItemId.value;
    const kode_aset = elements.inputCode.value.trim();
    const nama_alat = elements.inputName.value.trim();
    const kategori = elements.inputCategory.value;
    const merk = elements.inputBrand.value.trim();
    const lokasi = elements.inputLocation.value.trim();
    const tahun = parseInt(elements.inputYear.value) || new Date().getFullYear();
    const kondisi = elements.inputCondition.value;
    const jumlah = parseInt(elements.inputQty.value) || 1;
    const keterangan = elements.inputNotes.value.trim();

    if (!nama_alat || !kode_aset || !kategori || !merk || !lokasi) {
      showToast('Harap lengkapi semua field bertanda bintang (*).', 'danger');
      return;
    }

    if (id) {
      // Edit existing
      const index = state.items.findIndex(i => i.id === id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          kode_aset,
          nama_alat,
          kategori,
          merk,
          lokasi,
          tahun,
          kondisi,
          jumlah,
          keterangan
        };
        showToast(`Data perangkat "${nama_alat}" berhasil diperbarui.`, 'success');
      }
    } else {
      // Add new
      const newItem = {
        id: 'TKJ-' + Date.now().toString().slice(-4),
        kode_aset,
        nama_alat,
        kategori,
        merk,
        lokasi,
        tahun,
        kondisi,
        jumlah,
        keterangan,
        _isNew: true
      };
      state.items.unshift(newItem);

      // Auto reset filters & switch to newest so the item appears prominently at the very top (row #1)
      state.activeFilter.search = '';
      elements.searchInput.value = '';
      elements.btnClearSearch.classList.add('hidden');
      state.activeFilter.category = 'all';
      elements.filterCategory.value = 'all';
      state.activeFilter.condition = 'all';
      elements.filterCondition.value = 'all';
      state.activeFilter.brand = 'all';
      elements.filterBrand.value = 'all';
      state.activeFilter.sortBy = 'newest';
      elements.sortBy.value = 'newest';
      state.currentPage = 1;

      showToast(`Perangkat "${nama_alat}" berhasil ditambahkan di urutan pertama!`, 'success');
    }

    saveToLocalStorage();
    populateFilterDropdowns();
    applyFiltersAndRender();
    updateDashboardStats();
    closeDrawer();
  });

  // Search input
  elements.searchInput.addEventListener('input', (e) => {
    state.activeFilter.search = e.target.value;
    state.currentPage = 1;
    if (e.target.value) {
      elements.btnClearSearch.classList.remove('hidden');
    } else {
      elements.btnClearSearch.classList.add('hidden');
    }
    applyFiltersAndRender();
  });

  elements.btnClearSearch.addEventListener('click', () => {
    elements.searchInput.value = '';
    state.activeFilter.search = '';
    elements.btnClearSearch.classList.add('hidden');
    state.currentPage = 1;
    applyFiltersAndRender();
    elements.searchInput.focus();
  });

  // Filter dropdowns
  elements.filterCategory.addEventListener('change', (e) => {
    state.activeFilter.category = e.target.value;
    state.currentPage = 1;
    applyFiltersAndRender();
  });

  elements.filterCondition.addEventListener('change', (e) => {
    state.activeFilter.condition = e.target.value;
    state.currentPage = 1;
    applyFiltersAndRender();
  });

  elements.filterBrand.addEventListener('change', (e) => {
    state.activeFilter.brand = e.target.value;
    state.currentPage = 1;
    applyFiltersAndRender();
  });

  elements.sortBy.addEventListener('change', (e) => {
    state.activeFilter.sortBy = e.target.value;
    applyFiltersAndRender();
  });

  // Reset Filters button
  elements.btnResetFilters.addEventListener('click', () => {
    resetFilters();
  });

  // Reset Data to Default JSON (14 Data Default)
  elements.btnResetData.addEventListener('click', async () => {
    const confirmed = confirm('Apakah Anda ingin memuat ulang 14 data default inventaris dari data.json? Perubahan lokal akan di-reset.');
    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(INFO_STORAGE_KEY);
    await loadData();
    resetFilters();
    showToast('Data inventaris berhasil di-reset ke 14 data default.', 'success');
  });

  // Export Excel & CSV from toolbar
  if (elements.btnExportExcel) {
    elements.btnExportExcel.addEventListener('click', exportToExcel);
  }
  if (elements.btnExportCSV) {
    elements.btnExportCSV.addEventListener('click', exportToCSV);
  }

  // Print Report
  elements.btnPrint.addEventListener('click', () => {
    window.print();
  });
}

function resetFilters() {
  elements.searchInput.value = '';
  elements.btnClearSearch.classList.add('hidden');
  elements.filterCategory.value = 'all';
  elements.filterCondition.value = 'all';
  elements.filterBrand.value = 'all';
  elements.sortBy.value = 'newest';

  state.activeFilter = {
    search: '',
    category: 'all',
    condition: 'all',
    brand: 'all',
    sortBy: 'newest'
  };
  state.currentPage = 1;
  applyFiltersAndRender();
}

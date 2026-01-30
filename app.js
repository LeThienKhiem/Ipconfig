const ipTableBody = document.getElementById("ipTableBody");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const modalOverlay = document.getElementById("modalOverlay");
const confirmOverlay = document.getElementById("confirmOverlay");
const modalTitle = document.getElementById("modalTitle");
const ipForm = document.getElementById("ipForm");
const ipAddressInput = document.getElementById("ipAddress");
const ipReasonInput = document.getElementById("ipReason");
const ipStatusInput = document.getElementById("ipStatus");
const ipNotesInput = document.getElementById("ipNotes");
const ipError = document.getElementById("ipError");
const searchInput = document.getElementById("searchInput");
const toastContainer = document.getElementById("toastContainer");
const totalBlocked = document.getElementById("totalBlocked");
const blockedToday = document.getElementById("blockedToday");
const highRiskZones = document.getElementById("highRiskZones");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageIndicator = document.getElementById("pageIndicator");
const pagination = document.getElementById("pagination");
const aiTableBody = document.getElementById("aiTableBody");
const riskFill = document.getElementById("riskFill");
const riskLabel = document.getElementById("riskLabel");
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const exportLogBtn = document.getElementById("exportLogBtn");
const filterChips = document.querySelectorAll(".chip");
const bulkUnblockBtn = document.getElementById("bulkUnblockBtn");
const bulkDeleteBtn = document.getElementById("bulkDeleteBtn");
const bulkCount = document.getElementById("bulkCount");
const selectAll = document.getElementById("selectAll");
const confirmText = document.getElementById("confirmText");
const aiOverlay = document.getElementById("aiOverlay");
const aiScore = document.getElementById("aiScore");
const aiReason = document.getElementById("aiReason");
const aiConfirmBtn = document.getElementById("aiConfirmBtn");
const closeAiBtn = document.getElementById("closeAiBtn");
const aiCancelBtn = document.getElementById("aiCancelBtn");
const panelOverlay = document.getElementById("panelOverlay");
const ipPanel = document.getElementById("ipPanel");
const panelLogs = document.getElementById("panelLogs");
const panelIp = document.getElementById("panelIp");
const closePanelBtn = document.getElementById("closePanelBtn");
const logTableBody = document.getElementById("logTableBody");
const resetSettingsBtn = document.getElementById("resetSettingsBtn");
const autoProtectToggle = document.getElementById("autoProtectToggle");
const aiSensitivity = document.getElementById("aiSensitivity");
const autoUnblock = document.getElementById("autoUnblock");
const safeIps = document.getElementById("safeIps");
const userAvatar = document.getElementById("userAvatar");
const userName = document.getElementById("userName");
const userRole = document.getElementById("userRole");
const userSwitcher = document.getElementById("userSwitcher");
const trafficTableBody = document.getElementById("trafficTableBody");
const trafficSelectAll = document.getElementById("trafficSelectAll");
const trafficBulkCount = document.getElementById("trafficBulkCount");
const trafficBulkBlockBtn = document.getElementById("trafficBulkBlockBtn");

const addIpBtn = document.getElementById("addIpBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");
const closeConfirmBtn = document.getElementById("closeConfirmBtn");
const confirmCancelBtn = document.getElementById("confirmCancelBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const STORAGE_KEY = "ip-blocklist";
const LOGS_KEY = "security-logs";
const SETTINGS_KEY = "ip-settings";
const USER_KEY = "current-user";
const PAGE_SIZE = 10;
const seedData = [
  {
    id: crypto.randomUUID(),
    address: "192.168.0.42",
    dateBlocked: "Jan 10, 2026",
    reason: "Brute force login",
    status: "Blocked",
    notes: "Triggered 12 failed attempts",
  },
  {
    id: crypto.randomUUID(),
    address: "203.0.113.77",
    dateBlocked: "Jan 12, 2026",
    reason: "Suspicious API spikes",
    status: "Investigating",
    notes: "Monitor for escalation",
  },
  {
    id: crypto.randomUUID(),
    address: "2001:0db8:85a3::8a2e:0370:7334",
    dateBlocked: "Jan 14, 2026",
    reason: "Credential stuffing",
    status: "Blocked",
    notes: "Multiple user accounts targeted",
  },
  {
    id: crypto.randomUUID(),
    address: "fe80::f2de:f1ff:fe3f:307e",
    dateBlocked: "Jan 16, 2026",
    reason: "Port scan",
    status: "Investigating",
    notes: "Detected across 8 endpoints",
  },
  {
    id: crypto.randomUUID(),
    address: "198.51.100.19",
    dateBlocked: "Jan 18, 2026",
    reason: "Abusive behavior",
    status: "Allowed",
    notes: "Temporary allowlist for review",
  },
  {
    id: crypto.randomUUID(),
    address: "2606:4700:4700::1111",
    dateBlocked: "Jan 21, 2026",
    reason: "Threat intelligence match",
    status: "Blocked",
    notes: "Matched external blacklist",
  },
];

const DEFAULT_SETTINGS = {
  autoProtect: true,
  aiSensitivity: 7,
  autoUnblock: "24h",
  safeIps: [],
};

const seedLogs = [
  {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type: "Info",
    description: "Admin authenticated from trusted device by Ava Chen.",
    actionBy: "Ava Chen",
  },
  {
    id: crypto.randomUUID(),
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    type: "Warning",
    description: "Elevated request rate detected on /auth by Lena Ortiz.",
    actionBy: "Lena Ortiz",
  },
  {
    id: crypto.randomUUID(),
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    type: "Critical",
    description: "AI triggered block for coordinated brute-force activity by Joel Park.",
    actionBy: "Joel Park",
  },
  {
    id: crypto.randomUUID(),
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    type: "Info",
    description: "New safe IPs added to global whitelist by Kiara N.",
    actionBy: "Kiara N.",
  },
];

const loadSettings = () => {
  const stored = localStorage.getItem(SETTINGS_KEY);
  if (!stored) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(stored);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch (error) {
    return { ...DEFAULT_SETTINGS };
  }
};

const saveSettings = () => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

const normalizeLog = (log) => ({
  id: log.id || crypto.randomUUID(),
  timestamp: log.timestamp || new Date().toISOString(),
  type: log.type || "Info",
  description: log.description || "",
  actionBy: log.actionBy || "System",
});

const loadLogs = () => {
  const stored = localStorage.getItem(LOGS_KEY);
  if (!stored) {
    localStorage.setItem(LOGS_KEY, JSON.stringify(seedLogs));
    return seedLogs.map(normalizeLog);
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed)
      ? parsed.map(normalizeLog)
      : seedLogs.map(normalizeLog);
  } catch (error) {
    localStorage.setItem(LOGS_KEY, JSON.stringify(seedLogs));
    return seedLogs.map(normalizeLog);
  }
};

const saveLogs = () => {
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
};

const formatTimestamp = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const renderLogs = () => {
  logTableBody.innerHTML = "";
  logs
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .forEach((log) => {
      const row = document.createElement("tr");
      const type = log.type.toLowerCase();
      row.innerHTML = `
        <td>${formatTimestamp(log.timestamp)}</td>
        <td><span class="badge ${type}">${log.type}</span></td>
        <td>${log.description}</td>
        <td>
          <span class="log-user">
            <i class="ph ph-user-circle"></i>
            ${log.actionBy}
          </span>
        </td>
      `;
      logTableBody.appendChild(row);
    });
};

const logEvent = (type, description) => {
  const clean = description.trim().replace(/\.*$/, "");
  const byline = `${clean} by ${currentUser.name}.`;
  logs.unshift({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type,
    description: byline,
    actionBy: currentUser.name,
  });
  saveLogs();
  renderLogs();
};

const normalizeEntry = (entry) => {
  const parsedDate = entry.dateBlocked
    ? Date.parse(entry.dateBlocked)
    : NaN;
  return {
    id: entry.id || crypto.randomUUID(),
    address: entry.address || "",
    dateBlocked: entry.dateBlocked || formatDate(),
    dateBlockedISO:
      entry.dateBlockedISO ||
      (Number.isNaN(parsedDate)
        ? new Date().toISOString()
        : new Date(parsedDate).toISOString()),
    reason: entry.reason || "",
    status: entry.status || "Blocked",
    notes: entry.notes || "",
  };
};

const loadIpList = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return seedData.map(normalizeEntry);
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed)
      ? parsed.map(normalizeEntry)
      : seedData.map(normalizeEntry);
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return seedData.map(normalizeEntry);
  }
};

const saveIpList = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ipList));
};

let ipList = loadIpList();

let activeEditId = null;
let currentPage = 1;
let activeFilter = "all";
let pendingDeleteIds = [];
let pendingAiThreat = null;
let lastPageIds = [];
const selectedIds = new Set();
const trafficSelected = new Set();
const settings = loadSettings();
let logs = loadLogs();
const users = [
  {
    id: "1",
    name: "Khiem Le",
    title: "Senior PM",
    role: "Admin",
  },
  {
    id: "2",
    name: "Tracy",
    title: "Moderator",
    role: "Moderator",
  },
  {
    id: "3",
    name: "Guest",
    title: "Viewer",
    role: "Viewer",
  },
];
const rolePermissions = {
  Admin: { add: true, edit: true, delete: true, settings: true },
  Moderator: { add: true, edit: true, delete: false, settings: false },
  Viewer: { add: false, edit: false, delete: false, settings: false },
};

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const loadCurrentUser = () => {
  const stored = localStorage.getItem(USER_KEY);
  return users.find((user) => user.id === stored) || users[0];
};

let currentUser = loadCurrentUser();

const updateUserUI = () => {
  userAvatar.textContent = getInitials(currentUser.name);
  userName.textContent = currentUser.name;
  userRole.textContent = `${currentUser.title} • ${currentUser.role}`;
  userSwitcher.value = currentUser.id;
};

const can = (permission) => rolePermissions[currentUser.role]?.[permission];

const applyRolePermissions = () => {
  addIpBtn.disabled = !can("add");
  bulkDeleteBtn.disabled = !can("delete") || selectedIds.size === 0;
  bulkUnblockBtn.disabled = !can("edit") || selectedIds.size === 0;
  selectAll.disabled = !can("edit") && !can("delete");
  resetSettingsBtn.disabled = !can("settings");
  autoProtectToggle.disabled = !can("settings");
  aiSensitivity.disabled = !can("settings");
  autoUnblock.disabled = !can("settings");
  safeIps.disabled = !can("settings");
  trafficSelectAll.disabled = !can("add");
  trafficBulkBlockBtn.disabled = !can("add") || trafficSelected.size === 0;
  updateBulkActions();
};

const trafficSamples = [
  { path: "/api/v1/login", location: "US", rate: 12 },
  { path: "/shop/products", location: "DE", rate: 6 },
  { path: "/api/v1/cart", location: "FR", rate: 22 },
  { path: "/api/v1/checkout", location: "UK", rate: 34 },
  { path: "/api/v1/orders", location: "JP", rate: 8 },
  { path: "/search", location: "CA", rate: 18 },
  { path: "/api/v1/login", location: "BR", rate: 50 },
  { path: "/api/v1/session", location: "IN", rate: 28 },
];

let trafficRows = [];

const pickRateClass = (rate) => {
  if (rate >= 35) return "high";
  if (rate >= 18) return "medium";
  return "low";
};

const updateTrafficBulk = () => {
  trafficBulkCount.textContent = `${trafficSelected.size} selected`;
  trafficBulkBlockBtn.disabled = !can("add") || trafficSelected.size === 0;
  trafficSelectAll.indeterminate =
    trafficSelected.size > 0 &&
    trafficSelected.size < trafficRows.length;
  trafficSelectAll.checked =
    trafficRows.length > 0 && trafficSelected.size === trafficRows.length;
};

const renderTrafficTable = () => {
  trafficTableBody.innerHTML = "";
  trafficRows.forEach((row) => {
    const rateClass = pickRateClass(row.rate);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="checkbox-cell">
        <input class="traffic-checkbox" type="checkbox" data-id="${row.id}" ${
          trafficSelected.has(row.id) ? "checked" : ""
        } ${can("add") ? "" : "disabled"} />
      </td>
      <td><span class="status-dot pulse"></span></td>
      <td>${row.ip}</td>
      <td>${row.location} <span class="muted">•</span> 🌍</td>
      <td>${row.path}</td>
      <td>
        <div class="rate">
          <div class="rate-bar">
            <div class="rate-fill ${rateClass}" style="width:${Math.min(
              100,
              row.rate * 2
            )}%"></div>
          </div>
          <span class="rate-text ${rateClass}">${row.rate} req/sec</span>
        </div>
      </td>
      <td class="align-right">
        <button class="btn warning" data-action="quick-block" data-id="${
          row.id
        }" ${can("add") ? "" : "disabled"}>
          Quick Block
        </button>
      </td>
    `;
    trafficTableBody.appendChild(tr);
  });
  updateTrafficBulk();
};

const randomIp = () =>
  `${Math.floor(Math.random() * 200 + 30)}.${Math.floor(
    Math.random() * 255
  )}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

const simulateTraffic = () => {
  const updates = Math.floor(Math.random() * 3) + 3;
  for (let i = 0; i < updates; i += 1) {
    const sample = trafficSamples[Math.floor(Math.random() * trafficSamples.length)];
    const existing = trafficRows[Math.floor(Math.random() * trafficRows.length)];
    if (existing && Math.random() > 0.5) {
      existing.rate = sample.rate;
      existing.path = sample.path;
      existing.location = sample.location;
    } else {
      trafficRows.unshift({
        id: crypto.randomUUID(),
        ip: randomIp(),
        location: sample.location,
        path: sample.path,
        rate: sample.rate,
      });
    }
  }
  trafficRows = trafficRows.slice(0, 20);
  renderTrafficTable();
};

const aiThreats = [
  {
    id: crypto.randomUUID(),
    address: "45.83.198.22",
    riskScore: 85,
    reason: "Suspicious login pattern",
    insight: "Repeated credential retries detected within a short window.",
  },
  {
    id: crypto.randomUUID(),
    address: "91.214.124.201",
    riskScore: 91,
    reason: "Known botnet IP",
    insight: "Matched multiple threat intel feeds as botnet infrastructure.",
  },
  {
    id: crypto.randomUUID(),
    address: "2a02:6b8::feed:beef",
    riskScore: 78,
    reason: "Automated scraping behavior",
    insight: "High request velocity with rotating user agents observed.",
  },
];

const ipv4Regex =
  /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
const ipv6Regex =
  /^(([0-9a-fA-F]{1,4}:){7}([0-9a-fA-F]{1,4}|:)|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;

const formatDate = (date = new Date()) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

const normalizeStatusClass = (status) =>
  status.toLowerCase().replace(/\s+/g, "");

const validateIp = (value) =>
  ipv4Regex.test(value.trim()) || ipv6Regex.test(value.trim());

const toggleModal = (open) => {
  modalOverlay.classList.toggle("is-open", open);
  if (open) {
    ipAddressInput.focus();
  } else {
    ipForm.reset();
    ipError.classList.add("hidden");
    activeEditId = null;
  }
};

const toggleConfirm = (open) => {
  confirmOverlay.classList.toggle("is-open", open);
  if (!open) {
    pendingDeleteIds = [];
  }
};

const toggleAiModal = (open) => {
  aiOverlay.classList.toggle("is-open", open);
  if (!open) {
    pendingAiThreat = null;
  }
};

const togglePanel = (open) => {
  ipPanel.classList.toggle("is-open", open);
  panelOverlay.classList.toggle("is-open", open);
};

const showToast = (message, type = "success") => {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="ph ph-check-circle"></i><span>${message}</span>`;
  if (type === "danger") {
    toast.innerHTML = `<i class="ph ph-warning-circle"></i><span>${message}</span>`;
  }
  if (type === "warning") {
    toast.innerHTML = `<i class="ph ph-info"></i><span>${message}</span>`;
  }
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
};

const getDateValue = (entry) =>
  entry.dateBlockedISO
    ? Date.parse(entry.dateBlockedISO)
    : Date.parse(entry.dateBlocked);

const getSortedList = (list) =>
  [...list].sort((a, b) => getDateValue(b) - getDateValue(a));

const updateSummaryCards = () => {
  const today = new Date().toDateString();
  const blockedItems = ipList.filter((item) => item.status === "Blocked");

  // "High Risk Zones" defined as blocked entries with security-related keywords.
  const highRiskKeywords = ["threat", "credential", "brute", "scan", "abuse"];
  const highRiskCount = blockedItems.filter((item) => {
    const blob = `${item.reason} ${item.notes}`.toLowerCase();
    return highRiskKeywords.some((keyword) => blob.includes(keyword));
  }).length;

  totalBlocked.textContent = blockedItems.length;
  blockedToday.textContent = blockedItems.filter(
    (item) => new Date(item.dateBlockedISO).toDateString() === today
  ).length;
  highRiskZones.textContent = highRiskCount;
};

const updateRiskMeter = () => {
  const totalThreats = aiThreats.length;
  const averageRisk = totalThreats
    ? Math.round(
        aiThreats.reduce((sum, threat) => sum + threat.riskScore, 0) /
          totalThreats
      )
    : 0;
  const riskPercent = Math.min(100, averageRisk);
  const label =
    riskPercent >= 80 ? "Critical" : riskPercent >= 55 ? "Elevated" : "Stable";
  riskFill.style.width = `${riskPercent}%`;
  riskLabel.textContent = `${label} • ${riskPercent}%`;
};

const renderPagination = (totalItems) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages);
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = currentPage === totalPages;
  pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
  return totalPages;
};

const renderTable = (items, totalItems) => {
  ipTableBody.innerHTML = "";
  lastPageIds = items.map((item) => item.id);

  if (!totalItems) {
    emptyState.classList.remove("hidden");
    pagination.classList.add("hidden");
    resultCount.textContent = "0 results";
    selectAll.checked = false;
    selectAll.indeterminate = false;
    return;
  }

  emptyState.classList.add("hidden");
  pagination.classList.remove("hidden");
  resultCount.textContent = `${totalItems} result${totalItems > 1 ? "s" : ""}`;

  items.forEach((item) => {
    const row = document.createElement("tr");
    const canEdit = can("edit");
    const canDelete = can("delete");
    const canSelect = canEdit || canDelete;
    row.innerHTML = `
      <td class="checkbox-cell">
        <input class="row-checkbox" type="checkbox" data-id="${item.id}" ${
          selectedIds.has(item.id) ? "checked" : ""
        } ${canSelect ? "" : "disabled"} />
      </td>
      <td>
        <span class="ip-link" data-action="open" data-id="${item.id}">
          ${item.address}
        </span>
      </td>
      <td>${item.dateBlocked}</td>
      <td>${item.reason || "—"}</td>
      <td>
        <span class="badge ${normalizeStatusClass(item.status)}">
          ${item.status}
        </span>
      </td>
      <td class="align-right">
        <div class="actions">
          <button class="icon-btn" data-action="edit" data-id="${item.id}" ${
            canEdit ? "" : "disabled"
          }>
            <i class="ph ph-pencil-simple"></i>
          </button>
          <button class="icon-btn" data-action="delete" data-id="${item.id}" ${
            canDelete ? "" : "disabled"
          }>
            <i class="ph ph-trash"></i>
          </button>
        </div>
      </td>
    `;
    ipTableBody.appendChild(row);
  });

  const selectedOnPage = lastPageIds.filter((id) => selectedIds.has(id));
  selectAll.checked = selectedOnPage.length === lastPageIds.length;
  selectAll.indeterminate =
    selectedOnPage.length > 0 && selectedOnPage.length < lastPageIds.length;
  selectAll.disabled = !(can("edit") || can("delete"));
};

const applyFilter = (item) => {
  if (activeFilter === "critical") {
    const blob = `${item.reason} ${item.notes}`.toLowerCase();
    return (
      item.status === "Blocked" &&
      ["threat", "credential", "brute", "scan", "abuse"].some((term) =>
        blob.includes(term)
      )
    );
  }
  if (activeFilter === "last24") {
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    return getDateValue(item) >= dayAgo;
  }
  if (activeFilter === "ipv6") {
    return item.address.includes(":");
  }
  return true;
};

const applySearch = () => {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = getSortedList(ipList)
    .filter((item) => {
      const blob = `${item.address} ${item.reason} ${item.status} ${item.notes}`.toLowerCase();
      return blob.includes(query);
    })
    .filter(applyFilter);

  const totalItems = filtered.length;
  renderPagination(totalItems);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  renderTable(pageItems, totalItems);
  updateSummaryCards();
  updateRiskMeter();
  updateBulkActions();
};

const syncSettingsUI = () => {
  autoProtectToggle.checked = settings.autoProtect;
  aiSensitivity.value = settings.aiSensitivity;
  autoUnblock.value = settings.autoUnblock;
  safeIps.value = settings.safeIps.join("\n");
};

const getWhitelist = () =>
  settings.safeIps.map((value) => value.trim().toLowerCase()).filter(Boolean);

const isWhitelisted = (address) =>
  getWhitelist().includes(address.trim().toLowerCase());

const openEditModal = (id) => {
  const item = ipList.find((entry) => entry.id === id);
  if (!item) return;
  activeEditId = id;
  modalTitle.textContent = "Edit IP";
  ipAddressInput.value = item.address;
  ipReasonInput.value = item.reason;
  ipStatusInput.value = item.status;
  ipNotesInput.value = item.notes;
  toggleModal(true);
};

const openAddModal = () => {
  if (!can("add")) return;
  modalTitle.textContent = "Add IP";
  toggleModal(true);
};

const queueDelete = (id) => {
  pendingDeleteIds = [id];
  confirmText.textContent =
    "Are you sure you want to remove this IP from the blocklist?";
  toggleConfirm(true);
};

const updateBulkActions = () => {
  bulkCount.textContent = `${selectedIds.size} selected`;
  const hasSelection = selectedIds.size > 0;
  bulkUnblockBtn.disabled = !hasSelection || !can("edit");
  bulkDeleteBtn.disabled = !hasSelection || !can("delete");
};

const openPanel = (entry) => {
  panelIp.textContent = entry.address;
  panelLogs.innerHTML = "";
  const logs = [
    {
      time: "Today • 10:14 AM",
      message: "Blocked request to /login (403).",
    },
    {
      time: "Today • 09:57 AM",
      message: "Burst traffic detected across /api/auth.",
    },
    {
      time: "Yesterday • 06:21 PM",
      message: "Suspicious header patterns flagged by WAF.",
    },
  ];
  logs.forEach((log) => {
    const item = document.createElement("div");
    item.className = "panel-log";
    item.innerHTML = `
      <div class="panel-log-title">${log.time}</div>
      <div class="panel-log-text">${log.message}</div>
    `;
    panelLogs.appendChild(item);
  });
  togglePanel(true);
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  if (activeEditId && !can("edit")) return;
  if (!activeEditId && !can("add")) return;
  const address = ipAddressInput.value.trim();
  const isValid = validateIp(address);
  ipError.classList.toggle("hidden", isValid);

  if (!isValid) return;

  const isDuplicate = ipList.some(
    (entry) =>
      entry.address.toLowerCase() === address.toLowerCase() &&
      entry.id !== activeEditId
  );
  if (isDuplicate) {
    showToast("That IP already exists in the blocklist", "warning");
    return;
  }

  if (ipStatusInput.value === "Blocked" && isWhitelisted(address)) {
    showToast("This IP is in the whitelist and cannot be blocked", "warning");
    return;
  }

  const payload = {
    address,
    dateBlocked: activeEditId
      ? ipList.find((entry) => entry.id === activeEditId)?.dateBlocked
      : formatDate(),
    dateBlockedISO: activeEditId
      ? ipList.find((entry) => entry.id === activeEditId)?.dateBlockedISO
      : new Date().toISOString(),
    reason: ipReasonInput.value.trim(),
    status: ipStatusInput.value,
    notes: ipNotesInput.value.trim(),
  };

  if (activeEditId) {
    ipList = ipList.map((entry) =>
      entry.id === activeEditId ? { ...entry, ...payload } : entry
    );
    saveIpList();
    logEvent("Info", `Updated IP entry for ${payload.address}`);
    showToast("IP updated successfully", "success");
  } else {
    ipList = [
      {
        id: crypto.randomUUID(),
        ...payload,
      },
      ...ipList,
    ];
    saveIpList();
    currentPage = 1;
    logEvent("Info", `Added ${payload.address} to the blocklist`);
    showToast("IP added to blocklist", "success");
  }

  toggleModal(false);
  applySearch();
};

ipAddressInput.addEventListener("input", () => {
  if (ipAddressInput.value.trim().length === 0) {
    ipError.classList.add("hidden");
    return;
  }
  ipError.classList.toggle("hidden", validateIp(ipAddressInput.value));
});

ipTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  const ipAction = event.target.closest("[data-action='open']");
  if (ipAction) {
    const entry = ipList.find((item) => item.id === ipAction.dataset.id);
    if (entry) openPanel(entry);
    return;
  }
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "edit") {
    if (!can("edit")) return;
    openEditModal(id);
  }
  if (action === "delete") {
    if (!can("delete")) return;
    queueDelete(id);
  }
});

ipTableBody.addEventListener("change", (event) => {
  if (!event.target.classList.contains("row-checkbox")) return;
  const id = event.target.dataset.id;
  if (event.target.checked) {
    selectedIds.add(id);
  } else {
    selectedIds.delete(id);
  }
  updateBulkActions();
  const selectedOnPage = lastPageIds.filter((itemId) => selectedIds.has(itemId));
  selectAll.checked = selectedOnPage.length === lastPageIds.length;
  selectAll.indeterminate =
    selectedOnPage.length > 0 && selectedOnPage.length < lastPageIds.length;
});

searchInput.addEventListener("input", () => {
  currentPage = 1;
  applySearch();
});
ipForm.addEventListener("submit", handleFormSubmit);

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    filterChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    currentPage = 1;
    applySearch();
  });
});

addIpBtn.addEventListener("click", openAddModal);
emptyAddBtn.addEventListener("click", openAddModal);
closeModalBtn.addEventListener("click", () => toggleModal(false));
cancelBtn.addEventListener("click", () => toggleModal(false));

closeConfirmBtn.addEventListener("click", () => toggleConfirm(false));
confirmCancelBtn.addEventListener("click", () => toggleConfirm(false));
confirmDeleteBtn.addEventListener("click", () => {
  if (!can("delete")) return;
  const idsToDelete = pendingDeleteIds.length ? pendingDeleteIds : [];
  if (!idsToDelete.length) return;

  const rows = idsToDelete
    .map((id) =>
      ipTableBody.querySelector(`input[data-id="${id}"]`)?.closest("tr")
    )
    .filter(Boolean);

  rows.forEach((row) => row.classList.add("row-removing"));
  setTimeout(() => {
    ipList = ipList.filter((entry) => !idsToDelete.includes(entry.id));
    idsToDelete.forEach((id) => selectedIds.delete(id));
    saveIpList();
    toggleConfirm(false);
    logEvent(
      idsToDelete.length > 1 ? "Critical" : "Warning",
      idsToDelete.length > 1
        ? `Bulk deleted ${idsToDelete.length} IPs from the blocklist`
        : "Removed an IP from the blocklist"
    );
    showToast("IP removed from blocklist", "danger");
    currentPage = Math.max(1, currentPage);
    applySearch();
  }, rows.length ? 220 : 0);
});

const renderAiThreats = () => {
  aiTableBody.innerHTML = "";
  aiThreats.forEach((threat) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${threat.address}</td>
      <td>${threat.riskScore}/100</td>
      <td>
        ${threat.reason}
        <span class="ai-tooltip">
          <i class="ph ph-sparkle"></i>
          AI Insight
          <span class="tooltip-text">${threat.insight}</span>
        </span>
      </td>
      <td class="align-right">
        <button class="btn warning" data-action="ai-block" data-id="${threat.id}" ${
          can("add") ? "" : "disabled"
        }>
          Block with AI suggestion
        </button>
      </td>
    `;
    aiTableBody.appendChild(row);
  });
};

const switchView = (viewId) => {
  views.forEach((view) => {
    view.classList.toggle("active", view.id === `view-${viewId}`);
  });
  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewId);
  });
};

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    switchView(item.dataset.view);
  });
});

exportLogBtn?.addEventListener("click", () => {
  showToast("Security log exported", "success");
});

userSwitcher.addEventListener("change", () => {
  const nextUser = users.find((user) => user.id === userSwitcher.value);
  if (!nextUser) return;
  currentUser = nextUser;
  localStorage.setItem(USER_KEY, currentUser.id);
  selectedIds.clear();
  toggleModal(false);
  toggleConfirm(false);
  toggleAiModal(false);
  togglePanel(false);
  updateUserUI();
  applyRolePermissions();
  renderAiThreats();
  applySearch();
});

autoProtectToggle.addEventListener("change", () => {
  settings.autoProtect = autoProtectToggle.checked;
  saveSettings();
});

aiSensitivity.addEventListener("input", () => {
  settings.aiSensitivity = Number(aiSensitivity.value);
  saveSettings();
});

autoUnblock.addEventListener("change", () => {
  settings.autoUnblock = autoUnblock.value;
  saveSettings();
});

safeIps.addEventListener("input", () => {
  settings.safeIps = safeIps.value
    .split("\n")
    .map((value) => value.trim())
    .filter(Boolean);
  saveSettings();
});

resetSettingsBtn?.addEventListener("click", () => {
  Object.assign(settings, DEFAULT_SETTINGS);
  saveSettings();
  syncSettingsUI();
  logEvent("Info", "Settings reset to defaults");
  showToast("Settings reset to defaults", "success");
});

aiTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action !== "ai-block") return;
  if (!can("add")) return;
  const threat = aiThreats.find((item) => item.id === id);
  if (!threat) return;

  pendingAiThreat = threat;
  aiScore.textContent = `${threat.riskScore}/100`;
  aiReason.textContent = `This IP shows patterns of ${threat.reason} with a high confidence level of ${threat.riskScore}. Do you want to proceed?`;
  toggleAiModal(true);
});

aiConfirmBtn.addEventListener("click", () => {
  if (!pendingAiThreat) return;
  if (!can("add")) return;
  const threat = pendingAiThreat;
  const exists = ipList.some(
    (entry) => entry.address.toLowerCase() === threat.address.toLowerCase()
  );
  if (exists) {
    showToast("That IP is already in your blocklist", "warning");
    toggleAiModal(false);
    return;
  }

  if (isWhitelisted(threat.address)) {
    showToast("This IP is in the whitelist and cannot be blocked", "warning");
    toggleAiModal(false);
    return;
  }

  ipList = [
    {
      id: crypto.randomUUID(),
      address: threat.address,
      dateBlocked: formatDate(),
      dateBlockedISO: new Date().toISOString(),
      reason: `AI flag: ${threat.reason}`,
      status: "Blocked",
      notes: threat.insight,
    },
    ...ipList,
  ];
  saveIpList();
  currentPage = 1;
  logEvent("Critical", `AI blocked ${threat.address} (${threat.riskScore}/100)`);
  showToast("AI recommendation applied", "success");
  toggleAiModal(false);
  applySearch();
});

closeAiBtn.addEventListener("click", () => toggleAiModal(false));
aiCancelBtn.addEventListener("click", () => toggleAiModal(false));
closePanelBtn.addEventListener("click", () => togglePanel(false));
panelOverlay.addEventListener("click", () => togglePanel(false));

selectAll.addEventListener("change", () => {
  if (selectAll.disabled) return;
  if (selectAll.checked) {
    lastPageIds.forEach((id) => selectedIds.add(id));
  } else {
    lastPageIds.forEach((id) => selectedIds.delete(id));
  }
  updateBulkActions();
  applySearch();
});

bulkUnblockBtn.addEventListener("click", () => {
  if (!selectedIds.size || !can("edit")) return;
  ipList = ipList.map((entry) =>
    selectedIds.has(entry.id) ? { ...entry, status: "Allowed" } : entry
  );
  selectedIds.clear();
  saveIpList();
  logEvent("Info", "Bulk unblocked selected IPs");
  showToast("Selected IPs unblocked", "success");
  applySearch();
});

bulkDeleteBtn.addEventListener("click", () => {
  if (!selectedIds.size || !can("delete")) return;
  pendingDeleteIds = Array.from(selectedIds);
  confirmText.textContent = `Delete ${pendingDeleteIds.length} IPs from the blocklist?`;
  toggleConfirm(true);
});

trafficTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action !== "quick-block") return;
  if (!can("add")) return;
  const entry = trafficRows.find((row) => row.id === id);
  if (!entry) return;

  const exists = ipList.some(
    (item) => item.address.toLowerCase() === entry.ip.toLowerCase()
  );
  if (exists) {
    showToast("That IP is already in your blocklist", "warning");
    return;
  }

  if (isWhitelisted(entry.ip)) {
    showToast("This IP is in the whitelist and cannot be blocked", "warning");
    return;
  }

  ipList = [
    {
      id: crypto.randomUUID(),
      address: entry.ip,
      dateBlocked: formatDate(),
      dateBlockedISO: new Date().toISOString(),
      reason: "Quick block from Traffic Monitor",
      status: "Blocked",
      notes: `Traffic spike at ${entry.rate} req/sec on ${entry.path}.`,
    },
    ...ipList,
  ];
  saveIpList();
  logEvent("Warning", `Quick blocked ${entry.ip} from Traffic Monitor`);
  showToast("IP quick blocked", "success");
  currentPage = 1;
  applySearch();
});

trafficTableBody.addEventListener("change", (event) => {
  if (!event.target.classList.contains("traffic-checkbox")) return;
  const id = event.target.dataset.id;
  if (event.target.checked) {
    trafficSelected.add(id);
  } else {
    trafficSelected.delete(id);
  }
  updateTrafficBulk();
});

trafficSelectAll.addEventListener("change", () => {
  if (trafficSelectAll.disabled) return;
  if (trafficSelectAll.checked) {
    trafficRows.forEach((row) => trafficSelected.add(row.id));
  } else {
    trafficRows.forEach((row) => trafficSelected.delete(row.id));
  }
  renderTrafficTable();
});

trafficBulkBlockBtn.addEventListener("click", () => {
  if (!trafficSelected.size || !can("add")) return;
  const ids = Array.from(trafficSelected);
  const targets = trafficRows.filter((row) => ids.includes(row.id));
  const newEntries = targets
    .filter((row) => !isWhitelisted(row.ip))
    .map((row) => ({
      id: crypto.randomUUID(),
      address: row.ip,
      dateBlocked: formatDate(),
      dateBlockedISO: new Date().toISOString(),
      reason: "Bulk block from Traffic Monitor",
      status: "Blocked",
      notes: `Traffic spike at ${row.rate} req/sec on ${row.path}.`,
    }));

  const deduped = newEntries.filter(
    (entry) =>
      !ipList.some(
        (item) => item.address.toLowerCase() === entry.address.toLowerCase()
      )
  );

  if (!deduped.length) {
    showToast("No eligible IPs to block", "warning");
    return;
  }

  ipList = [...deduped, ...ipList];
  saveIpList();
  trafficSelected.clear();
  logEvent(
    "Warning",
    `Quick blocked ${deduped.length} IPs from Traffic Monitor`
  );
  showToast("Traffic IPs blocked", "success");
  currentPage = 1;
  applySearch();
  renderTrafficTable();
});

prevPageBtn.addEventListener("click", () => {
  currentPage = Math.max(1, currentPage - 1);
  applySearch();
});

nextPageBtn.addEventListener("click", () => {
  currentPage += 1;
  applySearch();
});

renderAiThreats();
updateSummaryCards();
updateRiskMeter();
updateBulkActions();
syncSettingsUI();
renderLogs();
updateUserUI();
applyRolePermissions();
simulateTraffic();
setInterval(simulateTraffic, 5000);
applySearch();
switchView("blocklist");

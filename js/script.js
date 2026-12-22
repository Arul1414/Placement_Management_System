/**
 * PLACEMENT MANAGEMENT SYSTEM (Phase 1)
 * High Performance Vanilla JavaScript (ES6)
 * Features Turbo Client-Side Navigation (Zero-Lag Module Switching),
 * In-Memory State Updates, Real-Time Filtering, and LocalStorage Persistence.
 */

// ============================================================================
// 1. DUMMY DATA SEEDING & LOCAL STORAGE
// ============================================================================

const DEFAULT_COMPANIES = [
  {
    id: "COMP-001",
    name: "Google India",
    category: "Product / Tech Giant",
    industry: "IT",
    logoLetter: "G",
    logoBg: "#ea4335",
    role: "Software Development Engineer (SDE-1)",
    package: "44.50 LPA",
    packageNum: 44.5,
    minCgpa: 8.5,
    branches: ["CSE", "IT"],
    location: "Bengaluru / Hyderabad",
    workMode: "Hybrid",
    tier: "Super Dream",
    description: "Build next-generation distributed systems, web architectures, and cloud services.",
    deadline: "2026-10-15",
    vacancies: 8,
    rounds: ["Online Assessment", "Technical Interview 1", "Technical Interview 2", "Googliness & Leadership"]
  },
  {
    id: "COMP-002",
    name: "Microsoft",
    category: "Software & Cloud",
    industry: "IT",
    logoLetter: "M",
    logoBg: "#00a4ef",
    role: "Support & Cloud Solution Engineer",
    package: "28.00 LPA",
    packageNum: 28.0,
    minCgpa: 8.0,
    branches: ["CSE", "IT", "ECE"],
    location: "Hyderabad",
    workMode: "Full Time",
    tier: "Super Dream",
    description: "Empowering every person and organization on the planet to achieve more with Azure.",
    deadline: "2026-10-20",
    vacancies: 15,
    rounds: ["Coding Test", "System Design", "Technical Round", "Director Round"]
  },
  {
    id: "COMP-003",
    name: "Amazon AWS",
    category: "E-Commerce & Cloud",
    industry: "IT",
    logoLetter: "A",
    logoBg: "#ff9900",
    role: "Cloud Support Associate",
    package: "21.50 LPA",
    packageNum: 21.5,
    minCgpa: 7.5,
    branches: ["CSE", "IT", "ECE", "EEE"],
    location: "Chennai / Bengaluru",
    workMode: "Full Time",
    tier: "Dream",
    description: "Provide technical support and architectural guidance for AWS enterprise cloud customers.",
    deadline: "2026-10-25",
    vacancies: 22,
    rounds: ["Online Aptitude & Code", "Technical Round 1", "Technical Round 2", "Bar Raiser"]
  },
  {
    id: "COMP-004",
    name: "Deloitte USI",
    category: "Consulting & Analytics",
    industry: "Consulting",
    logoLetter: "D",
    logoBg: "#86bc25",
    role: "Technology Consultant / Analyst",
    package: "11.50 LPA",
    packageNum: 11.5,
    minCgpa: 7.0,
    branches: ["CSE", "IT", "ECE", "MECH", "CIVIL"],
    location: "Hyderabad / Mumbai",
    workMode: "Hybrid",
    tier: "Dream",
    description: "Driving digital transformation and enterprise resource planning solutions for Fortune 500 firms.",
    deadline: "2026-11-02",
    vacancies: 35,
    rounds: ["Online Assessment (Quants + Logic)", "Group Discussion", "Tech + HR Interview"]
  },
  {
    id: "COMP-005",
    name: "Cisco Systems",
    category: "Networking & Security",
    industry: "Core",
    logoLetter: "C",
    logoBg: "#049fd9",
    role: "Network Consulting Engineer",
    package: "17.00 LPA",
    packageNum: 17.0,
    minCgpa: 7.8,
    branches: ["CSE", "ECE", "IT"],
    location: "Bengaluru",
    workMode: "Full Time",
    tier: "Dream",
    description: "Design and implement world-class software-defined enterprise networking and cybersecurity.",
    deadline: "2026-11-05",
    vacancies: 12,
    rounds: ["Online Test", "Technical Interview", "Managerial Round", "HR Round"]
  },
  {
    id: "COMP-006",
    name: "TCS Digital",
    category: "IT Services & Innovation",
    industry: "IT",
    logoLetter: "T",
    logoBg: "#000000",
    role: "Digital Software Engineer",
    package: "9.00 LPA",
    packageNum: 9.0,
    minCgpa: 7.0,
    branches: ["CSE", "IT", "ECE", "EEE", "MECH"],
    location: "Pan India",
    workMode: "Full Time",
    tier: "Tier 1",
    description: "Working on AI, IoT, Blockchain, and Full-Stack enterprise solutions for multinational clients.",
    deadline: "2026-11-12",
    vacancies: 60,
    rounds: ["NQT Advanced Test", "Technical Interview", "HR Discussion"]
  },
  {
    id: "COMP-007",
    name: "Larsen & Toubro (L&T)",
    category: "Core Engineering & Heavy Industries",
    industry: "Core",
    logoLetter: "L",
    logoBg: "#02509d",
    role: "Graduate Engineer Trainee (GET)",
    package: "7.50 LPA",
    packageNum: 7.5,
    minCgpa: 6.8,
    branches: ["MECH", "CIVIL", "EEE", "ECE"],
    location: "Chennai / Mumbai",
    workMode: "Full Time",
    tier: "Tier 1",
    description: "Infrastructure engineering, smart power systems, and heavy industrial automation projects.",
    deadline: "2026-11-18",
    vacancies: 40,
    rounds: ["Technical Aptitude Test", "Technical Interview", "Medical & HR"]
  },
  {
    id: "COMP-008",
    name: "Infosys DSE",
    category: "IT & Digital Services",
    industry: "IT",
    logoLetter: "I",
    logoBg: "#007cc3",
    role: "Differential Specialist Programmer",
    package: "9.50 LPA",
    packageNum: 9.5,
    minCgpa: 6.5,
    branches: ["CSE", "IT", "ECE", "EEE", "MECH"],
    location: "Mysore / Bengaluru",
    workMode: "Full Time",
    tier: "Tier 1",
    description: "Enterprise software modernization, microservices architecture, and cloud engineering.",
    deadline: "2026-11-25",
    vacancies: 80,
    rounds: ["HackWithInfy / Coding Round", "Technical Interview", "HR Interview"]
  }
];

const DEFAULT_DRIVES = [
  {
    id: "DRV-101",
    companyId: "COMP-001",
    companyName: "Google India",
    role: "Software Development Engineer (SDE-1)",
    package: "44.50 LPA",
    status: "Active",
    pptDate: "2026-10-10",
    testDate: "2026-10-12",
    interviewDate: "2026-10-16",
    deadline: "2026-10-09",
    branches: ["CSE", "IT"],
    minCgpa: 8.5,
    location: "Campus Auditorium / Virtual"
  },
  {
    id: "DRV-102",
    companyId: "COMP-002",
    companyName: "Microsoft",
    role: "Support & Cloud Solution Engineer",
    package: "28.00 LPA",
    status: "Active",
    pptDate: "2026-10-15",
    testDate: "2026-10-18",
    interviewDate: "2026-10-22",
    deadline: "2026-10-14",
    branches: ["CSE", "IT", "ECE"],
    minCgpa: 8.0,
    location: "Virtual (Microsoft Teams)"
  },
  {
    id: "DRV-103",
    companyId: "COMP-003",
    companyName: "Amazon AWS",
    role: "Cloud Support Associate",
    package: "21.50 LPA",
    status: "Upcoming",
    pptDate: "2026-10-22",
    testDate: "2026-10-24",
    interviewDate: "2026-10-28",
    deadline: "2026-10-21",
    branches: ["CSE", "IT", "ECE", "EEE"],
    minCgpa: 7.5,
    location: "Main Seminar Hall 2"
  },
  {
    id: "DRV-104",
    companyId: "COMP-004",
    companyName: "Deloitte USI",
    role: "Technology Consultant / Analyst",
    package: "11.50 LPA",
    status: "Upcoming",
    pptDate: "2026-10-28",
    testDate: "2026-10-30",
    interviewDate: "2026-11-04",
    deadline: "2026-10-27",
    branches: ["CSE", "IT", "ECE", "MECH", "CIVIL"],
    minCgpa: 7.0,
    location: "T&P Placement Complex"
  },
  {
    id: "DRV-105",
    companyId: "COMP-005",
    companyName: "Cisco Systems",
    role: "Network Consulting Engineer",
    package: "17.00 LPA",
    status: "Upcoming",
    pptDate: "2026-11-01",
    testDate: "2026-11-03",
    interviewDate: "2026-11-07",
    deadline: "2026-10-31",
    branches: ["CSE", "ECE", "IT"],
    minCgpa: 7.8,
    location: "Computer Center 4"
  }
];

const DEFAULT_STUDENTS = [
  {
    rollNo: "24CS101",
    name: "Arjun Sharma",
    branch: "CSE",
    cgpa: 8.84,
    tenthPercent: 94.2,
    twelfthPercent: 92.5,
    email: "arjun.cs101@college.edu",
    phone: "9876543210",
    backlogs: 0,
    skills: "Java, Python, Data Structures, Spring Boot, React",
    status: "Placed",
    placedCompany: "Microsoft",
    package: "28.00 LPA"
  },
  {
    rollNo: "24CS102",
    name: "Sneha Reddy",
    branch: "CSE",
    cgpa: 9.15,
    tenthPercent: 96.0,
    twelfthPercent: 95.2,
    email: "sneha.cs102@college.edu",
    phone: "9876543211",
    backlogs: 0,
    skills: "C++, Algorithms, System Design, Distributed Systems",
    status: "Placed",
    placedCompany: "Google India",
    package: "44.50 LPA"
  },
  {
    rollNo: "24IT201",
    name: "Rahul Verma",
    branch: "IT",
    cgpa: 8.20,
    tenthPercent: 88.5,
    twelfthPercent: 89.0,
    email: "rahul.it201@college.edu",
    phone: "9876543212",
    backlogs: 0,
    skills: "Python, AWS, Docker, Kubernetes, Linux",
    status: "In-Process",
    placedCompany: "-",
    package: "-"
  },
  {
    rollNo: "24EC301",
    name: "Priya Nair",
    branch: "ECE",
    cgpa: 8.45,
    tenthPercent: 91.0,
    twelfthPercent: 90.5,
    email: "priya.ec301@college.edu",
    phone: "9876543213",
    backlogs: 0,
    skills: "Embedded C, MATLAB, IoT, Python",
    status: "Placed",
    placedCompany: "Cisco Systems",
    package: "17.00 LPA"
  },
  {
    rollNo: "24ME401",
    name: "Karthik Raja",
    branch: "MECH",
    cgpa: 7.85,
    tenthPercent: 85.0,
    twelfthPercent: 84.0,
    email: "karthik.me401@college.edu",
    phone: "9876543214",
    backlogs: 0,
    skills: "AutoCAD, SolidWorks, Thermodynamics, Python",
    status: "Placed",
    placedCompany: "Larsen & Toubro (L&T)",
    package: "7.50 LPA"
  },
  {
    rollNo: "24CS103",
    name: "Vikram Malhotra",
    branch: "CSE",
    cgpa: 7.90,
    tenthPercent: 89.5,
    twelfthPercent: 86.0,
    email: "vikram.cs103@college.edu",
    phone: "9876543215",
    backlogs: 0,
    skills: "JavaScript, Node.js, SQL, Express",
    status: "In-Process",
    placedCompany: "-",
    package: "-"
  },
  {
    rollNo: "24IT202",
    name: "Ananya Iyer",
    branch: "IT",
    cgpa: 8.60,
    tenthPercent: 93.0,
    twelfthPercent: 91.5,
    email: "ananya.it202@college.edu",
    phone: "9876543216",
    backlogs: 0,
    skills: "Data Analytics, SQL, Tableau, Python, Machine Learning",
    status: "Placed",
    placedCompany: "Deloitte USI",
    package: "11.50 LPA"
  },
  {
    rollNo: "24EC302",
    name: "Rohan Sengupta",
    branch: "ECE",
    cgpa: 7.40,
    tenthPercent: 82.0,
    twelfthPercent: 80.0,
    email: "rohan.ec302@college.edu",
    phone: "9876543217",
    backlogs: 0,
    skills: "VLSI, VHDL, C Programming, Microcontrollers",
    status: "Eligible",
    placedCompany: "-",
    package: "-"
  }
];

const DEFAULT_APPLICATIONS = [
  {
    appId: "APP-2026-101",
    rollNo: "24CS101",
    studentName: "Arjun Sharma",
    companyId: "COMP-002",
    companyName: "Microsoft",
    role: "Support & Cloud Solution Engineer",
    appliedDate: "2026-09-18",
    status: "Selected",
    statusNote: "Offered 28.00 LPA - Accepted"
  },
  {
    appId: "APP-2026-102",
    rollNo: "24CS101",
    studentName: "Arjun Sharma",
    companyId: "COMP-001",
    companyName: "Google India",
    role: "Software Development Engineer (SDE-1)",
    appliedDate: "2026-09-20",
    status: "Shortlisted",
    statusNote: "Online assessment cleared. Interview round scheduled."
  },
  {
    appId: "APP-2026-103",
    rollNo: "24CS101",
    studentName: "Arjun Sharma",
    companyId: "COMP-003",
    companyName: "Amazon AWS",
    role: "Cloud Support Associate",
    appliedDate: "2026-09-22",
    status: "Under Review",
    statusNote: "Application submitted. Awaiting resume shortlisting."
  },
  {
    appId: "APP-2026-104",
    rollNo: "24IT201",
    studentName: "Rahul Verma",
    companyId: "COMP-003",
    companyName: "Amazon AWS",
    role: "Cloud Support Associate",
    appliedDate: "2026-09-21",
    status: "Interview Scheduled",
    statusNote: "Round 1 Technical Interview on Oct 14"
  }
];

const DEFAULT_RESULTS = [
  {
    rollNo: "24CS102",
    name: "Sneha Reddy",
    branch: "Computer Science & Engineering",
    company: "Google India",
    role: "Software Development Engineer (SDE-1)",
    package: "44.50 LPA",
    packageNum: 44.5,
    year: "2025-2026",
    offerDate: "2026-09-15",
    tier: "Super Dream"
  },
  {
    rollNo: "24CS101",
    name: "Arjun Sharma",
    branch: "Computer Science & Engineering",
    company: "Microsoft",
    role: "Support & Cloud Solution Engineer",
    package: "28.00 LPA",
    packageNum: 28.0,
    year: "2025-2026",
    offerDate: "2026-09-22",
    tier: "Super Dream"
  },
  {
    rollNo: "24EC301",
    name: "Priya Nair",
    branch: "Electronics & Communication",
    company: "Cisco Systems",
    role: "Network Consulting Engineer",
    package: "17.00 LPA",
    packageNum: 17.0,
    year: "2025-2026",
    offerDate: "2026-09-19",
    tier: "Dream"
  },
  {
    rollNo: "24IT202",
    name: "Ananya Iyer",
    branch: "Information Technology",
    company: "Deloitte USI",
    role: "Technology Consultant",
    package: "11.50 LPA",
    packageNum: 11.5,
    year: "2025-2026",
    offerDate: "2026-09-12",
    tier: "Dream"
  },
  {
    rollNo: "24ME401",
    name: "Karthik Raja",
    branch: "Mechanical Engineering",
    company: "Larsen & Toubro",
    role: "Graduate Engineer Trainee",
    package: "7.50 LPA",
    packageNum: 7.5,
    year: "2025-2026",
    offerDate: "2026-09-08",
    tier: "Tier 1"
  },
  {
    rollNo: "23CS088",
    name: "Ravi Teja",
    branch: "Computer Science & Engineering",
    company: "Amazon AWS",
    role: "Cloud Support Associate",
    package: "21.50 LPA",
    packageNum: 21.5,
    year: "2024-2025",
    offerDate: "2025-10-18",
    tier: "Super Dream"
  },
  {
    rollNo: "23IT045",
    name: "Deepika Sen",
    branch: "Information Technology",
    company: "Oracle",
    role: "Server Applications Engineer",
    package: "18.00 LPA",
    packageNum: 18.0,
    year: "2024-2025",
    offerDate: "2025-10-24",
    tier: "Dream"
  }
];

function initStorage() {
  if (!localStorage.getItem("pms_companies")) {
    localStorage.setItem("pms_companies", JSON.stringify(DEFAULT_COMPANIES));
  }
  if (!localStorage.getItem("pms_drives")) {
    localStorage.setItem("pms_drives", JSON.stringify(DEFAULT_DRIVES));
  }
  if (!localStorage.getItem("pms_students")) {
    localStorage.setItem("pms_students", JSON.stringify(DEFAULT_STUDENTS));
  }
  if (!localStorage.getItem("pms_applications")) {
    localStorage.setItem("pms_applications", JSON.stringify(DEFAULT_APPLICATIONS));
  }
  if (!localStorage.getItem("pms_results")) {
    localStorage.setItem("pms_results", JSON.stringify(DEFAULT_RESULTS));
  }
}

function getStore(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Storage read error", e);
    return [];
  }
}

function setStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Storage write error", e);
  }
}

// ============================================================================
// 2. TOAST NOTIFICATIONS (FAST & SNAPPY)
// ============================================================================

function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const iconMap = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ"
  };

  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <span style="font-weight: bold;">${iconMap[type] || "•"}</span>
      <span>${message}</span>
    </div>
    <button style="background:none; border:none; cursor:pointer; font-size:1.1rem; color:#888;" onclick="this.parentElement.remove()">×</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 200);
  }, 3200);
}

// ============================================================================
// 3. AUTHENTICATION & SESSION
// ============================================================================

function getCurrentUser() {
  const session = localStorage.getItem("pms_session");
  return session ? JSON.parse(session) : null;
}

function setCurrentUser(user) {
  localStorage.setItem("pms_session", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("pms_session");
}

function logoutUser() {
  clearSession();
  showToast("Logged out successfully.", "info");
  turboNavigate("login.html");
}

// Setup common dynamic navbar
function setupNavbar() {
  const user = getCurrentUser();
  const navAuthDesktop = document.getElementById("navAuthDesktop");
  const navLinksContainer = document.getElementById("navLinksContainer");
  const mobileToggle = document.getElementById("mobileToggle");

  if (mobileToggle && navLinksContainer) {
    mobileToggle.onclick = () => {
      navLinksContainer.classList.toggle("open");
    };
  }

  // Highlight active link
  const currentPath = window.location.pathname.split("/").pop() || "login.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath || (currentPath === "index.html" && href === "login.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  if (navAuthDesktop) {
    if (user) {
      if (user.role === "admin") {
        navAuthDesktop.innerHTML = `
          <div class="user-badge" style="background:#fef3c7; color:#92400e;">
            <div class="user-avatar" style="background:#b45309;">A</div>
            <span>TPO Admin</span>
          </div>
          <a href="admin-dashboard.html" class="btn btn-outline btn-sm">Admin Panel</a>
          <button class="btn btn-secondary btn-sm" onclick="logoutUser()">Logout</button>
        `;
      } else {
        navAuthDesktop.innerHTML = `
          <div class="user-badge">
            <div class="user-avatar">${(user.name || "S").charAt(0)}</div>
            <span>${user.name.split(" ")[0]} (${user.rollNo || "Student"})</span>
          </div>
          <a href="student-dashboard.html" class="btn btn-outline btn-sm">Dashboard</a>
          <button class="btn btn-secondary btn-sm" onclick="logoutUser()">Logout</button>
        `;
      }
    } else {
      navAuthDesktop.innerHTML = `
        <a href="login.html" class="btn btn-outline btn-sm">Student Login</a>
        <a href="login.html?tab=admin" class="btn btn-primary btn-sm">TPO Admin</a>
      `;
    }
  }
}

// ============================================================================
// 4. TURBO ROUTER (ZERO-LAG INSTANT MODULE SWITCHING)
// ============================================================================

const PAGE_CACHE = {};
let isNavigating = false;

// Preload common pages into memory in the background
function preloadPages() {
  const pagesToPreload = [
    "student-dashboard.html",
    "companies.html",
    "placements.html",
    "application.html",
    "results.html",
    "admin-dashboard.html",
    "students.html",
    "login.html"
  ];

  pagesToPreload.forEach(page => {
    if (!PAGE_CACHE[page]) {
      fetch(page)
        .then(res => res.text())
        .then(html => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(html, "text/html");
          const mainContent = doc.querySelector(".main-content") || doc.querySelector("main") || doc.body;
          const pageType = doc.body.getAttribute("data-page");
          const title = doc.querySelector("title")?.textContent || "Placement Management System";
          PAGE_CACHE[page] = {
            mainHtml: mainContent.innerHTML,
            pageType: pageType,
            title: title
          };
        })
        .catch(() => {});
    }
  });
}

function showProgressBar() {
  let bar = document.getElementById("module-progress-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "module-progress-bar";
    document.body.appendChild(bar);
  }
  bar.style.opacity = "1";
  bar.style.width = "40%";
  setTimeout(() => { bar.style.width = "90%"; }, 50);
}

function hideProgressBar() {
  const bar = document.getElementById("module-progress-bar");
  if (bar) {
    bar.style.width = "100%";
    setTimeout(() => {
      bar.style.opacity = "0";
      setTimeout(() => { bar.style.width = "0%"; }, 150);
    }, 80);
  }
}

// Global Turbo Navigate function for 0ms transitions
window.turboNavigate = function(url) {
  if (isNavigating) return;
  isNavigating = true;
  showProgressBar();

  const cleanUrl = url.split("?")[0].split("#")[0];
  const pageFile = cleanUrl.split("/").pop() || "login.html";

  // Check if we have page cached in memory
  if (PAGE_CACHE[pageFile]) {
    applyPageTransition(url, pageFile, PAGE_CACHE[pageFile]);
    isNavigating = false;
    hideProgressBar();
    return;
  }

  // Fetch page if not cached
  fetch(url)
    .then(res => res.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");
      const mainContent = doc.querySelector(".main-content") || doc.querySelector("main") || doc.body;
      const pageType = doc.body.getAttribute("data-page");
      const title = doc.querySelector("title")?.textContent || "Placement Management System";

      const pageData = {
        mainHtml: mainContent.innerHTML,
        pageType: pageType,
        title: title
      };
      PAGE_CACHE[pageFile] = pageData;

      applyPageTransition(url, pageFile, pageData);
    })
    .catch(() => {
      // Fallback to normal navigation
      window.location.href = url;
    })
    .finally(() => {
      isNavigating = false;
      hideProgressBar();
    });
};

function applyPageTransition(url, pageFile, pageData) {
  const mainTarget = document.querySelector(".main-content") || document.querySelector("main");
  if (!mainTarget) {
    window.location.href = url;
    return;
  }

  // Update browser history URL
  try {
    window.history.pushState(null, pageData.title, url);
  } catch (e) {}

  document.title = pageData.title;
  document.body.setAttribute("data-page", pageData.pageType);

  // Instant DOM Swap with subtle snappy fade
  mainTarget.innerHTML = pageData.mainHtml;
  mainTarget.classList.remove("page-fade-in");
  void mainTarget.offsetWidth; // Trigger reflow
  mainTarget.classList.add("page-fade-in");

  // Re-run setup
  window.scrollTo({ top: 0, behavior: "instant" });
  setupNavbar();
  initCurrentPage(pageData.pageType);
}

// Global click interceptor for seamless link clicks
document.addEventListener("click", (e) => {
  const anchor = e.target.closest("a");
  if (!anchor) return;

  const href = anchor.getAttribute("href");
  if (!href) return;

  // Intercept standard relative .html links
  if (
    !href.startsWith("http://") &&
    !href.startsWith("https://") &&
    !href.startsWith("mailto:") &&
    !href.startsWith("tel:") &&
    !href.startsWith("#") &&
    !href.startsWith("javascript:") &&
    !anchor.hasAttribute("download") &&
    anchor.getAttribute("target") !== "_blank"
  ) {
    e.preventDefault();
    turboNavigate(href);
  }
});

// Handle browser Back / Forward buttons
window.addEventListener("popstate", () => {
  const pageFile = window.location.pathname.split("/").pop() || "login.html";
  if (PAGE_CACHE[pageFile]) {
    const pageData = PAGE_CACHE[pageFile];
    const mainTarget = document.querySelector(".main-content") || document.querySelector("main");
    if (mainTarget) {
      document.title = pageData.title;
      document.body.setAttribute("data-page", pageData.pageType);
      mainTarget.innerHTML = pageData.mainHtml;
      setupNavbar();
      initCurrentPage(pageData.pageType);
    }
  } else {
    window.location.reload();
  }
});

// ============================================================================
// 5. PAGE INITIALIZERS
// ============================================================================

function initCurrentPage(page) {
  switch (page) {
    case "home":
      initHomePage();
      break;
    case "login":
      initLoginPage();
      break;
    case "student-dashboard":
      initStudentDashboardPage();
      break;
    case "companies":
      initCompaniesPage();
      break;
    case "placements":
      initPlacementsPage();
      break;
    case "application":
      initApplicationPage();
      break;
    case "admin-dashboard":
      initAdminDashboardPage();
      break;
    case "students":
      initStudentsPage();
      break;
    case "results":
      initResultsPage();
      break;
    default:
      break;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  setupNavbar();
  const page = document.body.getAttribute("data-page");
  initCurrentPage(page);

  // Preload remaining pages in background for 0ms transitions
  setTimeout(preloadPages, 80);
});

// ============================================================================
// 6. HOME PAGE LOGIC
// ============================================================================

function initHomePage() {
  const companies = getStore("pms_companies");
  const drives = getStore("pms_drives");
  const studentList = getStore("pms_students");
  const placedCount = studentList.filter(s => s.status === "Placed").length;
  const placementRate = Math.round((placedCount / studentList.length) * 100);

  const statPlacementRate = document.getElementById("statPlacementRate");
  if (statPlacementRate) statPlacementRate.textContent = `${placementRate}%`;

  const partnersGrid = document.getElementById("homePartnersGrid");
  if (partnersGrid) {
    partnersGrid.innerHTML = companies.slice(0, 6).map(comp => `
      <div class="card" style="text-align: center; padding: 18px; cursor: pointer;" onclick="turboNavigate('companies.html')">
        <div style="width: 48px; height: 48px; background:${comp.logoBg}; color:#fff; border-radius: 8px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; font-weight:bold; margin: 0 auto 10px auto;">
          ${comp.logoLetter}
        </div>
        <h4 style="margin-bottom: 3px;">${comp.name}</h4>
        <p style="font-size: 0.8rem; margin: 0; color: var(--text-muted);">${comp.category}</p>
        <div style="margin-top: 8px;">
          <span class="badge badge-success">${comp.package}</span>
        </div>
      </div>
    `).join("");
  }

  const upcomingDrivesList = document.getElementById("homeDrivesList");
  if (upcomingDrivesList) {
    upcomingDrivesList.innerHTML = drives.slice(0, 3).map(drv => `
      <div class="card" style="padding: 16px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
        <div>
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 3px;">
            <h4 style="margin:0;">${drv.companyName}</h4>
            <span class="badge ${drv.status === 'Active' ? 'badge-success' : 'badge-warning'}">${drv.status}</span>
          </div>
          <p style="margin: 0; font-size: 0.85rem; color: var(--text-secondary);">
            Role: <strong>${drv.role}</strong> &bull; CTC: <strong style="color:var(--success);">${drv.package}</strong> &bull; Min CGPA: <strong>${drv.minCgpa}</strong>
          </p>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 0.82rem; color: var(--text-muted);">Deadline: ${drv.deadline}</span>
          <a href="application.html?companyId=${drv.companyId}" class="btn btn-primary btn-sm">Apply Now</a>
        </div>
      </div>
    `).join("");
  }
}

// ============================================================================
// 7. LOGIN & REGISTRATION PAGE LOGIC
// ============================================================================

function initLoginPage() {
  const tabStudent = document.getElementById("tabStudent");
  const tabRegister = document.getElementById("tabRegister");
  const tabAdmin = document.getElementById("tabAdmin");
  const mainAuthCard = document.getElementById("mainAuthCard");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const loginTitle = document.getElementById("loginTitle");
  const loginSubtitle = document.getElementById("loginSubtitle");
  const usernameLabel = document.getElementById("usernameLabel");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const demoBox = document.getElementById("demoCredentialsBox");
  const alreadyBanner = document.getElementById("alreadyLoggedInBanner");
  const alreadyText = document.getElementById("alreadyLoggedInText");
  const linkContinueDashboard = document.getElementById("linkContinueDashboard");

  const linkSwitchToRegister = document.getElementById("linkSwitchToRegister");
  const linkSwitchToLogin = document.getElementById("linkSwitchToLogin");

  let activeRole = "student";

  // Check if already logged in
  const existingUser = getCurrentUser();
  if (existingUser && alreadyBanner) {
    alreadyBanner.style.display = "block";
    if (alreadyText) {
      alreadyText.textContent = `Signed in as ${existingUser.name} (${existingUser.role === 'admin' ? 'TPO Admin' : existingUser.rollNo})`;
    }
    if (linkContinueDashboard) {
      linkContinueDashboard.href = existingUser.role === "admin" ? "admin-dashboard.html" : "student-dashboard.html";
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("tab") === "admin") {
    setRole("admin");
  } else if (urlParams.get("tab") === "register") {
    setRole("register");
  } else {
    setRole("student");
  }

  function setRole(role) {
    activeRole = role;

    // Reset validation classes
    document.querySelectorAll(".is-invalid").forEach(el => el.classList.remove("is-invalid"));

    if (role === "student") {
      if (tabStudent) tabStudent.classList.add("active");
      if (tabRegister) tabRegister.classList.remove("active");
      if (tabAdmin) tabAdmin.classList.remove("active");
      if (mainAuthCard) mainAuthCard.classList.remove("register-mode");

      if (loginForm) loginForm.style.display = "block";
      if (registerForm) registerForm.style.display = "none";
      if (demoBox) demoBox.style.display = "block";

      if (loginTitle) loginTitle.textContent = "Student Portal Login";
      if (loginSubtitle) loginSubtitle.textContent = "Sign in to access your placement dashboard, applications, and drives.";
      if (usernameLabel) usernameLabel.innerHTML = 'Roll Number / Student Email <span class="required">*</span>';
      if (usernameInput) usernameInput.placeholder = "e.g., 24CS101 or registered email";

      if (demoBox) {
        demoBox.innerHTML = `
          <strong>Demo Student Credentials:</strong>
          Roll No: <code>24CS101</code> &bull; Password: <code>student123</code>
          <div style="display: flex; gap: 8px; margin-top: 8px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="fillDemoStudent">Auto-fill Form</button>
            <button type="button" class="btn btn-primary btn-sm" id="quickLoginStudent">&#9889; Quick Login as Student &rarr;</button>
          </div>
        `;
      }
    } else if (role === "register") {
      if (tabRegister) tabRegister.classList.add("active");
      if (tabStudent) tabStudent.classList.remove("active");
      if (tabAdmin) tabAdmin.classList.remove("active");
      if (mainAuthCard) mainAuthCard.classList.add("register-mode");

      if (loginForm) loginForm.style.display = "none";
      if (registerForm) registerForm.style.display = "block";
      if (demoBox) demoBox.style.display = "none";

      if (loginTitle) loginTitle.textContent = "Create New Student Account";
      if (loginSubtitle) loginSubtitle.textContent = "Register with your academic dossier to apply for visiting corporate recruiters.";
    } else {
      // Admin
      if (tabAdmin) tabAdmin.classList.add("active");
      if (tabStudent) tabStudent.classList.remove("active");
      if (tabRegister) tabRegister.classList.remove("active");
      if (mainAuthCard) mainAuthCard.classList.remove("register-mode");

      if (loginForm) loginForm.style.display = "block";
      if (registerForm) registerForm.style.display = "none";
      if (demoBox) demoBox.style.display = "block";

      if (loginTitle) loginTitle.textContent = "TPO / Admin Login";
      if (loginSubtitle) loginSubtitle.textContent = "Sign in to access coordinator analytics, drive management, and student records.";
      if (usernameLabel) usernameLabel.innerHTML = 'Admin Username / Email <span class="required">*</span>';
      if (usernameInput) usernameInput.placeholder = "e.g., admin@college.edu";

      if (demoBox) {
        demoBox.innerHTML = `
          <strong>Demo Admin Credentials:</strong>
          Email: <code>admin@college.edu</code> &bull; Password: <code>admin123</code>
          <div style="display: flex; gap: 8px; margin-top: 8px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="fillDemoAdmin">Auto-fill Form</button>
            <button type="button" class="btn btn-primary btn-sm" id="quickLoginAdmin">&#9889; Quick Login as Admin &rarr;</button>
          </div>
        `;
      }
    }

    // Attach listeners for demo buttons
    const btnFillStudent = document.getElementById("fillDemoStudent");
    if (btnFillStudent) {
      btnFillStudent.onclick = () => {
        if (usernameInput) usernameInput.value = "24CS101";
        if (passwordInput) passwordInput.value = "student123";
      };
    }
    const btnQuickStudent = document.getElementById("quickLoginStudent");
    if (btnQuickStudent) {
      btnQuickStudent.onclick = () => {
        setCurrentUser({
          role: "student",
          rollNo: "24CS101",
          name: "Arjun Sharma",
          email: "arjun.cs101@college.edu",
          branch: "CSE",
          cgpa: 8.84
        });
        showToast("Logged in as Arjun Sharma (CSE)! Opening Dashboard...", "success");
        turboNavigate("student-dashboard.html");
      };
    }

    const btnFillAdmin = document.getElementById("fillDemoAdmin");
    if (btnFillAdmin) {
      btnFillAdmin.onclick = () => {
        if (usernameInput) usernameInput.value = "admin@college.edu";
        if (passwordInput) passwordInput.value = "admin123";
      };
    }
    const btnQuickAdmin = document.getElementById("quickLoginAdmin");
    if (btnQuickAdmin) {
      btnQuickAdmin.onclick = () => {
        setCurrentUser({
          role: "admin",
          name: "Dr. K. Sharma (TPO)",
          email: "admin@college.edu"
        });
        showToast("Logged in as TPO Admin! Opening Dashboard...", "success");
        turboNavigate("admin-dashboard.html");
      };
    }
  }

  if (tabStudent) tabStudent.onclick = () => setRole("student");
  if (tabRegister) tabRegister.onclick = () => setRole("register");
  if (tabAdmin) tabAdmin.onclick = () => setRole("admin");

  if (linkSwitchToRegister) linkSwitchToRegister.onclick = () => setRole("register");
  if (linkSwitchToLogin) linkSwitchToLogin.onclick = () => setRole("student");

  // Handle Login Form Submission
  if (loginForm) {
    loginForm.onsubmit = (e) => {
      e.preventDefault();
      const username = (usernameInput?.value || "").trim();
      const password = (passwordInput?.value || "").trim();

      if (!username) {
        usernameInput?.classList.add("is-invalid");
        return;
      }
      if (!password) {
        passwordInput?.classList.add("is-invalid");
        return;
      }

      if (activeRole === "admin") {
        if ((username.toLowerCase() === "admin@college.edu" || username.toLowerCase() === "admin") && password === "admin123") {
          setCurrentUser({
            role: "admin",
            name: "Dr. K. Sharma (TPO)",
            email: "admin@college.edu"
          });
          showToast("Admin authenticated! Opening Dashboard...", "success");
          turboNavigate("admin-dashboard.html");
        } else {
          showToast("Invalid admin credentials. Use admin@college.edu / admin123", "error");
        }
      } else {
        const students = getStore("pms_students");
        const found = students.find(s => 
          s.rollNo.toLowerCase() === username.toLowerCase() || 
          s.email.toLowerCase() === username.toLowerCase()
        );

        if (found) {
          const isPasswordValid = 
            (found.password && found.password === password) ||
            password === "student123" ||
            password === "password";

          if (isPasswordValid) {
            setCurrentUser({
              role: "student",
              rollNo: found.rollNo,
              name: found.name,
              email: found.email,
              branch: found.branch,
              cgpa: found.cgpa
            });
            showToast(`Welcome back, ${found.name}! Opening Dashboard...`, "success");
            turboNavigate("student-dashboard.html");
            return;
          }
        }

        if (username.toUpperCase() === "24CS101" && password === "student123") {
          setCurrentUser({
            role: "student",
            rollNo: "24CS101",
            name: "Arjun Sharma",
            email: "arjun.cs101@college.edu",
            branch: "CSE",
            cgpa: 8.84
          });
          showToast("Welcome back, Arjun Sharma! Opening Dashboard...", "success");
          turboNavigate("student-dashboard.html");
        } else {
          showToast("Invalid credentials. Please verify your Roll No/Email & Password or Register.", "error");
        }
      }
    };
  }

  // Handle Registration Form Submission
  if (registerForm) {
    registerForm.onsubmit = (e) => {
      e.preventDefault();
      const fullName = (document.getElementById("regFullName")?.value || "").trim();
      const rollNo = (document.getElementById("regRollNo")?.value || "").trim().toUpperCase();
      const email = (document.getElementById("regEmail")?.value || "").trim().toLowerCase();
      const phone = (document.getElementById("regPhone")?.value || "").trim();
      const branch = document.getElementById("regBranch")?.value;
      const cgpa = parseFloat(document.getElementById("regCgpa")?.value);
      const tenth = parseFloat(document.getElementById("regTenth")?.value);
      const twelfth = parseFloat(document.getElementById("regTwelfth")?.value);
      const backlogs = parseInt(document.getElementById("regBacklogs")?.value) || 0;
      const skills = (document.getElementById("regSkills")?.value || "").trim();
      const password = document.getElementById("regPassword")?.value || "";
      const confirmPassword = document.getElementById("regConfirmPassword")?.value || "";

      let hasError = false;
      function check(id, condition) {
        const el = document.getElementById(id);
        if (!condition) {
          el?.classList.add("is-invalid");
          hasError = true;
        } else {
          el?.classList.remove("is-invalid");
        }
      }

      check("regFullName", fullName.length >= 2);
      check("regRollNo", rollNo.length >= 3);
      check("regEmail", email.includes("@") && email.includes("."));
      check("regPhone", phone.length >= 8);
      check("regBranch", !!branch);
      check("regCgpa", !isNaN(cgpa) && cgpa >= 0 && cgpa <= 10);
      check("regTenth", !isNaN(tenth) && tenth >= 40 && tenth <= 100);
      check("regTwelfth", !isNaN(twelfth) && twelfth >= 40 && twelfth <= 100);
      check("regSkills", skills.length >= 2);
      check("regPassword", password.length >= 6);
      check("regConfirmPassword", confirmPassword === password && confirmPassword.length >= 6);

      if (hasError) {
        showToast("Please review and complete all required registration fields.", "error");
        return;
      }

      const students = getStore("pms_students");
      if (students.some(s => s.rollNo.toUpperCase() === rollNo)) {
        showToast(`Student with Roll Number ${rollNo} already exists. Please Sign In.`, "error");
        document.getElementById("regRollNo")?.classList.add("is-invalid");
        return;
      }
      if (students.some(s => s.email.toLowerCase() === email)) {
        showToast(`An account with email ${email} already exists. Please Sign In.`, "error");
        document.getElementById("regEmail")?.classList.add("is-invalid");
        return;
      }

      const newStudent = {
        rollNo: rollNo,
        name: fullName,
        branch: branch,
        cgpa: cgpa,
        tenthPercent: tenth,
        twelfthPercent: twelfth,
        email: email,
        phone: phone,
        backlogs: backlogs,
        skills: skills,
        status: "Eligible",
        placedCompany: "-",
        package: "-",
        password: password
      };

      students.unshift(newStudent);
      setStore("pms_students", students);

      // Auto login as new student
      setCurrentUser({
        role: "student",
        rollNo: newStudent.rollNo,
        name: newStudent.name,
        email: newStudent.email,
        branch: newStudent.branch,
        cgpa: newStudent.cgpa
      });

      showToast(`Account created successfully! Welcome, ${fullName}!`, "success");
      turboNavigate("student-dashboard.html");
    };
  }
}

// ============================================================================
// 8. STUDENT DASHBOARD LOGIC
// ============================================================================

function initStudentDashboardPage() {
  let user = getCurrentUser();
  if (!user || user.role !== "student") {
    user = {
      role: "student",
      rollNo: "24CS101",
      name: "Arjun Sharma",
      email: "arjun.cs101@college.edu",
      branch: "CSE",
      cgpa: 8.84
    };
    setCurrentUser(user);
  }

  const students = getStore("pms_students");
  const student = students.find(s => s.rollNo === user.rollNo) || {
    rollNo: user.rollNo,
    name: user.name,
    branch: user.branch || "CSE",
    cgpa: user.cgpa || 8.84,
    tenthPercent: 94.2,
    twelfthPercent: 92.5,
    email: user.email,
    phone: "9876543210",
    backlogs: 0,
    skills: "Java, Python, Data Structures, Spring Boot, React",
    status: "Placed",
    placedCompany: "Microsoft",
    package: "28.00 LPA"
  };

  const sName = document.getElementById("studentName");
  const sRoll = document.getElementById("studentRoll");
  const sBranch = document.getElementById("studentBranch");
  const sCgpa = document.getElementById("studentCgpa");
  const sStatusBadge = document.getElementById("studentStatusBadge");
  const sEmail = document.getElementById("studentEmail");
  const sPhone = document.getElementById("studentPhone");
  const sSkills = document.getElementById("studentSkills");

  if (sName) sName.textContent = student.name;
  if (sRoll) sRoll.textContent = student.rollNo;
  if (sBranch) sBranch.textContent = `B.Tech - ${student.branch}`;
  if (sCgpa) sCgpa.textContent = `${student.cgpa} / 10`;
  if (sEmail) sEmail.textContent = student.email;
  if (sPhone) sPhone.textContent = student.phone || "+91 98765 43210";
  if (sSkills) sSkills.textContent = student.skills || "Java, Python, Web Dev";

  if (sStatusBadge) {
    if (student.status === "Placed") {
      sStatusBadge.className = "badge badge-success";
      sStatusBadge.textContent = `Placed at ${student.placedCompany} (${student.package})`;
    } else {
      sStatusBadge.className = "badge badge-primary";
      sStatusBadge.textContent = "Eligible for All Tiers";
    }
  }

  renderStudentApplications(student.rollNo);
  renderRecommendedDrives(student);
  setupProfileModal(student);
}

function renderStudentApplications(rollNo) {
  const applications = getStore("pms_applications");
  const userApps = applications.filter(a => a.rollNo === rollNo);

  const countApplied = document.getElementById("statUserApplied");
  const countShortlisted = document.getElementById("statUserShortlisted");
  const countOffers = document.getElementById("statUserOffers");

  if (countApplied) countApplied.textContent = userApps.length;
  if (countShortlisted) {
    const shortlistedCount = userApps.filter(a => ["Shortlisted", "Interview Scheduled"].includes(a.status)).length;
    countShortlisted.textContent = shortlistedCount;
  }
  if (countOffers) {
    const offerCount = userApps.filter(a => a.status === "Selected" || a.status === "Offer Received").length;
    countOffers.textContent = offerCount;
  }

  const tableBody = document.getElementById("studentAppsTableBody");
  if (!tableBody) return;

  if (userApps.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding: 25px; color: var(--text-muted);">
          No placement applications submitted yet. Browse active companies to apply!
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = userApps.map(app => {
    let badgeClass = "badge-secondary";
    if (app.status === "Selected" || app.status === "Offer Received") badgeClass = "badge-success";
    else if (app.status === "Shortlisted") badgeClass = "badge-primary";
    else if (app.status === "Interview Scheduled") badgeClass = "badge-purple";
    else if (app.status === "Rejected") badgeClass = "badge-danger";
    else if (app.status === "Under Review") badgeClass = "badge-warning";

    return `
      <tr>
        <td><strong>${app.appId}</strong></td>
        <td>
          <div style="font-weight: 600;">${app.companyName}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${app.role}</div>
        </td>
        <td>${app.appliedDate}</td>
        <td><span class="badge ${badgeClass}">${app.status}</span></td>
        <td><small style="color:var(--text-secondary);">${app.statusNote || "Under review"}</small></td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="viewAppModal('${app.appId}')">Details</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderRecommendedDrives(student) {
  const container = document.getElementById("recommendedDrivesList");
  if (!container) return;

  const drives = getStore("pms_drives");
  const applications = getStore("pms_applications");
  const appliedCompanyIds = applications.filter(a => a.rollNo === student.rollNo).map(a => a.companyId);

  const eligibleDrives = drives.filter(d => d.status === "Active" && student.cgpa >= d.minCgpa);

  if (eligibleDrives.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);">No new eligible active drives at the moment.</p>`;
    return;
  }

  container.innerHTML = eligibleDrives.map(drv => {
    const isApplied = appliedCompanyIds.includes(drv.companyId);
    return `
      <div class="card" style="padding: 14px; margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
        <div>
          <h4 style="margin:0 0 2px 0;">${drv.companyName}</h4>
          <span style="font-size: 0.82rem; color: var(--text-secondary);">${drv.role} &bull; Package: <strong style="color:var(--success);">${drv.package}</strong></span>
        </div>
        <div>
          ${isApplied 
            ? `<span class="badge badge-success">Already Applied</span>`
            : `<a href="application.html?companyId=${drv.companyId}" class="btn btn-primary btn-sm">Apply</a>`
          }
        </div>
      </div>
    `;
  }).join("");
}

function setupProfileModal(student) {
  const editBtn = document.getElementById("btnEditProfile");
  const modal = document.getElementById("editProfileModal");
  const closeBtn = document.getElementById("closeEditProfileModal");
  const form = document.getElementById("editProfileForm");

  if (!editBtn || !modal) return;

  editBtn.onclick = () => {
    const elPhone = document.getElementById("editPhone");
    const elSkills = document.getElementById("editSkills");
    const elEmail = document.getElementById("editEmail");
    if (elPhone) elPhone.value = student.phone || "";
    if (elSkills) elSkills.value = student.skills || "";
    if (elEmail) elEmail.value = student.email || "";
    modal.classList.add("active");
  };

  if (closeBtn) closeBtn.onclick = () => modal.classList.remove("active");

  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      student.phone = (document.getElementById("editPhone")?.value || "").trim();
      student.skills = (document.getElementById("editSkills")?.value || "").trim();
      student.email = (document.getElementById("editEmail")?.value || "").trim();

      const students = getStore("pms_students");
      const idx = students.findIndex(s => s.rollNo === student.rollNo);
      if (idx !== -1) {
        students[idx] = student;
        setStore("pms_students", students);
      }

      modal.classList.remove("active");
      showToast("Profile details updated instantly!", "success");

      // Update in-place without page reload (0ms lag!)
      const sEmail = document.getElementById("studentEmail");
      const sPhone = document.getElementById("studentPhone");
      const sSkills = document.getElementById("studentSkills");
      if (sEmail) sEmail.textContent = student.email;
      if (sPhone) sPhone.textContent = student.phone;
      if (sSkills) sSkills.textContent = student.skills;
    };
  }
}

// Global modal viewer for application
window.viewAppModal = function(appId) {
  const apps = getStore("pms_applications");
  const app = apps.find(a => a.appId === appId);
  if (!app) return;

  let modal = document.getElementById("appDetailModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "appDetailModal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Application Record: ${app.appId}</h3>
        <button class="modal-close-btn" onclick="document.getElementById('appDetailModal').classList.remove('active')">&times;</button>
      </div>
      <div class="modal-body">
        <div style="margin-bottom: 14px;">
          <h4 style="margin:0 0 3px 0;">${app.companyName}</h4>
          <p style="margin:0; color:var(--text-secondary); font-size:0.9rem;">${app.role}</p>
        </div>
        <table class="custom-table" style="font-size:0.88rem;">
          <tr><th>Applicant:</th><td>${app.studentName} (${app.rollNo})</td></tr>
          <tr><th>Submitted Date:</th><td>${app.appliedDate}</td></tr>
          <tr><th>Current Status:</th><td><span class="badge badge-primary">${app.status}</span></td></tr>
          <tr><th>Remarks & Schedule:</th><td>${app.statusNote || "Application logged in recruitment pipeline."}</td></tr>
        </table>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="document.getElementById('appDetailModal').classList.remove('active')">Close</button>
      </div>
    </div>
  `;
  modal.classList.add("active");
};

// ============================================================================
// 9. COMPANIES PAGE LOGIC (FAST REAL-TIME FILTERING)
// ============================================================================

function initCompaniesPage() {
  const companies = getStore("pms_companies");
  const container = document.getElementById("companiesGrid");
  const searchInput = document.getElementById("companySearch");
  const industryFilter = document.getElementById("filterIndustry");
  const packageFilter = document.getElementById("filterPackage");
  const counter = document.getElementById("companyCountBadge");

  function render(filtered) {
    if (!container) return;

    if (counter) counter.textContent = `Showing ${filtered.length} Companies`;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 35px; background: #fff; border-radius: 8px; border: 1px dashed var(--border-color);">
          <h4 style="color: var(--text-secondary);">No recruiting companies found</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Try adjusting your search criteria or reset filters.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(comp => `
      <div class="company-card">
        <div class="company-top">
          <div class="company-logo" style="background:${comp.logoBg}; color:#ffffff;">
            ${comp.logoLetter}
          </div>
          <div class="company-title">
            <h3>${comp.name}</h3>
            <span class="company-category">${comp.category}</span>
          </div>
        </div>
        
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.4;">
          ${comp.description}
        </p>

        <ul class="company-details-list">
          <li><span>Role:</span> <strong>${comp.role}</strong></li>
          <li><span>Package (CTC):</span> <strong class="package-highlight">${comp.package}</strong></li>
          <li><span>Min. CGPA:</span> <strong>${comp.minCgpa}</strong></li>
          <li><span>Eligible Branches:</span> <strong>${comp.branches.join(", ")}</strong></li>
          <li><span>Location:</span> <strong>${comp.location}</strong></li>
          <li><span>Deadline:</span> <strong>${comp.deadline}</strong></li>
        </ul>

        <div style="display: flex; gap: 8px; margin-top: 8px;">
          <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="viewCompanyDetails('${comp.id}')">Details</button>
          <a href="application.html?companyId=${comp.id}" class="btn btn-primary btn-sm" style="flex:1;">Apply</a>
        </div>
      </div>
    `).join("");
  }

  function filterCompanies() {
    const q = (searchInput?.value || "").toLowerCase().trim();
    const ind = industryFilter?.value || "ALL";
    const pkg = packageFilter?.value || "ALL";

    const filtered = companies.filter(c => {
      const matchQuery = !q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q) || c.branches.some(b => b.toLowerCase().includes(q));
      const matchInd = ind === "ALL" || c.industry === ind;
      let matchPkg = true;
      if (pkg === "DREAM") matchPkg = c.packageNum >= 15;
      else if (pkg === "TIER1") matchPkg = c.packageNum >= 8 && c.packageNum < 15;
      else if (pkg === "STANDARD") matchPkg = c.packageNum < 8;

      return matchQuery && matchInd && matchPkg;
    });

    render(filtered);
  }

  // Instant filtering on every keystroke
  if (searchInput) searchInput.oninput = filterCompanies;
  if (industryFilter) industryFilter.onchange = filterCompanies;
  if (packageFilter) packageFilter.onchange = filterCompanies;

  render(companies);
}

// Global modal viewer for company
window.viewCompanyDetails = function(companyId) {
  const companies = getStore("pms_companies");
  const comp = companies.find(c => c.id === companyId);
  if (!comp) return;

  let modal = document.getElementById("companyModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "companyModal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <div style="display:flex; align-items:center; gap: 12px;">
          <div style="width: 38px; height: 38px; background:${comp.logoBg}; color:#fff; border-radius: 6px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:1.15rem;">
            ${comp.logoLetter}
          </div>
          <div>
            <h3 style="margin:0;">${comp.name}</h3>
            <span style="font-size:0.8rem; color:var(--text-muted);">${comp.tier} &bull; ${comp.category}</span>
          </div>
        </div>
        <button class="modal-close-btn" onclick="document.getElementById('companyModal').classList.remove('active')">&times;</button>
      </div>
      <div class="modal-body">
        <div style="margin-bottom: 14px;">
          <h4 style="margin:0 0 4px 0;">Job Profile & Compensation</h4>
          <p style="margin:0; font-size: 0.88rem;">${comp.description}</p>
        </div>
        <table class="custom-table" style="font-size:0.88rem; margin-bottom: 16px;">
          <tr><th>Designation:</th><td><strong>${comp.role}</strong></td></tr>
          <tr><th>Package (CTC):</th><td><strong style="color:var(--success); font-size:1.05rem;">${comp.package}</strong></td></tr>
          <tr><th>Min CGPA Required:</th><td>${comp.minCgpa} (No active backlogs)</td></tr>
          <tr><th>Eligible Degrees:</th><td>${comp.branches.join(", ")}</td></tr>
          <tr><th>Open Positions:</th><td>${comp.vacancies} vacancies</td></tr>
          <tr><th>Office Location:</th><td>${comp.location} (${comp.workMode})</td></tr>
          <tr><th>Application Deadline:</th><td>${comp.deadline}</td></tr>
        </table>

        <h4 style="margin: 0 0 6px 0;">Selection Rounds</h4>
        <ol style="margin-left: 20px; font-size: 0.86rem; color: var(--text-secondary); line-height: 1.6;">
          ${comp.rounds.map(r => `<li>${r}</li>`).join("")}
        </ol>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="document.getElementById('companyModal').classList.remove('active')">Close</button>
        <a href="application.html?companyId=${comp.id}" class="btn btn-primary" onclick="document.getElementById('companyModal').classList.remove('active')">Proceed to Apply</a>
      </div>
    </div>
  `;
  modal.classList.add("active");
};

// ============================================================================
// 10. PLACEMENTS / RECRUITMENT DRIVES LOGIC
// ============================================================================

function initPlacementsPage() {
  const drives = getStore("pms_drives");
  const container = document.getElementById("drivesListContainer");
  const statusFilter = document.getElementById("filterDriveStatus");
  const branchFilter = document.getElementById("filterDriveBranch");
  const searchInput = document.getElementById("driveSearchInput");

  function render(filtered) {
    if (!container) return;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 35px; background:#fff; border-radius:8px; border:1px dashed var(--border-color);">
          <h4>No placement drives match the chosen criteria</h4>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(drv => `
      <div class="card" style="margin-bottom: 18px; border-left: 5px solid ${drv.status === 'Active' ? 'var(--success)' : 'var(--accent)'};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <h3 style="margin:0;">${drv.companyName}</h3>
              <span class="badge ${drv.status === 'Active' ? 'badge-success' : 'badge-warning'}">${drv.status} Drive</span>
            </div>
            <p style="margin:4px 0 0 0; color:var(--text-secondary); font-size:0.9rem;">
              Role: <strong>${drv.role}</strong> &bull; Package: <strong style="color:var(--success);">${drv.package}</strong>
            </p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.8rem; color:var(--text-muted);">Deadline</div>
            <strong style="color:var(--danger); font-size:0.92rem;">${drv.deadline}</strong>
          </div>
        </div>

        <div style="background:var(--bg-main); padding:12px; border-radius:var(--radius-sm); margin-bottom:14px;">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap:10px; font-size:0.84rem;">
            <div><span style="color:var(--text-muted); display:block;">Pre-Placement Talk:</span><strong>${drv.pptDate}</strong></div>
            <div><span style="color:var(--text-muted); display:block;">Online Assessment:</span><strong>${drv.testDate}</strong></div>
            <div><span style="color:var(--text-muted); display:block;">Interviews Begin:</span><strong>${drv.interviewDate}</strong></div>
            <div><span style="color:var(--text-muted); display:block;">Cut-off CGPA:</span><strong>&ge; ${drv.minCgpa} (${drv.branches.join(", ")})</strong></div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <span style="font-size:0.84rem; color:var(--text-secondary);">
            Venue: <strong>${drv.location}</strong>
          </span>
          <a href="application.html?companyId=${drv.companyId}" class="btn btn-primary btn-sm">
            Register for Drive &rarr;
          </a>
        </div>
      </div>
    `).join("");
  }

  function applyFilters() {
    const q = (searchInput?.value || "").toLowerCase().trim();
    const st = statusFilter?.value || "ALL";
    const br = branchFilter?.value || "ALL";

    const filtered = drives.filter(d => {
      const matchQ = !q || d.companyName.toLowerCase().includes(q) || d.role.toLowerCase().includes(q);
      const matchSt = st === "ALL" || d.status === st;
      const matchBr = br === "ALL" || d.branches.includes(br);
      return matchQ && matchSt && matchBr;
    });

    render(filtered);
  }

  if (searchInput) searchInput.oninput = applyFilters;
  if (statusFilter) statusFilter.onchange = applyFilters;
  if (branchFilter) branchFilter.onchange = applyFilters;

  render(drives);

  // Fast Eligibility Checker
  const btnCheckEligibility = document.getElementById("btnCheckEligibility");
  if (btnCheckEligibility) {
    btnCheckEligibility.onclick = () => {
      const cgpa = parseFloat(document.getElementById("checkCgpa")?.value);
      const branch = document.getElementById("checkBranch")?.value;
      const resultBox = document.getElementById("eligibilityResultBox");
      if (!resultBox) return;

      if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
        showToast("Please enter a valid CGPA between 0 and 10", "error");
        return;
      }

      const qualifying = drives.filter(d => cgpa >= d.minCgpa && d.branches.includes(branch));

      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <div style="padding:12px; background:var(--primary-light); border: 1px solid var(--accent-soft); border-radius: 6px;">
          <strong style="color:var(--primary); font-size:0.92rem;">Eligibility Result:</strong>
          <p style="margin:4px 0 8px 0; font-size:0.86rem; color:var(--text-primary);">
            With <strong>${cgpa} CGPA</strong> in <strong>${branch}</strong>, you qualify for <strong>${qualifying.length} of ${drives.length}</strong> active & upcoming drives:
          </p>
          <ul style="margin-left: 20px; font-size:0.84rem; color:var(--text-secondary);">
            ${qualifying.map(q => `<li><strong>${q.companyName}</strong> (${q.role} - ${q.package})</li>`).join("")}
          </ul>
        </div>
      `;
    };
  }
}

// ============================================================================
// 11. APPLICATION FORM LOGIC
// ============================================================================

function initApplicationPage() {
  const companies = getStore("pms_companies");
  const companySelect = document.getElementById("appCompanySelect");
  const form = document.getElementById("placementApplicationForm");

  if (companySelect) {
    companySelect.innerHTML = `<option value="">-- Choose a Recruiting Company / Drive --</option>` +
      companies.map(c => `<option value="${c.id}">${c.name} - ${c.role} (${c.package})</option>`).join("");
  }

  const urlParams = new URLSearchParams(window.location.search);
  const preSelectedId = urlParams.get("companyId");
  if (preSelectedId && companySelect) {
    companySelect.value = preSelectedId;
    updateSelectedCompanyDetails(preSelectedId);
  }

  if (companySelect) {
    companySelect.onchange = (e) => updateSelectedCompanyDetails(e.target.value);
  }

  const user = getCurrentUser();
  if (user && user.role === "student") {
    const students = getStore("pms_students");
    const st = students.find(s => s.rollNo === user.rollNo);
    if (st) {
      const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
      setVal("appFullName", st.name);
      setVal("appRollNo", st.rollNo);
      setVal("appEmail", st.email);
      setVal("appPhone", st.phone || "9876543210");
      setVal("appBranch", st.branch);
      setVal("appCgpa", st.cgpa);
      setVal("appTenth", st.tenthPercent);
      setVal("appTwelfth", st.twelfthPercent);
      setVal("appSkills", st.skills || "");
    }
  }

  function updateSelectedCompanyDetails(companyId) {
    const card = document.getElementById("selectedCompanySummary");
    if (!card) return;

    const comp = companies.find(c => c.id === companyId);
    if (!comp) {
      card.style.display = "none";
      return;
    }

    card.style.display = "block";
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h4 style="margin:0;">${comp.name}</h4>
          <span style="font-size:0.84rem; color:var(--text-secondary);">${comp.role} &bull; Package: <strong style="color:var(--success);">${comp.package}</strong></span>
        </div>
        <div>
          <span class="badge badge-primary">Min CGPA: ${comp.minCgpa}</span>
        </div>
      </div>
    `;
  }

  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();

      const companyId = companySelect?.value;
      const fullName = (document.getElementById("appFullName")?.value || "").trim();
      const rollNo = (document.getElementById("appRollNo")?.value || "").trim();
      const email = (document.getElementById("appEmail")?.value || "").trim();
      const phone = (document.getElementById("appPhone")?.value || "").trim();
      const branch = document.getElementById("appBranch")?.value;
      const cgpa = parseFloat(document.getElementById("appCgpa")?.value);
      const tenth = parseFloat(document.getElementById("appTenth")?.value);
      const twelfth = parseFloat(document.getElementById("appTwelfth")?.value);
      const agree = document.getElementById("appAgreement")?.checked;

      let hasError = false;
      function check(el, cond) {
        if (!cond) { el?.classList.add("is-invalid"); hasError = true; }
        else { el?.classList.remove("is-invalid"); }
      }

      check(companySelect, !!companyId);
      check(document.getElementById("appFullName"), fullName.length >= 2);
      check(document.getElementById("appRollNo"), rollNo.length >= 3);
      check(document.getElementById("appEmail"), email.includes("@"));
      check(document.getElementById("appPhone"), phone.length >= 8);
      check(document.getElementById("appBranch"), !!branch);
      check(document.getElementById("appCgpa"), !isNaN(cgpa) && cgpa >= 0 && cgpa <= 10);
      check(document.getElementById("appTenth"), !isNaN(tenth) && tenth >= 40 && tenth <= 100);
      check(document.getElementById("appTwelfth"), !isNaN(twelfth) && twelfth >= 40 && twelfth <= 100);

      if (!agree) {
        showToast("Please acknowledge and accept the declaration checkbox.", "warning");
        return;
      }
      if (hasError) {
        showToast("Please correct highlighted fields before submitting.", "error");
        return;
      }

      const comp = companies.find(c => c.id === companyId);
      if (comp && cgpa < comp.minCgpa) {
        showToast(`Eligibility criteria not met: ${comp.name} requires CGPA >= ${comp.minCgpa}. (Your CGPA: ${cgpa})`, "error");
        return;
      }

      const appId = `APP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newApp = {
        appId: appId,
        rollNo: rollNo,
        studentName: fullName,
        companyId: comp.id,
        companyName: comp.name,
        role: comp.role,
        appliedDate: new Date().toISOString().split("T")[0],
        status: "Under Review",
        statusNote: "Application submitted successfully. Document verification in progress."
      };

      const applications = getStore("pms_applications");
      const existing = applications.find(a => a.rollNo === rollNo && a.companyId === comp.id);
      if (existing) {
        showToast(`You have already submitted an application for ${comp.name} (${existing.appId})`, "warning");
        return;
      }

      applications.unshift(newApp);
      setStore("pms_applications", applications);

      showApplicationSuccessModal(newApp);
    };
  }
}

function showApplicationSuccessModal(app) {
  let modal = document.getElementById("successModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "successModal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content" style="text-align: center; padding: 26px;">
      <div style="width: 56px; height: 56px; background: var(--success-light); color: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 14px auto;">
        ✓
      </div>
      <h3 style="margin-bottom: 6px;">Application Submitted Successfully!</h3>
      <p style="color: var(--text-secondary); margin-bottom: 18px; font-size: 0.92rem;">
        Your application for <strong>${app.companyName}</strong> (${app.role}) is recorded.
      </p>
      
      <div style="background: var(--bg-main); border: 1px dashed var(--accent); padding: 12px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-size: 0.82rem; color: var(--text-muted); display: block;">Application Reference Number</span>
        <strong style="font-size: 1.2rem; color: var(--accent);">${app.appId}</strong>
      </div>

      <div style="display: flex; gap: 10px; justify-content: center;">
        <button class="btn btn-primary" onclick="document.getElementById('successModal').classList.remove('active'); turboNavigate('student-dashboard.html');">Go to Dashboard</button>
        <button class="btn btn-secondary" onclick="document.getElementById('successModal').classList.remove('active'); turboNavigate('placements.html');">Explore More Drives</button>
      </div>
    </div>
  `;

  modal.classList.add("active");
}

// ============================================================================
// 12. ADMIN DASHBOARD LOGIC
// ============================================================================

function initAdminDashboardPage() {
  let user = getCurrentUser();
  if (!user || user.role !== "admin") {
    user = {
      role: "admin",
      name: "Dr. K. Sharma (TPO)",
      email: "admin@college.edu"
    };
    setCurrentUser(user);
  }

  const students = getStore("pms_students");
  const companies = getStore("pms_companies");
  const drives = getStore("pms_drives");

  const totalStudents = students.length;
  const placedStudents = students.filter(s => s.status === "Placed").length;
  const placementRate = Math.round((placedStudents / totalStudents) * 100);

  const elTotal = document.getElementById("statAdminTotalStudents");
  const elPlaced = document.getElementById("statAdminPlaced");
  const elComp = document.getElementById("statAdminCompanies");
  const elDrives = document.getElementById("statAdminActiveDrives");

  if (elTotal) elTotal.textContent = totalStudents;
  if (elPlaced) elPlaced.textContent = `${placedStudents} (${placementRate}%)`;
  if (elComp) elComp.textContent = companies.length;
  if (elDrives) elDrives.textContent = drives.filter(d => d.status === "Active").length;

  renderAdminApplicationsTable();
  setupScheduleDriveModal();
}

function renderAdminApplicationsTable() {
  const tableBody = document.getElementById("adminAppsTableBody");
  if (!tableBody) return;

  const applications = getStore("pms_applications");

  if (applications.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:20px;">No student applications found.</td></tr>`;
    return;
  }

  tableBody.innerHTML = applications.slice(0, 10).map(app => `
    <tr>
      <td><strong>${app.appId}</strong></td>
      <td>
        <div style="font-weight:600;">${app.studentName}</div>
        <small style="color:var(--text-muted);">${app.rollNo}</small>
      </td>
      <td>
        <div>${app.companyName}</div>
        <small style="color:var(--text-secondary);">${app.role}</small>
      </td>
      <td>${app.appliedDate}</td>
      <td>
        <select class="filter-select" style="padding:4px 8px; font-size:0.82rem;" onchange="updateApplicationStatus('${app.appId}', this.value)">
          <option value="Under Review" ${app.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
          <option value="Shortlisted" ${app.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
          <option value="Interview Scheduled" ${app.status === 'Interview Scheduled' ? 'selected' : ''}>Interview Scheduled</option>
          <option value="Selected" ${app.status === 'Selected' ? 'selected' : ''}>Selected / Offer</option>
          <option value="Rejected" ${app.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
        </select>
      </td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="viewAppModal('${app.appId}')">View</button>
      </td>
    </tr>
  `).join("");
}

window.updateApplicationStatus = function(appId, newStatus) {
  const applications = getStore("pms_applications");
  const app = applications.find(a => a.appId === appId);
  if (app) {
    app.status = newStatus;
    app.statusNote = `Status updated to ${newStatus} by TPO cell.`;
    setStore("pms_applications", applications);
    showToast(`Application ${appId} status updated to: ${newStatus}`, "success");
  }
};

function setupScheduleDriveModal() {
  const btn = document.getElementById("btnScheduleDrive");
  const modal = document.getElementById("scheduleDriveModal");
  const closeBtn = document.getElementById("closeScheduleModal");
  const form = document.getElementById("scheduleDriveForm");

  if (!btn || !modal) return;

  btn.onclick = () => modal.classList.add("active");
  if (closeBtn) closeBtn.onclick = () => modal.classList.remove("active");

  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const compName = (document.getElementById("schedCompanyName")?.value || "").trim();
      const role = (document.getElementById("schedRole")?.value || "").trim();
      const pkg = (document.getElementById("schedPackage")?.value || "").trim();
      const minCgpa = parseFloat(document.getElementById("schedMinCgpa")?.value);
      const testDate = document.getElementById("schedTestDate")?.value;
      const deadline = document.getElementById("schedDeadline")?.value;

      if (!compName || !role || !pkg || isNaN(minCgpa)) {
        showToast("Please fill in all drive details.", "error");
        return;
      }

      const drives = getStore("pms_drives");
      const newDrive = {
        id: `DRV-${Math.floor(200 + Math.random() * 800)}`,
        companyId: `COMP-${Math.floor(100 + Math.random() * 900)}`,
        companyName: compName,
        role: role,
        package: pkg,
        status: "Active",
        pptDate: testDate,
        testDate: testDate,
        interviewDate: testDate,
        deadline: deadline,
        branches: ["CSE", "IT", "ECE"],
        minCgpa: minCgpa,
        location: "Campus T&P Complex"
      };

      drives.unshift(newDrive);
      setStore("pms_drives", drives);

      modal.classList.remove("active");
      showToast("New recruitment drive published instantly!", "success");

      // Update counters in-memory without reload
      const elDrives = document.getElementById("statAdminActiveDrives");
      if (elDrives) elDrives.textContent = drives.filter(d => d.status === "Active").length;
      form.reset();
    };
  }
}

// ============================================================================
// 13. STUDENTS MANAGEMENT LOGIC (Admin)
// ============================================================================

function initStudentsPage() {
  const students = getStore("pms_students");
  const tableBody = document.getElementById("studentsTableBody");
  const searchInput = document.getElementById("studentSearchInput");
  const branchFilter = document.getElementById("filterStudentBranch");
  const statusFilter = document.getElementById("filterStudentStatus");
  const countBadge = document.getElementById("studentTotalCountBadge");

  function render(filtered) {
    if (!tableBody) return;

    if (countBadge) countBadge.textContent = `${filtered.length} Students Listed`;

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 22px;">No students match criteria.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(st => {
      let statusClass = "badge-secondary";
      if (st.status === "Placed") statusClass = "badge-success";
      else if (st.status === "In-Process") statusClass = "badge-warning";
      else if (st.status === "Eligible") statusClass = "badge-primary";

      return `
        <tr>
          <td><strong>${st.rollNo}</strong></td>
          <td>
            <div style="font-weight: 600;">${st.name}</div>
            <small style="color:var(--text-muted);">${st.email}</small>
          </td>
          <td>${st.branch}</td>
          <td><strong>${st.cgpa}</strong></td>
          <td><span class="badge ${statusClass}">${st.status}</span></td>
          <td>
            ${st.status === "Placed" ? `<strong>${st.placedCompany}</strong><div style="font-size:0.75rem; color:var(--success);">${st.package}</div>` : `<span style="color:var(--text-muted);">-</span>`}
          </td>
          <td>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-secondary btn-sm" onclick="viewStudentDossier('${st.rollNo}')">Dossier</button>
              <button class="btn btn-danger btn-sm" onclick="deleteStudent('${st.rollNo}')">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function applyStudentFilters() {
    const q = (searchInput?.value || "").toLowerCase().trim();
    const br = branchFilter?.value || "ALL";
    const st = statusFilter?.value || "ALL";

    const currentStudents = getStore("pms_students");
    const filtered = currentStudents.filter(s => {
      const matchQ = !q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      const matchBr = br === "ALL" || s.branch === br;
      const matchSt = st === "ALL" || s.status === st;
      return matchQ && matchBr && matchSt;
    });

    render(filtered);
  }

  if (searchInput) searchInput.oninput = applyStudentFilters;
  if (branchFilter) branchFilter.onchange = applyStudentFilters;
  if (statusFilter) statusFilter.onchange = applyStudentFilters;

  render(students);

  // Setup Add Student
  const btn = document.getElementById("btnAddStudent");
  const modal = document.getElementById("addStudentModal");
  const closeBtn = document.getElementById("closeAddStudentModal");
  const form = document.getElementById("addStudentForm");

  if (btn && modal) {
    btn.onclick = () => modal.classList.add("active");
    if (closeBtn) closeBtn.onclick = () => modal.classList.remove("active");

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const roll = (document.getElementById("newRollNo")?.value || "").trim().toUpperCase();
        const name = (document.getElementById("newName")?.value || "").trim();
        const branch = document.getElementById("newBranch")?.value;
        const cgpa = parseFloat(document.getElementById("newCgpa")?.value);
        const email = (document.getElementById("newEmail")?.value || "").trim();
        const phone = (document.getElementById("newPhone")?.value || "").trim();

        if (!roll || !name || isNaN(cgpa)) {
          showToast("Please fill in valid student information.", "error");
          return;
        }

        const currentStudents = getStore("pms_students");
        if (currentStudents.find(s => s.rollNo.toUpperCase() === roll)) {
          showToast(`Student with Roll No ${roll} already exists.`, "error");
          return;
        }

        const newStudent = {
          rollNo: roll,
          name: name,
          branch: branch,
          cgpa: cgpa,
          tenthPercent: 88.0,
          twelfthPercent: 87.0,
          email: email || `${roll.toLowerCase()}@college.edu`,
          phone: phone || "9876543210",
          backlogs: 0,
          skills: "C++, Java, SQL",
          status: "Eligible",
          placedCompany: "-",
          package: "-"
        };

        currentStudents.unshift(newStudent);
        setStore("pms_students", currentStudents);
        modal.classList.remove("active");
        showToast(`Student ${name} added!`, "success");
        form.reset();

        // Re-render in-memory instantly (0ms lag!)
        applyStudentFilters();
      };
    }
  }
}

window.deleteStudent = function(rollNo) {
  if (!confirm(`Are you sure you want to remove student ${rollNo}?`)) return;

  let students = getStore("pms_students");
  students = students.filter(s => s.rollNo !== rollNo);
  setStore("pms_students", students);
  showToast(`Student ${rollNo} removed.`, "info");

  // Re-render table in-place instantly (0ms lag!)
  initStudentsPage();
};

window.viewStudentDossier = function(rollNo) {
  const students = getStore("pms_students");
  const st = students.find(s => s.rollNo === rollNo);
  if (!st) return;

  let modal = document.getElementById("studentDossierModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "studentDossierModal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>Student Dossier: ${st.name}</h3>
        <button class="modal-close-btn" onclick="document.getElementById('studentDossierModal').classList.remove('active')">&times;</button>
      </div>
      <div class="modal-body">
        <table class="custom-table" style="font-size:0.88rem;">
          <tr><th>Roll Number:</th><td><strong>${st.rollNo}</strong></td></tr>
          <tr><th>Department:</th><td>${st.branch}</td></tr>
          <tr><th>Current CGPA:</th><td><strong>${st.cgpa} / 10</strong></td></tr>
          <tr><th>10th / 12th Marks:</th><td>${st.tenthPercent}% / ${st.twelfthPercent}%</td></tr>
          <tr><th>Active Backlogs:</th><td>${st.backlogs || 0}</td></tr>
          <tr><th>Email Address:</th><td>${st.email}</td></tr>
          <tr><th>Contact Number:</th><td>${st.phone || "-"}</td></tr>
          <tr><th>Technical Skills:</th><td>${st.skills || "Not specified"}</td></tr>
          <tr><th>Placement Status:</th><td><span class="badge badge-primary">${st.status}</span></td></tr>
          ${st.status === 'Placed' ? `<tr><th>Offer Details:</th><td><strong>${st.placedCompany}</strong> (${st.package})</td></tr>` : ''}
        </table>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="document.getElementById('studentDossierModal').classList.remove('active')">Close</button>
      </div>
    </div>
  `;
  modal.classList.add("active");
};

// ============================================================================
// 14. RESULTS PAGE LOGIC
// ============================================================================

function initResultsPage() {
  const results = getStore("pms_results");
  const tableBody = document.getElementById("resultsTableBody");
  const searchInput = document.getElementById("resultSearchInput");
  const yearFilter = document.getElementById("filterResultYear");
  const deptFilter = document.getElementById("filterResultDept");
  const printBtn = document.getElementById("btnPrintResults");

  const highestOffer = results.reduce((max, r) => r.packageNum > max.packageNum ? r : max, results[0]);
  if (highestOffer && document.getElementById("highestOfferTitle")) {
    document.getElementById("highestOfferTitle").textContent = `${highestOffer.package} (${highestOffer.company})`;
    document.getElementById("highestOfferStudent").textContent = `${highestOffer.name} - ${highestOffer.branch}`;
  }

  function render(filtered) {
    if (!tableBody) return;

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 22px;">No placement records found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(r => `
      <tr>
        <td><strong>${r.rollNo}</strong></td>
        <td>
          <div style="font-weight: 600;">${r.name}</div>
        </td>
        <td>${r.branch}</td>
        <td><strong>${r.company}</strong></td>
        <td>${r.role}</td>
        <td><strong style="color:var(--success);">${r.package}</strong></td>
        <td><span class="badge ${r.tier === 'Super Dream' ? 'badge-purple' : 'badge-primary'}">${r.tier}</span></td>
      </tr>
    `).join("");
  }

  function applyResultFilters() {
    const q = (searchInput?.value || "").toLowerCase().trim();
    const yr = yearFilter?.value || "ALL";
    const dp = deptFilter?.value || "ALL";

    const filtered = results.filter(r => {
      const matchQ = !q || r.name.toLowerCase().includes(q) || r.company.toLowerCase().includes(q) || r.rollNo.toLowerCase().includes(q);
      const matchYr = yr === "ALL" || r.year === yr;
      const matchDp = dp === "ALL" || r.branch.toLowerCase().includes(dp.toLowerCase());
      return matchQ && matchYr && matchDp;
    });

    render(filtered);
  }

  if (searchInput) searchInput.oninput = applyResultFilters;
  if (yearFilter) yearFilter.onchange = applyResultFilters;
  if (deptFilter) deptFilter.onchange = applyResultFilters;

  if (printBtn) {
    printBtn.onclick = () => window.print();
  }

  render(results);
}

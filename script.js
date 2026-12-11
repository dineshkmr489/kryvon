/* ==========================================================================
   KRYVON — Small-Scale Manufacturing Client Showcase & Interactive Controls
   Tip: Edit the CLIENTS array below to swap in your real client names anytime.
   ========================================================================== */

const CLIENTS = [
  {
    id: "apex-precision",
    initials: "AP",
    name: "Apex Precision Components",
    sector: "CNC Machining & Turned Parts",
    location: "Industrial Estate · 65 Staff",
    categories: ["software", "it", "hr"],
    services: [
      { type: "software", label: "Job-Order ERP" },
      { type: "it", label: "Shop-Floor LAN" },
      { type: "hr", label: "Shift Payroll" }
    ],
    summary: "Replaced paper job cards and manual attendance registers with a unified CNC job-tracking dashboard and biometric payroll.",
    result: "Cut monthly payroll processing from 4 days to 2 hours and reduced job-card errors by 82%.",
    challenge: "Supervisors tracked 120+ daily CNC batches in notebooks, causing dispatch delays and overtime calculation disputes at month-end.",
    solution: "Kryvon deployed a lightweight browser-based Job-Order tracker, wired ruggedized shop-floor terminals, and integrated biometric attendance directly with payroll.",
    deliverables: [
      "Custom CNC Batch & Dispatch Tracking Web App",
      "18-Point Structured LAN & Biometric Terminal Setup",
      "Automated 3-Shift Attendance & Statutory Payroll Support"
    ]
  },
  {
    id: "balaji-packs",
    initials: "SB",
    name: "Shree Balaji Corrugated Packs",
    sector: "Corrugated Boxes & Packaging",
    location: "MSME Cluster · 48 Staff",
    categories: ["software", "it"],
    services: [
      { type: "software", label: "Inventory & GST Billing" },
      { type: "it", label: "Workstation AMC" }
    ],
    summary: "Automated kraft-paper reel inventory, box-size costing calculator, and Tally-synced dispatch billing across two sheds.",
    result: "38% faster customer quote turnaround and zero billing downtime during peak season.",
    challenge: "Manual Excel box-costing formulas frequently broke, and aging office PCs crashed during month-end GST invoicing.",
    solution: "Built a 1-click box costing & inventory tool synced with Tally, upgraded 12 workstations with automated cloud backups, and put the plant on a quarterly AMC.",
    deliverables: [
      "Reel Inventory & Custom Box Costing Software",
      "12 Workstations Upgraded + Automated Daily Backups",
      "Annual IT Maintenance Contract (4-Hour SLA)"
    ]
  },
  {
    id: "vanguard-polyplast",
    initials: "VP",
    name: "Vanguard PolyPlast Units",
    sector: "Injection Molding & Plastics",
    location: "MIDC Zone · 80 Staff",
    categories: ["it", "hr"],
    services: [
      { type: "it", label: "CCTV & Biometrics" },
      { type: "hr", label: "Operator Staffing" }
    ],
    summary: "Standardized 24/7 three-shift machine operator staffing alongside full plant CCTV, biometric gates, and server setup.",
    result: "Reduced shift-handover absenteeism by 34% and achieved 100% PF/ESIC audit readiness.",
    challenge: "High operator turnover on night shifts stalled molding presses, while fragmented security cameras left raw-material stores unmonitored.",
    solution: "Kryvon took over skilled/semi-skilled operator sourcing and statutory compliance, and installed a 24-camera IP CCTV + dual-biometric attendance network.",
    deliverables: [
      "24/7 Shift Operator Sourcing & Onboarding",
      "PF, ESIC & Muster-Roll Compliance Management",
      "24-Camera Plant CCTV & Centralized Storage Server"
    ]
  },
  {
    id: "deccan-auto",
    initials: "DA",
    name: "Deccan Auto Ancillaries",
    sector: "Automotive Sheet-Metal & Brackets",
    location: "Auto Cluster · 95 Staff",
    categories: ["software", "it", "hr"],
    services: [
      { type: "software", label: "Barcode Dispatch" },
      { type: "it", label: "Plant IT Infra" },
      { type: "hr", label: "QC & Welder Hiring" }
    ],
    summary: "End-to-end Tier-2 auto supplier digitization: QR/barcode crate labels, quality inspection logs, and technical hiring.",
    result: "Zero OEM barcode-rejection penalties over 14 consecutive months.",
    challenge: "OEM buyers required strict barcode traceability on every bracket lot, which manual labeling could not reliably meet.",
    solution: "Delivered a barcode-printing dispatch module with thermal printers on the packing line, backed by dedicated IT support and certified welder recruitment.",
    deliverables: [
      "Barcode Traceability & QC Lot-Approval Portal",
      "Industrial Thermal Printers & Shop-Floor Wi-Fi Mesh",
      "Technical Recruitment for MIG Welders & QC Inspectors"
    ]
  },
  {
    id: "narmada-switchgear",
    initials: "NS",
    name: "Narmada Switchgear & Panels",
    sector: "Electrical Control Panels",
    location: "Industrial Park · 52 Staff",
    categories: ["software", "it"],
    services: [
      { type: "software", label: "BOM & Project Tracker" },
      { type: "it", label: "CAD Workstations" }
    ],
    summary: "Configured high-performance AutoCAD/EPLAN workstations and a custom Bill-of-Materials (BOM) procurement tracker.",
    result: "Saved 11+ hours per week in component procurement reconciliation.",
    challenge: "Panel wiring stalled whenever a single relay or MCB went out of stock due to scattered spreadsheet BOMs.",
    solution: "Built a clean BOM-to-Purchase-Order tracker with low-stock alerts and deployed 8 tuned engineering workstations with NAS file versioning.",
    deliverables: [
      "Panel BOM & Vendor Purchase-Order Web App",
      "8 High-Speed CAD Workstations + RAID NAS Server",
      "Role-Based Drawing Access & Ransomware Protection"
    ]
  },
  {
    id: "surya-textiles",
    initials: "ST",
    name: "Surya Fine Textiles & Looms",
    sector: "Textile Weaving & Dyeing",
    location: "Textile Hub · 110 Staff",
    categories: ["hr", "software"],
    services: [
      { type: "hr", label: "Loom Workforce & Payroll" },
      { type: "software", label: "Shift Output Log" }
    ],
    summary: "Digitized piece-rate weaver wage calculations and streamlined seasonal workforce onboarding across 36 power looms.",
    result: "Eliminated wage-slip disputes and improved loom shift-output visibility by 100%.",
    challenge: "Piece-rate wages tied to meter output took a full week to calculate manually and caused frequent worker dissatisfaction.",
    solution: "Created a simple mobile-friendly shift meter-entry app linked directly to Kryvon's payroll engine so every worker gets a clear, accurate payslip.",
    deliverables: [
      "Loom Meter-Output & Piece-Rate Wage Calculator",
      "Monthly Payroll, Advance Tracking & Payslip Generation",
      "On-Site HR Coordinator Support"
    ]
  },
  {
    id: "meridian-metal",
    initials: "MM",
    name: "Meridian Metal Fabricators",
    sector: "Structural Steel & Fabrication",
    location: "Industrial Area · 42 Staff",
    categories: ["it", "hr"],
    services: [
      { type: "it", label: "Office & Yard IT Setup" },
      { type: "hr", label: "Fabricator Staffing" }
    ],
    summary: "Connected the fabrication yard office, weighbridge PC, and accounts desk with reliable networking and safety-compliant staffing.",
    result: "99.7% weighbridge & dispatch PC uptime with 14 certified fitters onboarded in 3 weeks.",
    challenge: "Dust and power fluctuations frequently knocked out the weighbridge computer, halting steel truck dispatches.",
    solution: "Installed dust-shielded industrial enclosures, online UPS backup, point-to-point yard Wi-Fi, and sourced certified structural fitters.",
    deliverables: [
      "Ruggedized Weighbridge PC & Online UPS Setup",
      "Yard-to-Office Wireless Bridge & Printer Sharing",
      "Skilled Fitter & Helper Recruitment + Safety Induction"
    ]
  },
  {
    id: "kaveri-agrotech",
    initials: "KA",
    name: "Kaveri Agro-Tech Implements",
    sector: "Agricultural Machinery Parts",
    location: "Agri-Ind Zone · 58 Staff",
    categories: ["software"],
    services: [
      { type: "software", label: "Dealer Order Portal" },
      { type: "software", label: "Spare-Parts Inventory" }
    ],
    summary: "Launched a simple dealer order portal and spare-parts stock tracker so regional distributors can place orders without phone bottlenecks.",
    result: "2.4x faster seasonal order processing with real-time dealer stock visibility.",
    challenge: "During harvest season, 60+ regional dealers called on WhatsApp/phone for spare-part availability, overwhelming the dispatch desk.",
    solution: "Kryvon built a lightweight mobile-first Dealer Order Portal tied to live finished-goods inventory.",
    deliverables: [
      "Mobile-Friendly B2B Dealer Ordering Portal",
      "Live Finished-Goods & Spare-Parts Inventory Sync",
      "Automated WhatsApp/Email Order Dispatch Alerts"
    ]
  },
  {
    id: "pristine-foods",
    initials: "PF",
    name: "Pristine Foods & Spices Unit",
    sector: "Food Processing & Packaging",
    location: "Food Park · 72 Staff",
    categories: ["software", "hr"],
    services: [
      { type: "software", label: "Batch Expiry Tracking" },
      { type: "hr", label: "Hygiene-Trained Staff" }
    ],
    summary: "Implemented batch-lot shelf-life traceability for FSSAI audits alongside managed packaging-line staffing.",
    result: "Cut batch-recall audit prep from 2 days to 15 minutes and reduced expired-stock waste by 27%.",
    challenge: "Manual batch registers made FIFO (First-In, First-Out) dispatch difficult to enforce across 40+ spice SKUs.",
    solution: "Deployed a batch-code & expiry tracking system with FIFO alerts, paired with Kryvon's vetted packaging-line workforce.",
    deliverables: [
      "FIFO Batch & Shelf-Life Traceability Software",
      "Packaging-Line Workforce Staffing & Attendance",
      "FSSAI Audit-Ready Digital Production Logs"
    ]
  },
  {
    id: "orbit-rubber",
    initials: "OR",
    name: "Orbit Rubber & Seals",
    sector: "Industrial Gaskets & Molded Rubber",
    location: "Industrial Estate · 38 Staff",
    categories: ["it"],
    services: [
      { type: "it", label: "Complete IT Refresh" },
      { type: "it", label: "Cloud Backup & Security" }
    ],
    summary: "Modernized the entire plant's IT backbone—new server, licensed software, antivirus, and automated off-site backups.",
    result: "Zero data loss and 60% faster accounting & order-entry workflows.",
    challenge: "A ransomware scare on a shared accounts PC nearly wiped out 5 years of customer die-specs and Tally ledgers.",
    solution: "Kryvon rebuilt their network with segmented VLANs, endpoint security, and automated encrypted daily cloud backups.",
    deliverables: [
      "Network Security Hardening & Endpoint Protection",
      "Automated Daily Off-Site Tally & CAD Backups",
      "Ongoing Remote + On-Site IT Helpdesk"
    ]
  },
  {
    id: "zenith-fasteners",
    initials: "ZF",
    name: "Zenith Brass & Fasteners",
    sector: "Precision Fasteners & Hardware",
    location: "Metal Cluster · 64 Staff",
    categories: ["software", "it", "hr"],
    services: [
      { type: "software", label: "Export Packing Lists" },
      { type: "it", label: "Weigh-Scale Integration" },
      { type: "hr", label: "Plant HR Support" }
    ],
    summary: "Connected digital counting scales directly to packing-list software and managed full shop-floor HR administration.",
    result: "Eliminated carton-weight discrepancies across 100% of export shipments.",
    challenge: "Manually typing carton weights into Excel packing lists caused costly customs delays on export consignments.",
    solution: "Integrated RS-232/USB weigh scales directly into Kryvon's packing-list generator and took over monthly HR & compliance operations.",
    deliverables: [
      "Direct Weigh-Scale to Packing-List Software Integration",
      "Shop-Floor Hardware Maintenance & Support",
      "Complete HR Operations, Attendance & Compliance"
    ]
  },
  {
    id: "aarav-tooling",
    initials: "AT",
    name: "Aarav CNC Tooling Works",
    sector: "Dies, Jigs & Industrial Tooling",
    location: "Tooling Zone · 34 Staff",
    categories: ["software", "it"],
    services: [
      { type: "software", label: "Tool-Room Scheduler" },
      { type: "it", label: "CAM Network & Backup" }
    ],
    summary: "Centralized CNC/VMC G-code program storage and built a visual machine-load calendar for the tool room.",
    result: "Increased VMC machine utilization by 19% and stopped lost G-code revisions.",
    challenge: "Operators carried G-code files on USB pendrives, leading to wrong revision runs and machine idle time.",
    solution: "Set up a central DNC/file server connected to the shop floor with versioned program folders and a visual job-schedule board.",
    deliverables: [
      "Centralized Versioned G-Code File Server",
      "Visual Tool-Room Machine Scheduling Board",
      "Scheduled Preventive IT Maintenance"
    ]
  }
];

/* ==========================================================================
   DOM Rendering & Interactions
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const trustGrid = document.getElementById("trustGrid");
  const clientsGrid = document.getElementById("clientsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modalBackdrop = document.getElementById("clientModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // Sticky navbar shadow
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Render trusted small-scale manufacturers strip
  if (trustGrid) {
    trustGrid.innerHTML = CLIENTS.map(
      (c) => `
        <span class="trust-pill">
          <span class="trust-pill__dot" aria-hidden="true"></span>
          <span>${c.name}</span>
          <span class="trust-pill__sector">· ${c.sector.split("&")[0].trim()}</span>
        </span>
      `
    ).join("");
  }

  // Render client cards
  function renderClients(filter = "all") {
    const filtered = CLIENTS.filter((c) => {
      if (filter === "all") return true;
      if (filter === "fullstack") return c.categories.length === 3;
      return c.categories.includes(filter);
    });

    clientsGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="client-card" data-id="${c.id}">
        <div class="client-card__top">
          <div class="client-avatar" aria-hidden="true">${c.initials}</div>
          <div class="client-card__meta">
            <h3 class="client-card__name">${c.name}</h3>
            <div class="client-card__sector">${c.sector}</div>
          </div>
          <span class="client-card__size">${c.location.split("·")[1]?.trim() || "MSME"}</span>
        </div>

        <div class="client-tags">
          ${c.services.map((s) => `<span class="tag tag--${s.type}">${s.label}</span>`).join("")}
        </div>

        <p class="client-card__summary">${c.summary}</p>

        <div class="client-card__result">${c.result}</div>

        <div class="client-card__footer">
          <span>${c.location.split("·")[0].trim()}</span>
          <button type="button" class="client-card__btn" data-open-modal="${c.id}">
            View Case Study →
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  if (clientsGrid) {
    renderClients("all");

    // Filter buttons
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderClients(btn.dataset.filter);
        if (getCookie("kryvon_cookie_consent")?.includes("f:1")) {
          setCookie("kryvon_prefs", `filter:${btn.dataset.filter}`, 90);
        }
      });
    });
  }

  // Case study modal
  function openModal(clientId) {
    const c = CLIENTS.find((item) => item.id === clientId);
    if (!c) return;

    modalContent.innerHTML = `
      <div class="client-card__top" style="margin-bottom: 14px; padding-right: 32px;">
        <div class="client-avatar">${c.initials}</div>
        <div class="client-card__meta">
          <h3 class="client-card__name" style="font-size: 1.3rem;">${c.name}</h3>
          <div class="client-card__sector">${c.sector} · ${c.location}</div>
        </div>
      </div>
      <div class="client-tags" style="margin-bottom: 14px;">
        ${c.services.map((s) => `<span class="tag tag--${s.type}">${s.label}</span>`).join("")}
      </div>
      <div class="client-card__result" style="margin-bottom: 16px;">${c.result}</div>

      <div class="modal__section">
        <h4>The Shop-Floor Challenge</h4>
        <p>${c.challenge}</p>
      </div>

      <div class="modal__section">
        <h4>How Kryvon Made Work Easy</h4>
        <p>${c.solution}</p>
      </div>

      <div class="modal__section">
        <h4>Key Deliverables</h4>
        <ul class="pillar-card__list" style="margin-top: 8px; margin-bottom: 0;">
          ${c.deliverables.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
    `;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (clientsGrid && modalBackdrop && modalClose) {
    clientsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) openModal(btn.dataset.openModal);
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
        closeModal();
      }
    });
  }

  // Contact form handling (posts to Rust backend /api/inquiries with graceful static fallback)
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const full_name = document.getElementById("fullName").value.trim();
      const company_name = document.getElementById("companyName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const sector = document.getElementById("sector").value;
      const deployment_preference = document.getElementById("deployment")?.value || "On-Premises Plant Server";
      const message = document.getElementById("message").value.trim();
      const services = Array.from(
        contactForm.querySelectorAll('input[name="services"]:checked')
      ).map((el) => el.value);

      const servicesText =
        services.length > 0 ? services.join(", ") : "Manufacturing IT & EHS Consultation";

      try {
        const res = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name,
            company_name,
            phone,
            sector,
            deployment_preference,
            services,
            message
          })
        });
        if (res.ok) {
          const data = await res.json();
          formStatus.textContent = data.message;
          formStatus.classList.add("success");
          contactForm.reset();
          return;
        }
      } catch (_) {
        // Static preview fallback when Rust backend is not running
      }

      // Also store locally so Admin Portal preview displays inquiries immediately
      try {
        const stored = JSON.parse(localStorage.getItem("kryvon_inquiries") || "[]");
        stored.unshift({
          reference_id: "KRV-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
          received_at: new Date().toISOString(),
          full_name,
          company_name,
          phone,
          sector,
          deployment_preference,
          services,
          message
        });
        localStorage.setItem("kryvon_inquiries", JSON.stringify(stored));
      } catch (_) {}

      formStatus.textContent = `Thank you, ${full_name}! Your request for ${company_name} (${servicesText} · ${deployment_preference}) has been recorded. Our Kryvon team will reach out within 1 business day.`;
      formStatus.classList.add("success");
      contactForm.reset();
    });
  }

  // ==========================================================================
  // Real Cookie Consent Management (Client Cookies + Rust Backend Sync)
  // ==========================================================================
  function setCookie(name, value, days) {
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }

  function getCookie(name) {
    const prefix = `${name}=`;
    const parts = document.cookie.split(";").map((c) => c.trim());
    const found = parts.find((c) => c.startsWith(prefix));
    return found ? decodeURIComponent(found.slice(prefix.length)) : null;
  }

  const cookieBanner = document.getElementById("cookieBanner");
  const cookieModal = document.getElementById("cookieModal");
  const cookieModalClose = document.getElementById("cookieModalClose");
  const prefFunctional = document.getElementById("prefFunctional");
  const prefAnalytics = document.getElementById("prefAnalytics");

  async function saveCookieConsent({ functional, analytics }) {
    const val = `v2026.1|e:1|a:${analytics ? 1 : 0}|f:${functional ? 1 : 0}`;
    setCookie("kryvon_cookie_consent", val, 180);
    if (analytics) {
      setCookie("kryvon_analytics", "enabled", 90);
    } else {
      setCookie("kryvon_analytics", "", -1);
    }

    // Sync with Rust backend when running
    try {
      await fetch("/api/cookie-consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ essential: true, functional, analytics })
      });
    } catch (_) {
      // Static preview mode — client cookie already stored
    }

    if (cookieBanner) cookieBanner.classList.remove("visible");
    if (cookieModal) {
      cookieModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function openCookieModal() {
    const existing = getCookie("kryvon_cookie_consent");
    if (existing && prefFunctional && prefAnalytics) {
      prefFunctional.checked = existing.includes("f:1");
      prefAnalytics.checked = existing.includes("a:1");
    }
    if (cookieModal) {
      cookieModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  if (cookieBanner && !getCookie("kryvon_cookie_consent")) {
    cookieBanner.classList.add("visible");
  }

  document.getElementById("cookieEssentialBtn")?.addEventListener("click", () => {
    saveCookieConsent({ functional: false, analytics: false });
  });

  document.getElementById("cookieAcceptAllBtn")?.addEventListener("click", () => {
    saveCookieConsent({ functional: true, analytics: true });
  });

  document.getElementById("acceptAllModalBtn")?.addEventListener("click", () => {
    saveCookieConsent({ functional: true, analytics: true });
  });

  document.getElementById("saveCookiePrefsBtn")?.addEventListener("click", () => {
    saveCookieConsent({
      functional: Boolean(prefFunctional?.checked),
      analytics: Boolean(prefAnalytics?.checked)
    });
  });

  document.getElementById("cookieCustomizeBtn")?.addEventListener("click", openCookieModal);
  document.getElementById("openCookiePrefsFooter")?.addEventListener("click", openCookieModal);
  document.getElementById("openCookiePrefsInline")?.addEventListener("click", openCookieModal);

  cookieModalClose?.addEventListener("click", () => {
    cookieModal.classList.remove("open");
    document.body.style.overflow = "";
  });

  cookieModal?.addEventListener("click", (e) => {
    if (e.target === cookieModal) {
      cookieModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ==========================================================================
  // Interactive Workflow Sample Stepper (Home & About Pages)
  // ==========================================================================
  const WORKFLOW_STAGES = [
    {
      img: "assets/workflow-audit.jpg",
      alt: "On-site factory workflow audit",
      badge: "Stage 01 · On-Site Assessment",
      title: "On-Site Plant & Operations Audit",
      summary: "Kryvon engineers inspect workstations, LAN cabling, attendance registers, safety checklists, and dispatch workflows right on your factory floor.",
      progress: "25%",
      pills: ["Shop-Floor Walkthrough", "IT & Network Health Check", "SOP & Shift Mapping"]
    },
    {
      img: "assets/pillar-software.jpg",
      alt: "Custom manufacturing software and ERP setup",
      badge: "Stage 02 · Architecture & Build",
      title: "Custom Architecture & Module Setup",
      summary: "We configure your lightweight ERP, EHS safety forms, IoT sensor endpoints, and biometric payroll workflows tailored to your exact plant SOPs.",
      progress: "50%",
      pills: ["Rust-Backed Web Modules", "On-Prem / Cloud Blueprint", "Role-Based Access Setup"]
    },
    {
      img: "assets/workflow-rollout.jpg",
      alt: "Zero-downtime shop-floor rollout and staff training",
      badge: "Stage 03 · Live Rollout & Training",
      title: "Zero-Downtime Rollout & Staff Training",
      summary: "Installed cleanly between shift changes on your on-premises server or preferred cloud, followed by 15-minute practical training for supervisors and operators.",
      progress: "75%",
      pills: ["Zero Shift Interruption", "Hands-On Floor Training", "Parallel Verification Run"]
    },
    {
      img: "assets/pillar-it.jpg",
      alt: "Ongoing AMC, IoT monitoring, and HR support",
      badge: "Stage 04 · Continuous Support",
      title: "Single-Point AMC, IoT & HR Support",
      summary: "One dedicated Kryvon support line covers preventive hardware AMC, automated encrypted backups, IoT alerts, software enhancements, and monthly HR compliance.",
      progress: "100%",
      pills: ["< 2 Hr On-Site SLA", "Encrypted Daily Backups", "Monthly HR & Payroll Support"]
    }
  ];

  document.querySelectorAll("[data-workflow-stepper]").forEach((stepper) => {
    const stepBtns = stepper.querySelectorAll(".workflow-step-btn");
    const imgEl = stepper.querySelector("[data-wf-img]");
    const badgeEl = stepper.querySelector("[data-wf-badge]");
    const titleEl = stepper.querySelector("[data-wf-title]");
    const summaryEl = stepper.querySelector("[data-wf-summary]");
    const barEl = stepper.querySelector("[data-wf-bar]");
    const pillsEl = stepper.querySelector("[data-wf-pills]");

    stepBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.step);
        const stage = WORKFLOW_STAGES[idx];
        if (!stage) return;

        stepBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        if (imgEl) {
          imgEl.classList.add("fading");
          setTimeout(() => {
            imgEl.src = stage.img;
            imgEl.alt = stage.alt;
            imgEl.classList.remove("fading");
          }, 160);
        }
        if (badgeEl) badgeEl.textContent = stage.badge;
        if (titleEl) titleEl.textContent = stage.title;
        if (summaryEl) summaryEl.textContent = stage.summary;
        if (barEl) barEl.style.width = stage.progress;
        if (pillsEl) {
          pillsEl.innerHTML = stage.pills
            .map((p) => `<span class="workflow-pill">${p}</span>`)
            .join("");
        }
      });
    });
  });

  // ==========================================================================
  // Scroll-Triggered Reveal Animations & Animated KPI Counters
  // ==========================================================================
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = parseFloat(el.dataset.counter);
    const decimals = Number(el.dataset.decimals || 0);
    if (Number.isNaN(target)) return;
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  // ==========================================================================
  // Interactive FAQ Accordion (contact.html)
  // ==========================================================================
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // ==========================================================================
  // Daily Tech & Industry Briefings (news.html + Home Latest 3 Teaser)
  // ==========================================================================
  if (typeof KRYVON_NEWS !== "undefined" && Array.isArray(KRYVON_NEWS)) {
    const newsGrid = document.getElementById("newsGrid");
    const homeNewsGrid = document.getElementById("homeNewsGrid");
    const newsSearch = document.getElementById("newsSearch");
    const newsCountBadge = document.getElementById("newsCountBadge");
    const newsPagination = document.getElementById("newsPagination");
    const newsCatBtns = document.querySelectorAll("[data-news-cat]");
    const newsModal = document.getElementById("newsModal");
    const newsModalContent = document.getElementById("newsModalContent");
    const newsModalClose = document.getElementById("newsModalClose");

    function getCatClass(cat) {
      if (cat.includes("PQC")) return "news-cat news-cat--pqc";
      if (cat.includes("EHS")) return "news-cat news-cat--ehs";
      if (cat.includes("AI")) return "news-cat news-cat--ai";
      return "news-cat";
    }

    function getArticleImage(item) {
      if (item.image) return item.image;
      if (item.custom) {
        if (item.category.includes("PQC")) return "assets/news-cyber-pqc.svg";
        if (item.category.includes("AI")) return "assets/pillar-ai.svg";
        if (item.category.includes("IoT")) return "assets/pillar-iot.jpg";
        if (item.category.includes("EHS")) return "assets/ehs-safety-onprem.jpg";
        if (item.category.includes("HR")) return "assets/pillar-hr.jpg";
        return "assets/pillar-it.jpg";
      }
      return `assets/news/${encodeURIComponent(item.id)}.svg`;
    }

    // Merge any Admin-published custom briefings at the top of the feed
    let customNews = [];
    try {
      customNews = JSON.parse(localStorage.getItem("kryvon_custom_news") || "[]");
    } catch (_) {}
    const ALL_NEWS = [...customNews, ...KRYVON_NEWS];

    function newsCardHTML(item, idx = 0) {
      const img = getArticleImage(item, idx);
      const href = `article.html?id=${encodeURIComponent(item.id)}`;
      return `
        <article class="news-card">
          <a href="${href}" class="news-card__thumb" aria-label="Read ${item.title}">
            <img src="${img}" alt="${item.title}" loading="lazy" />
          </a>
          <div class="news-card__body">
            <div class="news-card__meta">
              <span class="${getCatClass(item.category)}">${item.category}</span>
              <span class="news-readtime">${item.readTime}</span>
            </div>
            <h3 class="news-card__title"><a href="${href}">${item.title}</a></h3>
            <p class="news-card__summary">${item.summary}</p>
            <div class="news-card__footer">
              <span>${item.date} · ${item.time}</span>
              <a href="${href}" class="client-card__btn">Read →</a>
            </div>
          </div>
        </article>
      `;
    }

    // Home page teaser (top 3 latest briefings)
    if (homeNewsGrid) {
      homeNewsGrid.innerHTML = ALL_NEWS.slice(0, 3)
        .map((item, idx) => newsCardHTML(item, idx))
        .join("");
    }

    // Dedicated Medium-style article.html reader
    const articleRoot = document.getElementById("articleRoot");
    const relatedNewsGrid = document.getElementById("relatedNewsGrid");
    const readingProgress = document.getElementById("readingProgress");

    if (articleRoot) {
      const params = new URLSearchParams(window.location.search);
      const reqId = params.get("id");
      const currentIdx = Math.max(
        0,
        ALL_NEWS.findIndex((n) => n.id === reqId)
      );
      const item = ALL_NEWS[currentIdx] || ALL_NEWS[0];
      const coverImg = getArticleImage(item, currentIdx);

      document.title = `${item.title} — Kryvon Daily Briefings`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", item.summary);

      const prevItem = currentIdx > 0 ? ALL_NEWS[currentIdx - 1] : null;
      const nextItem = currentIdx < ALL_NEWS.length - 1 ? ALL_NEWS[currentIdx + 1] : null;

      articleRoot.innerHTML = `
        <a href="news.html" class="article-back">← Back to All 50 Daily Briefings</a>
        <div><span class="${getCatClass(item.category)}">${item.category}</span></div>
        <h1 class="article-title">${item.title}</h1>
        <p class="article-lead">${item.summary}</p>

        <div class="article-byline">
          <div class="article-author">
            <div class="article-author__avatar" aria-hidden="true">K</div>
            <div>
              <div class="article-author__name">Kryvon Engineering &amp; Advisory Desk</div>
              <div class="article-author__meta">Posted ${item.date} at ${item.time} · ${item.readTime}</div>
            </div>
          </div>
          <button type="button" class="btn btn--outline btn--sm" id="copyArticleLinkBtn">Share / Copy Link</button>
        </div>

        <figure class="article-hero-figure">
          <img src="${coverImg}" alt="${item.title}" />
          <figcaption>Kryvon ${item.category} Advisory · Visual Illustration</figcaption>
        </figure>

        <div class="article-prose">
          ${item.body.map((p) => `<p>${p}</p>`).join("")}

          <h2>Why This Matters for Modern Manufacturing Plants</h2>
          <p>
            Growing manufacturing facilities cannot afford unplanned downtime, audit gaps, or
            data exposure. Adopting practical, incremental upgrades—whether on your local
            on-premises plant server or across AWS, Microsoft Azure, and Google Cloud—keeps
            production lines predictable and teams focused on output.
          </p>

          <div class="article-takeaway-box">
            <div class="article-takeaway-box__label">Kryvon Actionable Takeaway</div>
            <p>${item.takeaway}</p>
          </div>

          <h2>Recommended Next Steps</h2>
          <ul>
            <li>Review how this area currently impacts your daily shop-floor shifts, billing, or compliance workflows.</li>
            <li>Prioritize a low-disruption pilot on one production line or department before rolling out plant-wide.</li>
            <li>Ensure backups, role-based access, and local on-premises resilience are validated during rollout.</li>
          </ul>
        </div>

        <div class="cta-band" style="margin-top: 32px; padding: 28px 30px;">
          <div>
            <h2 style="font-size: 1.35rem;">Want Kryvon to Implement This at Your Plant?</h2>
            <p style="font-size: 0.92rem;">Talk directly with our engineering team for a practical, zero-disruption deployment plan.</p>
          </div>
          <a href="contact.html" class="btn btn--amber btn--sm">Book Free Plant Audit</a>
        </div>

        <nav class="article-nav" aria-label="Previous and next briefings">
          ${
            prevItem
              ? `<a href="article.html?id=${encodeURIComponent(prevItem.id)}" class="article-nav__link">
                  <div class="article-nav__dir">← Newer Briefing</div>
                  <div class="article-nav__title">${prevItem.title}</div>
                </a>`
              : `<div></div>`
          }
          ${
            nextItem
              ? `<a href="article.html?id=${encodeURIComponent(nextItem.id)}" class="article-nav__link" style="text-align: right;">
                  <div class="article-nav__dir">Next Briefing →</div>
                  <div class="article-nav__title">${nextItem.title}</div>
                </a>`
              : `<div></div>`
          }
        </nav>
      `;

      // Copy link share button
      document.getElementById("copyArticleLinkBtn")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        try {
          await navigator.clipboard.writeText(window.location.href);
          btn.textContent = "Link Copied ✓";
          setTimeout(() => (btn.textContent = "Share / Copy Link"), 2000);
        } catch (_) {
          btn.textContent = "Copy URL from Address Bar";
        }
      });

      // Related briefings (3 items from same category or adjacent)
      if (relatedNewsGrid) {
        const sameCat = ALL_NEWS.filter((n) => n.id !== item.id && n.category === item.category);
        const others = ALL_NEWS.filter((n) => n.id !== item.id && n.category !== item.category);
        const related = [...sameCat, ...others].slice(0, 3);
        relatedNewsGrid.innerHTML = related.map((r, i) => newsCardHTML(r, i)).join("");
      }

      // Medium-style top reading progress bar
      if (readingProgress) {
        window.addEventListener("scroll", () => {
          const docH = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
          readingProgress.style.width = `${pct}%`;
        });
      }
    }

    // Full news.html directory with search, category filter & pagination
    if (newsGrid) {
      let currentCat = "all";
      let currentQuery = "";
      let currentPage = 1;
      const perPage = 12;

      function renderNewsPage() {
        const q = currentQuery.toLowerCase();
        const filtered = ALL_NEWS.filter((item) => {
          const matchCat = currentCat === "all" || item.category === currentCat;
          const matchQ =
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.takeaway.toLowerCase().includes(q);
          return matchCat && matchQ;
        });

        const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
        if (currentPage > totalPages) currentPage = 1;

        const start = (currentPage - 1) * perPage;
        const slice = filtered.slice(start, start + perPage);

        if (newsCountBadge) {
          newsCountBadge.textContent = `Showing ${filtered.length} briefing${filtered.length === 1 ? "" : "s"}`;
        }

        if (slice.length === 0) {
          newsGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 36px; color: var(--slate-500);">No briefings matched your search. Try keywords like RSA, AI, IoT, EHS, or Rust.</p>`;
        } else {
          newsGrid.innerHTML = slice.map((item, i) => newsCardHTML(item, start + i)).join("");
        }

        if (newsPagination) {
          if (totalPages <= 1) {
            newsPagination.innerHTML = "";
          } else {
            let html = "";
            for (let p = 1; p <= totalPages; p++) {
              html += `<button type="button" class="page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</button>`;
            }
            newsPagination.innerHTML = html;
          }
        }
      }

      newsPagination?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-page]");
        if (!btn) return;
        currentPage = Number(btn.dataset.page);
        renderNewsPage();
        newsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      newsCatBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          newsCatBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentCat = btn.dataset.newsCat;
          currentPage = 1;
          renderNewsPage();
        });
      });

      newsSearch?.addEventListener("input", (e) => {
        currentQuery = e.target.value.trim();
        currentPage = 1;
        renderNewsPage();
      });

      renderNewsPage();
    }
  }

  // ==========================================================================
  // Admin Portal Controller (admin.html — Rust API + Static Preview Fallback)
  // ==========================================================================
  const adminLoginSection = document.getElementById("adminLoginSection");
  const adminDashboard = document.getElementById("adminDashboard");
  if (adminLoginSection && adminDashboard) {
    const loginForm = document.getElementById("adminLoginForm");
    const loginError = document.getElementById("adminLoginError");
    const logoutBtn = document.getElementById("adminLogoutBtn");
    const sessionBadge = document.getElementById("adminSessionBadge");
    const modeLabel = document.getElementById("adminModeLabel");
    let usingRustBackend = false;

    async function checkAdminSession() {
      try {
        const res = await fetch("/api/admin/me");
        if (res.ok) {
          usingRustBackend = true;
          showDashboard();
          return;
        }
      } catch (_) {}

      if (sessionStorage.getItem("kryvon_admin_authed") === "1") {
        showDashboard();
      }
    }

    async function showDashboard() {
      adminLoginSection.style.display = "none";
      adminDashboard.style.display = "block";
      if (logoutBtn) logoutBtn.style.display = "inline-flex";
      if (sessionBadge) sessionBadge.style.display = "inline-flex";
      if (modeLabel) {
        modeLabel.textContent = usingRustBackend
          ? "Rust Backend API (Live On-Premises / Cloud)"
          : "Local Preview Mode (Start Rust backend for persistent server storage)";
      }
      await loadAdminData();
    }

    async function loadAdminData() {
      let inquiries = [];
      let consents = [];
      let customNews = [];

      if (usingRustBackend) {
        try {
          const [inqRes, conRes, newsRes] = await Promise.all([
            fetch("/api/admin/inquiries"),
            fetch("/api/admin/consents"),
            fetch("/api/news")
          ]);
          if (inqRes.ok) inquiries = (await inqRes.json()).inquiries || [];
          if (conRes.ok) consents = (await conRes.json()).consents || [];
          if (newsRes.ok) customNews = (await newsRes.json()).news || [];
        } catch (_) {}
      } else {
        try {
          inquiries = JSON.parse(localStorage.getItem("kryvon_inquiries") || "[]");
          customNews = JSON.parse(localStorage.getItem("kryvon_custom_news") || "[]");
        } catch (_) {}
        if (inquiries.length === 0) {
          inquiries = [
            {
              reference_id: "KRV-DEMO01",
              received_at: "2026-12-11T05:30:00Z",
              full_name: "Plant Safety Lead",
              company_name: "Tier-1 Automotive Plant (Sample)",
              phone: "+91 98XXX XXXXX",
              sector: "Automotive / Tier-1 Supplier",
              deployment_preference: "On-Premises Plant Server",
              services: ["EHS & Plant Safety", "Industrial IoT"],
              message: "On-premises EHS customization walkthrough."
            }
          ];
        }
        const ck = getCookie("kryvon_cookie_consent");
        if (ck) {
          consents = [{ consent_id: "BROWSER-LOCAL", policy_version: "2026.1", recorded_at: new Date().toISOString(), raw: ck }];
        }
      }

      const totalNews = (typeof KRYVON_NEWS !== "undefined" ? KRYVON_NEWS.length : 50) + customNews.length;
      document.getElementById("kpiInquiries").textContent = inquiries.length;
      document.getElementById("kpiBriefings").textContent = totalNews;
      document.getElementById("kpiClients").textContent = CLIENTS.length;

      // Overview lists
      const ovInq = document.getElementById("overviewInquiriesList");
      if (ovInq) {
        ovInq.innerHTML = inquiries.slice(0, 5).map(
          (q) => `<div class="admin-list-row">
            <div><strong>${q.company_name}</strong><span>${q.full_name} · ${q.deployment_preference}</span></div>
            <span class="tag tag--software">${q.reference_id}</span>
          </div>`
        ).join("") || `<p style="color:var(--slate-500);font-size:0.88rem;">No inquiries yet.</p>`;
      }

      const ovNews = document.getElementById("overviewNewsList");
      if (ovNews && typeof KRYVON_NEWS !== "undefined") {
        const latest = [...customNews, ...KRYVON_NEWS].slice(0, 5);
        ovNews.innerHTML = latest.map(
          (n) => `<div class="admin-list-row">
            <div><strong>${n.title}</strong><span>${n.category} · ${n.date} ${n.time}</span></div>
            <a href="article.html?id=${encodeURIComponent(n.id)}" class="client-card__btn">Open →</a>
          </div>`
        ).join("");
      }

      // Full Inquiries table
      const inqTable = document.getElementById("adminInquiriesTable");
      if (inqTable) {
        inqTable.innerHTML = inquiries.map(
          (q) => `<tr>
            <td><code>${q.reference_id}</code></td>
            <td><strong>${q.full_name}</strong><br/><span style="font-size:0.8rem;color:var(--slate-500);">${q.company_name} · ${q.phone}</span></td>
            <td>${q.sector}</td>
            <td>${q.deployment_preference}</td>
            <td>${(q.services || []).join(", ")}</td>
            <td style="font-size:0.8rem;">${(q.received_at || "").slice(0, 10)}</td>
          </tr>`
        ).join("");
      }

      // Custom published news manage list
      const customList = document.getElementById("customNewsManageList");
      if (customList) {
        customList.innerHTML = customNews.length
          ? customNews.map(
              (n) => `<div class="admin-list-row">
                <div><strong>${n.title}</strong><span>${n.category} · ${n.date} ${n.time}</span></div>
                <div style="display:flex;gap:8px;align-items:center;">
                  <a href="article.html?id=${encodeURIComponent(n.id)}" class="client-card__btn">View</a>
                  <button type="button" class="btn btn--outline btn--sm" data-del-news="${n.id}">Delete</button>
                </div>
              </div>`
            ).join("")
          : `<p style="color:var(--slate-500);font-size:0.86rem;">No custom briefings published yet. Use the form on the left to publish one live.</p>`;
      }

      // Clients & Consents audit tab
      const clList = document.getElementById("adminClientsList");
      if (clList) {
        clList.innerHTML = CLIENTS.map(
          (c) => `<div class="admin-list-row">
            <div><strong>${c.name}</strong><span>${c.sector} · ${c.location}</span></div>
            <span class="tag tag--it">${c.services.length} services</span>
          </div>`
        ).join("");
      }

      const conList = document.getElementById("adminConsentsList");
      if (conList) {
        conList.innerHTML = consents.length
          ? consents.map(
              (c) => `<div class="admin-list-row">
                <div><strong>Policy ${c.policy_version || "2026.1"}</strong><span>${c.raw || `Analytics: ${c.analytics ? "Yes" : "No"} · Functional: ${c.functional ? "Yes" : "No"}`}</span></div>
                <span style="font-family:var(--font-mono);font-size:0.74rem;">${(c.recorded_at || "").slice(0, 10)}</span>
              </div>`
            ).join("")
          : `<p style="color:var(--slate-500);font-size:0.86rem;">No cookie consent events recorded yet.</p>`;
      }

      // CSV Export
      document.getElementById("exportInquiriesCsvBtn")?.addEventListener("click", () => {
        const rows = [["Ref ID", "Name", "Company", "Phone", "Sector", "Deployment", "Services", "Date"]];
        inquiries.forEach((q) => {
          rows.push([
            q.reference_id, q.full_name, q.company_name, q.phone, q.sector,
            q.deployment_preference, (q.services || []).join(" | "), q.received_at
          ]);
        });
        const csv = rows.map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "kryvon-inquiries.csv";
        a.click();
      });
    }

    loginForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("adminUser").value.trim();
      const password = document.getElementById("adminPass").value;
      loginError.className = "form-status";

      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password })
        });
        if (res.ok) {
          usingRustBackend = true;
          showDashboard();
          return;
        } else if (res.status === 401) {
          loginError.textContent = "Invalid admin username or password.";
          loginError.classList.add("error");
          return;
        }
      } catch (_) {}

      // Static preview fallback authentication
      if (username === "admin@kryvon.in" && password === "Kryvon@2026") {
        sessionStorage.setItem("kryvon_admin_authed", "1");
        showDashboard();
      } else {
        loginError.textContent = "Invalid credentials. Use admin@kryvon.in / Kryvon@2026 for local preview.";
        loginError.classList.add("error");
      }
    });

    logoutBtn?.addEventListener("click", async () => {
      try { await fetch("/api/admin/logout", { method: "POST" }); } catch (_) {}
      sessionStorage.removeItem("kryvon_admin_authed");
      window.location.reload();
    });

    // Admin tab switching
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.adminTab;
        document.querySelectorAll("[data-panel]").forEach((p) => {
          p.style.display = p.dataset.panel === target ? "block" : "none";
        });
      });
    });

    // Publish new daily briefing
    document.getElementById("publishNewsForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("newsTitle").value.trim();
      const category = document.getElementById("newsCat").value;
      const readTime = document.getElementById("newsReadTime").value.trim();
      const summary = document.getElementById("newsSummary").value.trim();
      const bodyRaw = document.getElementById("newsBody").value.trim();
      const takeaway = document.getElementById("newsTakeaway").value.trim();
      const now = new Date();
      const item = {
        id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 42) + "-" + Date.now().toString().slice(-4),
        category,
        title,
        date: now.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) + " IST",
        readTime,
        summary,
        takeaway,
        body: bodyRaw.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
        custom: true
      };

      if (usingRustBackend) {
        await fetch("/api/admin/news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item)
        });
      } else {
        const list = JSON.parse(localStorage.getItem("kryvon_custom_news") || "[]");
        list.unshift(item);
        localStorage.setItem("kryvon_custom_news", JSON.stringify(list));
      }

      const status = document.getElementById("publishNewsStatus");
      status.textContent = `Published "${title}"! It is now live on news.html.`;
      status.classList.add("success");
      e.target.reset();
      await loadAdminData();
    });

    // Delete custom briefing
    document.getElementById("customNewsManageList")?.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-del-news]");
      if (!btn) return;
      const id = btn.dataset.delNews;
      if (usingRustBackend) {
        await fetch(`/api/admin/news/${encodeURIComponent(id)}`, { method: "DELETE" });
      } else {
        const list = JSON.parse(localStorage.getItem("kryvon_custom_news") || "[]").filter((n) => n.id !== id);
        localStorage.setItem("kryvon_custom_news", JSON.stringify(list));
      }
      await loadAdminData();
    });

    checkAdminSession();
  }
});

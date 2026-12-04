/* =========================================================
   SAFEBITE — Shared Data, Routing & Interactive Behaviors
   ========================================================= */

const SAFEBITE_RESTAURANTS = [
    {
        id: "green-leaf-kitchen",
        name: "Green Leaf Kitchen",
        cuisine: "Fresh Bowls & Organic Salads",
        area: "Indiranagar, 12th Main",
        score: 96,
        status: "verified",
        statusLabel: "Verified",
        lastInspected: "25 Nov 2026",
        daysAgo: 9,
        certStatus: "valid",
        certLabel: "Valid",
        fssaiId: "FSSAI-11226334001928",
        summary: "Passed all sanitization, cold-chain, and staff hygiene benchmarks with zero critical violations.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 98 },
            { label: "Cold Storage & Temp Control", score: 96 },
            { label: "Pest Control & Waste", score: 95 },
            { label: "Staff Hygiene & Gloves", score: 95 }
        ],
        checklist: [
            { item: "Color-coded cutting boards & sanitized prep counters", state: "pass", note: "Verified" },
            { item: "Cold storage maintained at 3.4°C", state: "pass", note: "Digital log active" },
            { item: "Certified pest control treatment", state: "pass", note: "Valid until Feb 2027" },
            { item: "Staff hairnets, gloves & handwash station", state: "pass", note: "100% compliance" }
        ],
        history: [
            { date: "25 Nov 2026", score: 96, outcome: "Verified Safe — Routine Quarterly Audit" },
            { date: "19 Aug 2026", score: 93, outcome: "Verified Safe — Routine Quarterly Audit" },
            { date: "11 May 2026", score: 90, outcome: "Verified Safe — Initial Onboarding Audit" }
        ],
        artBg: "#E9F7EE",
        artAccent: "#24963F"
    },
    {
        id: "urban-spice-house",
        name: "Urban Spice House",
        cuisine: "Modern Indian & Tandoor",
        area: "Koramangala, 4th Block",
        score: 84,
        status: "verified",
        statusLabel: "Verified",
        lastInspected: "18 Nov 2026",
        daysAgo: 16,
        certStatus: "valid",
        certLabel: "Valid",
        fssaiId: "FSSAI-11226334004410",
        summary: "Clean tandoor and spice prep zones; minor exhaust hood degreasing recommended for next quarter.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 86 },
            { label: "Cold Storage & Temp Control", score: 85 },
            { label: "Pest Control & Waste", score: 82 },
            { label: "Staff Hygiene & Gloves", score: 83 }
        ],
        checklist: [
            { item: "Stainless steel tandoor & utensil sanitization", state: "pass", note: "Verified" },
            { item: "Walk-in chiller temperature compliance", state: "pass", note: "4.0°C logged" },
            { item: "Exhaust hood & grease trap maintenance", state: "warn", note: "Scheduled next month" },
            { item: "Food handler medical & hygiene records", state: "pass", note: "Up to date" }
        ],
        history: [
            { date: "18 Nov 2026", score: 84, outcome: "Verified Safe — Routine Audit" },
            { date: "10 Aug 2026", score: 81, outcome: "Verified Safe — Routine Audit" },
            { date: "02 May 2026", score: 79, outcome: "Verified Safe — Follow-up Check" }
        ],
        artBg: "#FFF3EA",
        artAccent: "#FC8019"
    },
    {
        id: "street-bowl-express",
        name: "Street Bowl Express",
        cuisine: "Asian Wok & Noodle Bowls",
        area: "HSR Layout, Sector 2",
        score: 61,
        status: "due",
        statusLabel: "Inspection Due",
        lastInspected: "10 Mar 2026",
        daysAgo: 269,
        certStatus: "expired",
        certLabel: "Expired",
        fssaiId: "FSSAI-11226334007812 (Renewal Due)",
        summary: "Last kitchen audit is over 8 months old. Re-verification is overdue and certificate renewal is pending.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 65 },
            { label: "Cold Storage & Temp Control", score: 60 },
            { label: "Pest Control & Waste", score: 58 },
            { label: "Staff Hygiene & Gloves", score: 61 }
        ],
        checklist: [
            { item: "Wok station & prep surface cleanliness", state: "pass", note: "Passed in Mar 2026" },
            { item: "90-day inspection validity window", state: "warn", note: "269 days since last check" },
            { item: "Pest control renewal proof", state: "fail", note: "Certificate expired" },
            { item: "Cold storage temperature logs", state: "warn", note: "Manual log incomplete" }
        ],
        history: [
            { date: "10 Mar 2026", score: 61, outcome: "Inspection Due — Needs Follow-up" },
            { date: "04 Dec 2025", score: 68, outcome: "Verified — Minor observations" }
        ],
        artBg: "#FFF7E8",
        artAccent: "#F59E0B"
    },
    {
        id: "royal-taste-corner",
        name: "Royal Taste Corner",
        cuisine: "Traditional Grill & Kebabs",
        area: "MG Road, Church Street",
        score: 38,
        status: "alert",
        statusLabel: "Safety Alert",
        lastInspected: "12 Jan 2026",
        daysAgo: 326,
        certStatus: "expired",
        certLabel: "Expired",
        fssaiId: "FSSAI-11226334009901 (Suspended)",
        summary: "Multiple unresolved hygiene violations and expired safety certification. High-risk pre-order warning active.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 42 },
            { label: "Cold Storage & Temp Control", score: 34 },
            { label: "Pest Control & Waste", score: 35 },
            { label: "Staff Hygiene & Gloves", score: 41 }
        ],
        checklist: [
            { item: "Raw meat & cooked food separation", state: "fail", note: "Violation flagged" },
            { item: "Cold storage temperature (< 5°C)", state: "fail", note: "Measured at 9.2°C" },
            { item: "Active pest control certificate", state: "fail", note: "Expired > 10 months" },
            { item: "Staff protective gear compliance", state: "warn", note: "Partial compliance" }
        ],
        history: [
            { date: "12 Jan 2026", score: 38, outcome: "Safety Alert — Failed Re-inspection" },
            { date: "08 Oct 2025", score: 52, outcome: "Needs Review — Warning Issued" }
        ],
        artBg: "#FDECEE",
        artAccent: "#E23744"
    },
    {
        id: "coastal-curry-club",
        name: "Coastal Curry Club",
        cuisine: "South Indian & Seafood",
        area: "Jayanagar, 3rd Block",
        score: 92,
        status: "verified",
        statusLabel: "Verified",
        lastInspected: "28 Nov 2026",
        daysAgo: 6,
        certStatus: "valid",
        certLabel: "Valid",
        fssaiId: "FSSAI-11226334005118",
        summary: "Dedicated seafood cold-chain monitoring and spotless stainless prep surfaces verified last week.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 93 },
            { label: "Cold Storage & Temp Control", score: 94 },
            { label: "Pest Control & Waste", score: 90 },
            { label: "Staff Hygiene & Gloves", score: 91 }
        ],
        checklist: [
            { item: "Dedicated seafood & veg prep stations", state: "pass", note: "Verified" },
            { item: "Blast chiller & ice storage hygiene", state: "pass", note: "1.8°C verified" },
            { item: "Pest control logbook", state: "pass", note: "Up to date" },
            { item: "Staff aprons, gloves & sanitization", state: "pass", note: "Verified" }
        ],
        history: [
            { date: "28 Nov 2026", score: 92, outcome: "Verified Safe — Quarterly Audit" },
            { date: "22 Aug 2026", score: 89, outcome: "Verified Safe — Quarterly Audit" }
        ],
        artBg: "#E9F7EE",
        artAccent: "#24963F"
    },
    {
        id: "bento-craft-kitchen",
        name: "Bento Craft Kitchen",
        cuisine: "Japanese & Sushi Bowls",
        area: "Whitefield, ITPL Main Rd",
        score: 90,
        status: "verified",
        statusLabel: "Verified",
        lastInspected: "12 Nov 2026",
        daysAgo: 22,
        certStatus: "valid",
        certLabel: "Valid",
        fssaiId: "FSSAI-11226334006204",
        summary: "High-precision temperature monitoring for raw fish and clean allergen-separated prep lines.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 92 },
            { label: "Cold Storage & Temp Control", score: 93 },
            { label: "Pest Control & Waste", score: 87 },
            { label: "Staff Hygiene & Gloves", score: 88 }
        ],
        checklist: [
            { item: "Allergen-separated sushi prep counter", state: "pass", note: "Verified" },
            { item: "Chiller temperature alarms", state: "pass", note: "2.1°C active" },
            { item: "Water filtration & ice purity test", state: "pass", note: "Lab certified" },
            { item: "Staff hygiene & glove rotation", state: "pass", note: "Verified" }
        ],
        history: [
            { date: "12 Nov 2026", score: 90, outcome: "Verified Safe — Routine Audit" }
        ],
        artBg: "#E9F7EE",
        artAccent: "#24963F"
    },
    {
        id: "tandoor-junction",
        name: "Tandoor Junction",
        cuisine: "North Indian & Kebabs",
        area: "BTM Layout, Stage 2",
        score: 68,
        status: "due",
        statusLabel: "Inspection Due",
        lastInspected: "02 Aug 2026",
        daysAgo: 124,
        certStatus: "expired",
        certLabel: "Expired",
        fssaiId: "FSSAI-11226334003389 (Renewal Due)",
        summary: "Passed initial checks in August, but 90-day renewal window has elapsed. Re-audit requested.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 70 },
            { label: "Cold Storage & Temp Control", score: 68 },
            { label: "Pest Control & Waste", score: 65 },
            { label: "Staff Hygiene & Gloves", score: 69 }
        ],
        checklist: [
            { item: "Cooking surface & grill cleanliness", state: "pass", note: "Passed in Aug 2026" },
            { item: "90-day re-inspection schedule", state: "warn", note: "124 days elapsed" },
            { item: "FSSAI certificate renewal", state: "fail", note: "Renewal pending" },
            { item: "Drainage & waste disposal", state: "pass", note: "Acceptable" }
        ],
        history: [
            { date: "02 Aug 2026", score: 68, outcome: "Verified — Renewal Due Nov 2026" }
        ],
        artBg: "#FFF7E8",
        artAccent: "#F59E0B"
    },
    {
        id: "spice-route-cloud",
        name: "Spice Route Cloud",
        cuisine: "Cloud Kitchen • Biryani",
        area: "Marathahalli, Outer Ring Rd",
        score: 44,
        status: "alert",
        statusLabel: "Safety Alert",
        lastInspected: "05 Feb 2026",
        daysAgo: 302,
        certStatus: "expired",
        certLabel: "Expired",
        fssaiId: "FSSAI-11226334008815 (Expired)",
        summary: "Unverified cloud kitchen unit with expired pest control and missing temperature logs.",
        breakdown: [
            { label: "Cooking Surfaces & Prep", score: 48 },
            { label: "Cold Storage & Temp Control", score: 42 },
            { label: "Pest Control & Waste", score: 40 },
            { label: "Staff Hygiene & Gloves", score: 46 }
        ],
        checklist: [
            { item: "Ventilation & smoke extraction", state: "fail", note: "Grease buildup noted" },
            { item: "Pest control certification", state: "fail", note: "Expired" },
            { item: "Cold storage temperature logs", state: "fail", note: "No logs provided" },
            { item: "Packaging hygiene", state: "warn", note: "Needs improvement" }
        ],
        history: [
            { date: "05 Feb 2026", score: 44, outcome: "Safety Alert — Action Required" }
        ],
        artBg: "#FDECEE",
        artAccent: "#E23744"
    }
];

/* Helpers */
function getStatusMeta(status) {
    if (status === "verified") {
        return {
            cardClass: "status-verified",
            badgeClass: "badge-green",
            pillClass: "pill-green",
            textClass: "text-green",
            fillClass: "fill-green",
            btnClass: "btn-card",
            certClass: "cert-valid"
        };
    }
    if (status === "due") {
        return {
            cardClass: "status-warning",
            badgeClass: "badge-orange",
            pillClass: "pill-orange",
            textClass: "text-orange",
            fillClass: "fill-orange",
            btnClass: "btn-card btn-card-warning",
            certClass: "cert-expired"
        };
    }
    return {
        cardClass: "status-danger",
        badgeClass: "badge-red",
        pillClass: "pill-red",
        textClass: "text-red",
        fillClass: "fill-red",
        btnClass: "btn-card btn-card-danger",
        certClass: "cert-expired"
    };
}

function showToast(message) {
    let toast = document.getElementById("safebiteToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "safebiteToast";
        toast.className = "toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
        toast.classList.remove("show");
    }, 3200);
}

/* =========================================================
   GLOBAL HEADER, AUTH STATE, REVEAL & PAGE TRANSITIONS
   ========================================================= */
function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    function update() {
        header.classList.toggle("is-scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
}

function initAuthHeaderState() {
    const actionsEl = document.querySelector(".nav-actions");
    if (!actionsEl) return;

    const raw = localStorage.getItem("safebite_user");
    if (!raw) return;

    try {
        const user = JSON.parse(raw);
        if (user && user.name) {
            if (user.role === "owner") {
                const isOwnerPage = Boolean(
                    document.getElementById("ownerDashboardRoot") ||
                    document.getElementById("ownerInspectionsRoot") ||
                    document.getElementById("ownerMediaRoot")
                );
                if (isOwnerPage) {
                    const mediaKey = "safebite_owner_photos_" + (user.restaurantId || "green-leaf-kitchen");
                    const customPhotos = JSON.parse(localStorage.getItem(mediaKey) || "[]");
                    const kitchenPhotos = customPhotos.length ? customPhotos : getKitchenPhotos(user.restaurantId);
                    if (kitchenPhotos.length && kitchenPhotos[0].url) {
                        document.body.style.setProperty("--owner-kitchen-bg", `url('${kitchenPhotos[0].url}')`);
                        document.body.classList.add("has-owner-bg");
                    }
                }

                actionsEl.innerHTML = `
                    <a href="owner-dashboard.html" class="owner-header-pill" title="Open Owner Portal">
                        <span>🏪 ${user.restaurantName}</span>
                        <span style="opacity:0.45;">•</span>
                        <span style="color: var(--primary);">${user.name}</span>
                    </a>
                    <button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>
                `;
            } else {
                const firstName = user.name.split(" ")[0];
                actionsEl.innerHTML = `
                    <a href="explore.html" class="btn btn-outline-sm">Hi, ${firstName}</a>
                    <button type="button" class="btn btn-primary-sm" id="logoutBtn">Logout</button>
                `;
            }
            const logoutBtn = document.getElementById("logoutBtn");
            if (logoutBtn) {
                logoutBtn.addEventListener("click", function () {
                    localStorage.removeItem("safebite_user");
                    showToast("Signed out of SafeBite.");
                    setTimeout(function () {
                        window.location.href = "index.html";
                    }, 450);
                });
            }
        }
    } catch (e) {
        localStorage.removeItem("safebite_user");
    }
}

function initScrollReveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
        els.forEach(function (el) { el.classList.add("is-visible"); });
        return;
    }

    const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
                setTimeout(function () {
                    entry.target.classList.add("is-visible");
                }, delay);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

    els.forEach(function (el) { obs.observe(el); });
}

function initPageTransitions() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.addEventListener("click", function (event) {
        const link = event.target.closest("a[href]");
        if (!link) return;
        const href = link.getAttribute("href");
        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            link.target === "_blank" ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }
        event.preventDefault();
        document.body.classList.add("page-leaving");
        setTimeout(function () {
            window.location.href = href;
        }, 180);
    });
}

/* =========================================================
   EXPLORE DIRECTORY PAGE (explore.html)
   ========================================================= */
function getRestaurantImage(id) {
    const map = {
        "green-leaf-kitchen": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        "urban-spice-house": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
        "street-bowl-express": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
        "royal-taste-corner": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
        "coastal-curry-club": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
        "bento-craft-kitchen": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
        "tandoor-junction": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
        "spice-route-cloud": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
    };
    return map[id] || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80";
}

function getKitchenPhotos(id) {
    const sets = {
        "green-leaf-kitchen": [
            { url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", caption: "Sanitized Salad Prep Station", tag: "Verified" },
            { url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", caption: "Stainless Steel Wash & Chiller", tag: "3.4°C" },
            { url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80", caption: "Staff Hygiene & Plating Line", tag: "Compliant" }
        ],
        "urban-spice-house": [
            { url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80", caption: "Tandoor & Main Cooking Line", tag: "Verified" },
            { url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", caption: "Spice & Dry Storage Zone", tag: "Clean" },
            { url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", caption: "Walk-in Chiller & Prep", tag: "4.0°C" }
        ]
    };
    return sets[id] || [
        { url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", caption: "Main Kitchen Cooking Area", tag: "Audit Photo" },
        { url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80", caption: "Food Prep & Utensil Station", tag: "Audit Photo" },
        { url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", caption: "Storage & Packaging Counter", tag: "Audit Photo" }
    ];
}

function renderRestaurantCard(r) {
    const m = getStatusMeta(r.status);
    return `
        <article class="restaurant-card ${m.cardClass}" data-reveal>
            <div class="card-media">
                <img class="food-art" src="${getRestaurantImage(r.id)}" alt="${r.name} dish preview" loading="lazy">
                <span class="status-badge ${m.badgeClass}">
                    <span class="status-dot"></span> ${r.statusLabel}
                </span>
                <span class="score-pill ${m.pillClass}">${r.score}/100</span>
            </div>

            <div class="card-body">
                <div class="card-head">
                    <h3 class="restaurant-name">${r.name}</h3>
                    <p class="cuisine-type">${r.cuisine} • ${r.area}</p>
                </div>

                <div class="hygiene-meter" aria-label="Hygiene score ${r.score} out of 100">
                    <div class="meter-row">
                        <span>Hygiene Score</span>
                        <strong class="${m.textClass}">${r.score} / 100</strong>
                    </div>
                    <div class="meter-track">
                        <div class="meter-fill ${m.fillClass}" style="width: ${r.score}%;"></div>
                    </div>
                </div>

                <dl class="record-details">
                    <div class="record-row">
                        <dt>Last Inspection</dt>
                        <dd>${r.lastInspected}</dd>
                    </div>
                    <div class="record-row">
                        <dt>Certificate</dt>
                        <dd><span class="cert-tag ${m.certClass}">${r.certLabel}</span></dd>
                    </div>
                </dl>

                <div style="display: flex; gap: var(--space-2); margin-top: auto;">
                    <a href="order.html?id=${r.id}" class="btn btn-primary" style="flex: 1; padding: 10px 12px; font-size: 0.86rem;">Order Food</a>
                    <a href="restaurant.html?id=${r.id}" class="btn ${m.btnClass}" style="flex: 1; padding: 10px 12px; font-size: 0.86rem;">Safety Report</a>
                </div>
            </div>
        </article>
    `;
}

function initExplorePage() {
    const grid = document.getElementById("directoryGrid");
    if (!grid) return;

    const searchInput = document.getElementById("restaurant-search");
    const scoreSelect = document.getElementById("filter-score");
    const statusSelect = document.getElementById("filter-status");
    const dateSelect = document.getElementById("filter-date");
    const certSelect = document.getElementById("filter-cert");
    const sortSelect = document.getElementById("sortOrder");
    const resultsCount = document.getElementById("resultsCount");
    const quickPills = document.querySelectorAll(".pill-btn[data-status-pill]");
    const form = document.getElementById("directoryFilterForm");

    // Hydrate from URL query parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get("q") && searchInput) searchInput.value = params.get("q");
    if (params.get("hygiene_score") && scoreSelect) scoreSelect.value = params.get("hygiene_score");
    if (params.get("inspection_status") && statusSelect) statusSelect.value = params.get("inspection_status");
    if (params.get("last_inspected") && dateSelect) dateSelect.value = params.get("last_inspected");
    if (params.get("certification") && certSelect) certSelect.value = params.get("certification");

    function syncQuickPills() {
        const current = statusSelect ? statusSelect.value : "all";
        quickPills.forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-status-pill") === current);
        });
    }

    function applyFilters() {
        const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
        const scoreVal = scoreSelect ? scoreSelect.value : "all";
        const statusVal = statusSelect ? statusSelect.value : "all";
        const dateVal = dateSelect ? dateSelect.value : "all";
        const certVal = certSelect ? certSelect.value : "all";
        const sortVal = sortSelect ? sortSelect.value : "score-desc";

        let list = SAFEBITE_RESTAURANTS.filter(function (r) {
            if (q) {
                const hay = (r.name + " " + r.cuisine + " " + r.area).toLowerCase();
                if (!hay.includes(q)) return false;
            }
            if (scoreVal === "90" && r.score < 90) return false;
            if (scoreVal === "75" && (r.score < 75 || r.score > 89)) return false;
            if (scoreVal === "50" && (r.score < 50 || r.score > 74)) return false;
            if (scoreVal === "low" && r.score >= 50) return false;

            if (statusVal !== "all" && r.status !== statusVal) return false;

            if (dateVal === "30d" && r.daysAgo > 30) return false;
            if (dateVal === "90d" && r.daysAgo > 90) return false;
            if (dateVal === "overdue" && r.daysAgo <= 180) return false;

            if (certVal !== "all" && r.certStatus !== certVal) return false;

            return true;
        });

        list.sort(function (a, b) {
            if (sortVal === "score-asc") return a.score - b.score;
            if (sortVal === "recent") return a.daysAgo - b.daysAgo;
            return b.score - a.score;
        });

        if (resultsCount) {
            resultsCount.textContent = `Showing ${list.length} of ${SAFEBITE_RESTAURANTS.length} kitchens`;
        }

        if (list.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <h3>No kitchens matched your filters</h3>
                    <p>Try clearing your search query or adjusting the hygiene score and status filters.</p>
                    <button type="button" class="btn btn-primary" id="emptyResetBtn">Reset All Filters</button>
                </div>
            `;
            const resetBtn = document.getElementById("emptyResetBtn");
            if (resetBtn) resetBtn.addEventListener("click", resetFilters);
        } else {
            grid.innerHTML = list.map(renderRestaurantCard).join("");
            initScrollReveal();
        }
        syncQuickPills();
    }

    function resetFilters() {
        if (searchInput) searchInput.value = "";
        if (scoreSelect) scoreSelect.value = "all";
        if (statusSelect) statusSelect.value = "all";
        if (dateSelect) dateSelect.value = "all";
        if (certSelect) certSelect.value = "all";
        if (sortSelect) sortSelect.value = "score-desc";
        applyFilters();
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            applyFilters();
        });
    }

    [searchInput, scoreSelect, statusSelect, dateSelect, certSelect, sortSelect].forEach(function (el) {
        if (!el) return;
        el.addEventListener("input", applyFilters);
        el.addEventListener("change", applyFilters);
    });

    quickPills.forEach(function (btn) {
        btn.addEventListener("click", function () {
            if (statusSelect) statusSelect.value = btn.getAttribute("data-status-pill");
            applyFilters();
        });
    });

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    applyFilters();
}

/* =========================================================
   RESTAURANT SAFETY REPORT PAGE (restaurant.html)
   ========================================================= */
function initRestaurantDetailPage() {
    const container = document.getElementById("restaurantReportRoot");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "green-leaf-kitchen";
    const r = SAFEBITE_RESTAURANTS.find(function (item) { return item.id === id; }) || SAFEBITE_RESTAURANTS[0];
    const m = getStatusMeta(r.status);

    document.title = `${r.name} — Safety Report | SafeBite`;

    const crumbName = document.getElementById("crumbRestaurantName");
    if (crumbName) crumbName.textContent = r.name;

    const breakdownHTML = r.breakdown.map(function (b) {
        const barClass = b.score >= 75 ? "fill-green" : b.score >= 50 ? "fill-orange" : "fill-red";
        return `
            <div class="breakdown-item">
                <div class="breakdown-item-head">
                    <span>${b.label}</span>
                    <strong>${b.score} / 100</strong>
                </div>
                <div class="meter-track">
                    <div class="meter-fill ${barClass}" style="width: ${b.score}%;"></div>
                </div>
            </div>
        `;
    }).join("");

    const checklistHTML = r.checklist.map(function (c) {
        const tagClass = c.state === "pass" ? "cert-valid" : c.state === "warn" ? "tag-orange" : "cert-expired";
        return `
            <div class="checklist-row">
                <span>${c.item}</span>
                <span class="cert-tag ${tagClass}">${c.note}</span>
            </div>
        `;
    }).join("");

    const historyHTML = r.history.map(function (h) {
        return `
            <div class="timeline-item">
                <strong>${h.date} — Score ${h.score}/100</strong>
                <p style="color: var(--text-muted); margin-top: 4px;">${h.outcome}</p>
            </div>
        `;
    }).join("");

    const fssaiClass = r.status === "verified" ? "fssai-valid" : r.status === "due" ? "fssai-due" : "fssai-alert";
    const fssaiStatusText = r.status === "verified" ? "FSSAI Verified & Active" : r.status === "due" ? "FSSAI Renewal Due" : "FSSAI Verification Alert";
    const haccpTitle = r.status === "verified" ? "HACCP Certified" : r.status === "due" ? "HACCP Audit Due" : "HACCP Non-Compliant";
    const haccpSub = r.status === "verified" ? "Hazard & CCP Verified (2026)" : r.status === "due" ? "Critical Control Review Due" : "Critical Control Alert";
    const kitchenGalleryHTML = getKitchenPhotos(r.id).map(function (p) {
        return `
            <figure class="kitchen-photo-card">
                <img class="kitchen-photo-img" src="${p.url}" alt="${r.name} — ${p.caption}" loading="lazy">
                <figcaption class="kitchen-photo-caption">
                    <span>${p.caption}</span>
                    <span class="kitchen-photo-tag">${p.tag}</span>
                </figcaption>
            </figure>
        `;
    }).join("");

    container.innerHTML = `
        <div class="surface-card" style="margin-bottom: var(--space-8);">
            <img class="feature-photo" src="${getRestaurantImage(r.id)}" alt="${r.name} kitchen and dish overview" style="margin-bottom: var(--space-6);">
            <div class="detail-banner">
                <div>
                    <span class="status-badge ${m.badgeClass}" style="position: static; margin-bottom: var(--space-3);">
                        <span class="status-dot"></span> ${r.statusLabel}
                    </span>
                    <h1 class="page-title" style="margin-bottom: var(--space-2);">${r.name}</h1>
                    <p class="page-lead">${r.summary}</p>
                    <div class="detail-meta-row">
                        <span><strong>Cuisine:</strong> ${r.cuisine}</span>
                        <span>•</span>
                        <span><strong>Location:</strong> ${r.area}</span>
                    </div>

                    <div class="trust-badges-row">
                        <div class="fssai-badge-card ${fssaiClass}" aria-label="FSSAI License Verification">
                            <span class="fssai-emblem" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    <path d="M9 12l2 2 4-4"></path>
                                </svg>
                            </span>
                            <div class="fssai-info">
                                <span class="fssai-title">${fssaiStatusText}</span>
                                <span class="fssai-number">${r.fssaiId}</span>
                            </div>
                        </div>

                        <div class="fssai-badge-card ${fssaiClass}" aria-label="HACCP Food Safety Verification">
                            <span class="fssai-emblem" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="8" r="5"></circle>
                                    <path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5"></path>
                                    <path d="M10 8l1.5 1.5L14.5 6.5"></path>
                                </svg>
                            </span>
                            <div class="fssai-info">
                                <span class="fssai-title">${haccpTitle}</span>
                                <span class="fssai-number">${haccpSub}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="score-circle-card">
                    <div class="score-circle-value ${m.textClass}">${r.score}</div>
                    <div class="score-circle-label">Out of 100</div>
                    <div style="margin-top: var(--space-3);">
                        <span class="cert-tag ${m.certClass}">Cert: ${r.certLabel}</span>
                    </div>
                </div>
            </div>

            <div class="kitchen-gallery-section">
                <h2 style="font-size: 1.25rem; margin-bottom: var(--space-1);">Kitchen Inspection Photos</h2>
                <p style="font-size: 0.9rem; color: var(--text-muted);">Visual records from the latest kitchen hygiene audit.</p>
                <div class="kitchen-gallery">${kitchenGalleryHTML}</div>
            </div>

            <div class="tabs-nav" role="tablist" aria-label="Safety Report Sections">
                <button type="button" class="tab-btn active" data-tab="tab-breakdown">Score Breakdown</button>
                <button type="button" class="tab-btn" data-tab="tab-checklist">Inspection Checklist</button>
                <button type="button" class="tab-btn" data-tab="tab-history">Audit History</button>
            </div>

            <div id="tab-breakdown" class="tab-panel active">
                <div class="breakdown-list">${breakdownHTML}</div>
            </div>

            <div id="tab-checklist" class="tab-panel">
                <div class="checklist-items">${checklistHTML}</div>
            </div>

            <div id="tab-history" class="tab-panel">
                <div class="timeline-list">${historyHTML}</div>
            </div>
        </div>

        <div class="detail-layout">
            <div class="surface-card">
                <h2 style="font-size: 1.35rem; margin-bottom: var(--space-3);">Pre-Order Safety Check</h2>
                <p style="color: var(--text-muted); margin-bottom: var(--space-6);">
                    ${r.status === "verified"
            ? "This kitchen passed inspection within the active validity window. You can proceed with confidence."
            : "This kitchen has an outdated inspection or active safety alert. SafeBite displays a pre-order warning before checkout."}
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: var(--space-3);">
                    <a href="order.html?id=${r.id}" class="btn btn-primary">Order Food Now</a>
                    <button type="button" class="btn btn-outline" id="orderCheckBtn">Simulate Safety Check</button>
                    <a href="contact.html?subject=report&restaurant=${encodeURIComponent(r.name)}" class="btn btn-outline">Report a Hygiene Issue</a>
                </div>
            </div>

            <div class="surface-card">
                <h2 style="font-size: 1.35rem; margin-bottom: var(--space-3);">Inspection Snapshot</h2>
                <dl class="record-details" style="margin-bottom: var(--space-4);">
                    <div class="record-row">
                        <dt>Last Inspected</dt>
                        <dd>${r.lastInspected}</dd>
                    </div>
                    <div class="record-row">
                        <dt>Days Since Audit</dt>
                        <dd>${r.daysAgo} days</dd>
                    </div>
                    <div class="record-row">
                        <dt>Certificate Status</dt>
                        <dd><span class="cert-tag ${m.certClass}">${r.certLabel}</span></dd>
                    </div>
                </dl>
                <a href="explore.html" class="btn btn-outline-sm" style="width: 100%;">← Back to All Restaurants</a>
            </div>
        </div>
    `;

    // Wire Tabs
    const tabBtns = container.querySelectorAll(".tab-btn");
    const tabPanels = container.querySelectorAll(".tab-panel");
    tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const targetId = btn.getAttribute("data-tab");
            tabBtns.forEach(function (b) { b.classList.remove("active"); });
            tabPanels.forEach(function (p) { p.classList.remove("active"); });
            btn.classList.add("active");
            const panel = document.getElementById(targetId);
            if (panel) panel.classList.add("active");
        });
    });

    // Wire Order Check Modal
    const orderBtn = document.getElementById("orderCheckBtn");
    const modal = document.getElementById("orderWarningModal");
    if (orderBtn) {
        orderBtn.addEventListener("click", function () {
            if (r.status === "verified") {
                showToast(`Verified Safe! Proceeding to order from ${r.name}.`);
            } else if (modal) {
                const modalTitle = document.getElementById("modalTitle");
                const modalDesc = document.getElementById("modalDesc");
                if (modalTitle) {
                    modalTitle.textContent = r.status === "due"
                        ? "Inspection Outdated — Proceed Carefully"
                        : "High-Risk Safety Alert";
                }
                if (modalDesc) {
                    modalDesc.textContent = `${r.name} has a hygiene score of ${r.score}/100 and its last inspection was ${r.daysAgo} days ago (${r.lastInspected}). Are you sure you want to continue?`;
                }
                modal.classList.add("open");
            }
        });
    }

    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) modal.classList.remove("open");
        });
        const closeBtn = document.getElementById("modalCancelBtn");
        const proceedBtn = document.getElementById("modalProceedBtn");
        if (closeBtn) closeBtn.addEventListener("click", function () { modal.classList.remove("open"); });
        if (proceedBtn) {
            proceedBtn.addEventListener("click", function () {
                modal.classList.remove("open");
                showToast(`Order acknowledged for ${r.name}.`);
            });
        }
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") modal.classList.remove("open");
        });
    }
}

/* =========================================================
   ACCORDIONS (how-it-works.html)
   ========================================================= */
function initAccordions() {
    const triggers = document.querySelectorAll(".accordion-trigger");
    if (!triggers.length) return;
    triggers.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const item = btn.closest(".accordion-item");
            const isOpen = item.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", String(isOpen));
        });
    });
}

/* =========================================================
   SAFETY ALERTS EXPIRY SIMULATOR (safety-alerts.html)
   ========================================================= */
function initExpirySimulator() {
    const range = document.getElementById("daysSinceRange");
    const output = document.getElementById("simResult");
    const daysLabel = document.getElementById("simDaysValue");
    if (!range || !output || !daysLabel) return;

    function updateSim() {
        const days = parseInt(range.value, 10);
        daysLabel.textContent = days + " days";

        if (days <= 90) {
            output.innerHTML = `
                <span class="status-badge badge-green" style="position: static;"><span class="status-dot"></span> Verified Safe</span>
                <p style="margin-top: var(--space-3); color: var(--text-muted);">Within the 90-day active verification window. No pre-order warning is triggered.</p>
            `;
        } else if (days <= 180) {
            output.innerHTML = `
                <span class="status-badge badge-orange" style="position: static;"><span class="status-dot"></span> Inspection Due</span>
                <p style="margin-top: var(--space-3); color: var(--text-muted);">Past 90 days. SafeBite marks the record as Outdated and alerts diners before checkout.</p>
            `;
        } else {
            output.innerHTML = `
                <span class="status-badge badge-red" style="position: static;"><span class="status-dot"></span> Safety Alert</span>
                <p style="margin-top: var(--space-3); color: var(--text-muted);">Over 180 days without re-verification. High-risk warning banner and checkout confirmation are enforced.</p>
            `;
        }
    }

    range.addEventListener("input", updateSim);
    updateSim();
}

/* =========================================================
   FORMS: CONTACT / REPORT, NEWSLETTER, LOGIN, SIGNUP
   ========================================================= */
function setFieldError(input, msg) {
    const field = input.closest(".form-field");
    if (!field) return;
    const err = field.querySelector(".field-error");
    if (msg) {
        field.classList.add("has-error");
        if (err) err.textContent = msg;
    } else {
        field.classList.remove("has-error");
    }
}

function initContactForm() {
    const form = document.getElementById("contactReportForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const subjectEl = document.getElementById("contactSubject");
    const restEl = document.getElementById("contactRestaurant");
    if (params.get("subject") === "report" && subjectEl) {
        subjectEl.value = "report";
    }
    if (params.get("restaurant") && restEl) {
        restEl.value = params.get("restaurant");
    }

    const successBox = document.getElementById("contactSuccess");
    const recentList = document.getElementById("recentSubmissions");

    function renderSubmissions() {
        if (!recentList) return;
        const saved = JSON.parse(localStorage.getItem("safebite_reports") || "[]");
        if (!saved.length) {
            recentList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No recent submissions in this browser session yet.</p>`;
            return;
        }
        recentList.innerHTML = saved.slice(0, 4).map(function (s) {
            return `
                <div class="checklist-row" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                    <strong>${s.subjectLabel}${s.restaurant ? " — " + s.restaurant : ""}</strong>
                    <span style="font-size: 0.85rem; color: var(--text-muted);">${s.message}</span>
                    <span style="font-size: 0.78rem; color: var(--text-muted);">Submitted by ${s.name} • ${s.time}</span>
                </div>
            `;
        }).join("");
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const nameEl = document.getElementById("contactName");
        const emailEl = document.getElementById("contactEmail");
        const msgEl = document.getElementById("contactMessage");

        let valid = true;
        if (!nameEl.value.trim()) {
            setFieldError(nameEl, "Please enter your full name.");
            valid = false;
        } else {
            setFieldError(nameEl, "");
        }

        if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
            setFieldError(emailEl, "Please enter a valid email address.");
            valid = false;
        } else {
            setFieldError(emailEl, "");
        }

        if (msgEl.value.trim().length < 10) {
            setFieldError(msgEl, "Please provide at least 10 characters of detail.");
            valid = false;
        } else {
            setFieldError(msgEl, "");
        }

        if (!valid) return;

        const saved = JSON.parse(localStorage.getItem("safebite_reports") || "[]");
        saved.unshift({
            name: nameEl.value.trim(),
            subjectLabel: subjectEl.options[subjectEl.selectedIndex].text,
            restaurant: restEl ? restEl.value.trim() : "",
            message: msgEl.value.trim(),
            time: "Just now"
        });
        localStorage.setItem("safebite_reports", JSON.stringify(saved));

        if (successBox) successBox.classList.add("show");
        showToast("Message submitted to SafeBite!");
        form.reset();
        renderSubmissions();
    });

    renderSubmissions();
}

function initNewsletterForm() {
    const form = document.getElementById("communitySubscribeForm");
    if (!form) return;
    const emailEl = document.getElementById("communityEmail");
    const successEl = document.getElementById("communitySuccess");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
            setFieldError(emailEl, "Enter a valid email address.");
            return;
        }
        setFieldError(emailEl, "");
        if (successEl) successEl.classList.add("show");
        showToast("Subscribed to SafeBite safety updates!");
        form.reset();
    });
}

function initAuthForms() {
    document.querySelectorAll(".password-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const input = btn.previousElementSibling;
            if (!input) return;
            const isPass = input.type === "password";
            input.type = isPass ? "text" : "password";
            btn.textContent = isPass ? "Hide" : "Show";
        });
    });

    const params = new URLSearchParams(window.location.search);
    let activeRole = params.get("role") === "owner" ? "owner" : "user";

    function setupRoleTabs(tabsSelector, ownerFieldsId, onChange) {
        const tabs = document.querySelectorAll(tabsSelector);
        const ownerFields = document.getElementById(ownerFieldsId);
        if (!tabs.length) return;

        function applyRole(role) {
            activeRole = role;
            tabs.forEach(function (t) {
                t.classList.toggle("active", t.getAttribute("data-role") === role);
            });
            if (ownerFields) {
                ownerFields.classList.toggle("show", role === "owner");
            }
            if (onChange) onChange(role);
        }

        tabs.forEach(function (t) {
            t.addEventListener("click", function () {
                applyRole(t.getAttribute("data-role"));
            });
        });

        applyRole(activeRole);
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        const restSelect = document.getElementById("loginRestaurantSelect");
        const ownerNameEl = document.getElementById("loginOwnerName");
        const demoBtn = document.getElementById("demoFillBtn");

        setupRoleTabs("#loginRoleTabs .role-tab", "loginOwnerFields", function (role) {
            if (demoBtn) {
                demoBtn.textContent = role === "owner" ? "Use Demo Owner Credentials" : "Use Demo User Credentials";
            }
        });

        if (demoBtn) {
            demoBtn.addEventListener("click", function () {
                if (activeRole === "owner") {
                    if (restSelect) restSelect.value = "green-leaf-kitchen";
                    if (ownerNameEl) ownerNameEl.value = "Arjun Mehta";
                    document.getElementById("loginEmail").value = "arjun@greenleaf.demo";
                    document.getElementById("loginPassword").value = "OwnerSafe2026!";
                } else {
                    document.getElementById("loginEmail").value = "ananya@safebite.demo";
                    document.getElementById("loginPassword").value = "SafeBite2026!";
                }
            });
        }

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const emailEl = document.getElementById("loginEmail");
            const passEl = document.getElementById("loginPassword");
            let valid = true;

            if (activeRole === "owner" && ownerNameEl && ownerNameEl.value.trim().length < 2) {
                setFieldError(ownerNameEl, "Please enter the restaurant owner's name.");
                valid = false;
            } else if (ownerNameEl) {
                setFieldError(ownerNameEl, "");
            }

            if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
                setFieldError(emailEl, "Please enter a valid email address.");
                valid = false;
            } else {
                setFieldError(emailEl, "");
            }

            if (passEl.value.length < 6) {
                setFieldError(passEl, "Password must be at least 6 characters.");
                valid = false;
            } else {
                setFieldError(passEl, "");
            }

            if (!valid) return;

            if (activeRole === "owner") {
                const restId = restSelect ? restSelect.value : "green-leaf-kitchen";
                const matched = SAFEBITE_RESTAURANTS.find(function (r) { return r.id === restId; }) || SAFEBITE_RESTAURANTS[0];
                const ownerName = ownerNameEl ? ownerNameEl.value.trim() : "Restaurant Owner";
                localStorage.setItem("safebite_user", JSON.stringify({
                    role: "owner",
                    name: ownerName,
                    restaurantId: matched.id,
                    restaurantName: matched.name,
                    email: emailEl.value.trim()
                }));

                const successBox = document.getElementById("loginSuccess");
                if (successBox) {
                    successBox.textContent = `Signed in as ${ownerName} (${matched.name}). Opening Owner Portal...`;
                    successBox.classList.add("show");
                }
                showToast(`Welcome, ${ownerName} — ${matched.name}`);
                setTimeout(function () {
                    window.location.href = "owner-dashboard.html";
                }, 900);
            } else {
                const nameFromEmail = emailEl.value.split("@")[0].replace(/[^a-zA-Z]/g, " ") || "Diner";
                const displayName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
                localStorage.setItem("safebite_user", JSON.stringify({
                    role: "user",
                    name: displayName,
                    email: emailEl.value.trim()
                }));

                const successBox = document.getElementById("loginSuccess");
                if (successBox) successBox.classList.add("show");
                showToast("Welcome back, " + displayName + "!");
                setTimeout(function () {
                    window.location.href = "explore.html";
                }, 900);
            }
        });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        const restNameEl = document.getElementById("signupRestaurantName");
        const areaEl = document.getElementById("signupArea");
        const fssaiEl = document.getElementById("signupFssai");

        setupRoleTabs("#signupRoleTabs .role-tab", "signupOwnerFields");

        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const nameEl = document.getElementById("signupName");
            const emailEl = document.getElementById("signupEmail");
            const passEl = document.getElementById("signupPassword");
            let valid = true;

            if (nameEl.value.trim().length < 2) {
                setFieldError(nameEl, "Please enter your full name.");
                valid = false;
            } else {
                setFieldError(nameEl, "");
            }

            if (activeRole === "owner") {
                if (restNameEl && restNameEl.value.trim().length < 2) {
                    setFieldError(restNameEl, "Please enter your restaurant name.");
                    valid = false;
                } else if (restNameEl) {
                    setFieldError(restNameEl, "");
                }
            }

            if (!emailEl.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
                setFieldError(emailEl, "Please enter a valid email address.");
                valid = false;
            } else {
                setFieldError(emailEl, "");
            }

            if (passEl.value.length < 6) {
                setFieldError(passEl, "Password must be at least 6 characters.");
                valid = false;
            } else {
                setFieldError(passEl, "");
            }

            if (!valid) return;

            if (activeRole === "owner") {
                const restName = restNameEl ? restNameEl.value.trim() : "My Kitchen";
                const slug = restName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom-kitchen";
                localStorage.setItem("safebite_user", JSON.stringify({
                    role: "owner",
                    name: nameEl.value.trim(),
                    restaurantId: slug,
                    restaurantName: restName,
                    area: areaEl ? areaEl.value.trim() : "Bengaluru",
                    fssaiId: fssaiEl && fssaiEl.value.trim() ? fssaiEl.value.trim() : "FSSAI-11226334009001",
                    email: emailEl.value.trim()
                }));

                const successBox = document.getElementById("signupSuccess");
                if (successBox) {
                    successBox.textContent = `Owner account created for ${restName}! Opening Owner Portal...`;
                    successBox.classList.add("show");
                }
                showToast(`Registered ${restName} on SafeBite!`);
                setTimeout(function () {
                    window.location.href = "owner-dashboard.html";
                }, 900);
            } else {
                localStorage.setItem("safebite_user", JSON.stringify({
                    role: "user",
                    name: nameEl.value.trim(),
                    email: emailEl.value.trim()
                }));

                const successBox = document.getElementById("signupSuccess");
                if (successBox) successBox.classList.add("show");
                showToast("Account created! Redirecting to directory...");
                setTimeout(function () {
                    window.location.href = "explore.html";
                }, 900);
            }
        });
    }
}

/* =========================================================
   OWNER-ONLY PORTAL PAGES
   ========================================================= */
function getOwnerSessionAndRestaurant() {
    const raw = localStorage.getItem("safebite_user");
    if (!raw) return null;
    try {
        const user = JSON.parse(raw);
        if (!user || user.role !== "owner") return null;
        const found = SAFEBITE_RESTAURANTS.find(function (r) { return r.id === user.restaurantId; });
        const restaurant = found || {
            id: user.restaurantId || "green-leaf-kitchen",
            name: user.restaurantName || "Partner Kitchen",
            cuisine: "Partner Restaurant",
            area: user.area || "City Center",
            score: 88,
            status: "verified",
            statusLabel: "Verified",
            lastInspected: "01 Dec 2026",
            daysAgo: 3,
            certStatus: "valid",
            certLabel: "Valid",
            fssaiId: user.fssaiId || "FSSAI-11226334009001",
            checklist: SAFEBITE_RESTAURANTS[0].checklist
        };
        return { user: user, restaurant: restaurant };
    } catch (e) {
        return null;
    }
}

function renderOwnerAccessGate(root) {
    root.innerHTML = `
        <div class="surface-card" style="max-width: 580px; margin: 0 auto; text-align: center;">
            <span class="section-kicker">Restricted Area</span>
            <h1 class="page-title" style="font-size: 2rem;">Restaurant Owner Access Only</h1>
            <p style="color: var(--text-muted); margin-bottom: var(--space-6);">
                This page is reserved for verified restaurant owners to manage kitchen hygiene audits, FSSAI records, and inspection photos.
            </p>
            <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
                <a href="login.html?role=owner" class="btn btn-primary">Owner Login</a>
                <a href="signup.html?role=owner" class="btn btn-outline">Register Your Restaurant</a>
            </div>
        </div>
    `;
}

function renderOwnerHeaderBanner(user, restaurant, activePage) {
    return `
        <div class="surface-card" style="margin-bottom: var(--space-6);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
                <div>
                    <span class="section-kicker">Owner Portal</span>
                    <h1 class="page-title" style="margin-bottom: var(--space-2);">${user.restaurantName}</h1>
                    <p style="color: var(--text-muted); font-size: 0.98rem;">
                        <strong>Owner:</strong> ${user.name} &nbsp;•&nbsp; <strong>FSSAI:</strong> ${restaurant.fssaiId}
                    </p>
                </div>
                <a href="restaurant.html?id=${restaurant.id}" class="btn btn-outline">View Public Safety Page</a>
            </div>
            <nav class="owner-subnav" aria-label="Owner Portal Navigation">
                <a href="owner-dashboard.html" class="${activePage === 'dashboard' ? 'active' : ''}">Overview &amp; Alerts</a>
                <a href="owner-inspections.html" class="${activePage === 'inspections' ? 'active' : ''}">Inspections &amp; FSSAI</a>
                <a href="owner-kitchen-media.html" class="${activePage === 'media' ? 'active' : ''}">Kitchen Photos</a>
            </nav>
        </div>
    `;
}

function initOwnerPages() {
    const dashRoot = document.getElementById("ownerDashboardRoot");
    const inspRoot = document.getElementById("ownerInspectionsRoot");
    const mediaRoot = document.getElementById("ownerMediaRoot");
    if (!dashRoot && !inspRoot && !mediaRoot) return;

    const session = getOwnerSessionAndRestaurant();
    const activeRoot = dashRoot || inspRoot || mediaRoot;

    if (!session) {
        renderOwnerAccessGate(activeRoot);
        return;
    }

    const { user, restaurant } = session;
    const daysLeft = Math.max(0, 90 - restaurant.daysAgo);

    if (dashRoot) {
        const reqKey = "safebite_reinspect_" + restaurant.id;
        const reqSaved = localStorage.getItem(reqKey);

        dashRoot.innerHTML = `
            ${renderOwnerHeaderBanner(user, restaurant, "dashboard")}
            <div class="owner-metric-grid">
                <article class="stat-card">
                    <p class="stat-number">${restaurant.score}/100</p>
                    <p class="stat-label">Current Hygiene Score</p>
                </article>
                <article class="stat-card">
                    <p class="stat-number">${restaurant.statusLabel}</p>
                    <p class="stat-label">Public Safety Badge</p>
                </article>
                <article class="stat-card">
                    <p class="stat-number">${daysLeft} Days</p>
                    <p class="stat-label">90-Day Validity Left</p>
                </article>
                <article class="stat-card">
                    <p class="stat-number">${restaurant.certLabel}</p>
                    <p class="stat-label">FSSAI Certificate</p>
                </article>
            </div>

            <div class="grid-2">
                <div class="surface-card">
                    <h2 style="font-size: 1.35rem; margin-bottom: var(--space-3);">Schedule Re-Inspection</h2>
                    <p style="color: var(--text-muted); margin-bottom: var(--space-5);">
                        Keep your Verified badge active before the 90-day timer expires. Request an authorized SafeBite inspector visit.
                    </p>
                    <button type="button" id="requestReinspectBtn" class="btn btn-primary">
                        ${reqSaved ? "Re-Inspection Requested (" + reqSaved + ")" : "Request Official Re-Inspection"}
                    </button>
                </div>

                <div class="surface-card">
                    <h2 style="font-size: 1.35rem; margin-bottom: var(--space-3);">Quick Management</h2>
                    <p style="color: var(--text-muted); margin-bottom: var(--space-5);">
                        Update your self-audit checklist or upload new kitchen sanitization photos for diners.
                    </p>
                    <div style="display: flex; gap: var(--space-3); flex-wrap: wrap;">
                        <a href="owner-inspections.html" class="btn btn-outline">Update Checklist</a>
                        <a href="owner-kitchen-media.html" class="btn btn-outline">Manage Kitchen Photos</a>
                    </div>
                </div>
            </div>
        `;

        const reqBtn = document.getElementById("requestReinspectBtn");
        if (reqBtn) {
            reqBtn.addEventListener("click", function () {
                const dateStr = "Scheduled";
                localStorage.setItem(reqKey, dateStr);
                reqBtn.textContent = "Re-Inspection Requested (" + dateStr + ")";
                showToast("Re-inspection request submitted for " + user.restaurantName + "!");
            });
        }
    }

    if (inspRoot) {
        const storageKey = "safebite_owner_audit_" + restaurant.id;
        const savedAudit = JSON.parse(localStorage.getItem(storageKey) || "null") || {
            temp: "3.4",
            pestDate: "2026-11-15",
            notes: "All prep surfaces sanitized every 2 hours."
        };

        const checklistHTML = restaurant.checklist.map(function (c, idx) {
            return `
                <label class="checklist-row" style="cursor: pointer;">
                    <span>${c.item}</span>
                    <input type="checkbox" data-audit-idx="${idx}" ${c.state === "pass" ? "checked" : ""} style="width: 18px; height: 18px; accent-color: var(--primary);">
                </label>
            `;
        }).join("");

        inspRoot.innerHTML = `
            ${renderOwnerHeaderBanner(user, restaurant, "inspections")}
            <div class="grid-2">
                <div class="surface-card">
                    <h2 style="font-size: 1.35rem; margin-bottom: var(--space-4);">Daily Hygiene Self-Audit</h2>
                    <div class="checklist-items" style="margin-bottom: var(--space-5);">${checklistHTML}</div>
                    <button type="button" id="saveChecklistBtn" class="btn btn-primary">Save Self-Audit Status</button>
                </div>

                <div class="surface-card">
                    <h2 style="font-size: 1.35rem; margin-bottom: var(--space-4);">Cold Storage &amp; FSSAI Log</h2>
                    <form id="ownerAuditForm" class="form-stack">
                        <div class="form-field">
                            <label for="auditTemp">Cold Storage Temperature (°C)</label>
                            <input type="text" id="auditTemp" class="form-control" value="${savedAudit.temp}">
                        </div>
                        <div class="form-field">
                            <label for="auditPestDate">Last Pest Control Date</label>
                            <input type="date" id="auditPestDate" class="form-control" value="${savedAudit.pestDate}">
                        </div>
                        <div class="form-field">
                            <label for="auditNotes">Inspector / Manager Notes</label>
                            <textarea id="auditNotes" class="form-control">${savedAudit.notes}</textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Update Compliance Log</button>
                    </form>
                </div>
            </div>
        `;

        const saveBtn = document.getElementById("saveChecklistBtn");
        if (saveBtn) {
            saveBtn.addEventListener("click", function () {
                showToast("Self-audit checklist saved for " + user.restaurantName + "!");
            });
        }

        const auditForm = document.getElementById("ownerAuditForm");
        if (auditForm) {
            auditForm.addEventListener("submit", function (e) {
                e.preventDefault();
                localStorage.setItem(storageKey, JSON.stringify({
                    temp: document.getElementById("auditTemp").value.trim(),
                    pestDate: document.getElementById("auditPestDate").value,
                    notes: document.getElementById("auditNotes").value.trim()
                }));
                showToast("Compliance log updated!");
            });
        }
    }

    if (mediaRoot) {
        const mediaKey = "safebite_owner_photos_" + restaurant.id;
        function loadPhotos() {
            const custom = JSON.parse(localStorage.getItem(mediaKey) || "[]");
            return custom.concat(getKitchenPhotos(restaurant.id));
        }

        function renderGallery() {
            const photos = loadPhotos();
            const galleryEl = document.getElementById("ownerPhotoGrid");
            if (!galleryEl) return;
            galleryEl.innerHTML = photos.map(function (p) {
                return `
                    <figure class="kitchen-photo-card">
                        <img class="kitchen-photo-img" src="${p.url}" alt="${p.caption}" loading="lazy">
                        <figcaption class="kitchen-photo-caption">
                            <span>${p.caption}</span>
                            <span class="kitchen-photo-tag">${p.tag}</span>
                        </figcaption>
                    </figure>
                `;
            }).join("");
        }

        mediaRoot.innerHTML = `
            ${renderOwnerHeaderBanner(user, restaurant, "media")}
            <div class="surface-card" style="margin-bottom: var(--space-8);">
                <h2 style="font-size: 1.35rem; margin-bottom: var(--space-4);">Add Kitchen Inspection Photo</h2>
                <form id="addKitchenPhotoForm" class="form-stack">
                    <div class="grid-3">
                        <div class="form-field">
                            <label for="photoUrl">Image URL</label>
                            <input type="url" id="photoUrl" class="form-control" placeholder="https://images.unsplash.com/..." value="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80" required>
                        </div>
                        <div class="form-field">
                            <label for="photoCaption">Area / Caption</label>
                            <input type="text" id="photoCaption" class="form-control" placeholder="e.g. Sanitized Cold Storage" required>
                        </div>
                        <div class="form-field">
                            <label for="photoTag">Status Tag</label>
                            <input type="text" id="photoTag" class="form-control" placeholder="e.g. Verified" value="Verified" required>
                        </div>
                    </div>
                    <div>
                        <button type="submit" class="btn btn-primary">Add Photo to Public Profile</button>
                    </div>
                </form>
            </div>

            <div class="surface-card">
                <h2 style="font-size: 1.35rem; margin-bottom: var(--space-2);">Published Kitchen Photos</h2>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: var(--space-4);">These photos are visible to customers inspecting ${user.restaurantName}.</p>
                <div id="ownerPhotoGrid" class="kitchen-gallery"></div>
            </div>
        `;

        renderGallery();

        const addForm = document.getElementById("addKitchenPhotoForm");
        if (addForm) {
            addForm.addEventListener("submit", function (e) {
                e.preventDefault();
                const custom = JSON.parse(localStorage.getItem(mediaKey) || "[]");
                custom.unshift({
                    url: document.getElementById("photoUrl").value.trim(),
                    caption: document.getElementById("photoCaption").value.trim(),
                    tag: document.getElementById("photoTag").value.trim()
                });
                localStorage.setItem(mediaKey, JSON.stringify(custom));
                showToast("Kitchen photo added!");
                document.getElementById("photoCaption").value = "";
                renderGallery();
            });
        }
    }
}

/* =========================================================
   FOOD ORDERING, CART, CHECKOUT & ORDER TRACKING
   ========================================================= */
function getMenuForRestaurant(id) {
    const menus = {
        "green-leaf-kitchen": [
            { id: "gl-1", name: "Avocado Quinoa Power Bowl", price: 299, veg: true, category: "Bowls & Mains", desc: "Organic mixed greens, roasted sweet potato, quinoa, avocado & lemon tahini.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
            { id: "gl-2", name: "Mediterranean Falafel Salad", price: 269, veg: true, category: "Bowls & Mains", desc: "Crispy chickpea falafel, hummus, cherry tomatoes, cucumber & pita crisps.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80" },
            { id: "gl-3", name: "Grilled Herb Chicken Bowl", price: 329, veg: false, category: "Bowls & Mains", desc: "Chargrilled herb chicken breast over brown rice with roasted peppers.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80" },
            { id: "gl-4", name: "Garlic Hummus & Multigrain Pita", price: 179, veg: true, category: "Starters & Sides", desc: "Freshly whipped olive oil hummus served with warm toasted pita.", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80" },
            { id: "gl-5", name: "Cold-Pressed Green Detox", price: 149, veg: true, category: "Beverages", desc: "Kale, green apple, cucumber, mint & ginger pressed fresh.", img: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=500&q=80" }
        ],
        "urban-spice-house": [
            { id: "us-1", name: "Butter Chicken & Garlic Naan", price: 349, veg: false, category: "Bowls & Mains", desc: "Slow-simmered tomato makhani gravy with smoky tandoori chicken & 2 naans.", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80" },
            { id: "us-2", name: "Paneer Tikka Masala Bowl", price: 299, veg: true, category: "Bowls & Mains", desc: "Charred cottage cheese cubes in rich spiced gravy with jeera rice.", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80" },
            { id: "us-3", name: "Smoky Tandoori Platter", price: 389, veg: false, category: "Starters & Sides", desc: "Assorted chicken tikka, seekh kebab & mint chutney.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80" },
            { id: "us-4", name: "Crispy Samosa Chaat", price: 159, veg: true, category: "Starters & Sides", desc: "Crushed Punjabi samosas topped with yogurt, tamarind & sev.", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80" },
            { id: "us-5", name: "Mango Lassi", price: 129, veg: true, category: "Beverages", desc: "Chilled Alphonso mango yogurt smoothie with cardamom.", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80" }
        ],
        "street-bowl-express": [
            { id: "sb-1", name: "Spicy Dan Dan Noodle Bowl", price: 249, veg: true, category: "Bowls & Mains", desc: "Hand-pulled noodles in chili sesame sauce with bok choy & scallions.", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80" },
            { id: "sb-2", name: "Teriyaki Chicken Ramen", price: 299, veg: false, category: "Bowls & Mains", desc: "Rich miso broth, glazed chicken, soft-boiled egg & nori.", img: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=500&q=80" },
            { id: "sb-3", name: "Crispy Veg Gyoza (6 pcs)", price: 189, veg: true, category: "Starters & Sides", desc: "Pan-seared dumplings with soy-ginger dipping sauce.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80" },
            { id: "sb-4", name: "Iced Peach Jasmine Tea", price: 119, veg: true, category: "Beverages", desc: "Brewed jasmine green tea over ice with white peach.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80" }
        ],
        "royal-taste-corner": [
            { id: "rt-1", name: "Charcoal Seekh Kebab Platter", price: 339, veg: false, category: "Bowls & Mains", desc: "Spiced minced lamb skewers grilled over charcoal with rumali roti.", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80" },
            { id: "rt-2", name: "Royal Dum Biryani", price: 289, veg: false, category: "Bowls & Mains", desc: "Fragrant basmati rice slow-cooked with saffron & whole spices.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
            { id: "rt-3", name: "Tandoori Malai Broccoli", price: 229, veg: true, category: "Starters & Sides", desc: "Creamy cashew-marinated broccoli florets roasted in clay oven.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80" },
            { id: "rt-4", name: "Mint Chaas", price: 99, veg: true, category: "Beverages", desc: "Spiced buttermilk with roasted cumin & fresh coriander.", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80" }
        ]
    };

    return menus[id] || [
        { id: id + "-1", name: "Chef's Signature Platter", price: 319, veg: true, category: "Bowls & Mains", desc: "Freshly prepared house specialty served with seasonal sides.", img: getRestaurantImage(id) },
        { id: id + "-2", name: "Protein & Herb Rice Bowl", price: 289, veg: false, category: "Bowls & Mains", desc: "Balanced warm grain bowl with house-roasted protein & glaze.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80" },
        { id: id + "-3", name: "Crispy Artisan Starters", price: 179, veg: true, category: "Starters & Sides", desc: "Lightly seasoned crispy bites with signature dip.", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80" },
        { id: id + "-4", name: "Fresh Citrus Cooler", price: 119, veg: true, category: "Beverages", desc: "Refreshing sparkling lime & mint cooler.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80" }
    ];
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("safebite_cart") || "null") || { restaurantId: null, items: {}, promo: "" };
    } catch (e) {
        return { restaurantId: null, items: {}, promo: "" };
    }
}

function saveCart(cart) {
    localStorage.setItem("safebite_cart", JSON.stringify(cart));
    updateHeaderCartBadge();
}

function updateHeaderCartBadge() {
    const actionsEl = document.querySelector(".nav-actions");
    if (!actionsEl) return;
    const cart = getCart();
    const totalCount = Object.values(cart.items).reduce(function (sum, q) { return sum + q; }, 0);

    let pill = document.getElementById("headerCartPill");
    if (totalCount > 0) {
        const href = cart.restaurantId ? `order.html?id=${cart.restaurantId}` : "order.html";
        if (!pill) {
            pill = document.createElement("a");
            pill.id = "headerCartPill";
            pill.className = "cart-nav-pill";
            actionsEl.prepend(pill);
        }
        pill.href = href;
        pill.innerHTML = `🛒 Cart <span class="cart-count-badge">${totalCount}</span>`;
    } else if (pill) {
        pill.remove();
    }
}

function initOrderPage() {
    const root = document.getElementById("orderPageRoot");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    let currentRestId = params.get("id") || getCart().restaurantId || "green-leaf-kitchen";
    let restaurant = SAFEBITE_RESTAURANTS.find(function (r) { return r.id === currentRestId; }) || SAFEBITE_RESTAURANTS[0];
    currentRestId = restaurant.id;

    let activeCategory = "all";
    let vegOnly = false;
    let searchQuery = "";

    function renderOrderShell() {
        const m = getStatusMeta(restaurant.status);
        const menu = getMenuForRestaurant(restaurant.id);
        const categories = ["all"].concat([...new Set(menu.map(function (i) { return i.category; }))]);
        const restOptions = SAFEBITE_RESTAURANTS.map(function (r) {
            return `<option value="${r.id}" ${r.id === restaurant.id ? "selected" : ""}>${r.name} (${r.score}/100 • ${r.statusLabel})</option>`;
        }).join("");

        const safetyBanner = restaurant.status === "verified"
            ? `<div class="form-alert form-alert-success show" style="margin-bottom: var(--space-6);">✔ Verified Safe Kitchen (${restaurant.score}/100) — Last inspected ${restaurant.lastInspected}. FSSAI &amp; HACCP active.</div>`
            : `<div class="form-alert form-alert-error show" style="margin-bottom: var(--space-6);">⚠ ${restaurant.statusLabel} (${restaurant.score}/100) — Last inspected ${restaurant.lastInspected}. <a href="restaurant.html?id=${restaurant.id}" style="text-decoration: underline;">View Safety Report</a> before ordering.</div>`;

        root.innerHTML = `
            <div class="surface-card" style="margin-bottom: var(--space-6);">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4);">
                    <div>
                        <span class="status-badge ${m.badgeClass}" style="position: static; margin-bottom: var(--space-2);"><span class="status-dot"></span> ${restaurant.statusLabel} • ${restaurant.score}/100</span>
                        <h1 class="page-title" style="margin-bottom: var(--space-1);">${restaurant.name}</h1>
                        <p style="color: var(--text-muted);">${restaurant.cuisine} • ${restaurant.area}</p>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: var(--space-2); min-width: 260px;">
                        <label for="orderRestSwitcher" style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted);">Switch Restaurant</label>
                        <select id="orderRestSwitcher" class="sort-select">${restOptions}</select>
                    </div>
                </div>
            </div>

            ${safetyBanner}

            <div class="order-layout">
                <div>
                    <div class="menu-toolbar">
                        <div class="quick-pills" id="menuCatPills">
                            ${categories.map(function (c) {
                                return `<button type="button" class="pill-btn ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c === "all" ? "All Dishes" : c}</button>`;
                            }).join("")}
                        </div>

                        <div style="display: flex; gap: var(--space-3); align-items: center; flex-wrap: wrap;">
                            <label class="veg-toggle-label">
                                <input type="checkbox" id="vegOnlyToggle" ${vegOnly ? "checked" : ""} style="accent-color: var(--safe);">
                                Veg Only
                            </label>
                            <input type="search" id="menuSearchInput" class="form-control" placeholder="Search dishes..." style="width: 190px; padding: 8px 12px;" value="${searchQuery}">
                        </div>
                    </div>

                    <div id="menuItemsList" class="menu-list"></div>
                </div>

                <aside class="surface-card cart-card" id="cartSidebar"></aside>
            </div>
        `;

        document.getElementById("orderRestSwitcher").addEventListener("change", function (e) {
            window.location.href = "order.html?id=" + e.target.value;
        });

        document.querySelectorAll("#menuCatPills .pill-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                activeCategory = btn.getAttribute("data-cat");
                document.querySelectorAll("#menuCatPills .pill-btn").forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
                renderMenuItems();
            });
        });

        document.getElementById("vegOnlyToggle").addEventListener("change", function (e) {
            vegOnly = e.target.checked;
            renderMenuItems();
        });

        document.getElementById("menuSearchInput").addEventListener("input", function (e) {
            searchQuery = e.target.value.trim().toLowerCase();
            renderMenuItems();
        });

        renderMenuItems();
        renderCartSidebar();
    }

    function updateQty(itemId, delta) {
        let cart = getCart();
        if (cart.restaurantId && cart.restaurantId !== restaurant.id && Object.keys(cart.items).length > 0) {
            cart = { restaurantId: restaurant.id, items: {}, promo: "" };
            showToast(`Started fresh cart for ${restaurant.name}.`);
        }
        cart.restaurantId = restaurant.id;
        const next = (cart.items[itemId] || 0) + delta;
        if (next <= 0) {
            delete cart.items[itemId];
        } else {
            cart.items[itemId] = next;
        }
        saveCart(cart);
        renderMenuItems();
        renderCartSidebar();
    }

    function renderMenuItems() {
        const listEl = document.getElementById("menuItemsList");
        if (!listEl) return;
        const cart = getCart();
        const menu = getMenuForRestaurant(restaurant.id);

        const filtered = menu.filter(function (item) {
            if (activeCategory !== "all" && item.category !== activeCategory) return false;
            if (vegOnly && !item.veg) return false;
            if (searchQuery && !(item.name + " " + item.desc).toLowerCase().includes(searchQuery)) return false;
            return true;
        });

        if (!filtered.length) {
            listEl.innerHTML = `<div class="empty-state"><h3>No dishes matched</h3><p>Try turning off Veg Only or clearing your search.</p></div>`;
            return;
        }

        listEl.innerHTML = filtered.map(function (item) {
            const qty = (cart.restaurantId === restaurant.id && cart.items[item.id]) ? cart.items[item.id] : 0;
            const actionHTML = qty === 0
                ? `<button type="button" class="add-dish-btn" data-add="${item.id}">+ ADD</button>`
                : `<div class="qty-control"><button type="button" class="qty-btn" data-dec="${item.id}">−</button><span class="qty-val">${qty}</span><button type="button" class="qty-btn" data-inc="${item.id}">+</button></div>`;

            return `
                <article class="menu-item-card">
                    <div class="menu-item-info">
                        <span class="diet-dot ${item.veg ? "" : "non-veg"}" title="${item.veg ? "Vegetarian" : "Non-Vegetarian"}"></span>
                        <h3 class="menu-item-title">${item.name}</h3>
                        <p class="menu-item-price">₹${item.price}</p>
                        <p class="menu-item-desc">${item.desc}</p>
                    </div>
                    <div class="menu-item-media">
                        <img class="menu-item-img" src="${item.img}" alt="${item.name}" loading="lazy">
                        ${actionHTML}
                    </div>
                </article>
            `;
        }).join("");

        listEl.querySelectorAll("[data-add]").forEach(function (b) {
            b.addEventListener("click", function () { updateQty(b.getAttribute("data-add"), 1); });
        });
        listEl.querySelectorAll("[data-inc]").forEach(function (b) {
            b.addEventListener("click", function () { updateQty(b.getAttribute("data-inc"), 1); });
        });
        listEl.querySelectorAll("[data-dec]").forEach(function (b) {
            b.addEventListener("click", function () { updateQty(b.getAttribute("data-dec"), -1); });
        });
    }

    function renderCartSidebar() {
        const cartEl = document.getElementById("cartSidebar");
        if (!cartEl) return;
        const cart = getCart();
        const menu = getMenuForRestaurant(restaurant.id);
        const entries = (cart.restaurantId === restaurant.id ? Object.entries(cart.items) : []).map(function ([itemId, qty]) {
            const dish = menu.find(function (m) { return m.id === itemId; });
            return dish ? { dish: dish, qty: qty } : null;
        }).filter(Boolean);

        if (!entries.length) {
            cartEl.innerHTML = `
                <h2 style="font-size: 1.3rem; margin-bottom: var(--space-2);">Your Cart</h2>
                <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: var(--space-4);">Add dishes from <strong>${restaurant.name}</strong> to start your order.</p>
                <a href="orders.html" class="btn btn-outline-sm" style="width: 100%;">View Past &amp; Live Orders</a>
            `;
            return;
        }

        const subtotal = entries.reduce(function (s, e) { return s + e.dish.price * e.qty; }, 0);
        const deliveryFee = 29;
        const taxes = Math.round(subtotal * 0.05);
        const discount = cart.promo === "SAFEBITE20" ? Math.round(subtotal * 0.2) : 0;
        const total = Math.max(0, subtotal + deliveryFee + taxes - discount);

        cartEl.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h2 style="font-size: 1.3rem;">Your Cart</h2>
                <button type="button" id="clearCartBtn" style="background:none; border:none; color:var(--primary); font-weight:700; font-size:0.82rem; cursor:pointer;">Clear</button>
            </div>
            <div class="cart-items-list">
                ${entries.map(function (e) {
                    return `
                        <div class="cart-row">
                            <div>
                                <strong style="display:block;">${e.dish.name}</strong>
                                <span style="color: var(--text-muted); font-size: 0.82rem;">₹${e.dish.price} × ${e.qty}</span>
                            </div>
                            <strong>₹${e.dish.price * e.qty}</strong>
                        </div>
                    `;
                }).join("")}
            </div>

            <div style="display: flex; gap: var(--space-2); margin-bottom: var(--space-3);">
                <input type="text" id="promoInput" class="form-control" placeholder="Promo: SAFEBITE20" value="${cart.promo || ""}" style="padding: 8px 12px; font-size: 0.85rem;">
                <button type="button" id="applyPromoBtn" class="btn btn-outline-sm">Apply</button>
            </div>

            <div class="bill-rows">
                <div class="bill-row"><span>Item Subtotal</span><span>₹${subtotal}</span></div>
                <div class="bill-row"><span>Delivery Fee</span><span>₹${deliveryFee}</span></div>
                <div class="bill-row"><span>GST &amp; Packaging (5%)</span><span>₹${taxes}</span></div>
                ${discount > 0 ? `<div class="bill-row" style="color: var(--safe); font-weight: 700;"><span>Promo (SAFEBITE20)</span><span>−₹${discount}</span></div>` : ""}
            </div>

            <div class="bill-total"><span>To Pay</span><span>₹${total}</span></div>
            <button type="button" id="proceedCheckoutBtn" class="btn btn-primary btn-lg" style="width: 100%;">Proceed to Checkout →</button>
        `;

        document.getElementById("clearCartBtn").addEventListener("click", function () {
            saveCart({ restaurantId: restaurant.id, items: {}, promo: "" });
            renderMenuItems();
            renderCartSidebar();
        });

        document.getElementById("applyPromoBtn").addEventListener("click", function () {
            const code = document.getElementById("promoInput").value.trim().toUpperCase();
            const c = getCart();
            if (code === "SAFEBITE20") {
                c.promo = "SAFEBITE20";
                saveCart(c);
                showToast("SAFEBITE20 applied — 20% off!");
                renderCartSidebar();
            } else {
                showToast("Try code SAFEBITE20 for 20% off.");
            }
        });

        const checkoutBtn = document.getElementById("proceedCheckoutBtn");
        const modal = document.getElementById("orderWarningModal");
        checkoutBtn.addEventListener("click", function () {
            if (restaurant.status === "verified" || !modal) {
                window.location.href = "checkout.html";
            } else {
                document.getElementById("modalTitle").textContent = restaurant.status === "due"
                    ? "⚠ Inspection Outdated — Confirm Order"
                    : "✖ High-Risk Safety Alert";
                document.getElementById("modalDesc").textContent = `${restaurant.name} has a hygiene score of ${restaurant.score}/100 (last checked ${restaurant.lastInspected}). Do you still want to proceed to checkout?`;
                modal.classList.add("open");
            }
        });

        if (modal) {
            const cancelBtn = document.getElementById("modalCancelBtn");
            const proceedBtn = document.getElementById("modalProceedBtn");
            if (cancelBtn) cancelBtn.onclick = function () { modal.classList.remove("open"); };
            if (proceedBtn) proceedBtn.onclick = function () { window.location.href = "checkout.html"; };
        }
    }

    renderOrderShell();
}

function initCheckoutPage() {
    const root = document.getElementById("checkoutPageRoot");
    if (!root) return;

    const cart = getCart();
    const restaurant = SAFEBITE_RESTAURANTS.find(function (r) { return r.id === cart.restaurantId; });
    const menu = restaurant ? getMenuForRestaurant(restaurant.id) : [];
    const entries = restaurant ? Object.entries(cart.items).map(function ([id, qty]) {
        const d = menu.find(function (m) { return m.id === id; });
        return d ? { dish: d, qty: qty } : null;
    }).filter(Boolean) : [];

    if (!restaurant || !entries.length) {
        root.innerHTML = `
            <div class="surface-card" style="max-width: 560px; margin: 0 auto; text-align: center;">
                <h1 class="page-title" style="font-size: 1.85rem;">Your Cart is Empty</h1>
                <p style="color: var(--text-muted); margin-bottom: var(--space-6);">Pick dishes from a verified kitchen before checking out.</p>
                <a href="order.html" class="btn btn-primary">Browse Menus</a>
            </div>
        `;
        return;
    }

    const subtotal = entries.reduce(function (s, e) { return s + e.dish.price * e.qty; }, 0);
    const deliveryFee = 29;
    const taxes = Math.round(subtotal * 0.05);
    const discount = cart.promo === "SAFEBITE20" ? Math.round(subtotal * 0.2) : 0;
    const total = Math.max(0, subtotal + deliveryFee + taxes - discount);

    const savedUser = JSON.parse(localStorage.getItem("safebite_user") || "null");

    root.innerHTML = `
        <div class="order-layout">
            <div class="surface-card">
                <h1 class="page-title" style="font-size: 1.85rem; margin-bottom: var(--space-5);">Delivery &amp; Payment</h1>
                <form id="checkoutForm" class="form-stack" novalidate>
                    <div class="grid-2">
                        <div class="form-field">
                            <label for="coName">Recipient Name</label>
                            <input type="text" id="coName" class="form-control" value="${savedUser ? savedUser.name : ""}" placeholder="e.g. Ananya Sharma" required>
                            <span class="field-error">Please enter recipient name.</span>
                        </div>
                        <div class="form-field">
                            <label for="coPhone">Phone Number</label>
                            <input type="tel" id="coPhone" class="form-control" placeholder="10-digit mobile number" required>
                            <span class="field-error">Enter a valid 10-digit phone number.</span>
                        </div>
                    </div>

                    <div class="form-field">
                        <label for="coAddress">Delivery Address</label>
                        <textarea id="coAddress" class="form-control" placeholder="Flat / House No., Street, Landmark..." required></textarea>
                        <span class="field-error">Please enter your delivery address.</span>
                    </div>

                    <div class="form-field">
                        <label>Payment Method</label>
                        <div class="payment-options">
                            <label class="payment-option"><input type="radio" name="payMethod" value="UPI" checked> UPI</label>
                            <label class="payment-option"><input type="radio" name="payMethod" value="Card"> Card</label>
                            <label class="payment-option"><input type="radio" name="payMethod" value="Cash on Delivery"> Cash on Delivery</label>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-primary btn-lg">Place Order • ₹${total}</button>
                </form>
            </div>

            <aside class="surface-card cart-card">
                <h2 style="font-size: 1.3rem; margin-bottom: var(--space-1);">Order Summary</h2>
                <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: var(--space-4);">From <strong>${restaurant.name}</strong> (${restaurant.score}/100)</p>
                <div class="cart-items-list">
                    ${entries.map(function (e) {
                        return `<div class="cart-row"><span>${e.dish.name} × ${e.qty}</span><strong>₹${e.dish.price * e.qty}</strong></div>`;
                    }).join("")}
                </div>
                <div class="bill-rows">
                    <div class="bill-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
                    <div class="bill-row"><span>Delivery Fee</span><span>₹${deliveryFee}</span></div>
                    <div class="bill-row"><span>GST &amp; Packaging</span><span>₹${taxes}</span></div>
                    ${discount > 0 ? `<div class="bill-row" style="color:var(--safe); font-weight:700;"><span>Promo</span><span>−₹${discount}</span></div>` : ""}
                </div>
                <div class="bill-total"><span>Total Payable</span><span>₹${total}</span></div>
                <a href="order.html?id=${restaurant.id}" class="btn btn-outline-sm" style="width: 100%;">← Edit Cart</a>
            </aside>
        </div>
    `;

    document.getElementById("checkoutForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const nameEl = document.getElementById("coName");
        const phoneEl = document.getElementById("coPhone");
        const addrEl = document.getElementById("coAddress");
        let valid = true;

        if (nameEl.value.trim().length < 2) { setFieldError(nameEl, "Please enter recipient name."); valid = false; } else { setFieldError(nameEl, ""); }
        if (!/^\d{10}$/.test(phoneEl.value.replace(/\D/g, ""))) { setFieldError(phoneEl, "Enter a valid 10-digit phone number."); valid = false; } else { setFieldError(phoneEl, ""); }
        if (addrEl.value.trim().length < 8) { setFieldError(addrEl, "Please enter a complete delivery address."); valid = false; } else { setFieldError(addrEl, ""); }
        if (!valid) return;

        const payMethod = document.querySelector('input[name="payMethod"]:checked').value;
        const orders = JSON.parse(localStorage.getItem("safebite_orders") || "[]");
        orders.unshift({
            orderId: "SB-" + Math.floor(100000 + Math.random() * 900000),
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            restaurantScore: restaurant.score,
            restaurantStatus: restaurant.statusLabel,
            items: entries.map(function (en) { return { name: en.dish.name, qty: en.qty, price: en.dish.price }; }),
            total: total,
            payment: payMethod,
            address: addrEl.value.trim(),
            step: 1,
            placedAt: "Just now"
        });
        localStorage.setItem("safebite_orders", JSON.stringify(orders));
        saveCart({ restaurantId: null, items: {}, promo: "" });
        showToast("Order placed! Opening live tracker...");
        setTimeout(function () {
            window.location.href = "orders.html";
        }, 700);
    });
}

function initOrdersPage() {
    const root = document.getElementById("ordersPageRoot");
    if (!root) return;

    function render() {
        const orders = JSON.parse(localStorage.getItem("safebite_orders") || "[]");
        if (!orders.length) {
            root.innerHTML = `
                <div class="surface-card" style="max-width: 580px; margin: 0 auto; text-align: center;">
                    <h1 class="page-title" style="font-size: 1.85rem;">No Orders Placed Yet</h1>
                    <p style="color: var(--text-muted); margin-bottom: var(--space-6);">Explore verified kitchens and place your first SafeBite order to track it live here.</p>
                    <a href="order.html" class="btn btn-primary">Order Food Now</a>
                </div>
            `;
            return;
        }

        const active = orders[0];
        const steps = ["Order Confirmed", "Kitchen Preparing", "Out for Delivery", "Delivered"];
        const stepperHTML = steps.map(function (label, idx) {
            const num = idx + 1;
            const cls = num < active.step ? "done" : num === active.step ? "current" : "";
            return `
                <div class="tracker-step ${cls}">
                    <div class="tracker-dot">${num < active.step ? "✓" : num}</div>
                    <strong style="font-size: 0.9rem;">${label}</strong>
                </div>
            `;
        }).join("");

        const pastHTML = orders.slice(1).map(function (o) {
            return `
                <div class="checklist-row">
                    <div>
                        <strong>${o.orderId} • ${o.restaurantName}</strong>
                        <p style="font-size: 0.84rem; color: var(--text-muted);">${o.items.map(function (i) { return i.name + " ×" + i.qty; }).join(", ")}</p>
                    </div>
                    <div style="text-align: right;">
                        <strong>₹${o.total}</strong>
                        <p style="font-size: 0.78rem; color: var(--text-muted);">${o.payment}</p>
                    </div>
                </div>
            `;
        }).join("");

        root.innerHTML = `
            <div class="surface-card" style="margin-bottom: var(--space-8);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
                    <div>
                        <span class="section-kicker">Live Order Tracker • ${active.orderId}</span>
                        <h1 class="page-title" style="font-size: 1.9rem; margin-bottom: var(--space-1);">${active.restaurantName}</h1>
                        <p style="color: var(--text-muted);">Kitchen Hygiene: <strong>${active.restaurantScore}/100 (${active.restaurantStatus})</strong> • Paid via <strong>${active.payment}</strong></p>
                    </div>
                    <div style="display: flex; gap: var(--space-3); flex-wrap: wrap;">
                        ${active.step < 4 ? `<button type="button" id="advanceOrderBtn" class="btn btn-primary">Simulate Next Step</button>` : `<span class="cert-tag cert-valid" style="padding: 10px 16px;">✔ Delivered</span>`}
                        <a href="order.html?id=${active.restaurantId}" class="btn btn-outline">Order Again</a>
                    </div>
                </div>

                <div class="tracker-steps">${stepperHTML}</div>

                <div style="padding-top: var(--space-4); border-top: 1px solid var(--border); display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4);">
                    <div>
                        <strong style="font-size: 0.9rem;">Items Ordered:</strong>
                        <span style="color: var(--text-muted); font-size: 0.9rem;">${active.items.map(function (i) { return i.name + " × " + i.qty; }).join(", ")}</span>
                    </div>
                    <strong>Total Paid: ₹${active.total}</strong>
                </div>
            </div>

            ${orders.length > 1 ? `<div class="surface-card"><h2 style="font-size: 1.35rem; margin-bottom: var(--space-4);">Previous Orders</h2><div class="checklist-items">${pastHTML}</div></div>` : ""}
        `;

        const advBtn = document.getElementById("advanceOrderBtn");
        if (advBtn) {
            advBtn.addEventListener("click", function () {
                orders[0].step = Math.min(4, orders[0].step + 1);
                localStorage.setItem("safebite_orders", JSON.stringify(orders));
                render();
                showToast("Order status updated: " + steps[orders[0].step - 1]);
            });
        }
    }

    render();
}

document.addEventListener("DOMContentLoaded", function () {
    initHeaderScroll();
    initAuthHeaderState();
    updateHeaderCartBadge();
    initScrollReveal();
    initPageTransitions();
    initExplorePage();
    initRestaurantDetailPage();
    initAccordions();
    initExpirySimulator();
    initContactForm();
    initNewsletterForm();
    initAuthForms();
    initOwnerPages();
    initOrderPage();
    initCheckoutPage();
    initOrdersPage();
});

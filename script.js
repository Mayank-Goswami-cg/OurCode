/* ==========================================================
   SafeBite - Beginner-Friendly JavaScript
   Simple functions with clear comments for easy explanation
   ========================================================== */

// Current filter on Explore Kitchens page ("all", "safe", "warning", "danger")
let currentFilter = "all";
let selectedRestaurantName = "";

/* ==========================================================
   1. LIGHT & DARK THEME TOGGLE
   ========================================================== */
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("themeToggle");
    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "☀️ Light Mode";
        localStorage.setItem("safebite-theme", "dark");
    } else {
        btn.textContent = "🌙 Dark Mode";
        localStorage.setItem("safebite-theme", "light");
    }
}

// Keep the chosen theme when switching between pages
function loadSavedTheme() {
    const saved = localStorage.getItem("safebite-theme");
    const btn = document.getElementById("themeToggle");

    if (saved === "dark") {
        document.body.classList.add("dark-mode");
        if (btn) btn.textContent = "☀️ Light Mode";
    }
}

/* ==========================================================
   2. CREATE A RESTAURANT CARD (Reusable Function)
   ========================================================== */
function createCardHTML(item) {
    // Automatically check 90-day expiry using helper in data.js
    const status = getSafetyStatus(item.daysSinceInspection);
    const scoreText = item.hygieneScore !== null ? item.hygieneScore + " / 100" : "Not Available";

    return `
        <div class="card">
            <div class="card-header">
                <h3>${item.name}</h3>
                <span class="star-rating">★ ${item.tasteRating}</span>
            </div>
            <p class="location">${item.area} • ${item.cuisine}</p>

            <div class="safety-box ${status.boxClass}">
                <strong>${status.label}</strong>
                <p>Hygiene Score: ${scoreText}</p>
                <p>Last Checked: ${status.lastText}</p>
            </div>

            <div class="card-actions">
                <a href="details.html?id=${item.id}" class="btn btn-outline">View Report</a>
                <button class="btn btn-primary" onclick="handleOrderClick(${item.id})">Order Food</button>
            </div>
        </div>
    `;
}

/* ==========================================================
   3. HOME PAGE: SHOW 3 SAMPLE RESTAURANTS
   ========================================================== */
function loadHomeCards() {
    const homeBox = document.getElementById("homeCards");
    if (!homeBox) return; // Stop if we are not on index.html

    let html = "";
    // Show only the first 3 restaurants on the home page
    for (let i = 0; i < 3; i++) {
        const delay = i * 90;
        html += createCardHTML(restaurants[i]).replace(
            '<div class="card">',
            `<div class="card" data-reveal data-delay="${delay}">`
        );
    }
    homeBox.innerHTML = html;
}

/* ==========================================================
   4. EXPLORE KITCHENS PAGE: SEARCH & FILTER
   ========================================================== */
function setFilter(status, clickedBtn) {
    currentFilter = status;

    // Update active button style
    const allButtons = document.querySelectorAll(".filter-btn");
    allButtons.forEach(function (btn) {
        btn.classList.remove("active");
    });
    clickedBtn.classList.add("active");

    filterKitchens();
}

function filterKitchens() {
    const listBox = document.getElementById("kitchenList");
    if (!listBox) return; // Stop if we are not on kitchens.html

    const searchInput = document.getElementById("searchInput");
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";

    let html = "";
    let count = 0;

    for (let i = 0; i < restaurants.length; i++) {
        const item = restaurants[i];
        const status = getSafetyStatus(item.daysSinceInspection);

        // Check if restaurant matches search text
        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.area.toLowerCase().includes(searchText) ||
            item.cuisine.toLowerCase().includes(searchText);

        // Check if restaurant matches selected filter button
        const matchesFilter = currentFilter === "all" || status.type === currentFilter;

        if (matchesSearch && matchesFilter) {
            html += createCardHTML(item);
            count++;
        }
    }

    if (count === 0) {
        listBox.innerHTML = "<p>No restaurants matched your search.</p>";
    } else {
        listBox.innerHTML = html;
    }
}

// Read ?search= from URL when coming from Home Page search bar
function checkHomeSearchQuery() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;

    const params = new URLSearchParams(window.location.search);
    const query = params.get("search");
    if (query) {
        searchInput.value = query;
    }
    filterKitchens();
}

/* ==========================================================
   5. PRE-ORDER WARNING POPUP (MODAL)
   ========================================================== */
function handleOrderClick(id) {
    // Find the clicked restaurant
    const item = restaurants.find(function (r) {
        return r.id === id;
    });
    if (!item) return;

    const status = getSafetyStatus(item.daysSinceInspection);
    selectedRestaurantName = item.name;

    // If Verified Safe, allow order directly
    if (status.type === "safe") {
        alert("✔ Safe Choice! Proceeding to order from " + item.name + ".");
        return;
    }

    // If Out of Date or Unverified, show Warning Popup!
    const modal = document.getElementById("warningModal");
    const title = document.getElementById("modalTitle");
    const message = document.getElementById("modalMessage");

    if (status.type === "warning") {
        title.textContent = "⚠ Warning: Safety Record Out of Date";
        message.textContent =
            item.name + " has a " + item.tasteRating + "★ taste rating, but its kitchen was last inspected " +
            item.daysSinceInspection + " days ago (over our 90-day limit). Are you sure you want to order?";
    } else {
        title.textContent = "✖ Warning: Unverified Kitchen";
        message.textContent =
            item.name + " has a " + item.tasteRating + "★ taste rating, but its kitchen has NEVER been inspected. Order at your own risk!";
    }

    modal.classList.add("show");
}

function confirmOrder() {
    closeModal();
    alert("Order placed with " + selectedRestaurantName + ". Stay safe!");
}

function closeModal() {
    const modal = document.getElementById("warningModal");
    if (modal) {
        modal.classList.remove("show");
    }
}

/* ==========================================================
   6. RESTAURANT DETAIL PAGE (details.html)
   ========================================================== */
function loadDetailPage() {
    const detailBox = document.getElementById("detailBox");
    if (!detailBox) return; // Stop if we are not on details.html

    // Get ?id= from URL (default to 1 if missing)
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id")) || 1;

    const item = restaurants.find(function (r) {
        return r.id === id;
    });

    if (!item) {
        detailBox.innerHTML = "<p>Restaurant not found.</p>";
        return;
    }

    const status = getSafetyStatus(item.daysSinceInspection);
    const scoreText = item.hygieneScore !== null ? item.hygieneScore + " / 100" : "Not Available";

    // Build checklist items
    let checklistHTML = "";
    for (let i = 0; i < item.checklist.length; i++) {
        checklistHTML += "<li>" + item.checklist[i] + "</li>";
    }

    detailBox.innerHTML = `
        <div class="card-header">
            <h2>${item.name}</h2>
            <span class="star-rating" style="font-size: 18px;">★ ${item.tasteRating} Taste</span>
        </div>
        <p class="location">${item.area} • ${item.cuisine} • FSSAI: ${item.fssaiStatus}</p>

        <div class="safety-box ${status.boxClass}" style="margin-top: 15px;">
            <strong>${status.label}</strong>
            <p>Hygiene Score: <strong>${scoreText}</strong></p>
            <p>Last Inspected: <strong>${status.lastText}</strong></p>
        </div>

        <h3 style="margin-top: 20px;">Kitchen Hygiene Checklist</h3>
        <ul class="checklist">
            ${checklistHTML}
        </ul>

        <div class="card-actions" style="margin-top: 20px;">
            <button class="btn btn-primary" onclick="handleOrderClick(${item.id})">Order Food</button>
            <a href="report.html" class="btn btn-outline">Report an Issue</a>
        </div>
    `;
}

/* ==========================================================
   7. REPORT UNSAFE KITCHEN FORM (report.html)
   ========================================================== */
function submitReport(event) {
    event.preventDefault(); // Stop page from refreshing

    const restName = document.getElementById("restName").value.trim();
    const issueType = document.getElementById("issueType").value;
    const details = document.getElementById("details").value.trim();

    if (!restName || !issueType || !details) {
        alert("Please fill in all fields.");
        return;
    }

    // Show confirmation message
    const successBox = document.getElementById("reportSuccess");
    successBox.style.display = "block";

    // Display the submitted report below the form (demo)
    const recentBox = document.getElementById("recentReports");
    const newReport = document.createElement("div");
    newReport.className = "safety-box box-warning";
    newReport.style.marginTop = "10px";
    newReport.innerHTML = `
        <strong>Reported: ${restName}</strong>
        <p>Issue: ${issueType}</p>
        <p>Details: ${details}</p>
    `;
    recentBox.prepend(newReport);

    // Clear form inputs
    document.getElementById("reportForm").reset();
}

/* ==========================================================
   8. HOMEPAGE MOTION, NAVBAR & MODAL ENHANCEMENTS
   ========================================================== */
function initScrollReveal() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) {
            el.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
                    setTimeout(function () {
                        entry.target.classList.add("is-visible");
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
        observer.observe(el);
    });
}

function initNavbarEffects() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;

    function onScroll() {
        if (window.scrollY > 12) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function initMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("is-open");
        menuBtn.classList.toggle("is-open", isOpen);
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("is-open");
            menuBtn.classList.remove("is-open");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

function initModalDismiss() {
    const modal = document.getElementById("warningModal");
    if (!modal) return;

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });
}

/* ==========================================================
   9. RUN AUTOMATICALLY WHEN PAGE LOADS
   ========================================================== */
window.onload = function () {
    loadSavedTheme();
    loadHomeCards();
    checkHomeSearchQuery();
    loadDetailPage();
    initScrollReveal();
    initNavbarEffects();
    initMobileMenu();
    initModalDismiss();
};

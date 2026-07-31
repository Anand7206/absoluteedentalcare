/* ==========================================================================
   Absolute Dental Care & Aesthetic Studio - Interactive JavaScript
   Author: Antigravity AI
   ========================================================================== */

// --- 1. Service Database (6 Main Categories as requested) ---
const SERVICES_DATA = [
  {
    id: "implants",
    category: "Dental Implants",
    icon: "fa-solid fa-tooth",
    services: [
      { name: "Single Tooth Implant", desc: "Permanent titanium implant replacement for a single missing tooth." },
      { name: "Multiple Dental Implants", desc: "Strategic placement of multiple implants for missing teeth gaps." },
      { name: "Full Mouth Implants", desc: "Complete upper/lower jaw fixed tooth restoration on implants." }
    ]
  },
  {
    id: "cosmetic",
    category: "Cosmetic Dentistry",
    icon: "fa-solid fa-wand-magic-sparkles",
    services: [
      { name: "Smile Makeover", desc: "Comprehensive aesthetic design transforming your entire smile." },
      { name: "Teeth Whitening (Bleaching)", desc: "Professional in-office teeth whitening for multi-shade brightening." },
      { name: "Laser Teeth Whitening", desc: "Advanced light-activated rapid whitening in under 45 minutes." },
      { name: "Dental Veneers", desc: "Ultra-thin custom porcelain laminate shells for Hollywood smiles." }
    ]
  },
  {
    id: "ortho",
    category: "Orthodontics",
    icon: "fa-solid fa-grip-lines",
    services: [
      { name: "Metal Braces", desc: "Traditional reliable orthodontic alignment for all age groups." },
      { name: "Ceramic Braces", desc: "Tooth-colored discreet brackets for aesthetic alignment." },
      { name: "Self-Ligating Braces", desc: "Advanced low-friction brackets for faster, more comfortable treatment." },
      { name: "Clear Aligners", desc: "Invisible removable custom aligner trays for ultimate convenience." }
    ]
  },
  {
    id: "emergency",
    category: "Emergency Dentistry",
    icon: "fa-solid fa-kit-medical",
    services: [
      { name: "Toothache Treatment", desc: "Same-day priority pain diagnosis and immediate relief." },
      { name: "Dental Trauma Management", desc: "Emergency care for chipped, fractured, or displaced teeth." },
      { name: "Broken Tooth Repair", desc: "Instant bonding or temporary crowning for broken teeth." },
      { name: "Knocked-out Tooth Management", desc: "Re-implantation of avulsed teeth within critical window." }
    ]
  },
  {
    id: "diagnostics",
    category: "Advanced Diagnostics",
    icon: "fa-solid fa-laptop-medical",
    services: [
      { name: "Digital Intraoral Scanning", desc: "3D impression-free optical scanning for crowns and aligners." },
      { name: "Smile Analysis", desc: "Digital aesthetic facial and dental symmetry diagnostic modeling." },
      { name: "Digital Treatment Planning", desc: "Virtual simulation of expected treatment outcomes." },
      { name: "CBCT Scan Interpretation", desc: "3D cone-beam computed tomography analysis for implant precision." }
    ]
  },
  {
    id: "tmj",
    category: "TMJ & Bite Problems",
    icon: "fa-solid fa-head-side-mask",
    services: [
      { name: "TMJ Disorder Management", desc: "Comprehensive relief for jaw joint clicking, lockjaw, and pain." },
      { name: "Night Guards", desc: "Custom cushioned mouthguards to protect teeth from night grinding." },
      { name: "Occlusal Splints", desc: "Orthotic appliances to deprogram jaw muscles and relieve TMJ stress." }
    ]
  }
];

// --- 2. Initialize Page Components ---
document.addEventListener("DOMContentLoaded", () => {
  renderServiceTabs();
  renderServices("all");
  populateFormServiceDropdown();
  setupBeforeAfterSlider();
  setupBookingForms();
  setupExitIntent();
  setupHeaderScroll();
  setupDateLimits();
  setupAutoWelcomePopup();
});

// --- 2b. Auto 2-Second Welcome Popup Logic ---
function setupAutoWelcomePopup() {
  if (!sessionStorage.getItem("welcomePopupDismissed")) {
    setTimeout(() => {
      openModal("auto-welcome-modal");
    }, 2000);
  }
}

window.closeWelcomeModal = function() {
  sessionStorage.setItem("welcomePopupDismissed", "true");
  closeModal("auto-welcome-modal");
};

// --- 3. Render Service Tabs & Cards ---
function renderServiceTabs() {
  const tabsContainer = document.getElementById("services-tabs-container");
  if (!tabsContainer) return;

  let html = `<button class="tab-btn active" data-category="all"><i class="fa-solid fa-border-all"></i> All Services</button>`;
  SERVICES_DATA.forEach(cat => {
    html += `
      <button class="tab-btn" data-category="${cat.id}">
        <i class="${cat.icon}"></i> ${cat.category}
      </button>
    `;
  });
  tabsContainer.innerHTML = html;

  // Add Click Listener
  tabsContainer.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      tabsContainer.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      const targetBtn = e.currentTarget;
      targetBtn.classList.add("active");
      const category = targetBtn.getAttribute("data-category");
      renderServices(category);
    });
  });
}

function renderServices(categoryId, searchQuery = "") {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  let html = "";
  let count = 0;

  SERVICES_DATA.forEach(catGroup => {
    if (categoryId !== "all" && catGroup.id !== categoryId) return;

    catGroup.services.forEach(srv => {
      if (searchQuery && !srv.name.toLowerCase().includes(searchQuery.toLowerCase()) && !srv.desc.toLowerCase().includes(searchQuery.toLowerCase())) {
        return;
      }

      count++;
      html += `
        <div class="service-card" data-category="${catGroup.id}">
          <div>
            <div class="service-header">
              <div class="service-icon-box">
                <i class="${catGroup.icon}"></i>
              </div>
              <div>
                <h3 class="service-card-title">${srv.name}</h3>
                <div class="service-card-category">${catGroup.category}</div>
              </div>
            </div>
            <p class="service-card-desc">${srv.desc}</p>
          </div>
          <div class="service-card-footer">
            <span class="micro-cta" onclick="selectServiceAndScroll('${escapeString(srv.name)}')">
              Book This Service <i class="fa-solid fa-arrow-right"></i>
            </span>
          </div>
        </div>
      `;
    });
  });

  if (count === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--slate-400); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--navy-900);">No services matching "${searchQuery}"</h3>
        <p style="color: var(--slate-600);">Try searching for "Implant", "Whitening", "Braces", or "TMJ"</p>
      </div>
    `;
  } else {
    grid.innerHTML = html;
  }
}

// Global search input listener
document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "service-search-input") {
    const val = e.target.value;
    const activeTab = document.querySelector(".tab-btn.active")?.getAttribute("data-category") || "all";
    renderServices(activeTab, val);
  }
});

function escapeString(str) {
  return str.replace(/'/g, "\\'");
}

// --- 4. Select Service Micro-CTA Handler ---
window.selectServiceAndScroll = function(serviceName) {
  const dropdowns = [document.getElementById("booking-service"), document.getElementById("hero-service")];
  dropdowns.forEach(dropdown => {
    if (dropdown) {
      for (let i = 0; i < dropdown.options.length; i++) {
        if (dropdown.options[i].text.includes(serviceName)) {
          dropdown.selectedIndex = i;
          break;
        }
      }
    }
  });

  const bookingSection = document.getElementById("booking");
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: "smooth" });
  }
};

// --- 5. Populate Booking Form Dropdown ---
function populateFormServiceDropdown() {
  const selects = [document.getElementById("booking-service"), document.getElementById("hero-service")];
  
  selects.forEach(select => {
    if (!select) return;
    let html = `<option value="" disabled selected>Select dental concern or service...</option>`;
    SERVICES_DATA.forEach(cat => {
      html += `<optgroup label="${cat.category}">`;
      cat.services.forEach(srv => {
        html += `<option value="${srv.name}">${srv.name}</option>`;
      });
      html += `</optgroup>`;
    });
    select.innerHTML = html;
  });
}

// --- 6. Set Date Input Limits ---
function setupDateLimits() {
  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }
}

// --- 7. Interactive Before/After Whitening Slider ---
function setupBeforeAfterSlider() {
  const container = document.getElementById("ba-container");
  const afterLayer = document.getElementById("ba-after-layer");
  const handle = document.getElementById("ba-handle");

  if (!container || !afterLayer || !handle) return;

  let isDragging = false;

  const updateSlider = (x) => {
    const rect = container.getBoundingClientRect();
    let position = x - rect.left;
    if (position < 0) position = 0;
    if (position > rect.width) position = rect.width;
    const percentage = (position / rect.width) * 100;
    afterLayer.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    updateSlider(x);
  };

  container.addEventListener("mousedown", (e) => {
    isDragging = true;
    onMove(e);
  });

  container.addEventListener("touchstart", (e) => {
    isDragging = true;
    onMove(e);
  });

  window.addEventListener("mouseup", () => isDragging = false);
  window.addEventListener("touchend", () => isDragging = false);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("touchmove", onMove);
}

// --- 8. Appointment Booking Form Handling ---
function setupBookingForms() {
  const forms = [
    document.getElementById("hero-booking-form"),
    document.getElementById("appointment-form"),
    document.getElementById("auto-welcome-form")
  ];

  forms.forEach(form => {
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('input[type="text"]');
      const phoneInput = form.querySelector('input[type="tel"]');
      const serviceSelect = form.querySelector('select');

      const name = nameInput ? nameInput.value : "Patient";
      const phone = phoneInput ? phoneInput.value : "";
      const service = serviceSelect ? serviceSelect.value : "Dental Consultation";

      const refId = "ADC-" + Math.floor(100000 + Math.random() * 900000);

      document.getElementById("modal-ref-id").innerText = refId;
      document.getElementById("modal-patient-name").innerText = name;
      document.getElementById("modal-slot-details").innerText = `${service} (${phone})`;

      if (form.id === "auto-welcome-form") {
        closeWelcomeModal();
      }

      openModal("success-modal");
      form.reset();
    });
  });
}

// --- 9. Modal Management ---
window.openModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
  }
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
  }
};

// --- 10. Exit-Intent Popup ---
function setupExitIntent() {
  let hasTriggered = false;
  document.addEventListener("mouseleave", (e) => {
    if (e.clientY <= 10 && !hasTriggered && window.innerWidth > 768) {
      hasTriggered = true;
      openModal("exit-intent-modal");
    }
  });
}

// --- 13. Testimonial Video Reels Carousel Slider ---
let currentReelIndex = 0;

window.slideReels = function(direction) {
  const track = document.getElementById("reels-slider-track");
  if (!track) return;
  
  const slides = track.querySelectorAll(".reel-slide");
  if (!slides.length) return;

  currentReelIndex += direction;
  if (currentReelIndex < 0) currentReelIndex = slides.length - 1;
  if (currentReelIndex >= slides.length) currentReelIndex = 0;

  const targetSlide = slides[currentReelIndex];
  track.scrollTo({
    left: targetSlide.offsetLeft - (track.offsetWidth - targetSlide.offsetWidth) / 2,
    behavior: "smooth"
  });

  updateSliderDots(currentReelIndex);
};

window.goToReelSlide = function(index) {
  const track = document.getElementById("reels-slider-track");
  if (!track) return;
  
  const slides = track.querySelectorAll(".reel-slide");
  if (!slides.length || index < 0 || index >= slides.length) return;

  currentReelIndex = index;
  const targetSlide = slides[currentReelIndex];
  track.scrollTo({
    left: targetSlide.offsetLeft - (track.offsetWidth - targetSlide.offsetWidth) / 2,
    behavior: "smooth"
  });

  updateSliderDots(currentReelIndex);
};

window.slideGoogleReviews = function(direction) {
  const track = document.getElementById("google-reviews-track");
  if (!track) return;

  const scrollAmount = 290 * direction;
  track.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
};

function updateSliderDots(activeIndex) {
  const dots = document.querySelectorAll(".slider-dot");
  dots.forEach((dot, idx) => {
    if (idx === activeIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

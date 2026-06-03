/* ============================================================
   Apple China Official Website Clone — Main JavaScript
   学号：24111302044  姓名：尹文静
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initSubnavScroll();
  initModals();
  initSmoothScroll();
  initFeatureAnimation();
});

// --- Mobile Hamburger Menu ---
function initMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".globalnav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      toggle.classList.remove("active");
      navLinks.classList.remove("open");
    }
  });
}

// --- Sub-navigation horizontal scroll on iPhone page ---
function initSubnavScroll() {
  const subnavItems = document.querySelectorAll(".subnav-item");
  if (subnavItems.length === 0) return;

  subnavItems.forEach((item) => {
    item.addEventListener("click", function () {
      subnavItems.forEach((i) => i.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

// --- Modal / Toast functionality ---
function initModals() {
  const overlay = document.querySelector(".modal-overlay");
  const closeBtns = document.querySelectorAll(".modal-close");

  if (!overlay) return;

  // Show modal for "购买" (Buy) buttons
  document.querySelectorAll(".btn-primary, .btn-outline, .btn-light-outline").forEach((btn) => {
    // Skip "进一步了解" buttons on index.html — they navigate
    const text = btn.textContent.trim();
    if (text.includes("进一步了解") && btn.closest(".hero") && window.location.pathname.includes("index")) {
      return; // Let the link navigate
    }
    if (text.includes("进一步了解") && btn.hasAttribute("href") && btn.getAttribute("href") !== "#") {
      return; // Link navigates
    }
    if (text.includes("购买") || (!btn.hasAttribute("href") || btn.getAttribute("href") === "#")) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        showModal("此功能为演示用途", "这是Apple官网复刻项目，购买功能暂未实现。感谢您的关注！");
      });
    }
  });

  // Close modal
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) hideModal();
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", hideModal);
  });

  // ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideModal();
  });
}

function showModal(title, message) {
  const overlay = document.querySelector(".modal-overlay");
  if (!overlay) return;
  overlay.querySelector("h3").textContent = title;
  overlay.querySelector("p").textContent = message;
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

function hideModal() {
  const overlay = document.querySelector(".modal-overlay");
  if (!overlay) return;
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

// --- Smooth scroll for anchor links ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// --- Intersection Observer for feature section animations ---
function initFeatureAnimation() {
  const sections = document.querySelectorAll(".feature-section");

  if (sections.length === 0) return;
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.15 }
  );

  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    observer.observe(section);
  });
}

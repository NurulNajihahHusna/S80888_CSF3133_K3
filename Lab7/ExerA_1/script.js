/* =========================================================
   RUANG PULANG — EXTERNAL JAVASCRIPT (LAB EXERCISE 7)
   Mengawal: Automatic Slideshow, Progress Bar, Collapsible,
   Side Nav Active State & Member Sign-Up Feedback
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initSlideshow();
  initProgressBars();
  initCollapsibleSections();
  initSideNavActiveState();
  initMemberSignupForm();
});

/* ---------------------------------------------------------
   1. AUTOMATIC SLIDESHOW (5 ITEM MENU RUANG PULANG)
   --------------------------------------------------------- */
function initSlideshow() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (!slides.length) return;

  let currentIndex = 0;
  const intervalMs = 4000;
  let autoSlideTimer;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, intervalMs);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.getAttribute("data-index"));
      if (!Number.isNaN(targetIndex)) {
        showSlide(targetIndex);
        startAutoSlide();
      }
    });
  });

  showSlide(0);
  startAutoSlide();
}

/* ---------------------------------------------------------
   2. PROGRESS BAR ANIMATION (DAILY READINESS & CALM METER)
   --------------------------------------------------------- */
function initProgressBars() {
  const progressSection = document.getElementById("progress-section");
  const fills = document.querySelectorAll(".progress-fill");
  const values = document.querySelectorAll(".progress-value");

  if (!progressSection || !fills.length) return;

  let hasAnimated = false;

  function animateBars() {
    if (hasAnimated) return;
    hasAnimated = true;

    fills.forEach((fill, idx) => {
      const targetWidth = Number(fill.getAttribute("data-width")) || 0;
      requestAnimationFrame(() => {
        fill.style.width = `${targetWidth}%`;
      });

      const counterEl = values[idx];
      if (counterEl) {
        animateCounter(counterEl, targetWidth, 1050);
      }
    });
  }

  function animateCounter(el, target, duration) {
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = Math.round(progress * target);
      el.textContent = `${currentValue}%`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}%`;
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBars();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(progressSection);
  } else {
    animateBars();
  }
}

/* ---------------------------------------------------------
   3. COLLAPSIBLE SECTION (FAQ & VISIT INFO)
   --------------------------------------------------------- */
function initCollapsibleSections() {
  const triggers = document.querySelectorAll(".collapsible-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".collapsible-item");
      if (!item) return;

      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

/* ---------------------------------------------------------
   4. SIDE NAVIGATION ACTIVE LINK HIGHLIGHT ON SCROLL
   --------------------------------------------------------- */
function initSideNavActiveState() {
  const sections = document.querySelectorAll("header[id], section[id]");
  const navLinks = document.querySelectorAll(".side-nav .nav-link");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let currentId = "";

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 180 && rect.bottom >= 120) {
        currentId = section.getAttribute("id");
      }
    });

    if (currentId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });
    }
  });
}

/* ---------------------------------------------------------
   5. FORM ON IMAGE VALIDATION & INTERACTIVE FEEDBACK
   --------------------------------------------------------- */
function initMemberSignupForm() {
  const form = document.getElementById("memberSignupForm");
  const feedback = document.getElementById("formFeedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("memberName");
    const emailInput = document.getElementById("memberEmail");
    const passwordInput = document.getElementById("memberPassword");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value : "";

    feedback.classList.remove("success", "error");

    if (!name) {
      feedback.textContent = "Please enter your name before signing up.";
      feedback.classList.add("error");
      return;
    }

    if (!email || !email.includes("@")) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.classList.add("error");
      return;
    }

    if (password.length < 6) {
      feedback.textContent = "Password must be at least 6 characters long.";
      feedback.classList.add("error");
      return;
    }

    feedback.textContent = `Welcome to Ruang Pulang, ${name}! Your calm member pass is ready.`;
    feedback.classList.add("success");
    form.reset();
  });
}
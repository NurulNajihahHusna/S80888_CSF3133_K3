// FutureTech Solutions - Interactive UI Controllers

document.addEventListener("DOMContentLoaded", () => {
  initServiceFilters();
  initQuoteModalPrefill();
  initContactFormValidation();
  initMobileNavAutoClose();
});

/**
 * Filters consulting service cards by category
 */
function initServiceFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".service-item");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.remove("active", "btn-dark");
        b.classList.add("btn-outline-dark");
      });
      btn.classList.add("active", "btn-dark");
      btn.classList.remove("btn-outline-dark");

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("d-none", !matches);
      });
    });
  });
}

/**
 * Captures the selected service into the modal and transfers it to the contact form.
 */
function initQuoteModalPrefill() {
  const modalLabel = document.getElementById("modalServiceName");
  const prefillBtn = document.getElementById("prefillContactBtn");
  const serviceSelect = document.getElementById("serviceSelect");
  let selectedService = "";

  document.querySelectorAll(".request-quote-btn").forEach((button) => {
    button.addEventListener("click", () => {
      selectedService = button.dataset.service || "";
      if (modalLabel) modalLabel.textContent = selectedService;
    });
  });

  prefillBtn?.addEventListener("click", () => {
    if (serviceSelect && selectedService) {
      serviceSelect.value = selectedService;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });
}

/**
 * Runs Bootstrap validation and shows a non-blocking confirmation banner.
 */
function initContactFormValidation() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("fullName")?.value.trim() || "there";
    const service = document.getElementById("serviceSelect")?.value || "your inquiry";

    feedback.textContent = `Thanks, ${name}! Your request for "${service}" has been logged locally for this lab demo.`;
    feedback.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
}

/**
 * Collapses the Bootstrap navbar after clicking a section link on mobile viewports.
 */
function initMobileNavAutoClose() {
  const navCollapse = document.getElementById("navMenu");
  if (!navCollapse) return;

  navCollapse.querySelectorAll("a.nav-link, a.btn").forEach((link) => {
    link.addEventListener("click", () => {
      const instance = bootstrap.Collapse.getInstance(navCollapse);
      if (instance && window.innerWidth < 992) {
        instance.hide();
      }
    });
  });
}
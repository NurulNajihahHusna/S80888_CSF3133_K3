document.addEventListener("DOMContentLoaded", () => {
  // 1. Automatically keep the footer copyright year current
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar menu automatically after tapping a navigation link
  const navCollapseEl = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  // 3. Pre-select room type in the booking form when clicking a room "Book" button or offer CTA
  const roomSelect = document.getElementById("roomType");
  const selectRoomButtons = document.querySelectorAll(".select-room-btn");
  selectRoomButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room-select");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
        roomSelect.classList.remove("is-invalid");
      }
    });
  });

  // 4. Bootstrap form validation and confirmation alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
        return;
      }

      bookingForm.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});
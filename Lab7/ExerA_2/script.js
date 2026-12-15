let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }

  setTimeout(showSlides, 3000);
}

showSlides();

let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-progress");
const bar = document.getElementById("bar");
const statusText = document.getElementById("progress-status");

function updateProgressUI() {
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";

  if (progress >= 100) {
    statusText.textContent = "Progress: 100% — Registration Full!";
    joinBtn.disabled = true;
  } else {
    statusText.textContent = "Current Progress: " + progress + "%";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (panel && panel.classList.contains("content")) {
      const isOpen = panel.style.display === "block";
      panel.style.display = isOpen ? "none" : "block";
    }
  });
});
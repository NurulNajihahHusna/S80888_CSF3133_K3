const form = document.getElementById("volunteer-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const stationSelect = document.getElementById("station");
const feedback = document.getElementById("form-feedback");
const searchInput = document.getElementById("search-input");
const list = document.getElementById("volunteer-list");
const emptyState = document.getElementById("empty-state");
const countSpan = document.getElementById("volunteer-count");

function updateRosterState() {
  const items = Array.from(list.querySelectorAll(".roster-item"));
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  items.forEach(function (item) {
    const searchableText = item.dataset.search || "";
    const matches = searchableText.includes(query);
    item.style.display = matches ? "flex" : "none";
    if (matches) {
      visibleCount++;
    }
  });

  countSpan.textContent = String(items.length);
  emptyState.style.display = visibleCount === 0 ? "block" : "none";
}

function setFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = type ? "feedback " + type : "feedback";
}

function createVolunteerItem(name, email, station) {
  const li = document.createElement("li");
  li.className = "roster-item";
  li.dataset.search = (name + " " + email + " " + station).toLowerCase();

  const infoDiv = document.createElement("div");

  const titleEl = document.createElement("strong");
  titleEl.textContent = name;

  const emailEl = document.createElement("div");
  emailEl.className = "muted";
  emailEl.textContent = email;

  const badgeEl = document.createElement("span");
  badgeEl.className = "badge";
  badgeEl.textContent = station;

  infoDiv.appendChild(titleEl);
  infoDiv.appendChild(emailEl);
  infoDiv.appendChild(badgeEl);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", function () {
    li.remove();
    updateRosterState();
  });

  li.appendChild(infoDiv);
  li.appendChild(removeBtn);

  return li;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const station = stationSelect.value;

  if (!name) {
    setFeedback("Please enter the volunteer's full name.", "error");
    nameInput.focus();
    return;
  }

  if (!email || !email.includes("@") || !email.includes(".")) {
    setFeedback("Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }

  if (!station) {
    setFeedback("Please select an assigned station.", "error");
    stationSelect.focus();
    return;
  }

  const item = createVolunteerItem(name, email, station);
  list.appendChild(item);

  form.reset();
  setFeedback("Volunteer added to roster.", "success");
  updateRosterState();
});

searchInput.addEventListener("input", updateRosterState);

updateRosterState();
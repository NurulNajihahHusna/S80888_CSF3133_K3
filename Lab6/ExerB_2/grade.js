// Fills the mark field with a random whole number from 0 to 100
function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Validates name & mark inputs, calculates grade, sets result color, and shows timestamp
function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  let mark = Number(markInput);

  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Green for A and B, orange for C, red for F
  let resultColor;
  if (grade === "A" || grade === "B") {
    resultColor = "green";
  } else if (grade === "C") {
    resultColor = "orange";
  } else {
    resultColor = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = resultColor;

  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return false;
}

// Renders all four grade rows (A, B, C, F)
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}
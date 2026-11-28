// Error 1 (grade.html, Line 19): changed file named "grades.js" to "grade.js".
// Error 2 (grade.html, Line 19): <button onclick="showtable()"> change "showtable()" to function "showTable()".
// Error 3 (grade.js, Line 3): Syntax error using ")" instead of "]" in document.forms["gradeForm"]["mark").value.
// Error 4 (grade.js, Line 4): Assignment operator "=" was used instead of comparison "===" in if (name = "")
// Error 5 (grade.js, Line 10): Misspelled function "isNan(mark)" instead of "isNaN(mark)" (capital N).
// Error 6 (grade.js, Line 12): Missing closing brace "}" for the if (isNaN(mark)) block before validating mark.
// Error 7 (grade.js, Line 13): Used logical AND "&&" instead of logical OR "||" in (mark < 0 && mark > 100); (single number cannot be both less than 0 and greater than 100 at the same time).
// Error 8 (grade.js, Line 23): Missing closing parenthesis ")" in else if (mark >= 50.
// Error 9 (grade.js, Line 24): change grade "c" to "C".
// Error 10 (grade.js, Line 29): Misspelled DOM method "document.getElementByID(...)" instead of "document.getElementById(...)".
// Error 11 (grade.js, Line 30): Missing quotes around string literals in name + got grade + grade (should be name + " got grade " + grade).
// Error 12 (grade.js, Line 31): Misspelled CSS property "style.colour" instead of "style.color".
// Error 13 (grade.js, Line 38): Loop started at "let i = 1" instead of "let i = 0", skipping index 0 (Grade A) in the grade table.
// Error 14 (grade.js, Line 42): Misspelled DOM property ".innerHtml" instead of ".innerHTML".

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  let mark = Number(markInput);

  if (markInput === "" || isNaN(mark)) {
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

  document.getElementById("result").innerHTML = name + " got grade " + grade;
  document.getElementById("result").style.color = "green";
  return false; // Keeps result visible on the page without reloading
}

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
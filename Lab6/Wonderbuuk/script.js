const questions = [
  {
    question: "Gajah terbang dengan apa?",
    options: ["Dengan sayap yang besar", "Dengan susah payah", "Dengan bantuan burung", "Dengan belon udara panas"],
    answer: "Dengan susah payah"
  },
  {
    question: "Benda apakah yang apabila ditarik akan jadi panjang, dan apabila dilepaskan akan jadi pendek?",
    options: ["tali pinggang", "tali kasut", "getah", "pita pengukur"],
    answer: "getah"
  },
  {
    question: "Apakah benda yang masuk berwarna hitam, tetapi keluar berwarna merah?",
    options: ["dapur arang", "sirih pinang", "kereta api", "kasut hitam"],
    answer: "sirih pinang"
  },
  {
    question: "Bila kita sebut sahaja namanya, benda itu terus hilang. Apakah dia?",
    options: ["bayang-bayang", "angin", "malam", "senyap"],
    answer: "senyap"
  },
  {
    question: "Aku mempunyai leher tetapi tiada kepala, mempunyai badan tetapi tiada kaki. Siapakah aku?",
    options: ["baju kemeja", "botol", "gitar", "pasu bunga"],
    answer: "botol"
  }
];

const TIME_PER_QUESTION = 15;

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;
let hasAnswered = false;

const questionCounterEl = document.getElementById("question-counter");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackTextEl = document.getElementById("feedback-text");
const scoreDisplayEl = document.getElementById("score-display");
const finalResultEl = document.getElementById("final-result");

const startBtn = document.getElementById("start-btn");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");

function shuffleQuestions() {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function startTimer() {
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = `Time Left: ${timeLeft}s`;
  timerEl.classList.remove("warning");

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 5) {
      timerEl.classList.add("warning");
    }

    if (timeLeft <= 0) {
      stopTimer();
      handleTimeExpired();
    }
  }, 1000);
}

function updateScoreDisplay() {
  scoreDisplayEl.textContent = `Markah: ${score} / ${shuffledQuestions.length}`;
}

function displayQuestion() {
  hasAnswered = false;
  const currentQ = shuffledQuestions[currentQuestionIndex];

  questionCounterEl.textContent = `Soalan ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
  questionTextEl.textContent = currentQ.question;
  optionsContainerEl.innerHTML = "";

  feedbackTextEl.textContent = "Pilih dan hantar jawapan.";
  feedbackTextEl.className = "feedback-text";

  submitBtn.disabled = false;
  nextBtn.disabled = true;

  currentQ.options.forEach((option, idx) => {
    const optionId = `option-${currentQuestionIndex}-${idx}`;

    const label = document.createElement("label");
    label.className = "option-label";
    label.setAttribute("for", optionId);

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quizOption";
    radio.id = optionId;
    radio.value = option;

    radio.addEventListener("change", () => {
      document.querySelectorAll(".option-label").forEach((el) => {
        el.classList.remove("selected");
      });
      label.classList.add("selected");
    });

    const span = document.createElement("span");
    span.textContent = option;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainerEl.appendChild(label);
  });

  startTimer();
}

function highlightOptions(selectedValue, correctAnswer) {
  const labels = optionsContainerEl.querySelectorAll(".option-label");
  labels.forEach((label) => {
    const input = label.querySelector("input");
    input.disabled = true;
    label.classList.remove("selected");

    if (input.value === correctAnswer) {
      label.classList.add("correct");
    } else if (selectedValue && input.value === selectedValue && selectedValue !== correctAnswer) {
      label.classList.add("wrong");
    }
  });
}

function handleTimeExpired() {
  if (hasAnswered) return;
  hasAnswered = true;

  const currentQ = shuffledQuestions[currentQuestionIndex];
  highlightOptions(null, currentQ.answer);

  feedbackTextEl.textContent = `Masa tamat! Jawapan: ${currentQ.answer}`;
  feedbackTextEl.className = "feedback-text wrong";

  submitBtn.disabled = true;
  nextBtn.disabled = false;
  updateScoreDisplay();
}

function checkAnswer() {
  if (hasAnswered) return;

  const selectedRadio = optionsContainerEl.querySelector('input[name="quizOption"]:checked');
  if (!selectedRadio) {
    feedbackTextEl.textContent = "Sila teka jawapan sebelum hantar.";
    feedbackTextEl.className = "feedback-text wrong";
    return;
  }

  hasAnswered = true;
  stopTimer();

  const currentQ = shuffledQuestions[currentQuestionIndex];
  const userAnswer = selectedRadio.value;
  highlightOptions(userAnswer, currentQ.answer);

  if (userAnswer === currentQ.answer) {
    score++;
    feedbackTextEl.textContent = "Yeayy, awak betul.";
    feedbackTextEl.className = "feedback-text correct";
  } else {
    feedbackTextEl.textContent = `Salah. Jawapan: ${currentQ.answer}`;
    feedbackTextEl.className = "feedback-text wrong";
  }

  updateScoreDisplay();
  submitBtn.disabled = true;
  nextBtn.disabled = false;
}

function finishQuiz() {
  stopTimer();
  optionsContainerEl.innerHTML = "";
  questionTextEl.textContent = "Teka teki tamat!";
  questionCounterEl.textContent = `Tamat (${shuffledQuestions.length} soalan)`;
  timerEl.textContent = "Time Left: 0s";
  timerEl.classList.remove("warning");

  submitBtn.disabled = true;
  nextBtn.disabled = true;
  startBtn.disabled = false;
  startBtn.textContent = "Ulang";

  const percentage = Math.round((score / shuffledQuestions.length) * 100);
  feedbackTextEl.textContent = "Lihat markah atau tekan ulang untuk mula semula.";
  feedbackTextEl.className = "feedback-text";
  finalResultEl.textContent = `Markah: ${score} dari ${shuffledQuestions.length} (${percentage}%)`;
}

function nextQuestion() {
  stopTimer();
  updateScoreDisplay();
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    finishQuiz();
  }
}

function startQuiz() {
  stopTimer();
  shuffledQuestions = shuffleQuestions();
  currentQuestionIndex = 0;
  score = 0;
  hasAnswered = false;
  finalResultEl.textContent = "";
  startBtn.textContent = "Ulang";

  updateScoreDisplay();
  displayQuestion();
}

startBtn.addEventListener("click", startQuiz);
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
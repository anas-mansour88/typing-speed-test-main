let passagesData = data;
let currentDifficulty = "easy";
let currentText = "";
let timerStarted = false;
let time = 60;

const textarea = document.getElementById("textarea");
const passageDiv = document.getElementById("passage");
const WPMDisplay = document.getElementById("WPM");
const AccuracyDisplay = document.getElementById("Accuracy");
const TimeDisplay = document.getElementById("Time");
const restartBtn = document.getElementById("restart");

// أزرار الصعوبة
const diffBtns = document.querySelectorAll(".grop button");

function loadRandomPassage() {
  const passages = passagesData[currentDifficulty];
  const randomIndex = Math.floor(Math.random() * passages.length);
  currentText = passages[randomIndex].text;
  renderPassage("");
  textarea.value = "";
  timerStarted = false;
  time = 60;
  TimeDisplay.textContent = time;
  WPMDisplay.textContent = 0;
  AccuracyDisplay.textContent = 100;
  textarea.disabled = false;
}

function renderPassage(typedText) {
  let html = "";
  for (let i = 0; i < currentText.length; i++) {
    const char = currentText[i];
    if (i < typedText.length) {
      html += `<span class="${typedText[i] === char ? "correct" : "incorrect"}">${char}</span>`;
    } else {
      html += `<span>${char}</span>`;
    }
  }
  passageDiv.innerHTML = html;
}

textarea.addEventListener("input", () => {
  const typedText = textarea.value;
  renderPassage(typedText);
  checkTyping(typedText);

  if (!timerStarted) {
    startTimer();
    timerStarted = true;
  }
});

function checkTyping(typedText) {
  let correct = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === currentText[i]) correct++;
  }
  const accuracy = Math.floor((correct / currentText.length) * 100);
  AccuracyDisplay.textContent = accuracy;

  const wordsTyped = typedText.trim().split(/\s+/).length;
  const timeElapsed = 60 - time;
  const wpm = timeElapsed > 0 ? Math.floor((wordsTyped / timeElapsed) * 60) : 0;
  WPMDisplay.textContent = wpm;
}

function startTimer() {
  const interval = setInterval(() => {
    time--;
    TimeDisplay.textContent = time;
    if (time === 0) {
      clearInterval(interval);
      textarea.disabled = true;
    }
  }, 1000);
}

// زر إعادة التشغيل
restartBtn.addEventListener("click", loadRandomPassage);
restartBtn.addEventListener("click", () => {
  // إعادة ضبط المؤقت وحقول الإحصائيات
  time = 60;
  TimeDisplay.textContent = time;
  WPMDisplay.textContent = 0;
  AccuracyDisplay.textContent = 100;
  timerStarted = false;

  // إعادة تمكين الـ textarea
  textarea.disabled = false;
  textarea.value = "";

  // تحميل نص جديد
  loadRandomPassage();
});

// اختيار الصعوبة ديناميكيًا
diffBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    diffBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentDifficulty = btn.textContent.trim().toLowerCase();
    loadRandomPassage();
  });
});

// بدء أول نص
loadRandomPassage();

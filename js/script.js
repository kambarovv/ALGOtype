const textEl = document.getElementById("text");
const inputEl = document.getElementById("input");
const timerEl = document.getElementById("timer");
const resultEl = document.getElementById("result");

let mode = "time";
let value = 30;
let time = value;
let timer = null;
let started = false;

let mistakes = {};
let correctChars = 0;

/* WORD SET */
const words = {
  easy: ["cat","dog","sun","book","pen","cup","car"],
  medium: ["system","design","future","logic","random","market"],
  hard: ["architecture","synchronization","implementation","configuration"]
};

let difficulty = "medium";

/* GENERATE TEXT */
function generateText() {
  let arr = words[difficulty];
  let count = mode === "words" ? value : 40;

  let result = [];
  for (let i = 0; i < count; i++) {
    result.push(arr[Math.floor(Math.random() * arr.length)]);
  }

  textEl.innerHTML = "";

  result.join(" ").split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    textEl.appendChild(span);
  });
}

/* TIMER */
function startTimer() {
  if (!started && mode === "time") {
    started = true;
    timer = setInterval(() => {
      time--;
      timerEl.textContent = time + "s";
      if (time <= 0) finish();
    }, 1000);
  }
}

/* INPUT */
inputEl.addEventListener("input", () => {
  startTimer();

  const spans = textEl.querySelectorAll("span");
  const input = inputEl.value;

  correctChars = 0;

  spans.forEach((span, i) => {
    const char = input[i];

    span.classList.remove("correct", "incorrect");

    if (!char) return;

    if (char === span.innerText) {
      span.classList.add("correct");
      correctChars++;
    } else {
      span.classList.add("incorrect");
      mistakes[span.innerText] = (mistakes[span.innerText] || 0) + 1;
    }
  });

  if (mode === "words" && input.length >= spans.length) {
    finish();
  }
});

/* FINISH */
function finish() {
  clearInterval(timer);
  inputEl.disabled = true;

  const minutes = value / 60;
  const wpm = Math.round((correctChars / 5) / minutes);
  const accuracy = Math.round((correctChars / inputEl.value.length) * 100);

  resultEl.classList.remove("hidden");

  resultEl.innerHTML = `
    <h2>Results</h2>
    <p>WPM: ${wpm}</p>
    <p>Accuracy: ${accuracy}%</p>
    <p>Mistakes: ${JSON.stringify(mistakes)}</p>
    <button onclick="location.reload()">Restart</button>
  `;
}

/* RESET */
function reset() {
  clearInterval(timer);
  started = false;
  time = value;
  inputEl.value = "";
  inputEl.disabled = false;
  mistakes = {};

  timerEl.textContent = mode === "time" ? value + "s" : value + "w";
  generateText();
}

document.getElementById("restartBtn").onclick = reset;

/* KEYS */
document.addEventListener("keydown", (e) => {
  if (["Escape","Enter","Tab"].includes(e.key)) {
    e.preventDefault();
    reset();
  }
});

/* MODE */
document.querySelectorAll("[data-mode]").forEach(btn => {
  btn.onclick = () => {
    mode = btn.dataset.mode;
    value = mode === "words" ? 25 : 30;
    reset();
  };
});

/* TIME */
document.querySelectorAll("[data-time]").forEach(btn => {
  btn.onclick = () => {
    value = +btn.dataset.time;
    reset();
  };
});

/* DIFFICULTY */
document.querySelectorAll(".diff").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".diff").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    difficulty = btn.dataset.diff;
    reset();
  };
});

/* FOCUS */
document.body.addEventListener("click", () => inputEl.focus());

reset();
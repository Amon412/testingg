// TIME
function updateTime() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes().toString().padStart(2, "0");
  let ampm = h >= 12 ? "p.m." : "a.m.";
  h = h % 12 || 12;
  document.getElementById("time").textContent = `${h}.${m} ${ampm}`;
}
setInterval(updateTime, 1000);
updateTime();

// PAGE SWITCH
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// PAGE 1 LOGIC
let yesScale = 1;
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

function moveNo() {
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 80 + "%";
  yesScale += 0.2;
  yesBtn.style.transform = `scale(${yesScale})`;
}

noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("touchstart", moveNo);

yesBtn.onclick = () => {
  showPage("page2");
  startCountdown();
};

// PAGE 2 COUNTDOWN
function startCountdown() {
  const cd = document.getElementById("countdown");
  let n = 3;

  const interval = setInterval(() => {
    cd.textContent = n + "...";
    if (n === 0) {
      clearInterval(interval);
      showPage("page3");
      loadQuiz();
    }
    n--;
  }, 1000);
}

// QUIZ DATA (EDIT THIS)
let quizIndex = 0;
const quiz = [
  {
    q: "When we took this picture",
    img: "q1.jpg",
    answers: ["A", "B", "C"],
    correct: 1
  },
  // add 4 more
];

function loadQuiz() {
  if (quizIndex >= quiz.length) {
    showPage("page4");
    return;
  }

  const q = quiz[quizIndex];
  document.getElementById("quiz-question").textContent = q.q;
  document.getElementById("quiz-image").src = q.img;

  const ansDiv = document.getElementById("answers");
  ansDiv.innerHTML = "";

  q.answers.forEach((a, i) => {
    const btn = document.createElement("button");
    btn.textContent = a;
    btn.onclick = () => checkAnswer(btn, i);
    ansDiv.appendChild(btn);
  });
}

function checkAnswer(btn, i) {
  const correct = quiz[quizIndex].correct;
  document.querySelectorAll("#answers button").forEach((b, idx) => {
    if (idx === correct) b.style.background = "lightgreen";
    else if (idx === i) b.style.background = "salmon";
  });

  setTimeout(() => {
    quizIndex++;
    loadQuiz();
  }, 1200);
}

// FADE IN ON SCROLL
const fades = document.querySelectorAll(".fade");
window.addEventListener("scroll", () => {
  fades.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});

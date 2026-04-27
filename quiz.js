const questions = [
  {
    q: "JavaScript is a?",
    options: ["Programming Language", "Browser", "Database"],
    answer: 0
  },

  {
    q: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark"
    ],
    answer: 0
  },

  {
    q: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string"],
    answer: 0
  },
  {
    q: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets"
    ],
   answer: 0

  },
  {
    q: "Which symbol is used for single-line comment in JavaScript?",
    options: ["//", "/* */", "#"],
    answer: 0
  },
];

let index = 0;
let score = 0;

function loadQuestion() {
  const q = questions[index];
  document.getElementById("question").innerText = q.q;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(i);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(i) {
  if (i === questions[index].answer) score++;
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}

function home() {
  window.location.href = "home.html";
}

loadQuestion();

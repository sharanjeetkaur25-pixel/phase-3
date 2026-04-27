const score = localStorage.getItem("score");
document.getElementById("result").innerText =
  `You scored ${score} points`;

function restart() {
  localStorage.clear();
  window.location.href = "quiz.html";
}

function home() {
  window.location.href = "home.html";
}

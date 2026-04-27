const quotes = [
    "You don’t find your path—you notice where you keep returning when no one’s watching.",
    "Some people aren’t late bloomers—they’re just growing in the wrong soil.",
    "Your comfort zone isn’t safe, it’s just familiar.",
    "You can outgrow a version of yourself without hating who you used to be.",
    "Clarity doesn’t come from thinking more—it comes from doing more.",
    "You don’t need more time—you need fewer distractions.",
    "Most overthinking is just fear wearing a thinking mask.",
    "If it drains you more than it builds you, it’s not dedication—it’s attachment.",
    "Growth feels like loss before it feels like progress.",
    "Peace isn’t found—it’s protected."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

function home() {
  window.location.href = "home.html";
}
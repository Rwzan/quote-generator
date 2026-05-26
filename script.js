const quotes = [
  "Believe in yourself ✨",
  "Success is a journey, not a destination.",
  "Stay focused and never give up.",
  "Small steps every day lead to big results.",
  "Push yourself, because no one else will do it for you.",
  "Dream big. Work hard. Stay humble.",
  "You are capable of amazing things.",
  "Code your dreams into reality 💻",
"Keep going, you're doing better than you think.",
"Discipline beats motivation."
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[randomIndex];
}
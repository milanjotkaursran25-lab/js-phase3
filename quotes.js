// quotes array
let quotes = [
  "Believe in yourself 💪",
  "Never give up 🔥",
  "Dream big ✨",
  "Hard work pays off 💯"
];

// DOM elements (SAFE WAY)
let quoteEl = document.getElementById("quote");
let btn = document.getElementById("newQuoteBtn");

// function to generate quote
function generateQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.innerText = quotes[randomIndex];
}

// button click
btn.addEventListener("click", generateQuote);

// show quote on page load
generateQuote();

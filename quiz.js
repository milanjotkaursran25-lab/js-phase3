let questions = [
  { q: "2 + 2?", options: ["3", "4", "5"], answer: 1 },
  { q: "JS is ?", options: ["Language", "Browser", "OS"], answer: 0 },
  {
    q: "why javascript used?",
    options: ["Markup", "Programming", "Styling", "Database"],
    answer: 1
  },
  {
    q: "ful form of HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    q: "2*10-19",
    options: [
        "5",
        "11",
        "12",
        "110"
    ],
    answer: 1
  },
];

let index = 0, score = 0;

function load() {
  question.innerText = questions[index].q;
  options.innerHTML = "";

  questions[index].options.forEach((opt, i) => {
    options.innerHTML += `<button onclick="check(${i})">${opt}</button>`;
  });
}
load();

function check(i) {
  if (i === questions[index].answer) score++;
  index++;

  if (index < questions.length) load();
  else {
    localStorage.setItem("score", `You scored ${score}`);
    window.location.href = "result.html";
  }
}

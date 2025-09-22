const questions = [
  { question: "Germany", choices: ["Berlin", "Madrid", "Paris", "Rome"], answer: 0 },
  { question: "Australia", choices: ["Sydney", "Melbourne", "Brisbane", "Canberra"], answer: 3 },
  { question: "Denmark", choices: ["Oslo", "Copenhagen", "Stockholm", "Helsinki"], answer: 1 },
  { question: "Brazil", choices: ["Buenos Aires", "Lima", "Brasília", "Santiago"], answer: 2 },
  { question: "Canada", choices: ["Toronto", "Vancouver", "Montreal", "Ottawa"], answer: 3 },
  { question: "Spain", choices: ["Lisbon", "Madrid", "Barcelona", "Seville"], answer: 1 },
  { question: "Italy", choices: ["Milan", "Venice", "Rome", "Naples"], answer: 2 },
  { question: "Japan", choices: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"], answer: 2 },
  { question: "Belgium", choices: ["Brussels", "Antwerp", "Ghent", "Bruges"], answer: 0 },
  { question: "Nigeria", choices: ["Lagos", "Abuja", "Kano", "Ibadan"], answer: 1 },
];

let currentQuestionIndex = 0;
let score = 0;

const container = document.getElementById('quiz-container');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');

function updateScoreDisplay() {
  scoreEl.textContent = `Score: ${score}`;
}

function showQuestion() {
  const q = questions[currentQuestionIndex];

  container.innerHTML = `
    <p>${q.question}</p>
    <ul>
      ${q.choices.map((choice, i) => `<li class="choice" onclick="selectAnswer(${i})">${choice}</li>`).join('')}
    </ul>
  `;

  nextBtn.disabled = true;
}

function selectAnswer(choiceIndex) {
  const q = questions[currentQuestionIndex];
  const choices = document.querySelectorAll('.choice');

  choices.forEach((choiceEl, i) => {
    choiceEl.style.pointerEvents = 'none';
    if (i === q.answer) {
      choiceEl.classList.add('correct');
    } else if (i === choiceIndex) {
      choiceEl.classList.add('wrong');
    }
  });

  if (choiceIndex === q.answer) {
    score++;
    updateScoreDisplay();
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    container.innerHTML = `<h2>Quiz finished!</h2><p>Your score: ${score} / ${questions.length}</p>`;
    nextBtn.style.display = 'none';

    const restartBtn = document.createElement('button');
    restartBtn.textContent = 'Restart';
    restartBtn.id = 'restart-btn';
    restartBtn.onclick = restartQuiz;
    container.appendChild(restartBtn);
  }
});

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  updateScoreDisplay();
  nextBtn.style.display = 'inline-block';
  showQuestion();
}

updateScoreDisplay();
showQuestion();

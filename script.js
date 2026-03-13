const quizData = [
{
question: "Unscramble the word: RETPMOCU",
choices: ["Monitor", "Computer", "Keyboard", "Internet"],
answer: 1
},
{
question: "Unscramble the word: EETRNNIT",
choices: ["Internet", "Network", "Website", "Server"],
answer: 0
},
{
question: "Unscramble the word: WERAFTSO",
choices: ["Hardware", "Keyboard", "Software", "Mouse"],
answer: 2
},
{
question: "Unscramble the word: HARDWREA",
choices: ["Hardware", "Software", "Monitor", "Printer"],
answer: 0
},
{
question: "Unscramble the word: OARBDKEY",
choices: ["Keyboard", "Monitor", "Internet", "Printer"],
answer: 0
},
{
question: "Unscramble the word: UEMSO",
choices: ["Monitor", "Mouse", "Network", "Website"],
answer: 1
},
{
question: "Unscramble the word: RINPRTE",
choices: ["Printer", "Router", "Server", "Laptop"],
answer: 0
},
{
question: "Unscramble the word: NOMTIRO",
choices: ["Internet", "Monitor", "Network", "Software"],
answer: 1
},
{
question: "Unscramble the word: EBSIWT",
choices: ["Website", "Server", "Laptop", "Keyboard"],
answer: 0
},
{
question: "Unscramble the word: ETWOKNR",
choices: ["Network", "Router", "Internet", "Software"],
answer: 0
}
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

function loadQuestion() {
    answered = false;
    resultEl.textContent = "";
    nextBtn.style.display = "none";

    let q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    choicesEl.innerHTML = "";

    q.choices.forEach((choice, index) => {
        let button = document.createElement("button");
        button.textContent = choice;
        button.onclick = () => checkAnswer(index);
        choicesEl.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;
    answered = true;

    if (selected === quizData[currentQuestion].answer) {
        resultEl.textContent = "Correct!";
        resultEl.style.color = "green";
        score++;
    } else {
        resultEl.textContent = "Wrong!";
        resultEl.style.color = "red";
    }

    nextBtn.style.display = "inline-block";
}

nextBtn.onclick = function() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
};

function showScore() {
    questionEl.textContent = "Quiz Finished!";
    choicesEl.innerHTML = "";
    resultEl.textContent = "";
    nextBtn.style.display = "none";
    scoreEl.textContent = `Your Score: ${score}/${quizData.length}`;
}

restartBtn.onclick = function() {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = "";
    loadQuestion();
};

loadQuestion();
// Questions Array
const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correct: 0
    },
    {
        question: "Which CSS property is used to change text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2
    },
    {
        question: "What is the correct syntax for referring to an external script?",
        options: ["<script src=\"file.js\">", "<script href=\"file.js\">", "<script name=\"file.js\">", "<script link=\"file.js\">"],
        correct: 0
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');", "alertBox('Hello World');"],
        correct: 1
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "-", "=", "x"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

// Shuffle Questions
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

// Start Timer
function startTimer() {
    timeLeft = 30;
    document.getElementById('time-remaining').textContent = timeLeft;
    
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('time-remaining').textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer(-1); // Auto-submit as incorrect
        }
    }, 1000);
}

// Display Question
function displayQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question').textContent = q.question;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsDiv.appendChild(optionDiv);
    });
    
    document.getElementById('feedback').style.display = 'none';
    document.getElementById('feedback').className = '';
    document.getElementById('next-btn').disabled = true;
}

// Select Option
function selectOption(index) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    
    checkAnswer(index);
}

// Check Answer
function checkAnswer(selectedIndex) {
    clearInterval(timer);
    
    const q = questions[currentQuestion];
    const options = document.querySelectorAll('.option');
    const feedback = document.getElementById('feedback');
    
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));
    
    if (selectedIndex === q.correct) {
        score++;
        feedback.textContent = '✓ Correct!';
        feedback.className = 'correct';
        options[selectedIndex].classList.add('correct');
    } else {
        feedback.textContent = '✗ Incorrect! The correct answer was: ' + q.options[q.correct];
        feedback.className = 'incorrect';
        if (selectedIndex >= 0) {
            options[selectedIndex].classList.add('incorrect');
        }
        options[q.correct].classList.add('correct');
    }
    
    document.getElementById('next-btn').disabled = false;
}

// Next Question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        displayQuestion();
        startTimer();
        document.getElementById('next-btn').disabled = true;
    } else {
        showScore();
    }
}

// Show Score
function showScore() {
    document.getElementById('quiz-section').style.display = 'none';
    document.getElementById('score-section').style.display = 'block';
    document.getElementById('final-score').textContent = score + ' / ' + questions.length;
}

// Start Quiz
function startQuiz() {
    shuffleQuestions();
    currentQuestion = 0;
    score = 0;
    displayQuestion();
    startTimer();
}

// Initialize quiz when page loads
window.onload = startQuiz;

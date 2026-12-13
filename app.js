// Data for Lesson 1 (Greetings)
const lessonData = [
    {
        question: "What does 'Salam' (سلام) mean?",
        options: ["Goodbye", "Hello", "Thank you", "Please"],
        answer: "Hello"
    },
    {
        question: "How do you say 'Thank you' in Farsi?",
        options: ["Khodahafez", "Bale", "Kheili Mamnoon", "Na"],
        answer: "Kheili Mamnoon"
    },
    {
        question: "What is the Farsi word for 'Yes'?",
        options: ["Na (نه)", "Bale (بله)", "Salam (سلام)", "Mamnoon (ممنون)"],
        answer: "Bale (بله)"
    }
];

let currentQuestionIndex = 0;
let xp = 0;
let streak = 1;

// Elements
const homeScreen = document.getElementById('home-screen');
const lessonScreen = document.getElementById('lesson-screen');
const completeScreen = document.getElementById('complete-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackMsg = document.getElementById('feedback-msg');
const nextBtn = document.getElementById('next-btn');
const xpDisplay = document.getElementById('xp');
const streakDisplay = document.getElementById('streak');

// Initialize App from Local Storage
function init() {
    let savedXp = localStorage.getItem('farsiXp');
    if (savedXp) {
        xp = parseInt(savedXp);
        xpDisplay.innerText = xp;
    }
}
init();

// Functions to change screens
function switchScreen(hide, show) {
    hide.classList.remove('active');
    show.classList.add('active');
}

function startLesson() {
    currentQuestionIndex = 0;
    switchScreen(homeScreen, lessonScreen);
    loadQuestion();
}

function goHome() {
    switchScreen(completeScreen, homeScreen);
}

// Load Question Logic
function loadQuestion() {
    feedbackMsg.innerText = "";
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = "";

    const currentQ = lessonData[currentQuestionIndex];
    questionText.innerText = currentQ.question;

    currentQ.options.forEach(option => {
        const btn = document.createElement('button');
        btn.innerText = option;
        btn.classList.add('option-btn');
        btn.onclick = () => checkAnswer(btn, option, currentQ.answer);
        optionsContainer.appendChild(btn);
    });
}

// Check Answer Logic
function checkAnswer(selectedBtn, selectedOption, correctAnswer) {
    // Disable all buttons
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        selectedBtn.classList.add('correct');
        feedbackMsg.innerText = "Bohat khoob! (Correct)";
        feedbackMsg.style.color = "#28a745";
        xp += 10;
        xpDisplay.innerText = xp;
        localStorage.setItem('farsiXp', xp);
    } else {
        selectedBtn.classList.add('wrong');
        feedbackMsg.innerText = "Ghalat jawab. Sahi jawab: " + correctAnswer;
        feedbackMsg.style.color = "#dc3545";
    }

    nextBtn.classList.remove('hidden');
}

// Next Question Logic
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < lessonData.length) {
        loadQuestion();
    } else {
        switchScreen(lessonScreen, completeScreen);
    }
}

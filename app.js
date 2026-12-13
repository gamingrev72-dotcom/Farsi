// Real Farsi Data (Alphabet & Basics)
const lessonData = [
    {
        question: "What does 'آب' (Aab) mean?",
        farsi: "آب",
        options: ["Water", "Bread", "House", "Book"],
        answer: "Water",
        speakText: "آب"
    },
    {
        question: "What does 'بابا' (Baba) mean?",
        farsi: "بابا",
        options: ["Mother", "Father", "Brother", "Sister"],
        answer: "Father",
        speakText: "بابا"
    },
    {
        question: "What does 'سلام' (Salam) mean?",
        farsi: "سلام",
        options: ["Goodbye", "Hello", "Thanks", "Sorry"],
        answer: "Hello",
        speakText: "سلام"
    },
    {
        question: "Which word means 'Thank you'?",
        farsi: "ممنون",
        options: ["Khodahafez", "Bale", "Mamnoon", "Na"],
        answer: "Mamnoon",
        speakText: "ممنون"
    }
];

let currentIndex = 0;
let xp = 0;
let streak = 1;

// UI Elements
const homeScreen = document.getElementById('home-screen');
const lessonScreen = document.getElementById('lesson-screen');
const completeScreen = document.getElementById('complete-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const continueBtn = document.getElementById('continue-btn');
const progressBar = document.getElementById('progress-bar');
const xpDisplay = document.getElementById('xp');
const streakDisplay = document.getElementById('streak');
const audioBtnContainer = document.getElementById('audio-btn-container');

// Text to Speech (Farsi Audio)
function speakFarsi(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'fa-IR'; // Iranian Persian
        utterance.rate = 0.9; // Thora slow taake samajh aaye
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Your browser does not support audio.");
    }
}

// Initialize App
function init() {
    let savedXp = localStorage.getItem('farsiXp');
    if (savedXp) {
        xp = parseInt(savedXp);
        xpDisplay.innerText = xp;
    }
    streakDisplay.innerText = streak;
}
init();

function switchScreen(hide, show) {
    hide.classList.remove('active');
    show.classList.add('active');
}

function startLesson() {
    currentIndex = 0;
    xpDisplay.innerText = xp;
    switchScreen(homeScreen, lessonScreen);
    loadQuestion();
}

function goHome() {
    switchScreen(completeScreen, homeScreen);
}

// Load Question
function loadQuestion() {
    feedback.innerText = "";
    continueBtn.classList.add('hidden');
    optionsContainer.innerHTML = "";
    audioBtnContainer.innerHTML = "";

    const currentQ = lessonData[currentIndex];
    questionText.innerText = currentQ.question;

    // Add Audio Button
    const audioBtn = document.createElement('button');
    audioBtn.innerText = "🔊 Listen";
    audioBtn.onclick = () => speakFarsi(currentQ.speakText);
    audioBtnContainer.appendChild(audioBtn);

    // Auto-play audio when question loads
    setTimeout(() => speakFarsi(currentQ.speakText), 500);

    // Update Progress Bar
    let percent = (currentIndex / lessonData.length) * 100;
    progressBar.style.width = percent + "%";

    // Create Options
    currentQ.options.forEach(option => {
        const div = document.createElement('div');
        div.classList.add('option-card');
        div.innerText = option;
        div.onclick = () => checkAnswer(div, option, currentQ.answer);
        optionsContainer.appendChild(div);
    });
}

// Check Answer
function checkAnswer(selectedDiv, selectedText, correctAnswer) {
    const allCards = document.querySelectorAll('.option-card');
    
    // Disable clicks
    allCards.forEach(card => card.style.pointerEvents = 'none');

    if (selectedText === correctAnswer) {
        selectedDiv.classList.add('correct');
        feedback.innerText = "Excellent! (Bohat Khoob)";
        feedback.style.color = "#58cc02";
        xp += 10;
        xpDisplay.innerText = xp;
        localStorage.setItem('farsiXp', xp);
    } else {
        selectedDiv.classList.add('wrong');
        // Highlight correct answer
        allCards.forEach(card => {
            if (card.innerText === correctAnswer) {
                card.classList.add('correct');
            }
        });
        feedback.innerText = "Correct answer: " + correctAnswer;
        feedback.style.color = "#ea2b2b";
    }

    // Change Continue button color
    continueBtn.style.backgroundColor = selectedText === correctAnswer ? "var(--primary)" : "var(--secondary)";
    continueBtn.style.boxShadow = selectedText === correctAnswer ? "0 5px 0 var(--primary-dark)" : "0 5px 0 var(--secondary-dark)";
    
    continueBtn.classList.remove('hidden');
}

// Next Question
function nextQuestion() {
    currentIndex++;
    if (currentIndex < lessonData.length) {
        loadQuestion();
    } else {
        progressBar.style.width = "100%";
        setTimeout(() => {
            switchScreen(lessonScreen, completeScreen);
        }, 500);
    }
}

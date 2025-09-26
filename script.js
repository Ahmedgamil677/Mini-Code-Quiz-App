// Quiz questions data
const quizQuestions = [
    {
        question: "Which of the following is NOT a valid JavaScript data type?",
        options: [
            "String",
            "Boolean",
            "Float",
            "Undefined"
        ],
        correctAnswer: 2 // Float is not a primitive data type in JavaScript
    },
    {
        question: "What does the '===' operator do in JavaScript?",
        options: [
            "Assigns a value to a variable",
            "Compares values for equality without type conversion",
            "Compares values for equality with type conversion",
            "Checks if a value is null or undefined"
        ],
        correctAnswer: 1 // Compares values for equality without type conversion
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: [
            "<script>",
            "<javascript>",
            "<js>",
            "<link>"
        ],
        correctAnswer: 0 // <script>
    },
    {
        question: "What is the purpose of a 'for' loop?",
        options: [
            "To declare variables",
            "To execute a block of code a specific number of times",
            "To create functions",
            "To handle errors"
        ],
        correctAnswer: 1 // To execute a block of code a specific number of times
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correctAnswer: 2 // color
    }
];

// Quiz state variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 300; // 5 minutes in seconds //you can change the time here by seconds
let timerInterval;
let startTime;
let selectedOption = null;

// DOM elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionElement = document.getElementById('current-question');
const timerElement = document.getElementById('time');
const scoreElement = document.getElementById('score');
const timeTakenElement = document.getElementById('time-taken');

// Initialize the quiz
function initQuiz() {
    // Set up event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    
    // Initially disable the next button until an option is selected
    nextBtn.disabled = true;
}

// Start the quiz
function startQuiz() {
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 300; //you can change the time here by seconds
    selectedOption = null;
    
    // Update UI
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    // Start timer
    startTimer();
    
    // Display first question
    displayQuestion();
}

// Start the countdown timer
function startTimer() {
    startTime = Date.now();
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

// Update the timer display
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Display the current question
function displayQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    // Update question counter
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // Set question text
    questionText.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option elements
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('button');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index, optionElement));
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset next button state
    nextBtn.disabled = true;
    nextBtn.textContent = currentQuestionIndex === quizQuestions.length - 1 ? 'Submit Quiz' : 'Next Question';
    selectedOption = null;
}

// Handle option selection
function selectOption(optionIndex, optionElement) {
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    optionElement.classList.add('selected');
    
    // Enable next button
    nextBtn.disabled = false;
    
    // Store selected option
    selectedOption = optionIndex;
}

// Move to the next question or end the quiz
function nextQuestion() {
    // Check if an option was selected
    if (selectedOption === null) return;
    
    // Check if the selected answer is correct
    if (selectedOption === quizQuestions[currentQuestionIndex].correctAnswer) {
        score++;
    }
    
    // Move to next question or end quiz
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        endQuiz();
    }
}

// End the quiz and show results
function endQuiz() {
    // Stop the timer
    clearInterval(timerInterval);
    
    // Calculate time taken
    const endTime = Date.now();
    const timeTaken = Math.floor((endTime - startTime) / 1000);
    const minutesTaken = Math.floor(timeTaken / 60);
    const secondsTaken = timeTaken % 60;
    
    // Update results screen
    scoreElement.textContent = score;
    timeTakenElement.textContent = `${minutesTaken.toString().padStart(2, '0')}:${secondsTaken.toString().padStart(2, '0')}`;
    
    // Switch to results screen
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
}

// Restart the quiz
function restartQuiz() {
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', initQuiz);
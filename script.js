// ===================================
// QUIZ QUESTIONS
// You can edit these questions anytime
// ===================================

const questions = [

    {
        question: "If you could wake up anywhere tomorrow, where would it be?",
        answers: [
            "A beautiful beach",
            "A busy city I've never visited",
            "Somewhere in the mountains",
            "Honestly, my own comfortable bed"
        ]
    },

    {
        question: "Which skill would you instantly download into your brain?",
        answers: [
            "Speaking every language",
            "Playing any musical instrument",
            "Cooking like a professional chef",
            "Being ridiculously good at business"
        ]
    },

    {
        question: "What's your most likely reason for laughing?",
        answers: [
            "Terrible jokes",
            "Random unexpected situations",
            "My own thoughts",
            "Other people's funny behaviour"
        ]
    },

    {
        question: "You have an entire day with absolutely no responsibilities. What are you doing?",
        answers: [
            "Going on an adventure",
            "Watching movies and relaxing",
            "Trying something completely new",
            "Eating good food and doing nothing"
        ]
    },

    {
        question: "If you could have one superpower, what would you choose?",
        answers: [
            "Reading minds",
            "Teleportation",
            "Time travel",
            "Invisibility"
        ]
    },

    {
        question: "Which food could you eat repeatedly without getting tired of it?",
        answers: [
            "Pizza",
            "A really good burger",
            "Traditional homemade food",
            "Something sweet"
        ]
    },

    {
        question: "What's one thing people often misunderstand about you?",
        answers: [
            "I'm quieter than I seem",
            "I'm more sensitive than I show",
            "I think more than I say",
            "I'm actually very unpredictable"
        ]
    },

    {
        question: "If you could revisit one period of your life, which would you choose?",
        answers: [
            "My childhood",
            "My teenage years",
            "A particularly happy memory",
            "None. I'm enjoying the present"
        ]
    },

    {
        question: "What makes someone genuinely interesting to you?",
        answers: [
            "A great sense of humour",
            "Curiosity and intelligence",
            "Confidence and ambition",
            "Kindness and emotional maturity"
        ]
    }

];


// ===================================
// QUIZ VARIABLES
// ===================================

let currentQuestion = 0;
let savedAnswers = [];


// ===================================
// SCREEN NAVIGATION
// ===================================

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

}


// ===================================
// START QUIZ
// ===================================

function startQuiz() {

    currentQuestion = 0;
    savedAnswers = [];

    localStorage.removeItem("lamarAnswers");

    showScreen("questions");

    displayQuestion();

}


// ===================================
// DISPLAY QUESTION
// ===================================

function displayQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const progress = ((currentQuestion) / questions.length) * 100;

    document.getElementById("progressFill").style.width =
        `${progress}%`;

    const answerButtons =
        document.getElementById("answerButtons");

    answerButtons.innerHTML = "";

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextButton").hidden = true;


    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.onclick = () => selectAnswer(answer, button);

        answerButtons.appendChild(button);

    });

}


// ===================================
// SELECT ANSWER
// ===================================

function selectAnswer(answer, selectedButton) {

    const buttons = document.querySelectorAll(".answer-buttons button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    selectedButton.classList.add("selected");

    savedAnswers.push({

        question: questions[currentQuestion].question,

        answer: answer

    });


    // Save answers in this browser

    localStorage.setItem(
        "lamarAnswers",
        JSON.stringify(savedAnswers)
    );


    document.getElementById("quizFeedback").textContent =
        "Interesting choice... noted. 😉";

    document.getElementById("nextButton").hidden = false;

}


// ===================================
// NEXT QUESTION
// ===================================

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        document.getElementById("progressFill").style.width = "100%";

        showScreen("connection");

    }

}


// ===================================
// DOWNLOAD ANSWERS
// ===================================

function downloadAnswers() {

    const answers = localStorage.getItem("lamarAnswers");

    if (!answers) {

        alert("No answers found yet!");

        return;

    }

    const parsedAnswers = JSON.parse(answers);

    let content = "LAMAR'S LITTLE QUESTION GAME\n\n";

    parsedAnswers.forEach((item, index) => {

        content += `${index + 1}. ${item.question}\n`;

        content += `Answer: ${item.answer}\n\n`;

    });


    const file = new Blob([content], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);

    link.download = "lamar-answers.txt";

    link.click();

    URL.revokeObjectURL(link.href);

}
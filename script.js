// Phishing Awareness Training Quiz

const questions = [
    {
        question: "1. What is Phishing?",
        options: [
            "A type of computer virus",
            "A method of stealing personal information",
            "A programming language",
            "A computer game"
        ],
        answer: 1
    },
    {
        question: "2. Should you share your OTP with anyone?",
        options: [
            "Yes",
            "Only with friends",
            "No, Never",
            "Sometimes"
        ],
        answer: 2
    },
    {
        question: "3. What should you do with suspicious emails?",
        options: [
            "Click every link",
            "Share with friends",
            "Reply immediately",
            "Verify the sender and report it"
        ],
        answer: 3
    },
    {
        question: "4. Which is a warning sign of phishing?",
        options: [
            "Unknown sender",
            "Suspicious links",
            "Urgent messages",
            "All of the above"
        ],
        answer: 3
    },
    {
        question: "5. How can you protect your account?",
        options: [
            "Use strong passwords",
            "Enable two-factor authentication",
            "Never share passwords",
            "All of the above"
        ],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const quiz = document.getElementById("quiz");

    if (!quiz) return;

    if (currentQuestion >= questions.length) {
        quiz.innerHTML = `
            <h2>Quiz Completed!</h2>
            <h3>Your Score: ${score}/${questions.length}</h3>
            <p>Thank you for completing the quiz!</p>
            <button onclick="startQuiz()">Restart Quiz</button>
        `;
        return;
    }

    const q = questions[currentQuestion];

    quiz.innerHTML = `
        <h3>${q.question}</h3>
        ${q.options.map((option, index) => `
            <button class="option"
            onclick="checkAnswer(${index})">
            ${option}
            </button>
        `).join("")}
        <p>Question ${currentQuestion + 1} of ${questions.length}</p>
    `;
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
        alert("Correct Answer!");
    } else {
        alert("Incorrect! Please learn the correct answer.");
    }

    currentQuestion++;
    showQuestion();
}

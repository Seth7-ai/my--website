
const questions = [
    {
        question: "Who is the luckiest girl in the world? 😂",
        answers: [
            "Obviously me ❤️",
            "Your side hoes, of course 😘",
            "I need a hint 🤣"
        ],
        reactions: [
            "Correct answer! You deserve a kiss. 💋",
            "I dont got no sidehoes you prick, Lost them all because of you ! ❤️",
            "A hint? Girl, look in the mirror! 😂"
        ]
    },
    {
        question: "What's my most attractive quality? 👀",
        answers: [
            "Your smile 😍",
            "Your personality and good heart😁😁 ❤️",
            "Everything about you!"
        ],
        reactions: [
            "I knew you loved that smile! 😁",
            "Aww, that's sweet! ❤️",
            "Now you're making me blush! 🥹"
        ]
    },
    {
        question: "If I planned a surprise date, what would you choose?",
        answers: [
            "A fancy dinner 🍽️",
            "A movie night 🎬",
            "A romantic getaway 🌹",
            "Inside late nightdate"
        ],
        reactions: [
            "I'll bring my best outfit! 😎",
            "Only if I get to cuddle you! ❤️",
            "Someone is dreaming big! 😂"
        ]
    },
    {
        question: "Be honest... how much do you love me? 🥰",
        answers: [
            "A little bit 😂",
            "More than you know ❤️",
            "Don't ask silly questions!"
        ],
        reactions: [
            "OUCH! I'll remember this! 😭",
            "My heart is officially happy! 💗",
            "Okay, okay, I believe you! 😘"
        ]
    },
    {
        question: "One last question... would you be comfortable taking this dihh and give it a head ?!!? 👀❤️",
        answers: [
            "YES ❤️",
            "NO 🙈"
        ],
        reactions: [
            "Aww! Let's talk about what feels right for both of us. ❤️",
            "That's completely okay, beautiful. Your comfort comes first. 💗"
        ]
    }
];

let currentQuestion = -1;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const messageElement = document.getElementById("message");

// Start the game
document.getElementById("startBtn")
    .addEventListener("click", showNextQuestion);


// Display the next question
function showNextQuestion() {
    currentQuestion++;

    if (currentQuestion >= questions.length) {
        showEnding();
        return;
    }

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;
    progressElement.textContent =
        `Question ${currentQuestion + 1} of 5`;

    messageElement.textContent = "";
    answersElement.innerHTML = "";

    // Special layout for the fifth question
    if (currentQuestion === 4) {
        answersElement.classList.add("final-buttons");

        const yesButton = document.createElement("button");
        yesButton.textContent = "YES ❤️";
        yesButton.className = "yes-btn";

        const noButton = document.createElement("button");
        noButton.textContent = "NO 🙈";
        noButton.className = "no-btn runaway-no";

        yesButton.addEventListener("click", () => {
            handleAnswer(0);
        });

        // Make NO run away from the mouse
        noButton.addEventListener("mouseenter", moveNoButton);

        // Mobile support
        noButton.addEventListener("touchstart", function(event) {
            event.preventDefault();
            moveNoButton();
        }, { passive: false });

        answersElement.appendChild(yesButton);
        answersElement.appendChild(noButton);

    } else {
        answersElement.classList.remove("final-buttons");

        current.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.textContent = answer;
            button.className = "answer-btn";

            button.addEventListener("click", () => {
                handleAnswer(index);
            });

            answersElement.appendChild(button);
        });
    }
}


// Make the NO button escape
function moveNoButton() {
    const noButton = document.querySelector(".runaway-no");

    if (!noButton) return;

    const container = answersElement;

    const maxX = Math.max(
        0,
        container.clientWidth - noButton.offsetWidth
    );

    const maxY = 180;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "absolute";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
}


// Handle selected answers
function handleAnswer(index) {
    const current = questions[currentQuestion];

    messageElement.textContent = current.reactions[index];

    if (currentQuestion === 4) {
        showFinalAnswer(index);
        return;
    }

    answersElement.innerHTML = "";

    const nextButton = document.createElement("button");

    nextButton.textContent = "Next question ❤️";
    nextButton.className = "yes-btn";

    nextButton.addEventListener("click", showNextQuestion);

    answersElement.appendChild(nextButton);
}


// Display the final response
function showFinalAnswer(index) {
    answersElement.classList.remove("final-buttons");
    answersElement.innerHTML = "";

    if (index === 0) {
        questionElement.textContent =
            "OOkay, thanks for doing this kiddo! ❤️";

        messageElement.textContent =
            "Awwwwn... My Heaven's BAbyy. 💗";

    } else {
        questionElement.textContent =
            "That's okay, beautiful! ❤️";

        messageElement.textContent =
            "Your comfort comes first. I still adore you! 💗";
    }

    progressElement.textContent =
        "You completed all 5 questions! ❤️";
}


// End of game
function showEnding() {
    questionElement.textContent =
        "Thank you for playing! ❤️";

    messageElement.textContent =
        "You're by far my favourite person. 💗";

    answersElement.innerHTML = "";
}

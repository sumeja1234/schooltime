
// ==============================
// MATH WORLD - JAVASCRIPT
// ==============================

// MENUJA
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// VITI AUTOMATIK
document.getElementById("year").textContent =
    new Date().getFullYear();

// ANIMACIONET
const revealElements = document.querySelectorAll(
    ".lesson-card, .welcome, .section-title, .about, .fact-inner"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

// BUTONI KTHEHU LART
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==============================
// KUIZI MATEMATIKOR
// ==============================

const questions = [
    {
        question: "Sa gradë ka këndi i drejtë?",
        answers: ["45°", "90°", "180°", "360°"],
        correct: 1,
        explanation: "Saktë! Këndi i drejtë ka 90 gradë."
    },
    {
        question: "Sa pika fundore ka segmenti?",
        answers: ["Një", "Dy", "Asnjë", "Tri"],
        correct: 1,
        explanation: "Saktë! Segmenti ka dy pika fundore."
    },
    {
        question: "Cili është simboli i drejtëzave paralele?",
        answers: ["a ⟂ b", "a = b", "a ∥ b", "a + b"],
        correct: 2,
        explanation: "Saktë! Simboli ∥ tregon paralelizmin."
    },
    {
        question: "Sa gradë ka një rreth i plotë?",
        answers: ["90°", "180°", "270°", "360°"],
        correct: 3,
        explanation: "Saktë! Një rreth i plotë ka 360 gradë."
    },
    {
        question: "Cila është formula e perimetrit të rrethit?",
        answers: ["P = 2πr", "P = r²", "P = πr²", "P = 4r"],
        correct: 0,
        explanation: "Saktë! Perimetri i rrethit është P = 2πr."
    }
];

let currentQuestion = 0;
let points = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const numberElement = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

// SHFAQ PYETJEN
function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    numberElement.textContent =
        `Pyetja ${currentQuestion + 1} / ${questions.length}`;

    scoreElement.textContent = `Pikët: ${points}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionElement.textContent = q.question;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextBtn.disabled = true;
    nextBtn.textContent = "Pyetja tjetër →";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

// KONTROLLO PËRGJIGJEN
function checkAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (index === q.correct) {
        points++;

        selectedButton.classList.add("correct");

        feedbackElement.textContent =
            "✓ " + q.explanation;

        feedbackElement.style.color = "#15945c";

    } else {
        selectedButton.classList.add("wrong");

        buttons[q.correct].classList.add("correct");

        feedbackElement.textContent =
            "Përgjigjja e saktë është: " +
            q.answers[q.correct];

        feedbackElement.style.color = "#dc5266";
    }

    scoreElement.textContent = `Pikët: ${points}`;

    nextBtn.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "Shiko rezultatin →";
    }
}

// PYETJA TJETËR
nextBtn.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// REZULTATI
function showResult() {
    progressBar.style.width = "100%";

    numberElement.textContent = "Kuizi përfundoi!";

    questionElement.textContent =
        "Urime për përfundimin! 🎉";

    answersElement.innerHTML = "";

    const result = document.createElement("div");

    result.className = "result-box";

    result.innerHTML = `
        <h2>${points} / ${questions.length}</h2>

        <p>
            ${
                points === 5
                ? "Fantastike! I ke kuptuar të gjitha temat!"
                : points >= 3
                ? "Shumë mirë! Vazhdo të ushtrosh!"
                : "Mos u dorëzo! Rilexo temat dhe provo përsëri!"
            }
        </p>
    `;

    answersElement.appendChild(result);

    feedbackElement.textContent =
        "Faleminderit që luajte! 💜";

    nextBtn.disabled = false;

    nextBtn.textContent = "Riprovo kuizin ↻";
}

// RIFILLO KUIZIN
function restartQuiz() {
    currentQuestion = 0;
    points = 0;

    nextBtn.onclick = null;

    showQuestion();
}

showQuestion();

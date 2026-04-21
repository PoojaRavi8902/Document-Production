/* =========================
   SMOOTH SCROLL NAVIGATION
========================= */

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* =========================
   QUIZ SYSTEM (BASIC)
========================= */

function checkAnswer(button, isCorrect) {
    const parent = button.parentElement;
    const buttons = parent.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if (isCorrect) {
        button.style.backgroundColor = "#22c55e";
        button.innerText += " ✔ Correct";
        increaseScore();
    } else {
        button.style.backgroundColor = "#ef4444";
        button.innerText += " ✖ Wrong";
    }
}

/* =========================
   SMART FEEDBACK SYSTEM
========================= */

function showFeedback(button, isCorrect) {
    const feedback = document.getElementById("feedback");

    if (isCorrect) {
        feedback.innerText = "✅ Correct! Always read all instructions first.";
        feedback.style.color = "#22c55e";
        increaseScore();
    } else {
        feedback.innerText = "❌ Incorrect. Starting without reading instructions leads to mistakes.";
        feedback.style.color = "#ef4444";
    }

    const parent = button.parentElement;
    const buttons = parent.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);
}

/* =========================
   SCORE TRACKER
========================= */

let score = 0;

function increaseScore() {
    score++;
    updateScore();
}

function resetScore() {
    score = 0;
    updateScore();
}

function updateScore() {
    const scoreElement = document.getElementById("score");
    if (scoreElement) {
        scoreElement.innerText = "Score: " + score;
    }
}

/* =========================
   GUIDED MODE TOGGLE
========================= */

function toggleGuide() {
    const guide = document.getElementById("guideBox");

    if (guide.style.display === "none") {
        guide.style.display = "block";
    } else {
        guide.style.display = "none";
    }
}

/* =========================
   AUTO HIGHLIGHT CURRENT SECTION
========================= */

window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll(".content-section");
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    const buttons = document.querySelectorAll(".glass-nav button");

    buttons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("onclick").includes(current)) {
            btn.classList.add("active");
        }
    });
});

/* =========================
   OPTIONAL: RESET QUIZZES BUTTON
========================= */

function resetQuizzes() {
    const buttons = document.querySelectorAll(".quiz-box button");

    buttons.forEach(btn => {
        btn.disabled = false;
        btn.style.backgroundColor = "";
        btn.innerText = btn.innerText.replace(" ✔ Correct", "").replace(" ✖ Wrong", "");
    });

    const feedback = document.getElementById("feedback");
    if (feedback) feedback.innerText = "";

    resetScore();
}

/* =========================
   WELCOME MESSAGE
========================= */

window.onload = () => {
    console.log("IGCSE ICT Document Production Masterclass Loaded 🚀");
};
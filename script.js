
const questions = [

    {
        q: "When was our first day together?",
        answers: [
            "31 December 2025",
            "3 November 2024",
            "18 November 2024"
        ],
        correct: 2,
        yes: "Of course! Our first day together ❤️",
        no: "Not quite, my love… remember our special date!"
    },

    {
        q: "When did I first talk to Walid?",
        answers: [
            "18 November 2024",
            "3 November 2024",
            "8 January 2026"
        ],
        correct: 1,
        yes: "Correct! The beginning of our conversations 💌",
        no: "Oops! Think about the very first conversation."
    },

    {
        q: "When was our first outing together?",
        answers: [
            "2 April 2026",
            "31 December 2025",
            "8 January 2026"
        ],
        correct: 1,
        yes: "Yes! Our first outing, such a lovely memory 🥰",
        no: "Wrong date, sweetheart! Try to remember our first outing."
    },

    {
        q: "What happened on 8 January 2026?",
        answers: [
            "Our wedding",
            "Our first conversation",
            "Our first photo"
        ],
        correct: 2,
        yes: "Exactly! Our first photo ✨",
        no: "Not this one! It was our first photo."
    },

    {
        q: "When did we get married?",
        answers: [
            "2 April 2026",
            "8 January 2026",
            "31 December 2025"
        ],
        correct: 0,
        yes: "Our Marriage Contract day! The most beautiful YES 💍",
        no: "How could you forget Our Marriage Contract date? 😘"
    }

];


// 2. FUNNY CHALLENGES
const challenges = [

    ["🎤", "Say 'I love you' in 5 different ways."],

    ["😂", "Make your funniest face and let Rania take a picture."],

    ["💖", "Tell Rania 3 things you love about her."]

];


// 3. VARIABLES
let qi = 0;
let score = 0;
let ci = 0;
let answered = false;


// 4. SHORTCUT
const $ = id => document.getElementById(id);


// 5. SCREEN NAVIGATION
function show(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    $(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// 6. QUIZ
// ==========================================

function renderQuestion() {

    answered = false;

    const q = questions[qi];

    $("questionCount").textContent =
        `Question ${qi + 1} / ${questions.length}`;

    $("dateBadge").textContent =
        q.date || "Our little date";

    $("questionText").textContent = q.q;

    $("score").textContent = score;

    $("progressFill").style.width =
        `${(qi / questions.length) * 100}%`;

    $("feedback").textContent = "";

    $("nextBtn").disabled = true;

    $("nextBtn").textContent =
        qi === questions.length - 1
            ? "See my result ♡"
            : "Next question →";

    $("answers").innerHTML = "";

    q.answers.forEach((answer, i) => {

        const button = document.createElement("button");

        button.className = "answer";

        button.textContent =
            String.fromCharCode(65 + i) + ". " + answer;

        button.addEventListener("click", () => {
            choose(i);
        });

        $("answers").appendChild(button);

    });

}


function choose(i) {

    if (answered) return;

    answered = true;

    const q = questions[qi];

    const buttons = [
        ...document.querySelectorAll(".answer")
    ];

    buttons.forEach((button, j) => {

        button.disabled = true;

        if (j === q.correct) {
            button.classList.add("correct");
        }

        if (j === i && i !== q.correct) {
            button.classList.add("wrong");
        }

    });


    if (i === q.correct) {

        score += 10;

        $("feedback").innerHTML =
            "✨ <b>Correct!</b> " + q.yes;

    } else {

        $("feedback").innerHTML =
            "💗 <b>Not quite!</b> " +
            q.no +
            "<br>Correct answer: " +
            q.answers[q.correct];

    }


    $("score").textContent = score;

    $("progressFill").style.width =
        `${((qi + 1) / questions.length) * 100}%`;

    $("nextBtn").disabled = false;

}


// START GAME
$("startBtn").onclick = () => {

    qi = 0;
    score = 0;

    renderQuestion();

    show("quizScreen");

};


// NEXT QUESTION
$("nextBtn").onclick = () => {

    if (qi < questions.length - 1) {

        qi++;

        renderQuestion();

    } else {

        // After the quiz, open the love buttons
        resetRunawayButton();

        show("loveButtonScreen");

    }

};



// ==========================================
// 7. WALID'S RUNAWAY BUTTON 😂
// ==========================================

const runaway = $("walidChoice");
const raniaButton = $("raniaChoice");
const loveArea = $("loveGame");

function moveButton() {

    const area = loveArea.getBoundingClientRect();
    const rania = raniaButton.getBoundingClientRect();

    runaway.style.position = "absolute";

    const btnWidth = runaway.offsetWidth;
    const btnHeight = runaway.offsetHeight;

    const maxX = Math.max(0, loveArea.clientWidth - btnWidth);
    const maxY = Math.max(0, loveArea.clientHeight - btnHeight);

    let randomX = 0;
    let randomY = 0;

    let attempts = 0;
    let validPosition = false;

    while (attempts < 150 && !validPosition) {

        randomX = Math.random() * maxX;
        randomY = Math.random() * maxY;

        const buttonRect = {
            left: area.left + randomX,
            right: area.left + randomX + btnWidth,
            top: area.top + randomY,
            bottom: area.top + randomY + btnHeight
        };

        const overlaps =
            buttonRect.left < rania.right + 15 &&
            buttonRect.right > rania.left - 15 &&
            buttonRect.top < rania.bottom + 15 &&
            buttonRect.bottom > rania.top - 15;

        if (!overlaps) {
            validPosition = true;
        }

        attempts++;
    }

    runaway.style.left = randomX + "px";
    runaway.style.top = randomY + "px";
}

// Desktop: escape when mouse approaches
runaway.addEventListener("mouseenter", moveButton);

// Mobile and touchscreen: escape when touched
runaway.addEventListener("pointerdown", (event) => {

    if (event.pointerType === "touch") {
        event.preventDefault();
        moveButton();
    }

});

// Prevent clicking the runaway button
runaway.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    moveButton();
});

// Reset button
function resetRunawayButton() {

    runaway.style.position = "relative";
    runaway.style.left = "0px";
    runaway.style.top = "0px";
}

// ==========================================
// 8. RANIA'S BUTTON ❤️
// ==========================================

$("raniaChoice").addEventListener("click", () => {

    // Start from the first mission
    ci = 0;

    renderChallenge();

    // Go directly to Funny Challenges
    show("challengeScreen");

    toast("Rania wins! She loves you more! ❤️😘");

});


// ==========================================
// 9. FUNNY CHALLENGES
// ==========================================

function renderChallenge() {

    $("challengeNumber").textContent =
        `MISSION ${String(ci + 1).padStart(2, "0")}`;

    $("challengeIcon").textContent =
        challenges[ci][0];

    $("challengeText").textContent =
        challenges[ci][1];

    $("challengeDots").innerHTML =
        challenges.map((_, i) => {

            return `<span class="${i < ci ? "done" : ""}"></span>`;

        }).join("");


    $("completeChallenge").textContent =
        ci === challenges.length - 1
            ? "All missions complete! ♡"
            : "Mission completed! →";

}


// COMPLETE MISSION
$("completeChallenge").onclick = () => {

    if (ci < challenges.length - 1) {

        ci++;

        renderChallenge();

        toast("Mission unlocked! 💖");

    } else {

        // After all missions, open gallery
        show("galleryScreen");

    }

};


// ==========================================
// 10. PHOTO GALLERY
// ==========================================

$("toLetter").onclick = () => {

    show("letterScreen");

};


// ==========================================
// 11. FINAL LETTER & REPLAY
// ==========================================

$("replayBtn").onclick = () => {

    qi = 0;

    score = 0;

    ci = 0;

    answered = false;

    resetRunawayButton();

    renderQuestion();

    show("welcome");

};


// ==========================================
// 12. MUSIC
// ==========================================

/*
const music = $("bgMusic");
const musicButton = $("musicToggle");

let musicOn = false;

// Automatically try to play when the website opens
window.addEventListener("DOMContentLoaded", () => {

    music.volume = 0.7;

    music.play()
        .then(() => {
            musicOn = true;
            musicButton.innerHTML = "♫ <span>On</span>";
        })
        .catch(() => {
            console.log("Browser blocked automatic playback.");
            musicButton.innerHTML = "♫ <span>Music</span>";
        });

});

// Button only controls music ON / OFF
musicButton.onclick = async () => {

    if (musicOn) {
        music.pause();
        musicOn = false;
        musicButton.innerHTML = "♫ <span>Off</span>";

    } else {
        try {
            await music.play();
            musicOn = true;
            musicButton.innerHTML = "♫ <span>On</span>";
        } catch (error) {
            toast("Unable to play music 🎵");
        }
    }

};
*/

const music = $("bgMusic");
const musicButton = $("musicToggle");

let musicOn = false;

// Try to start music automatically
async function autoStartMusic() {
    try {
        music.volume = 0.7;
        music.muted = true;

        await music.play();

        // Try to enable sound
        music.muted = false;

        musicOn = true;
        musicButton.innerHTML = "♫ <span>On</span>";

    } catch (error) {
        console.log("Autoplay is blocked by the browser.");
        musicButton.innerHTML = "♫ <span>Music</span>";
    }
}

autoStartMusic();

// Button controls music
musicButton.onclick = async () => {
    if (musicOn) {
        music.pause();
        musicOn = false;
        musicButton.innerHTML = "♫ <span>Off</span>";
    } else {
        try {
            music.muted = false;
            await music.play();
            musicOn = true;
            musicButton.innerHTML = "♫ <span>On</span>";
        } catch (error) {
            toast("Unable to play music 🎵");
        }
    }
};



// ==========================================
// 13. TOAST NOTIFICATIONS
// ==========================================

let toastTimer;

function toast(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        $("toast").classList.remove("show");

    }, 2300);

}

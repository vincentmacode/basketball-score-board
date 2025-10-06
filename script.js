let homeScoreEl = document.getElementById("home-score");
let guestScoreEl = document.getElementById("guest-score");
let countHome = 0;
let countGuest = 0;
let timerEl = document.getElementById("timer");
let timerCount = 24;
let timerInterval;


function homeOne() {
    countHome += 1;
    homeScoreEl.textContent = countHome;
    console.log(countHome);
}

function homeTwo() {
    countHome += 2;
    homeScoreEl.textContent = countHome;
    console.log(countHome);
}

function homeThree() {
    countHome += 3;
    homeScoreEl.textContent = countHome;
    console.log(countHome);
}

function guestOne() {
    countGuest += 1;
    guestScoreEl.textContent = countGuest;
    console.log(countGuest);
}

function guestTwo() {
    countGuest += 2;
    guestScoreEl.textContent = countGuest;
    console.log(countGuest);
}

function guestThree() {
    countGuest += 3;
    guestScoreEl.textContent = countGuest;
    console.log(countGuest);
}

function startTimer() {
    timerCount = 24;
    timerEl.textContent = timerCount;

    clearInterval(timerInterval); // Prevent multiple intervals
    timerInterval = setInterval(() => {
        timerCount--;
        timerEl.textContent = timerCount;

        if (timerCount <= 0) {
            clearInterval(timerInterval);
            // resetScores(); // Optional: reset scores when timer ends
            startTimer();  // Restart the timer
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval); // Stop current timer
    timerCount = 24;              // Reset to 24 seconds
    timerEl.textContent = timerCount;
    startTimer();                 // Start fresh
}

function resetScores() {
    countHome = 0;
    countGuest = 0;
    homeScoreEl.textContent = countHome;
    guestScoreEl.textContent = countGuest;
}


window.onload = startTimer;


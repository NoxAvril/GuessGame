let target = 0;
let attempts = 0;
let maxAttempt = 5;

const guessInput = document.getElementById("guess-value");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const attempt = document.getElementById("attempt");
const result = document.getElementById("result");

//initialize the game page
guessInput.value="";
guessBtn.style.display = "none";
restartBtn.style.display = "block";
attempt.innerHTML = 0;
result.innerHTML = "";

//restart Button
restartBtn.onclick = function() {
    target = Math.floor(Math.random() * 20) + 1;
    attempts = 0;
    result.innerHTML = "";
    guessInput.value = "";

    guessBtn.style.display = "block";
    restartBtn.style.display = "none";
    attempt.innerHTML = 0;

    guessInput.focus();
}

//Guess Button
guessBtn.onclick = function() {
    let value = guessInput.value;

    if (value === "" || isNaN(value)) {
        return;
    }

    else if (value < 1 || value > 20) {
        return;
    }

    value = Number(value);
    attempts++;
    attempt.innerHTML = attempts;

    if (value < target) {
        result.innerHTML = value + " is too low";
    }

    else if (value > target) {
        result.innerHTML = value + " is too high";
    }

    else {
        result.innerHTML = "You Win!";
        guessBtn.style.display = "none";
        restartBtn.style.display = "block";
        attempt.innerHTML = attempts;
    }

    if (attempts === maxAttempt && value !== target) {
        result.innerHTML = "You Lose!";
        guessBtn.style.display = "none";
        restartBtn.style.display = "block";
        attempt.innerHTML = attempts;
    }

    guessInput.value = 0;
    guessInput.focus();
}
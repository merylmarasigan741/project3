const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originTextElement = document.querySelector("#origin-text p");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

// Initialize variables for the timer:
let timerInterval = null;
let startTime = null;
let timerFinished = false;


//initialize the text to be typed:
let paragraphs = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.',
    'In a village of La Mancha, the name of which I have no desire to call to mind, there lived not long since one of those gentlemen that keep a lance in the lance-rack, an old buckler, a lean hack, and a greyhound for coursing.',
    'It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity.',
    'To be, or not to be, that is the question: Whether \'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take arms against a sea of troubles And by opposing end them.'    
]

//initialize the number of errors name 
let errorsField = document.getElementById("errors");
// Add leading zero to numbers 9 or below (purely for aesthetics):


let previousTypedText = "";

//WPM reference(s)
const wpmField = document.getElementById("wpm");

//Leaderboard reference(s)
const leaderboardField = document.getElementById("high-scores");
const SCORE_STORAGE_KEY = "typingTestTopScores";

// Run a standard minute/second/hundredths timer:


// Match the text entered with the provided text on the page:


// Start the timer:
function startTimer() {
    if (!timerInterval) {
        startTime = performance.now();
        timerInterval = setInterval(updateTimer, 10);
    }
}

//Stop the timer:
function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
        updateTimer();
    }
}

// Reset everything:
function reset(){
    // Stop the active interval so it can't keep updating the timer.
    stopTimer();
    document.querySelector(".timer").innerHTML = "00:00:00";

    
    // Clear the user's text and reset timer and error state.
    testArea.value = "";
    errorsField.textContent = "0";
    timerFinished = false;

    // Choose a new prompt from the paragraphs array; keep the array for future tests.
    document.querySelector("#origin-text p").innerHTML = paragraphs[Math.floor(Math.random() * paragraphs.length)];

    previousTypedText = "";
    wpmField.textContent = "--";


}


// Event listeners for keyboard input and the reset button:

function verify() {
    const originText = originTextElement.textContent;


    const typedText = testArea.value;

    if(typedText.length > 0 && timerInterval === null && !timerFinished) {
        startTimer();
    }
    /*
    Check whether the typed text matches the same-length prefix of the prompt.
    */
    const allCorrect = typedText === originText.substring(0, typedText.length);

    if (typedText.length > previousTypedText.length &&
        typedText.startsWith(previousTypedText)) {
        for (let i = previousTypedText.length; i < typedText.length; i++) {
            if (typedText[i] !== originText[i]) {
                errorsField.textContent = Number(errorsField.textContent) + 1;
            }
        }
    }

    previousTypedText = typedText;

    testWrapper.style.borderColor = allCorrect ? "black" : "red";

    testArea.style.color = allCorrect ? "blue" : "red";

    
    if(typedText.length === originText.length && allCorrect && !timerFinished) {
        timerFinished = true;
        stopTimer();
        testArea.style.color = "green";
        saveScore(Number(wpmField.textContent));
    }

}

function updateTimer(){
    const elapsed = performance.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    const milliseconds = Math.floor((elapsed % 1000) / 10);
    
    theTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;

    if(elapsed > 0) {
        const elapsedMinutes = elapsed / 60000;
        const wordsTyped = testArea.value.length / 5;
        wpmField.textContent = Math.round(wordsTyped / elapsedMinutes);
    }
}

function saveScore(score) {
    const scores = loadScores();
    scores.push(score);
    scores.sort((a, b) => b - a);

    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(scores.slice(0, 3)));
    renderScores();
}

function loadScores() {
    const savedScores = localStorage.getItem(SCORE_STORAGE_KEY);
    return savedScores ? JSON.parse(savedScores) : [];
}

function renderScores() {
    leaderboardField.replaceChildren();

    loadScores().forEach(score => {
        const item = document.createElement("li");
        item.textContent = `${score} WPM`;
        leaderboardField.appendChild(item);
    });
}


testArea.addEventListener("input", verify, false);
resetButton.addEventListener("click", reset, false);
renderScores();

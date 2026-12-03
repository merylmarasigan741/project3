const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originTextElement = document.querySelector("#origin-text p");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

// Initialize variables for the timer:
// Holds the interval ID so the repeating timer can be stopped; null means it is not running.
let timerInterval = null;
// Stores the timestamp when typing starts, used to calculate elapsed time.
let startTime = null;
// Tracks whether the current test is complete, preventing another completion from being recorded.
let timerFinished = false;


//initialize the text to be typed:
let paragraphs = [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "How vexingly quick daft zebras jump!",
    "Bright vixens jump; dozy fowl quack.",
    "Sphinx of black quartz, judge my vow."
]

//initialize the number of errors name 
let errorsField = document.getElementById("errors");
// Add leading zero to numbers 9 or below (purely for aesthetics):


//previousTypedText remembers what was in the textarea during the previous input event
let previousTypedText = "";

//WPM reference(s)
const wpmField = document.getElementById("wpm");

//Leaderboard reference(s)
const leaderboardField = document.getElementById("high-scores");
const SCORE_STORAGE_KEY = "typingTestTopScores";

// Run a standard minute/second/hundredths timer:


// Match the text entered with the provided text on the page:


// Starts the timer once and records when typing began.
function startTimer() {
    if (!timerInterval) {
        startTime = performance.now();
        timerInterval = setInterval(updateTimer, 10);
    }
}

// Stops the interval and updates the display with the final elapsed time.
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
    testWrapper.style.borderColor = "";
    testArea.style.color = "";

    // Choose a new prompt from the paragraphs array; keep the array for future tests.
    setRandomPrompt();

    //sets what was in the textarea during the previous input event to blank
    //clears that memory to match the now-empty textarea
    previousTypedText = "";
    wpmField.textContent = "--";

}


// Event listeners for keyboard input and the reset button:

function verify() {
    const originText = originTextElement.textContent;
    const typedText = testArea.value;

    // Start timing on the first input, but not after the test is complete.
    if(typedText.length > 0 && timerInterval === null && !timerFinished) {
        startTimer();
    }

    // Check whether all text entered so far matches the beginning of the prompt.
    const allCorrect = typedText === originText.substring(0, typedText.length);

    // Count incorrect newly added characters; deleting text does not add errors.
    
    //errors are counted only when the current text is longer than previousTypedText and starts with it.
    if (typedText.length > previousTypedText.length &&
        typedText.startsWith(previousTypedText)) {
        for (let i = previousTypedText.length; i < typedText.length; i++) {
            if (typedText[i] !== originText[i]) {
                errorsField.textContent = Number(errorsField.textContent) + 1;
            }
        }
    }

    // Save the current input so the next event can identify newly added characters.
    previousTypedText = typedText;

    // Show neutral styling when empty, blue for a correct prefix, and red for a typo.
    testWrapper.style.borderColor = typedText.length === 0
        ? ""
        : allCorrect ? "blue" : "red";

    testArea.style.color = typedText.length === 0
        ? ""
        : allCorrect ? "blue" : "red";

    // Stop the timer and save the score only when the full prompt matches exactly.
    if(typedText.length === originText.length && allCorrect && !timerFinished) {
        timerFinished = true;
        stopTimer();
        testWrapper.style.borderColor = "green";
        testArea.style.color = "green";
        saveScore(Number(wpmField.textContent));
    }

}

// Updates the elapsed-time display and recalculates the current WPM.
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

// Adds a completed WPM score, keeps the top three, and saves them locally.
function saveScore(score) {
    const scores = loadScores();
    scores.push(score);
    scores.sort((a, b) => b - a);

    localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(scores.slice(0, 3)));
    renderScores();
}

// Loads the saved score list from local storage, or returns an empty list.
function loadScores() {
    const savedScores = localStorage.getItem(SCORE_STORAGE_KEY);
    return savedScores ? JSON.parse(savedScores) : [];
}

// Rebuilds the leaderboard from the scores currently stored locally.
function renderScores() {
    leaderboardField.replaceChildren();

    loadScores().forEach(score => {
        const item = document.createElement("li");
        item.textContent = `${score} WPM`;
        leaderboardField.appendChild(item);
    });
}

// Chooses a random practice phrase and displays it as the typing prompt.
function setRandomPrompt() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    originTextElement.textContent = paragraphs[randomIndex];
}


testArea.addEventListener("input", verify, false);
resetButton.addEventListener("click", reset, false);
renderScores();
setRandomPrompt();
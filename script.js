const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

let timerInterval = null;
let startTime = null;
let timerFinished = null;


// Add leading zero to numbers 9 or below (purely for aesthetics):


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
    document.querySelector(".timer").innerHTML = "00:00:00";
    testArea.value = "";
}


// Event listeners for keyboard input and the reset button:

function verify() {

    
    const typedText = testArea.value;

    if(typedText.length > 0 && timerInterval === null) {
        startTimer();
    }
    let allCorrect = true;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== originText[i]) {
            allCorrect = false;
            break;
        }
    }

    testWrapper.style.borderColor = allCorrect ? "black" : "red";

    testArea.style.color = allCorrect ? "blue" : "red";

    
    if(testArea.value.length === originText.length && allCorrect) {
        timerFinished = true;
        stopTimer();
        testArea.style.color = "green";
    }

}

function updateTimer(){
    const elapsed = performance.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    const milliseconds = Math.floor((elapsed % 1000) / 10);

    theTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
}




testArea.addEventListener("input", verify, false);
resetButton.addEventListener("click", reset, false);

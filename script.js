const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originTextElement = document.querySelector("#origin-text p");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

// Initialize variables for the timer:
let timerInterval = null;
let startTime = null;
let timerFinished = null;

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

    document.querySelector("#origin-text p").innerHTML = paragraphs[Math.floor(Math.random() * paragraphs.length)];


}


// Event listeners for keyboard input and the reset button:

function verify() {
    const originText = originTextElement.textContent;


    const typedText = testArea.value;

    if(typedText.length > 0 && timerInterval === null) {
        startTimer();
    }
    let allCorrect = true;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== originText[i]) {
            allCorrect = false;
            numErrors = parseInt(errorsField.innerHTML) + 1;
            errorsField.textContent = numErrors;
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

const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");


// Add leading zero to numbers 9 or below (purely for aesthetics):


// Run a standard minute/second/hundredths timer:


// Match the text entered with the provided text on the page:


// Start the timer:


// Reset everything:
function reset(){
    document.querySelector(".timer").innerHTML = "00:00:00";
    testArea.value = "";
}


// Event listeners for keyboard input and the reset button:

function verify() {
    const typedText = testArea.value;
    let allCorrect = true;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] !== originText[i]) {
            allCorrect = false;
            break;
        }
    }

    testArea.style.color = allCorrect ? "green" : "red";

    
}

testArea.addEventListener("input", verify, false);
resetButton.addEventListener("click", reset, false);

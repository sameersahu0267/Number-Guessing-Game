
// Generate Random No. Between 1 and 100(included)
let randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

// Get references to HTML elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

// Event Listener for Guess Button
guessBtn.addEventListener("click",function(){

    // Converts input value to number
    const userGuess = Number(guessInput.value);

    // Validate Input
    if(!userGuess || userGuess < 1 || userGuess > 100){
        message.textContent = "Please Enter a Number Between 1 and 100";
        return;
    }

    // Increment Attempts
    attempts++;
    attemptsDisplay.textContent = attempts;

    // Comparing Guessed No. with Random No.
    if(userGuess === randomNumber){
        message.textContent = "🎊🎉 Correct Guess !! 🎉🎊";
    }

    else if(userGuess > randomNumber){
        message.textContent = "Too High! Try Smaller Number 📉";
    }

    else{
        message.textContent = "Too Low! Try Greater Number 📈";
    }

    // Clear Input Field
    guessInput.value = "";

    // Bring Focus back to Input
    guessInput.focus();

});

// Event Listener for Guess Button
resetBtn.addEventListener("click",function(){

    // Generates New Random No.
    randomNumber = Math.floor(Math.random() * 100) + 1;

    // Reset Attempts
    attempts = 0;
    attemptsDisplay.textContent = attempts;

    // Clear Message and Input
    message.textContent = "";
    guessInput.value = "";

    // Bring Focus back to Input
    guessInput.focus();

});

// Press Enter to Guess
guessInput.addEventListener("keydown",function(event){

    if(event.key === "Enter"){
        guessBtn.click();
    }
    
});
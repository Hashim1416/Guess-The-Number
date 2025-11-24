const randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("Random Number (for debugging):", randomNumber);

function checkGuess() {
    const userGuess = Number(document.getElementById('guessInput').value);
    const message = document.getElementById('message');

    if (!userGuess || userGuess < 1 || userGuess > 100) {
        message.textContent = "Please enter a valid number between 1 and 100.";
        message.style.color = "red";
        return;
    }

    if (userGuess === randomNumber) {
        message.textContent = "You guessed the number";
        message.style.color = "green";
    } else if (userGuess < randomNumber) {
        message.textContent = "📉 Too low! Try again.";
        message.style.color = "orange";
    } else {
        message.textContent = "📈 Too high! Try again.";
        message.style.color = "orange";
    }
}

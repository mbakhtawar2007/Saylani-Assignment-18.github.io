let scores = [0, 0];
let currentPlayer = 0;

const dice = document.getElementById("dice");
const message = document.getElementById("message");
const sound = document.getElementById("diceSound");

function rollDice() {
    sound.currentTime = 0;
    sound.play();

    dice.classList.add("roll");

    setTimeout(() => {
        const roll = Math.floor(Math.random() * 6) + 1;
        dice.src = `images/dice${roll}.png`;

        scores[currentPlayer] += roll;
        document.getElementById(`score${currentPlayer}`).textContent = scores[currentPlayer];

        message.textContent = `Player ${currentPlayer + 1} rolled ${roll}`;

        dice.classList.remove("roll");
        switchPlayer();
    }, 500);
}

function switchPlayer() {
    document.getElementById(`player${currentPlayer}`).classList.remove("active");
    currentPlayer = currentPlayer === 0 ? 1 : 0;
    document.getElementById(`player${currentPlayer}`).classList.add("active");
}

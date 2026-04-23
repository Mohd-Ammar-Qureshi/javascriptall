let randomNumber = parseInt(Math.random()*100+1);

const count = document.querySelector('.count');
const submit = document.querySelector('.submit');
const input = document.querySelector('.guessField');
const guesses = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const startOver= document.querySelector('.resultParas');
const lowOrhigh= document.querySelector('.lowOrhigh');
const p = document.createElement('p');
let prevGuess = [];
let numGuess = 0;
let playGame = true;
let winCount = 0;

// click event
submit.addEventListener('click', handleSubmit);
input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        handleSubmit(e);
    }
});
function handleSubmit(e) {
    e.preventDefault();

    if (!playGame) return;

    const guess = parseInt(input.value);
    validateGuess(guess);
}
function validateGuess(guess) {
    //isNaN 1 to 100 have or not
    if (isNaN(guess)) {
        alert(`Please enter a valid number`)
        input.value = ``
    }
    else if(guess<1){
        alert(`Please enter a number more than 1`)
            input.value = ``
    }
    else if(guess>100){
        alert(`Please enter a number less than 100`)
            input.value = ``
    }
    else{
        prevGuess.push(guess)
        if(numGuess === 9){
            displayGuess(guess)
            displayMessage(`Game Over. Rendom number was ${randomNumber}`)
            endGame();
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}
function checkGuess(guess) {
    // 
    if (guess === randomNumber) {
        displayMessage(`You guessed it right`)
        winCount++;
        endGame()
    }else if (guess<randomNumber){
        displayMessage(`Number is TOO low`)
    }else if(guess>randomNumber){
        displayMessage(`Number is TOO high`)
    }
}
function displayGuess(guess) {

    input.value = ``
    // guesses.innerHTML += `${guess} ,`
    guesses.innerHTML = prevGuess.join(', ')   
    remaining.innerHTML = `${9-numGuess}`
    ++numGuess;
}
function displayMessage(message) {
    //massage
    lowOrhigh.innerHTML=`<h2>${message}<h2>` 
}
function endGame(){
    count.innerHTML =`Win: ${winCount}`
    input.value=``
    input.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start new Game<h2>`
    p.style.backgroundColor = 'black'
    p.style.color = 'white'
    p.style.borderRadius = '6px'
    p.style.cursor = 'pointer'
    p.style.padding = '5px'
    startOver.appendChild(p)
    playGame = false
    newGame()
}
function newGame() {
    const newGamebtn = document.querySelector('#newGame')
    newGamebtn.addEventListener('click',function(e)
    {
        lowOrhigh.innerHTML= ''
        randomNumber = 0;
        randomNumber = parseInt(Math.random()*100+1);
        prevGuess=[]
        numGuess = 0
        guesses.innerHTML = ''
        remaining.innerHTML =`${10-numGuess}`
        input.removeAttribute('disabled')
        startOver.removeChild(p)
        playGame = true
    })
}
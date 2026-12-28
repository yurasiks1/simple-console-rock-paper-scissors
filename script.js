// === 1. ДІСТАЄМО ЕЛЕМЕНТИ ЗІ СТОРІНКИ ===
const input = document.querySelector('#guess-input');
const submitBtn = document.querySelector('#submit-btn');
const resetBtn = document.querySelector('#reset-btn');
const result = document.querySelector('#result');
const attemptsEl = document.querySelector('#attempts');

// === 2. СТАН ГРИ (змінні, які живуть між кліками) ===
let secretNumber = Math.floor(Math.random() * 100) + 1; // випадкове 1..100
let attempts = 0;
const MAX_ATTEMPTS = 10;

// === 3. ГОЛОВНА ЛОГІКА: клік по "Вгадати" ===
submitBtn.addEventListener('click', () => {
  const num = Number(input.value);

  const text = input.value.trim();   // trim зрізає пробіли з країв

  // спочатку пустота — це окремий випадок
  if (text === '') {
    showMessage('Введи хоч щось', 'error');
    return;
  }

  // --- валідація: спочатку перевіряємо, потім усе інше ---
  if (Number.isNaN(num)) {
    showMessage('Це не число, геніє', 'error');
    return;                       // виходимо, далі код не виконується
  }
  

  attempts++;

  // --- порівняння і підказка ---
  if (num < secretNumber) {
    showMessage('Більше', 'hint');
  } else if (num > secretNumber) {
    showMessage('Менше', 'hint');
  } else {
    showMessage(`Вгадав за ${attempts} спроб!`, 'win');
    endGame();
    return;
  }

  // --- програш: спроби скінчились ---
  if (attempts >= MAX_ATTEMPTS) {
    showMessage(`Спроби скінчились. Було загадано ${secretNumber}`, 'error');
    endGame();
    return;
  }

  // --- після кожного ходу оновлюємо лічильник і чистимо інпут ---
  updateAttempts();
  input.value = '';
  input.focus();
});

// === 4. ENTER У ПОЛІ = клік по кнопці ===
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitBtn.click();
});

// === 5. СКИДАННЯ: нова гра ===
resetBtn.addEventListener('click', () => {
  secretNumber = Math.ceil(Math.random() * 100);
  attempts = 0;

  input.value = '';
  result.textContent = '';
  result.className = '';        // знімаємо колірне оформлення
  updateAttempts();

  input.disabled = false;
  submitBtn.disabled = false;

  input.focus();
});

// === 6. ДОПОМІЖНІ ФУНКЦІЇ (щоб не дублювати код) ===

// Виводить текст і вішає клас-колір ('error' | 'hint' | 'win')
function showMessage(text, type) {
  result.textContent = text;
  result.className = type;      // className замінює всі класи елемента
}

// Оновлює рядок з лічильником спроб
function updateAttempts() {
  attemptsEl.textContent = `Спроб: ${attempts} / ${MAX_ATTEMPTS}`;
}

// Блокує інпут і кнопку після закінчення гри
function endGame() {
  input.disabled = true;
  submitBtn.disabled = true;
  updateAttempts();
}



// const numbers = [4, -2, 7, -8, 3, -1, 10];
// let plus = 0;
// let minus = 0;

// for (let i = 0; i < numbers.length; i++){
//   if (numbers[i]> 0 ){
//     plus += numbers[i];
//   }
//   else if (numbers[i] < 0 ){
//     minus += numbers[i];
//   }
// }
// console.log(minus)
// console.log(plus);
// const stats = numbers.reduce((acc,num) => {
//   if (num > 0){
//     acc.plus += num    
//   }
//   else {
//     acc.minus += num
//   }
//   return acc;
// }, {plus:0, minus: 0});
// console.log(stats);

// const vowels = prompt('введи щось', '')
// function countVowels(str){
// const vowels = 'eyuioaEYUIOA';
// let counter = 0;
//   // str = str.toLowerCase();
//   for (let i= 0; i<str.length; i++){
//     if (vowels.includes(str[i])){
//       counter ++
//     }
//   }
//   return counter;
// }
// console.log(countVowels('aaaaaaaaaa'));

// === LEVEL 1: random computer choice ===
function getComputerChoice(){
  const options = ['rock','paper','scissors']
  const randomIndex = Math.floor(Math.random() * options.length)
  return options[randomIndex]
}
// === LEVEL 2: one round ===
function playRound(player, computer){
  if (player === computer){
    return `It's a tie!`;
  }
  // Three conditions for player to win, connected via OR (||)
  const playerWins = 
  (player === 'rock' && computer === 'scissors') ||
  (player === 'paper' && computer === 'rock') ||
  (player === 'scissors' && computer === 'paper');
  if (playerWins){
    return `You win! ${player} beats ${computer}`;
  }
  return `You lose! ${computer} beats ${player}`;
}
// === LEVEL 3: a 5-rounds game  ===
function game() {
  let playerScore = 0;
  let computerScore = 0;

  for (let round = 1; round <= 5; round++) {
    let player = prompt('Rock, paper or scissors?', '');

    if (player === null) {
      console.log('Гру скасовано');
      return;
    }

    player = player.trim().toLowerCase();

    while (!['rock', 'paper', 'scissors'].includes(player)) {
      player = prompt('Тільки rock, paper або scissors:', '');
      if (player === null) {
        console.log('Гру скасовано');
        return;
      }
      player = player.trim().toLowerCase();
    }

    const computer = getComputerChoice();
    const result = playRound(player, computer);
    console.log(`Раунд ${round}: ${result}`);

    if (result.startsWith('You win')) playerScore++;
    else if (result.startsWith('You lose')) computerScore++;
  }
  if(playerScore > computerScore) console.log(`You won! ${playerScore} : ${computerScore}`)
  else if (computerScore > playerScore) console.log(`You've lost! ${playerScore} : ${computerScore}`)
  else { console.log(`Tie! ${playerScore} : ${computerScore}`)}
}

game();
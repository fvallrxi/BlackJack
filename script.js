let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

const messageEl = document.querySelector('.message-el')
const sumEl = document.querySelector(".sum-el")
const cardsEl = document.querySelector('.cards-el')
const newCards = document.querySelector('.new-card')


function getRandomCard() {
  let randomNumer = Math.floor(Math.random()*13) + 1
  if (randomNumer > 10) {
    return 10
  } else if (randomNumer === 1) {
    return 1
  } else {
    return randomNumer
  }
}

function startGame() {
  isAlive = true
  let firstCard = getRandomCard()
  let secondCard = getRandomCard()
  cards = [firstCard, secondCard]
  sum = firstCard + secondCard
  renderGame()
}

function renderGame () {
  cardsEl.innerHTML = 'Cards:' 

  for (let i = 0; i < cards.length; i++) {
    cardsEl.innerHTML += cards[i] + ' '
  }
  sumEl.innerHTML = 'Sum:' + ' ' + sum

  if (sum <= 20) {
      message = "Do you want to draw a new card? 🙂"
  } else if (sum === 21) {
      message = "Wohoo! You've got Blackjack! 🥳"
      hasBlackJack = true
  } else {
      message = "You're out of the game! 😭"
      isAlive = false
  }
  messageEl.innerHTML = message
  console.log(message)
}

function newCard() {
  if (isAlive === true && hasBlackJack === false) {
    let card = getRandomCard()
    sum += card
    cards.push(card)
    renderGame()
  }
}




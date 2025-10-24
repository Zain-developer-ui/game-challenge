class RockPaperScissors {
  constructor() {
    this.score = parseInt(localStorage.getItem('rps-score')) || 0;
    this.wins = parseInt(localStorage.getItem('rps-wins')) || 0;
    this.bonusUnlocked = localStorage.getItem('rps-bonus') === 'true';
    this.currentMode = 'original';
    
    this.originalChoices = ['rock', 'paper', 'scissors'];
    this.bonusChoices = ['rock', 'paper', 'scissors', 'lizard', 'spock'];
    
    this.originalRules = {
      rock: ['scissors'],
      paper: ['rock'],
      scissors: ['paper']
    };
    
    this.bonusRules = {
      rock: ['scissors', 'lizard'],
      paper: ['rock', 'spock'],
      scissors: ['paper', 'lizard'],
      lizard: ['spock', 'paper'],
      spock: ['scissors', 'rock']
    };
    
    this.initElements();
    this.bindEvents();
    this.updateScore();
    this.checkBonusUnlock();
  }
  
  initElements() {
    this.scoreElement = document.getElementById('score');
    this.gameArea = document.getElementById('gameArea');
    this.resultArea = document.getElementById('resultArea');
    this.playerChoiceElement = document.getElementById('playerChoice');
    this.houseChoiceElement = document.getElementById('houseChoice');
    this.resultMessageElement = document.getElementById('resultMessage');
    this.playAgainBtn = document.getElementById('playAgain');
    this.rulesBtn = document.getElementById('rulesBtn');
    this.modal = document.getElementById('modal');
    this.closeBtn = document.getElementById('closeBtn');
    this.logo = document.getElementById('logo');
    this.rulesImage = document.getElementById('rulesImage');
    this.originalChoicesEl = document.getElementById('originalChoices');
    this.bonusChoicesEl = document.getElementById('bonusChoices');
    this.bonusUnlockEl = document.getElementById('bonusUnlock');
    this.unlockBtn = document.getElementById('unlockBtn');
  }
  
  bindEvents() {
    // Choice buttons - use event delegation
    document.addEventListener('click', (e) => {
      if (e.target.closest('.choice[data-choice]')) {
        const choice = e.target.closest('.choice[data-choice]').dataset.choice;
        this.playGame(choice);
      }
    });
    
    this.playAgainBtn.addEventListener('click', () => this.resetGame());
    this.rulesBtn.addEventListener('click', () => this.showModal());
    this.closeBtn.addEventListener('click', () => this.hideModal());
    this.unlockBtn.addEventListener('click', () => this.activateBonus());
    
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.hideModal();
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.hideModal();
    });
  }
  
  checkBonusUnlock() {
    // No toggle button needed
  }
  
  activateBonus() {
    this.bonusUnlockEl.classList.add('hidden');
    this.switchMode('bonus');
  }
  
  switchMode(mode) {
    this.currentMode = mode;
    
    if (mode === 'original') {
      this.originalChoicesEl.classList.remove('hidden');
      this.bonusChoicesEl.classList.add('hidden');
      this.logo.src = './images/logo.svg';
      this.rulesImage.src = './images/image-rules.svg';
    } else {
      this.originalChoicesEl.classList.add('hidden');
      this.bonusChoicesEl.classList.remove('hidden');
      this.logo.src = './images/logo-bonus.svg';
      this.rulesImage.src = './images/image-rules-bonus.svg';
    }
  }
  
  playGame(playerChoice) {
    const houseChoice = this.getHouseChoice();
    const result = this.determineWinner(playerChoice, houseChoice);
    
    this.showResult(playerChoice, houseChoice, result);
    this.updateScore(result);
  }
  
  getHouseChoice() {
    const choices = this.currentMode === 'original' ? this.originalChoices : this.bonusChoices;
    return choices[Math.floor(Math.random() * choices.length)];
  }
  
  determineWinner(playerChoice, houseChoice) {
    if (playerChoice === houseChoice) return 'draw';
    
    const rules = this.currentMode === 'original' ? this.originalRules : this.bonusRules;
    return rules[playerChoice].includes(houseChoice) ? 'win' : 'lose';
  }
  
  showResult(playerChoice, houseChoice, result) {
    this.gameArea.classList.add('hidden');
    this.resultArea.classList.remove('hidden');
    
    this.playerChoiceElement.className = `choice-result ${playerChoice}`;
    this.playerChoiceElement.innerHTML = `<img src="./images/icon-${playerChoice}.svg" alt="${playerChoice}">`;
    
    setTimeout(() => {
      this.houseChoiceElement.className = `choice-result ${houseChoice}`;
      this.houseChoiceElement.innerHTML = `<img src="./images/icon-${houseChoice}.svg" alt="${houseChoice}">`;
      
      setTimeout(() => {
        const messages = {
          win: 'You Win',
          lose: 'You Lose',
          draw: 'Draw'
        };
        this.resultMessageElement.textContent = messages[result];
      }, 500);
    }, 1000);
  }
  
  updateScore(result = null) {
    if (result === 'win') {
      this.score++;
      this.wins++;
      
      // Check for bonus unlock (temporarily set to 0 for testing, change to 10 later)
      if (this.wins >= 0 && !this.bonusUnlocked) {
        this.bonusUnlocked = true;
        localStorage.setItem('rps-bonus', 'true');
        setTimeout(() => {
          this.bonusUnlockEl.classList.remove('hidden');
        }, 2000);
      }
      
    } else if (result === 'lose') {
      this.score = Math.max(0, this.score - 1);
    }
    
    this.scoreElement.textContent = this.score;
    localStorage.setItem('rps-score', this.score.toString());
    localStorage.setItem('rps-wins', this.wins.toString());
  }
  
  resetGame() {
    this.resultArea.classList.add('hidden');
    this.gameArea.classList.remove('hidden');
    this.playerChoiceElement.innerHTML = '';
    this.houseChoiceElement.innerHTML = '';
    this.resultMessageElement.textContent = '';
  }
  
  showModal() {
    this.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  
  hideModal() {
    this.modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new RockPaperScissors();
});

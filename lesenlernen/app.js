// Reading learning app - Main application logic
class ReadingApp {
    constructor() {
        this.questions = [
            {
                image: '🌳',
                correctAnswer: 'Oma ist im 🌳',
                wrongAnswer: 'Oma ist am 🌳',
                explanation: 'im = in dem (inside)'
            },
            {
                image: '🏠',
                correctAnswer: 'Oma ist im 🏠',
                wrongAnswer: 'Oma ist am 🏠',
                explanation: 'im = in dem (inside the house)'
            },
            {
                image: '🌊',
                correctAnswer: 'Oma ist am 🌊',
                wrongAnswer: 'Oma ist im 🌊',
                explanation: 'am = an dem (at/by the water)'
            },
            {
                image: '🪟',
                correctAnswer: 'Oma ist am 🪟',
                wrongAnswer: 'Oma ist im 🪟',
                explanation: 'am = an dem (at the window)'
            },
            {
                image: '🚗',
                correctAnswer: 'Oma ist im 🚗',
                wrongAnswer: 'Oma ist am 🚗',
                explanation: 'im = in dem (inside the car)'
            },
            {
                image: '🏖️',
                correctAnswer: 'Oma ist am 🏖️',
                wrongAnswer: 'Oma ist im 🏖️',
                explanation: 'am = an dem (at the beach)'
            },
            {
                image: '🛏️',
                correctAnswer: 'Oma ist im 🛏️',
                wrongAnswer: 'Oma ist am 🛏️',
                explanation: 'im = in dem (in bed)'
            },
            {
                image: '🪴',
                correctAnswer: 'Oma ist am 🪴',
                wrongAnswer: 'Oma ist im 🪴',
                explanation: 'am = an dem (at the plant)'
            },
            {
                image: '🏊',
                correctAnswer: 'Oma ist im 🏊',
                wrongAnswer: 'Oma ist am 🏊',
                explanation: 'im = in dem (swimming pool - inside)'
            },
            {
                image: '🚪',
                correctAnswer: 'Oma ist am 🚪',
                wrongAnswer: 'Oma ist im 🚪',
                explanation: 'am = an dem (at the door)'
            }
        ];
        
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.confetti = new ConfettiSystem();
        
        this.shuffleQuestions();
        this.initElements();
        this.attachEventListeners();
        this.displayQuestion();
    }
    
    shuffleQuestions() {
        // Fisher-Yates shuffle
        for (let i = this.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
    }
    
    initElements() {
        this.questionCard = document.getElementById('question-card');
        this.questionImage = document.getElementById('question-image');
        this.optionsContainer = document.getElementById('options');
        this.resultMessage = document.getElementById('result-message');
        this.nextButton = document.getElementById('next-button');
        this.scoreDisplay = document.getElementById('score');
        this.progressBar = document.getElementById('progress');
    }
    
    attachEventListeners() {
        this.nextButton.addEventListener('click', () => this.nextQuestion());
    }
    
    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showFinalResults();
            return;
        }
        
        const question = this.questions[this.currentQuestionIndex];
        
        // Reset UI
        this.resultMessage.textContent = '';
        this.resultMessage.className = 'result-message';
        this.nextButton.classList.add('hidden');
        this.questionCard.classList.remove('collapse');
        this.confetti.clear();
        
        // Display question
        this.questionImage.textContent = question.image;
        
        // Create options
        this.optionsContainer.innerHTML = '';
        const options = this.shuffleOptions([question.correctAnswer, question.wrongAnswer]);
        
        options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option;
            button.addEventListener('click', () => this.checkAnswer(option, button));
            this.optionsContainer.appendChild(button);
        });
        
        // Update progress
        this.updateProgress();
    }
    
    shuffleOptions(options) {
        const shuffled = [...options];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    checkAnswer(selectedAnswer, button) {
        const question = this.questions[this.currentQuestionIndex];
        const allButtons = this.optionsContainer.querySelectorAll('.option-button');
        
        // Disable all buttons
        allButtons.forEach(btn => btn.disabled = true);
        
        if (selectedAnswer === question.correctAnswer) {
            // Correct answer
            button.classList.add('correct');
            this.resultMessage.textContent = '🎉 Richtig! (Correct!) 🎉';
            this.resultMessage.className = 'result-message correct';
            this.score += 10;
            this.updateScore();
            
            // Play confetti animation
            this.confetti.start();
            
            // Show next button after a delay
            setTimeout(() => {
                this.nextButton.classList.remove('hidden');
            }, 1500);
            
        } else {
            // Wrong answer
            button.classList.add('wrong');
            this.resultMessage.textContent = '❌ Versuche es nochmal! (Try again!) ❌';
            this.resultMessage.className = 'result-message wrong';
            
            // Collapse animation
            setTimeout(() => {
                this.questionCard.classList.add('collapse');
            }, 500);
            
            // Show next button and reset after collapse
            setTimeout(() => {
                this.nextButton.classList.remove('hidden');
            }, 1200);
        }
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        this.displayQuestion();
    }
    
    updateScore() {
        this.scoreDisplay.textContent = `Score: ${this.score}`;
    }
    
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressBar.style.width = `${progress}%`;
    }
    
    showFinalResults() {
        const maxScore = this.questions.length * 10;
        const percentage = Math.round((this.score / maxScore) * 100);
        
        this.questionImage.textContent = '🏆';
        this.optionsContainer.innerHTML = `
            <div style="text-align: center; padding: 30px;">
                <h2 style="font-size: 2em; color: #667eea; margin-bottom: 20px;">
                    Gut gemacht! (Well done!)
                </h2>
                <p style="font-size: 1.5em; margin-bottom: 15px;">
                    Dein Ergebnis (Your result): ${this.score} / ${maxScore}
                </p>
                <p style="font-size: 1.3em; margin-bottom: 30px;">
                    Das sind ${percentage}%!
                </p>
                <button id="restart-button" style="
                    background: linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%);
                    color: white;
                    border: none;
                    border-radius: 15px;
                    padding: 20px 40px;
                    font-size: 1.3em;
                    font-family: inherit;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: 0 5px 15px rgba(76, 175, 80, 0.3);
                ">
                    🔄 Nochmal spielen (Play again)
                </button>
            </div>
        `;
        
        // Celebrate completion
        this.confetti.start();
        
        // Add restart functionality
        document.getElementById('restart-button').addEventListener('click', () => {
            this.restart();
        });
    }
    
    restart() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.shuffleQuestions();
        this.updateScore();
        this.displayQuestion();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ReadingApp();
});

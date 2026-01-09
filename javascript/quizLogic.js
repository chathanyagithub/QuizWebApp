export class QuizLogic {
    constructor(questions) {
        this.questions = questions;
        this.currentIndex = 0;
        this.score = 0;
    }

    getCurrentQuestion() {
        return this.questions[this.currentIndex];
    }

    checkAnswer(selectedIndex) {
        if (selectedIndex === this.getCurrentQuestion().answer) {
            this.score++;
        }
    }

    nextQuestion() {
        this.currentIndex++;
    }

    isQuizFinished() {
        return this.currentIndex >= this.questions.length;
    }
}

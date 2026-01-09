import { questions } from "./questions.js";
import { QuizLogic } from "./quizLogic.js";
import { UIController } from "./uiController.js";

const quiz = new QuizLogic(questions);
const ui = new UIController();

function loadQuestion() {
    if (quiz.isQuizFinished()) {
        ui.showFinalScore(quiz.score);
        return;
    }

    ui.displayQuestion(quiz.getCurrentQuestion(), handleAnswer);
}

function handleAnswer(selectedIndex) {
    quiz.checkAnswer(selectedIndex);
    ui.updateScore(quiz.score);
}

document.getElementById("nextBtn").addEventListener("click", () => {
    quiz.nextQuestion();
    loadQuestion();
});

loadQuestion();
export class UIController {
    constructor() {
        this.questionEl = document.getElementById("question");
        this.optionsEl = document.getElementById("options");
        this.scoreEl = document.getElementById("score");
        this.nextBtn = document.getElementById("nextBtn");
    }

    displayQuestion(questionObj, answerHandler) {
        this.questionEl.textContent = questionObj.question;
        this.optionsEl.innerHTML = "";

        questionObj.options.forEach((option, index) => {
            const btn = document.createElement("button");
            btn.textContent = option;
            btn.onclick = () => answerHandler(index);
            this.optionsEl.appendChild(btn);
        });
    }

    updateScore(score) {
        this.scoreEl.textContent = `Score: ${score}`;
    }

    showFinalScore(score) {
        this.questionEl.textContent = "Quiz Completed!";
        this.optionsEl.innerHTML = "";
        this.scoreEl.textContent = `Final Score: ${score}`;
        this.nextBtn.style.display = "none";
    }
}

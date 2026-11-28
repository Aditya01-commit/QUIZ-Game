const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "How many days are in a week?", answer: "7" },
  { question: "What color do you get by mixing red and white?", answer: "pink" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 + 3?", answer: "8" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const response = prompt(quizQuestions[i].question);
    const userAnswer = (response || "").toLowerCase().trim();

    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Incorrect. The correct answer is " + quizQuestions[i].answer + ".");
    }
  }

  alert("Quiz complete! Your score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();

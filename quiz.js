// Quiz questions array
const quizQuestions = [
  { question: "What does CPU stand for?", answer: "central processing unit" },
  { question: "Which device do you use to type on a computer?", answer: "keyboard" },
  { question: "What does RAM stand for?", answer: "random access memory" },
  { question: "Which company created the Windows operating system?", answer: "microsoft" },
  { question: "What does HTML stand for?", answer: "hypertext markup language" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  for (let i = 0; i < quizQuestions.length; i++) {
    // Take user input (Cancel returns null, so fall back to an empty string)
    const response = prompt(quizQuestions[i].question);

    // Normalize the input
    const userAnswer = (response || "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check answer and give immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert("Incorrect. The correct answer is " + quizQuestions[i].answer + ".");
    }
  }

  // Show final score
  alert("Quiz complete! Your score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();

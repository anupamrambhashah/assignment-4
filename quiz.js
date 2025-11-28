function runQuiz() {
    let score = 0;

    let q1 = prompt("What is the capital of France?");
    if (q1.toLowerCase() === "paris") score++;

    let q2 = prompt("Which planet is known as the Red Planet?");
    if (q2.toLowerCase() === "mars") score++;

    alert("Your score is: " + score + "/2");
}
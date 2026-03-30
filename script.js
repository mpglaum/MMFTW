// Ideal answers (YOUR dream person)
const IDEAL = [5, 5, 5, 4, 5];

// Thresholds
const TRUE_LOVE = 85;
const FRIEND = 60;
function validate(value) {
    if (value < 1 || value > 5 || isNaN(value)) {
        return false;
    }
    return true;
}function calculate() {

    let answers = [
        Number(document.getElementById("q1").value),
        Number(document.getElementById("q2").value),
        Number(document.getElementById("q3").value),
        Number(document.getElementById("q4").value),
        Number(document.getElementById("q5").value)
    ];

    // Validate input
    for (let i = 0; i < answers.length; i++) {
        if (!validate(answers[i])) {
            document.getElementById("result").innerText =
                "❌ Please enter numbers between 1 and 5 for all questions.";
            return;
        }
    }

    // Calculate score
    let totalDifference = 0;

    for (let i = 0; i < 5; i++) {
        let difference = Math.abs(answers[i] - IDEAL[i]);
        totalDifference += difference;
    }

    let score = 100 - (totalDifference * 5);

    // Determine result
    let message = "";

    if (score >= TRUE_LOVE) {
        message = "💖 True Love!";
    } else if (score >= FRIEND) {
        message = "🙂 We could be friends!";
    } else {
        message = "🚨 Run away!";
    }

    document.getElementById("result").innerText =
        "Compatibility Score: " + score + "%\n" + message;
}
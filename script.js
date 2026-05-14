function checkAnswer(answer) {
    let result = document.getElementById("result");

    if(answer){
        result.innerHTML = "✅ Correct! This is a phishing attempt.";
        result.style.color = "green";
    } else {
        result.innerHTML = "❌ Wrong! The suspicious domain is fake.";
        result.style.color = "red";
    }
}
document.getElementById("container2")?.addEventListener("click", () => {
  window.location.href = "mcq.html";
});

document.getElementById("container3")?.addEventListener("click", () => {
  window.location.href = "Next.html";
});

document.getElementById("btn3")?.addEventListener("click", () => {
  window.location.href = "escape.html";
});


let score = 0;
const scoreDisplay = document.getElementById("finalScore");

const btn1 = document.getElementById("btn1");
const answer1 = document.getElementById("answer");

btn1?.addEventListener("click", () => {
  const userAnswer = answer1?.value.toLowerCase().trim();
  if (!userAnswer) {
    alert("⚠️ Please write your answer.");
  } else if (userAnswer === "air") {
    alert("✅ Your answer is correct!");
    score++;
    scoreDisplay.textContent = score;
  } else {
    alert("❌ Your answer is wrong.");
  }
});

// Question 2
const btn2 = document.getElementById("btn2");
const answer2 = document.getElementById("answer1");

btn2?.addEventListener("click", () => {
  const userAnswer = answer2?.value.toLowerCase().trim();
  if (!userAnswer) {
    alert("⚠️ Please write your answer.");
  } else if (userAnswer === "light") {
    alert("✅ Your answer is correct!");
    score++;
    scoreDisplay.textContent = score;
  } else {
    alert("❌ Your answer is wrong.");
  }
});

const submitBtn1 = document.getElementById("submit-btn-1");
const answerInput1 = document.getElementById("answer-img-alt");

submitBtn1?.addEventListener("click", () => {
  const userAnswer = answerInput1?.value.toLowerCase().trim();
  if (!userAnswer) {
    alert("⚠️ Please write your answer.");
  } else if (userAnswer === "a hole") {
    alert("✅ Your answer is correct!");
    score++;
    scoreDisplay.textContent = score;
  } else {
    alert("❌ Your answer is wrong.");
  }
});

const submitBtn2 = document.getElementById("submit-btn-2");
const answerInput2 = document.getElementById("answer-position");

submitBtn2?.addEventListener("click", () => {
  const userAnswer = answerInput2?.value.toLowerCase().trim();
  if (!userAnswer) {
    alert("⚠️ Please write your answer.");
  } else if (userAnswer === "a clock") {
    alert("✅ Your answer is correct!");
    score++;
    scoreDisplay.textContent = score;
  } else {
    alert("❌ Your answer is wrong.");
  }
});

const timerDisplay = document.getElementById("finalTimer");
const timeUpText = document.getElementById("time-up");

let timer = 0;

if (timerDisplay) {
  const timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = timer;

    if (timer >= 30) {
      clearInterval(timerInterval);
      alert("⏰ Time's up!");
      if (timeUpText) timeUpText.textContent = "⏰ Time's up!";
    }
  }, 1000);
}

const end = document.getElementById("end");

end?.addEventListener("click", () => {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
    });

    setTimeout(() => {
      alert("🎉 Congratulations! Done!");
    }, 1000);
  } else {
    alert("❗ Confetti function not found! Make sure the confetti library is loaded.");
  }
});

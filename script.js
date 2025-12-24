let day = Number(localStorage.getItem("day")) || 0;

const dayText = document.getElementById("dayText");
const progressBar = document.getElementById("progressBar");
const streakText = document.getElementById("streak");

function updateUI() {
  dayText.innerText = `Day ${day} / 100`;
  progressBar.style.width = `${day}%`;
  streakText.innerText = `🔥 Streak: ${day} days`;
}

function completeDay() {
  if (day < 100) {
    day++;
    localStorage.setItem("day", day);
    updateUI();
  } else {
    alert("🎉 Challenge Completed!");
  }
}

updateUI();

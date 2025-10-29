const workoutType = document.getElementById("workoutType");
const duration = document.getElementById("duration");
const calories = document.getElementById("calories");
const logBtn = document.getElementById("logBtn");
const workoutList = document.getElementById("workoutList");
const totalCalories = document.getElementById("totalCalories");
const goalCalories = document.getElementById("goalCalories");
const setGoalBtn = document.getElementById("setGoalBtn");
const goalStatus = document.getElementById("goalStatus");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const calcBMI = document.getElementById("calcBMI");
const bmiResult = document.getElementById("bmiResult");

let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
let goal = localStorage.getItem("goal") || 0;

function updateSummary() {
  workoutList.innerHTML = "";
  let total = 0;
  workouts.forEach((w) => {
    const li = document.createElement("li");
    li.textContent = `${w.type} - ${w.duration} min - ${w.calories} cal`;
    workoutList.appendChild(li);
    total += parseInt(w.calories);
  });
  totalCalories.textContent = `Total Calories Burned: ${total}`;
  goalStatus.textContent = goal > 0
    ? `Goal: ${goal} cal — ${total >= goal ? "✅ Achieved!" : "❌ Not yet"}`
    : "No goal set.";
}

logBtn.onclick = () => {
  if (workoutType.value && duration.value && calories.value) {
    workouts.push({
      type: workoutType.value,
      duration: duration.value,
      calories: calories.value
    });
    localStorage.setItem("workouts", JSON.stringify(workouts));
    updateSummary();
    workoutType.value = "";
    duration.value = "";
    calories.value = "";
  }
};

setGoalBtn.onclick = () => {
  goal = goalCalories.value;
  localStorage.setItem("goal", goal);
  updateSummary();
  goalCalories.value = "";
};

calcBMI.onclick = () => {
  const w = parseFloat(weight.value);
  const h = parseFloat(height.value) / 100;
  if (w && h) {
    const bmi = (w / (h * h)).toFixed(2);
    let status = "";
    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 25) status = "Normal";
    else if (bmi < 30) status = "Overweight";
    else status = "Obese";
    bmiResult.textContent = `BMI: ${bmi} (${status})`;
  }
};

updateSummary();
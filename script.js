const focusInput = document.getElementById("focusInput");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const reflection = document.querySelector("textarea");
const timerDisplay = document.getElementById("timer");

let time = 25 * 60;
let timerInterval;

// SAVE DATA
function saveData() {
  localStorage.setItem("focus", focusInput.value);
  localStorage.setItem("tasks", taskList.innerHTML);
  localStorage.setItem("reflection", reflection.value);
}

// LOAD DATA
function loadData() {
  focusInput.value = localStorage.getItem("focus") || "";
  taskList.innerHTML = localStorage.getItem("tasks") || "";
  reflection.value = localStorage.getItem("reflection") || "";
}

// ADD TASK
function addTask() {
  if (!taskInput.value) return;

  const li = document.createElement("li");
  li.textContent = taskInput.value;
  taskList.appendChild(li);

  taskInput.value = "";
  saveData();
}

// TIMER
function startTimer() {
  clearInterval(timerInterval);
  time = 25 * 60;

  timerInterval = setInterval(() => {
    if (time <= 0) {
      clearInterval(timerInterval);
      return;
    }

    time--;
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    timerDisplay.innerText =
      `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }, 1000);
}

// AUTO SAVE
focusInput.oninput = saveData;
reflection.oninput = saveData;

window.onload = loadData;

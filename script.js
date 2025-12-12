// Display today's date
document.getElementById("date").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

// ----------------------
// To‑Do List Logic
// ----------------------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    if (taskInput.value.trim() === "") return;

    tasks.push({ text: taskInput.value, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

addTaskBtn.addEventListener("click", addTask);
renderTasks();

// ----------------------
// Daily Planner Logic
// ----------------------
const planner = document.getElementById("planner");
const hours = [
    "6 AM","7 AM","8 AM","9 AM","10 AM","11 AM",
    "12 PM","1 PM","2 PM","3 PM","4 PM","5 PM","6 PM","7 PM"
];

hours.forEach(hour => {
    const block = document.createElement("div");
    block.className = "time-block";

    block.innerHTML = `
        <span>${hour}</span>
        <input type="text" placeholder="Plan...">
    `;

    planner.appendChild(block);
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark"));
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.draggable = true;
        li.dataset.index = index;
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        li.addEventListener("dragstart", dragStart);
        li.addEventListener("dragover", dragOver);
        li.addEventListener("drop", dropTask);

        taskList.appendChild(li);
    });
}

let draggedIndex = null;

function dragStart(e) {
    draggedIndex = e.target.dataset.index;
}

function dragOver(e) {
    e.preventDefault();
}

function dropTask(e) {
    const targetIndex = e.target.closest("li").dataset.index;
    const draggedItem = tasks.splice(draggedIndex, 1)[0];
    tasks.splice(targetIndex, 0, draggedItem);
    saveTasks();
    renderTasks();
}
function remind(text) {
    if (Notification.permission === "granted") {
        new Notification("Reminder", { body: text });
    }
}
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}
function generateCalendar() {
    const calendar = document.getElementById("calendar");
    const date = new Date();
    const month = date.getMonth();
    const year = date.getFullYear();

    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();

    let html = "<div class='calendar-grid'>";

    for (let i = 0; i < firstDay; i++) html += "<div></div>";

    for (let d = 1; d <= days; d++) {
        html += `<div class="day">${d}</div>`;
    }

    html += "</div>";
    calendar.innerHTML = html;
}

generateCalendar();
hours.forEach((hour, i) => {
    const block = document.createElement("div");
    block.className = "time-block";

    const saved = localStorage.getItem("plan-" + i) || "";

    block.innerHTML = `
        <span>${hour}</span>
        <input type="text" id="plan-${i}" value="${saved}">
    `;

    planner.appendChild(block);

    document.getElementById(`plan-${i}`).addEventListener("input", (e) => {
        localStorage.setItem("plan-" + i, e.target.value);
    });
});
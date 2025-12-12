// ===============================
// ✅ DISPLAY TODAY'S DATE
// ===============================
document.getElementById("date").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });


// ===============================
// ✅ THEME TOGGLE
// ===============================
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark"));
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}


// ===============================
// ✅ TO‑DO LIST LOGIC
// ===============================
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    const percent = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("stats").textContent =
        `Tasks: ${done}/${total} (${percent}% complete)`;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.draggable = true;
        li.dataset.index = index;
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        li.addEventListener("dragstart", dragStart);
        li.addEventListener("dragover", dragOver);
        li.addEventListener("drop", dropTask);

        taskList.appendChild(li);
    });

    updateStats();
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


// ===============================
// ✅ DRAG & DROP TASKS
// ===============================
let draggedIndex = null;

function dragStart(e) {
    draggedIndex = e.target.dataset.index;
}

function dragOver(e) {
    e.preventDefault();
}

function dropTask(e) {
    const target = e.target.closest("li");
    if (!target) return;

    const targetIndex = target.dataset.index;

    const draggedItem = tasks.splice(draggedIndex, 1)[0];
    tasks.splice(targetIndex, 0, draggedItem);

    saveTasks();
    renderTasks();
}


// ===============================
// ✅ DAILY PLANNER WITH LOCAL STORAGE
// ===============================
const planner = document.getElementById("planner");
const hours = [
    "6 AM","7 AM","8 AM","9 AM","10 AM","11 AM",
    "12 PM","1 PM","2 PM","3 PM","4 PM","5 PM","6 PM","7 PM"
];

hours.forEach((hour, i) => {
    const block = document.createElement("div");
    block.className = "time-block";

    const saved = localStorage.getItem("plan-" + i) || "";

    block.innerHTML = `
        <span>${hour}</span>
        <input type="text" id="plan-${i}" value="${saved}">
    `;

    planner.appendChild(block);

    const input = document.getElementById(`plan-${i}`);
    input.addEventListener("input", () => {
        localStorage.setItem("plan-" + i, input.value);
    });
});


// ===============================
// ✅ CALENDAR VIEW
// ===============================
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
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.draggable = true;
        li.dataset.index = index;
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <button class="complete-btn" onclick="toggleTask(${index})">✔️</button>
            <span>${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">❌</button>
        `;

        li.addEventListener("dragstart", dragStart);
        li.addEventListener("dragover", dragOver);
        li.addEventListener("drop", dropTask);

        taskList.appendChild(li);
    });

    updateStats();
}
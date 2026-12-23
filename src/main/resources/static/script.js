
const API_URL = "/api/tasks";

async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);
        updateDashboard(tasks);

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

function displayTasks(tasks) {
    const taskList = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            span.classList.add("done");
        }

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.className = "complete-btn";

        completeButton.onclick = () => toggleTask(task);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = () => deleteTask(task.id);

        li.appendChild(span);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

function updateDashboard(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error("Could not add task");
        }

        input.value = "";
        loadTasks();

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task. Please try again.");
    }
}

async function toggleTask(task) {
    try {
        const response = await fetch(`${API_URL}/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: task.title,
                completed: !task.completed
            })
        });

        if (!response.ok) {
            throw new Error("Could not update task");
        }

        loadTasks();

    } catch (error) {
        console.error("Error updating task:", error);
    }
}

async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete task");
        }

        loadTasks();

    } catch (error) {
        console.error("Error deleting task:", error);
    }
}

document.getElementById("addButton").addEventListener("click", addTask);

document.getElementById("taskInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

loadTasks();
// CALENDAR FUNCTIONALITY

const calendarGrid = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const selectedDateText = document.getElementById("selectedDate");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let currentDate = new Date();
let selectedDate = new Date();

function renderCalendar() {

    calendarGrid.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(day => {
        const dayName = document.createElement("div");
        dayName.className = "day-name";
        dayName.textContent = day;
        calendarGrid.appendChild(dayName);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Empty spaces before the first date
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-empty";
        calendarGrid.appendChild(empty);
    }

    // Generate dates
    for (let day = 1; day <= totalDays; day++) {

        const dateButton = document.createElement("button");
        dateButton.className = "calendar-day";
        dateButton.textContent = day;
        dateButton.type = "button";

        const thisDate = new Date(year, month, day);

        if (thisDate.toDateString() === new Date().toDateString()) {
            dateButton.classList.add("today");
        }

        if (thisDate.toDateString() === selectedDate.toDateString()) {
            dateButton.classList.add("selected");
        }

        dateButton.addEventListener("click", function () {
            selectedDate = thisDate;

            selectedDateText.textContent = selectedDate.toDateString();

            renderCalendar();
        });

        calendarGrid.appendChild(dateButton);
    }
}

// Previous month
prevMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

// Next month
nextMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Initial calendar
selectedDateText.textContent = selectedDate.toDateString();
renderCalendar();

console.log("TaskFlow JavaScript is working!");

// ADD SCHEDULE FUNCTIONALITY

const addScheduleBtn = document.getElementById("addScheduleBtn");
const scheduleForm = document.getElementById("scheduleForm");
const saveScheduleBtn = document.getElementById("saveScheduleBtn");
const cancelScheduleBtn = document.getElementById("cancelScheduleBtn");
const scheduleList = document.getElementById("scheduleList");

addScheduleBtn.addEventListener("click", function () {
    scheduleForm.style.display = "block";
    addScheduleBtn.style.display = "none";
});

cancelScheduleBtn.addEventListener("click", function () {
    scheduleForm.style.display = "none";
    addScheduleBtn.style.display = "block";
});


saveScheduleBtn.addEventListener("click", function () {

    const title = document.getElementById("scheduleTitle").value.trim();
    const description = document.getElementById("scheduleDescription").value.trim();
    const date = document.getElementById("scheduleDate").value;
    const time = document.getElementById("scheduleTime").value;

    if (!title || !date || !time) {
        alert("Please enter activity name, date and time.");
        return;
    }

    const scheduleList = document.getElementById("scheduleList");

    if (!scheduleList) {
        alert("Schedule list not found. Check the HTML ID.");
        return;
    }

    const item = document.createElement("div");
    item.className = "schedule-item";

    const dot = document.createElement("span");
    dot.className = "schedule-dot blue-dot";

    const details = document.createElement("div");
    details.className = "schedule-details";

    const heading = document.createElement("h4");
    heading.textContent = title;

    const descriptionText = document.createElement("p");
    descriptionText.textContent = description || "No description";

    const timeText = document.createElement("span");
    timeText.className = "schedule-time";

    const [hours, minutes] = time.split(":");
    const formattedTime = new Date();
    formattedTime.setHours(Number(hours), Number(minutes));

    timeText.textContent = formattedTime.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });

    details.appendChild(heading);
    details.appendChild(descriptionText);

    item.appendChild(dot);
    item.appendChild(details);
    item.appendChild(timeText);

    scheduleList.appendChild(item);

    document.getElementById("scheduleTitle").value = "";
    document.getElementById("scheduleDescription").value = "";
    document.getElementById("scheduleDate").value = "";
    document.getElementById("scheduleTime").value = "";

    scheduleForm.style.display = "none";
    addScheduleBtn.style.display = "block";

    alert("Schedule added successfully!");

});

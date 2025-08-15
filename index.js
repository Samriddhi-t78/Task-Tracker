    // Date/time update
function updateTopBar() {
    const now = new Date();
    document.getElementById("todayDate").textContent = now.toLocaleDateString();
    document.getElementById("todayTime").textContent = now.toLocaleTimeString();
    document.getElementById("todayDay").textContent = now.toLocaleDateString('en-US', { weekday: 'long' });
}
setInterval(updateTopBar, 1000);
updateTopBar();

// Profile popup toggle
const profileBtn = document.getElementById("profileBtn");
const profilePopup = document.getElementById("profilePopup");

profileBtn.addEventListener("click", () => {
    profilePopup.classList.toggle("hidden");
});

// Optional: close popup when clicking outside
document.addEventListener("click", (event) => {
    if (!profileBtn.contains(event.target) && !profilePopup.contains(event.target)) {
        profilePopup.classList.add("hidden");
    }
});

    // ===== Tab Switching =====
    const navButtons = document.querySelectorAll("nav button");
    const sections = document.querySelectorAll("section");

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            navButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            sections.forEach(sec => sec.classList.remove("active"));
            document.getElementById(btn.dataset.section).classList.add("active");
        });
    });

    // ===== Local Storage Keys =====
    const TASKS_KEY = "tasks";
    const SELF_KEY = "selfData";
    const HABIT_KEY = "habitData";
    const DIARY_KEY = "diaryData";

    // ===== Tasks =====
    let tasks = JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
    const taskList = document.getElementById("taskList");
    const taskInput = document.getElementById("taskInput");

    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const div = document.createElement("div");
            div.className = "task-item" + (task.done ? " completed" : "");
            div.innerHTML = `
                <span>${task.text}</span>
                <div>
                    <button onclick="toggleTask(${index})">✔</button>
                    <button onclick="deleteTask(${index})">✖</button>
                </div>
            `;
            taskList.appendChild(div);
        });
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    }

    window.toggleTask = function(index) {
        tasks[index].done = !tasks[index].done;
        renderTasks();
    }
    window.deleteTask = function(index) {
        tasks.splice(index, 1);
        renderTasks();
    }
    document.getElementById("addTaskBtn").addEventListener("click", () => {
        if (taskInput.value.trim() !== "") {
            tasks.push({ text: taskInput.value, done: false });
            taskInput.value = "";
            renderTasks();
        }
    });
    renderTasks();

    // ===== Self Tracker =====
    const moodSelect = document.getElementById("moodSelect");
    const hoursSlept = document.getElementById("hoursSlept");
    document.getElementById("saveSelfBtn").addEventListener("click", () => {
        const today = new Date().toISOString().split("T")[0];
        let data = JSON.parse(localStorage.getItem(SELF_KEY)) || {};
        data[today] = { mood: moodSelect.value, sleep: hoursSlept.value };
        localStorage.setItem(SELF_KEY, JSON.stringify(data));
        alert("Self Tracker saved!");
    });

    // ===== Habit Tracker =====
let habitList = JSON.parse(localStorage.getItem("habitList")) || ["Drink Water"];

const habitContainer = document.getElementById("habitList");
const newHabitInput = document.getElementById("newHabitInput");

// Render Habits
function renderHabits() {
    habitContainer.innerHTML = "";
    habitList.forEach((habit, index) => {
        const div = document.createElement("div");
        div.className = "habit-item";
        div.innerHTML = `
            <label>
                <input type="checkbox" id="habit-${index}"> ${habit}
            </label>
            <button class="remove-btn" onclick="removeHabit(${index})">❌</button>
        `;
        habitContainer.appendChild(div);
    });
    localStorage.setItem("habitList", JSON.stringify(habitList));
}
renderHabits();

// Remove Habit
window.removeHabit = function(index) {
    habitList.splice(index, 1);
    renderHabits();
};

// Add Custom Habit
document.getElementById("addHabitBtn").addEventListener("click", () => {
    const habit = newHabitInput.value.trim();
    if (habit && !habitList.includes(habit)) {
        habitList.push(habit);
        newHabitInput.value = "";
        renderHabits();
    }
});

// Add Recommended Habit
document.querySelectorAll(".recommend-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const habit = btn.textContent.trim();
        if (!habitList.includes(habit)) {
            habitList.push(habit);
            renderHabits();
        }
    });
});

// Save Today's Habits
document.getElementById("saveHabitsBtn").addEventListener("click", () => {
    const today = new Date().toISOString().split("T")[0];
    let data = JSON.parse(localStorage.getItem(HABIT_KEY)) || {};
    data[today] = {};

    habitList.forEach((habit, index) => {
        data[today][habit] = document.getElementById(`habit-${index}`).checked;
    });

    localStorage.setItem(HABIT_KEY, JSON.stringify(data));
    alert("Habits saved!");
});

    // ===== Diary Entry =====
    const diaryEntry = document.getElementById("diaryEntry");
    document.getElementById("saveDiaryBtn").addEventListener("click", () => {
        const today = new Date().toISOString().split("T")[0];
        let data = JSON.parse(localStorage.getItem(DIARY_KEY)) || {};
        data[today] = diaryEntry.value;
        localStorage.setItem(DIARY_KEY, JSON.stringify(data));
        alert("Diary saved!");
    });

    // ===== Calendar Date Picker =====
    const calendarDate = document.getElementById("calendarDate");
    calendarDate.addEventListener("change", () => {
        const date = calendarDate.value;
        if (!date) return;

        let moodData = JSON.parse(localStorage.getItem(SELF_KEY))?.[date];
        let habitData = JSON.parse(localStorage.getItem(HABIT_KEY))?.[date];
        let diaryData = JSON.parse(localStorage.getItem(DIARY_KEY))?.[date];

        let summary = `Data for ${date}:\n`;
        summary += moodData ? `Mood: ${moodData.mood}, Sleep: ${moodData.sleep} hrs\n` : "No self tracker data.\n";
        summary += habitData ? `Habits - Water: ${habitData.water}, Exercise: ${habitData.exercise}, Read: ${habitData.read}\n` : "No habit data.\n";
        summary += diaryData ? `Diary: ${diaryData}` : "No diary entry.";
        
        alert(summary);
    });
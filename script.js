// ===============================
// LOGIN / LOGOUT
// ===============================

// ===============================
// LOGIN / LOGOUT
// ===============================

const loginSection = document.getElementById("loginSection");
const appSection = document.getElementById("appSection");

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");

const logoutButton = document.getElementById("logoutButton");


// Check login status
function checkLogin() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        loginSection.style.display = "none";
        appSection.style.display = "block";
    } else {
        loginSection.style.display = "flex";
        appSection.style.display = "none";
    }
}


// Login
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username !== "" && password !== "") {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);

        loginMessage.textContent = "Login successful!";

        checkLogin();
    }
});


// Logout
logoutButton.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");

    checkLogin();
});


// ===============================
// TASK MANAGER
// ===============================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ===============================
// DISPLAY TASKS
// ===============================

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const taskText = document.createElement("span");

        taskText.textContent = task.text;


        // Completed task styling
        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.opacity = "0.6";
        }


        // ===============================
        // COMPLETE / UNDO BUTTON
        // ===============================

        const completeButton = document.createElement("button");

        completeButton.textContent =
            task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();
        });


        // ===============================
        // EDIT BUTTON
        // ===============================

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {

            const newTask = prompt(
                "Edit your task:",
                task.text
            );

            if (
                newTask !== null &&
                newTask.trim() !== ""
            ) {
                tasks[index].text = newTask.trim();

                saveTasks();
                displayTasks();
            }
        });


        // ===============================
        // DELETE BUTTON
        // ===============================

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks.splice(index, 1);

                saveTasks();
                displayTasks();
            }
        });


        // ===============================
        // BUTTON CONTAINER
        // ===============================

        const buttons = document.createElement("div");

        buttons.appendChild(completeButton);
        buttons.appendChild(editButton);
        buttons.appendChild(deleteButton);


        li.appendChild(taskText);
        li.appendChild(buttons);

        taskList.appendChild(li);
    });


    // ===============================
    // UPDATE TASK STATISTICS
    // ===============================

    const totalTasks =
        document.getElementById("totalTasks");

    const completedTasks =
        document.getElementById("completedTasks");

    const pendingTasks =
        document.getElementById("pendingTasks");


    const completed = tasks.filter(
        task => task.completed
    ).length;


    const pending = tasks.length - completed;


    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;
}


// ===============================
// ADD NEW TASK
// ===============================

taskForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const taskText = taskInput.value.trim();


    if (taskText === "") {
        return;
    }


    tasks.push({
        text: taskText,
        completed: false
    });


    saveTasks();

    taskInput.value = "";

    displayTasks();
});


// ===============================
// SAVE TASKS
// ===============================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// ===============================
// INITIAL LOAD
// ===============================

checkLogin();

displayTasks();
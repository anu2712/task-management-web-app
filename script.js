let taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    let text = taskInput.value.trim();
    let date = dueDate.value;
    let priority = document.getElementById("priority").value;

    if (text === "") {
        alert("Enter task");
        return;
    }

    tasks.push({
        text,
        date,
        priority,
        completed: false
    });

    saveAndRender();
    taskInput.value = "";
}

function renderTasks(filtered = tasks) {
    taskList.innerHTML = "";

    filtered.forEach((task, index) => {
        let li = document.createElement("li");
        li.classList.add(task.priority.toLowerCase());
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <strong>${task.text}</strong><br>
            Due: ${task.date || "No date"} | Priority: ${task.priority}
            <br>
            <button onclick="toggleTask(${index})">Done</button>
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function filterTasks(type) {
    if (type === "completed")
        renderTasks(tasks.filter(t => t.completed));
    else if (type === "pending")
        renderTasks(tasks.filter(t => !t.completed));
    else
        renderTasks(tasks);
}

function searchTask() {
    let q = document.getElementById("search").value.toLowerCase();
    renderTasks(tasks.filter(t => t.text.toLowerCase().includes(q)));
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();

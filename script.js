let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = -1;

let addBtn = document.getElementById("addBtn");
let search = document.getElementById("search");
let filter = document.getElementById("filter");
let statusFilter = document.getElementById("statusFilter");

addBtn.addEventListener("click", addTask);

search.addEventListener("input", displayTasks);

filter.addEventListener("change", displayTasks);

statusFilter.addEventListener("change", displayTasks);


function addTask() {

    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let dueDate = document.getElementById("dueDate").value;
    let priority = document.getElementById("priority").value;
    let status = document.getElementById("status").value;

    if (title === "" || dueDate === "") {
        alert("Please enter task title and due date");
        return;
    }

    if (priority === "") {
        alert("Please select priority");
        return;
    }

    if (status === "") {
        alert("Please select status");
        return;
    }

    let task = {
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority,
        status: status
    };

    if (editIndex !== -1) {
        tasks[editIndex] = task;
        editIndex = -1;
        addBtn.innerText = "Add Task";
    } else {
        tasks.push(task);
    }

    localStorage.setItem("tasks", JSON.stringify(tasks));

    clearForm();

    displayTasks();
}


function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let searchValue = search.value.toLowerCase();

    let filterValue = filter.value;

    let statusFilterValue = statusFilter.value;

    tasks.forEach(function(task, index) {

        if (!task.title.toLowerCase().includes(searchValue)) {
            return;
        }

        if (filterValue !== "All" && task.priority !== filterValue) {
            return;
        }

        if (statusFilterValue !== "All" && task.status !== statusFilterValue) {
            return;
        }

        let taskCard = document.createElement("div");

        taskCard.className = "task-card";

        taskCard.innerHTML = `
            <h3>${task.title}</h3>

            <p>
                <strong>Description:</strong>
                ${task.description}
            </p>

            <p>
                <strong>Due Date:</strong>
                ${task.dueDate}
            </p>

            <p>
                <strong>Priority:</strong>
                <span class="${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>
            </p>

            <p>
                <strong>Status:</strong>
                ${task.status}
            </p>

            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        let editButton = taskCard.querySelector(".edit-btn");
        let deleteButton = taskCard.querySelector(".delete-btn");

        editButton.addEventListener("click", function() {
            editTask(index);
        });

        deleteButton.addEventListener("click", function() {
            deleteTask(index);
        });

        taskList.appendChild(taskCard);
    });

    updateStats();
}


function updateStats() {

    let total = tasks.length;

    let pending = tasks.filter(function(task) {
        return task.status === "Pending";
    }).length;

    let progress = tasks.filter(function(task) {
        return task.status === "In Progress";
    }).length;

    let completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("pendingTasks").innerText = pending;
    document.getElementById("progressTasks").innerText = progress;
    document.getElementById("completedTasks").innerText = completed;
}


function editTask(index) {

    let task = tasks[index];

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;
    document.getElementById("status").value = task.status;

    editIndex = index;

    addBtn.innerText = "Update Task";
}


function deleteTask(index) {

    let confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();
    }
}


function clearForm() {

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("status").value = "";
}


displayTasks();
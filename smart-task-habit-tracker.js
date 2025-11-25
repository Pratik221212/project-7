class Task {
  constructor(title, description, category, dueDate) {
    this.title = title;
    this.description = description;
    this.category = category;
    this.dueDate = dueDate;
    this.completed = false;
  }
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const addTaskBtn = document.getElementById("addTaskBtn");
addTaskBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const category = document.getElementById("category").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!title || !description || !category || !dueDate) {
    alert("Please fill all fields");
    return;
  }

  const newTask = new Task(title, description, category, dueDate);
  tasks.push(newTask);

  saveTasks();
  clearInputs();
  renderTasks();
  updateDashboard();
});

function clearInputs() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("category").value = "";
  document.getElementById("dueDate").value = "";
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const search = document.getElementById("searchInput").value.toLowerCase();
  const statusFilter = document.getElementById("filterStatus").value;

  for (let task of tasks) {
    const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;

    if (
      !task.title.toLowerCase().includes(search) &&
      !task.category.toLowerCase().includes(search)
    ) continue;

    if (statusFilter === "completed" && !task.completed) continue;
    if (statusFilter === "pending" && task.completed) continue;
    if (statusFilter === "overdue" && !isOverdue) continue;

    const card = document.createElement("div");
    card.classList.add("task-card");
    if (task.completed) card.classList.add("completed");
    if (isOverdue) card.classList.add("overdue");

    card.innerHTML = `
      <span class="category-badge">${task.category}</span>
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p><b>Due:</b> ${task.dueDate}</p>
    `;

    const completeBtn = document.createElement("button");
    completeBtn.innerText = task.completed ? "Mark Pending" : "Complete";
    completeBtn.classList.add(task.completed ? "pending-btn" : "complete-btn");
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      updateDashboard();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
      renderTasks();
      updateDashboard();
    };

    card.appendChild(completeBtn);
    card.appendChild(deleteBtn);

    list.appendChild(card);
  }
}

function updateDashboard() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const overdue = tasks.filter(t => new Date(t.dueDate) < new Date() && !t.completed).length;
  const pending = total - completed;

  document.getElementById("totalTasks").innerText = `Total Tasks: ${total}`;
  document.getElementById("completedTasks").innerText = `Completed: ${completed}`;
  document.getElementById("pendingTasks").innerText = `Pending: ${pending}`;
  document.getElementById("overdueTasks").innerText = `Overdue: ${overdue}`;
}

document.getElementById("searchInput").addEventListener("input", renderTasks);
document.getElementById("filterStatus").addEventListener("change", renderTasks);

renderTasks();
updateDashboard();

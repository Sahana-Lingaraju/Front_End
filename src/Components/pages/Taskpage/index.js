
document.addEventListener("DOMContentLoaded", () => {
  const page = window.location.pathname.split("/").pop();

  const getLoggedIn = () => JSON.parse(localStorage.getItem("stm_logged_in"));
  


  if (page === "task.html") {
    const user = getLoggedIn();
    if (!user) {
      window.location.href = "login.html";
      return;
    }

    const STORAGE_KEY = `stm_tasks_${user.email}`;
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const taskList = document.getElementById("taskList");
    const taskInput = document.getElementById("taskInput");
    const emptyState = document.getElementById("emptyState");
    

   
    const saveTasks = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    
    function renderTasks() {
      taskList.innerHTML = "";
      if (tasks.length === 0) {
        emptyState.style.display = "block";
        return;
      }
      emptyState.style.display = "none";

      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task";
        li.innerHTML = `
          <div class='title' ${task.completed ? "style='text-decoration:line-through'" : ""}>${task.title}</div>
          <div>
            <button onclick="toggleTask(${index})"></button>
            <button onclick="deleteTask(${index})"></button>
          </div>`;
        taskList.appendChild(li);
      });
    }


    // Add new complaint
    document.getElementById("addForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = taskInput.value.trim();
      if (!title) return;
      tasks.push({ title, completed: false });
      saveTasks();
      renderTasks();
      taskInput.value = "";
    });

    

    renderTasks();
  }
});

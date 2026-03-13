

var tasks = [
  { id: 1, name: "Java Project",    date: "10 March", status: "pending"   },
  { id: 2, name: "DBMS Assignment", date: "12 March", status: "pending"   },
  { id: 3, name: "Math Homework",   date: "5 March",  status: "completed" },
  { id: 4, name: "Python Project",  date: "8 March",  status: "completed" }
];

function renderDashboard() {

  // Get the two list elements from the HTML
  var pendingList   = document.getElementById("pending-list");
  var completedList = document.getElementById("completed-list");

  // Clear both lists before rebuilding
  // (This prevents tasks from appearing twice on re-render)
  pendingList.innerHTML   = "";
  completedList.innerHTML = "";

  // Keep track of how many tasks land in each section
  var pendingCount   = 0;
  var completedCount = 0;

  // Loop through every task in the array
  for (var i = 0; i < tasks.length; i++) {

    var task = tasks[i];  // shortcut to the current task object

    // ── Build the task row HTML ──────────────────────

    if (task.status === "pending") {

      // Pending task row: arrow + name + date + Edit + Mark as Complete
      var li = document.createElement("li");
      li.className = "task-item";
      li.setAttribute("data-id", task.id);

      li.innerHTML =
        // Left side: arrow icon, task name, due date
        '<div class="task-left">' +
          '<span class="task-arrow"></span>' +
          '<span class="task-name">' + task.name + '</span>' +
          '<span class="task-date">&nbsp;&bull; Due: ' + task.date + '</span>' +
        '</div>' +

        // Right side: Edit and Mark as Complete buttons
        '<div class="task-buttons">' +
          '<button class="btn btn-blue  edit-btn"     data-id="' + task.id + '">Edit</button>' +
          '<button class="btn btn-green complete-btn" data-id="' + task.id + '">Mark as Complete</button>' +
        '</div>';

      pendingList.appendChild(li);
      pendingCount++;

    } else if (task.status === "completed") {

      // Completed task row: green arrow + struck-through name
      var li2 = document.createElement("li");
      li2.className = "task-item task-item--done";
      li2.setAttribute("data-id", task.id);

      li2.innerHTML =
        '<div class="task-left">' +
          '<span class="task-arrow task-arrow--green"></span>' +
          '<span class="task-name">' + task.name + '</span>' +
        '</div>';

      completedList.appendChild(li2);
      completedCount++;
    }

  } // end for loop

  // If no pending tasks, show a friendly message
  if (pendingCount === 0) {
    pendingList.innerHTML = '<li class="empty-msg">No pending tasks — great work! 🎉</li>';
  }

  // If no completed tasks yet, show a placeholder
  if (completedCount === 0) {
    completedList.innerHTML = '<li class="empty-msg">No completed tasks yet.</li>';
  }

  // After building the HTML, attach click listeners to the new buttons
  attachButtonListeners();
}

function attachButtonListeners() {

  // ── Edit buttons ────────────────────────────────
  // For now: just log to console.
  // Later: this will open the Edit modal.
  var editButtons = document.querySelectorAll(".edit-btn");

  for (var i = 0; i < editButtons.length; i++) {
    editButtons[i].addEventListener("click", function () {
      var taskId = Number(this.getAttribute("data-id"));
      console.log("Edit button clicked — task id:", taskId);
      // TODO: open Edit modal for task id: taskId
    });
  }

  // ── Mark as Complete buttons ─────────────────────
  var completeButtons = document.querySelectorAll(".complete-btn");

  for (var j = 0; j < completeButtons.length; j++) {
    completeButtons[j].addEventListener("click", function () {
      var taskId = Number(this.getAttribute("data-id"));
      markComplete(taskId);
    });
  }
}
function markComplete(id) {

  // Search the tasks array for the matching id
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {

      // Change the status — this moves it to Completed section
      tasks[i].status = "completed";

      console.log("Marked as complete:", tasks[i].name);
      showToast('"' + tasks[i].name + '" marked as complete! ✓');

      break; // found the task, no need to keep searching
    }
  }

  // Re-render the dashboard so the task visually moves down
  renderDashboard();
}

var addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", function () {
  console.log("Add New Assignment button clicked");
  // TODO: open Add Assignment modal
  showToast("Add Assignment modal coming soon!");
});

var toastTimer = null; // stores the timer so we can cancel it if needed

function showToast(message) {
  var toast = document.getElementById("toast");

  // Set the message text and make it visible
  toast.textContent = message;
  toast.classList.add("show");

  // Cancel any previous timer (in case another toast fired quickly)
  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  // Hide the toast after 2.8 seconds
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2800);
}
// Populate the dashboard right away
renderDashboard();

console.log("Dashboard loaded — " + tasks.length + " tasks found.");

document.getElementById("add-btn").addEventListener("click", () => {
  window.location.href = "/assignment";
});
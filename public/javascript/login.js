
// This counter gives every new task a unique ID number
let nextId = 5;

// Dummy tasks so the dashboard has something to show on first load
let tasks = [
  {
    id: 1,
    title: "Java Project",
    subject: "Java",
    due: "2024-03-10",
    details: "Build a console-based student management system.",
    status: "pending"
  },
  {
    id: 2,
    title: "DBMS Assignment",
    subject: "DBMS",
    due: "2024-03-12",
    details: "Draw ER diagrams for a college library database.",
    status: "pending"
  },
  {
    id: 3,
    title: "Math Homework",
    subject: "Mathematics",
    due: "2024-03-05",
    details: "Complete all exercises in Chapter 7.",
    status: "completed"
  },
  {
    id: 4,
    title: "Python Project",
    subject: "Python",
    due: "2024-03-08",
    details: "Build a simple Flask web application.",
    status: "completed"
  }
];

// Keeps track of which task the Edit modal is currently showing
let currentEditId = null;

// Grab the two main screen elements once so we can reuse them
const loginScreen = document.getElementById("login-screen");
const dashboard   = document.getElementById("dashboard");
const logoutBtn   = document.getElementById("logout-btn");

/*
 * showDashboard()
 * Called when the Login button is clicked.
 * Hides the login screen and makes the dashboard visible.
 */
function showDashboard() {
  loginScreen.classList.remove("active");  // hide login
  dashboard.classList.add("active");       // show dashboard
  logoutBtn.classList.remove("hidden");    // show logout button in nav
}

/*
 * showLogin()
 * Called when the Logout button is clicked.
 * Hides the dashboard and goes back to the login screen.
 */
function showLogin() {
  dashboard.classList.remove("active");    // hide dashboard
  loginScreen.classList.add("active");     // show login
  logoutBtn.classList.add("hidden");       // hide logout button in nav

  // Clear the input fields so they are blank next time
  document.getElementById("email").value    = "";
  document.getElementById("password").value = "";
}

// --- Login button click ---
// When clicked, check the fields are not empty, then go to the dashboard
document.getElementById("login-btn").addEventListener("click", function () {
  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Simple check — make sure both fields have something in them
  if (email === "" || password === "") {
    showToast("Please enter your email and password.");
    return; // stop here, do not go to dashboard
  }

  // Fields are filled in — navigate to dashboard and draw the task lists
  showDashboard();
  displayTasks();

  console.log("Logged in as:", email);
});

// Pressing Enter inside the password field also triggers login
document.getElementById("password").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    document.getElementById("login-btn").click();
  }
});

// --- Logout button click ---
document.getElementById("logout-btn").addEventListener("click", function () {
  showLogin();
  console.log("User logged out.");
});

// --- Sign Up link (placeholder) ---
document.getElementById("signup-link").addEventListener("click", function (e) {
  e.preventDefault(); // stop the page jumping to the top
  showToast("Sign up feature coming soon!");
});

function formatDate(dateString) {
  if (!dateString) return "No date set";
  // Adding T00:00:00 stops the date shifting by a day in some browsers
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-GB", {
    day:   "numeric",
    month: "long",
    year:  "numeric"
  });
}

function displayTasks() {
  // Grab the two list containers from the HTML
  const pendingList   = document.getElementById("pending-tasks-list");
  const completedList = document.getElementById("completed-tasks-list");

  // Separate the array into two groups
  const pendingTasks   = tasks.filter(function (task) { return task.status === "pending";   });
  const completedTasks = tasks.filter(function (task) { return task.status === "completed"; });

  // ── Build Pending list ──────────────────────────────────
  if (pendingTasks.length === 0) {
    // Nothing pending — show a friendly message
    pendingList.innerHTML = '<li class="empty-state">No pending tasks — great work! 🎉</li>';
  } else {
    // Loop through every pending task and build its card HTML
    let pendingHTML = "";

    for (let i = 0; i < pendingTasks.length; i++) {
      const task = pendingTasks[i];

      pendingHTML += `
        <li class="task-item" data-id="${task.id}">

          <!-- Left side: coloured dot + task name + due date -->
          <div class="task-info">
            <span class="task-dot" aria-hidden="true"></span>
            <span class="task-name">${escapeHTML(task.title)}</span>
            <span class="task-sep" aria-hidden="true">·</span>
            <span class="task-due">Due: ${formatDate(task.due)}</span>
          </div>

          <!-- Right side: action buttons -->
          <div class="task-actions">
            <button class="btn btn-primary edit-btn"     data-id="${task.id}">Edit</button>
            <button class="btn btn-success complete-btn" data-id="${task.id}">Mark as Complete</button>
          </div>

        </li>`;
    }

    pendingList.innerHTML = pendingHTML;
  }

  // ── Build Completed list ────────────────────────────────
  if (completedTasks.length === 0) {
    completedList.innerHTML = '<li class="empty-state">No completed tasks yet.</li>';
  } else {
    let completedHTML = "";

    for (let i = 0; i < completedTasks.length; i++) {
      const task = completedTasks[i];

      completedHTML += `
        <li class="task-item is-completed" data-id="${task.id}">
          <div class="task-info">
            <span class="task-dot completed" aria-hidden="true"></span>
            <span class="task-name">${escapeHTML(task.title)}</span>
          </div>
        </li>`;
    }

    completedList.innerHTML = completedHTML;
  }

  // ── Re-attach button listeners ──────────────────────────
  // After we rebuild the HTML, the old listeners are gone.
  // We must add fresh ones to the new buttons.

  // "Edit" buttons — open the Edit modal for that task
  const editButtons = document.querySelectorAll(".edit-btn");
  editButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openEditModal( Number(btn.dataset.id) );
    });
  });

  // "Mark as Complete" buttons — move task to completed
  const completeButtons = document.querySelectorAll(".complete-btn");
  completeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      markTaskComplete( Number(btn.dataset.id) );
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
  }
}

/*
 * closeModal(modalId)
 * Removes the "active" class, hiding the modal.
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
  }
}

// Attach close behaviour to every button that has data-close="someModalId"
// This covers both the ✕ button and the Cancel button in every modal
document.querySelectorAll("[data-close]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    closeModal(btn.dataset.close);
  });
});

// Also close any modal if the user clicks the dark backdrop behind it
document.querySelectorAll(".modal-overlay").forEach(function (overlay) {
  overlay.addEventListener("click", function (e) {
    // Only close if the click was on the backdrop itself, not inside the white box
    if (e.target === overlay) {
      closeModal(overlay.id);
    }
  });
});

// --- "Add New Assignment" button on the dashboard ---
// Opens the Add Assignment modal and clears all its fields first
document.getElementById("open-add-modal-btn").addEventListener("click", function () {
  // Clear every field so we start with a blank form
  document.getElementById("task-title").value   = "";
  document.getElementById("task-subject").value = "";
  document.getElementById("task-due").value     = "";
  document.getElementById("task-details").value = "";

  openModal("task-modal");
});


// ============================================================
//  SECTION 5 — ADD TASK
//  Runs when the "Save Assignment" button is clicked.
//  Creates a new task object and pushes it into the array.
// ============================================================

document.getElementById("save-assignment-btn").addEventListener("click", function () {
  // Read the values from the form fields
  const title   = document.getElementById("task-title").value.trim();
  const subject = document.getElementById("task-subject").value;
  const due     = document.getElementById("task-due").value;
  const details = document.getElementById("task-details").value.trim();

  // A title is required — everything else is optional
  if (title === "") {
    showToast("Please enter a title for the assignment.");
    return;
  }

  // Build the new task object
  const newTask = {
    id:      nextId,   // use the current counter value
    title:   title,
    subject: subject,
    due:     due,
    details: details,
    status:  "pending" // every new task starts as pending
  };

  nextId = nextId + 1; // increment counter for the next task

  // Add the new task to our array
  tasks.push(newTask);

  console.log("New task saved:", newTask);

  // Close the modal, refresh the lists, and tell the user it worked
  closeModal("task-modal");
  displayTasks();
  showToast('"' + title + '" has been added!');
});


// ============================================================
//  SECTION 6 — COMPLETE TASK
//  markTaskComplete(id)
//  Finds the task in the array, changes its status to "completed",
//  then redraws the dashboard so it moves to the Completed section.
// ============================================================

/*
 * markTaskComplete(id)
 * @param {number} id  — the id of the task to complete
 */
function markTaskComplete(id) {
  // Find the task object whose id matches
  let foundTask = null;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      foundTask = tasks[i];
      break;
    }
  }

  // If somehow we did not find it, stop
  if (!foundTask) {
    console.warn("markTaskComplete: could not find task with id", id);
    return;
  }

  // Change the status — this is what moves it to the Completed section
  foundTask.status = "completed";

  console.log("Marked as complete:", foundTask);

  // Redraw both lists so the task visually moves down
  displayTasks();
  showToast('"' + foundTask.title + '" marked as complete!');
}


// ============================================================
//  SECTION 7 — DELETE TASK
//  Runs when the "Delete" button inside the Edit modal is clicked.
//  Filters the task out of the array and refreshes the view.
// ============================================================

document.getElementById("delete-task-btn").addEventListener("click", function () {
  // Find the task we are about to delete (set in Section 8 below)
  let taskToDelete = null;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === currentEditId) {
      taskToDelete = tasks[i];
      break;
    }
  }

  if (!taskToDelete) return;

  // Ask the user to confirm before permanently deleting
  const confirmed = confirm('Delete "' + taskToDelete.title + '"?\nThis cannot be undone.');
  if (!confirmed) return; // user pressed Cancel — do nothing

  // Remove the task from the array using filter()
  // filter() keeps every task whose id does NOT match — effectively deleting the one that does
  tasks = tasks.filter(function (task) {
    return task.id !== currentEditId;
  });

  console.log("Deleted task with id:", currentEditId);

  // Close the modal and refresh
  closeModal("edit-modal");
  displayTasks();
  showToast('"' + taskToDelete.title + '" has been deleted.');

  currentEditId = null; // reset — no task is being edited anymore
});

/*
 * openEditModal(id)
 * @param {number} id  — the id of the task to edit
 */
function openEditModal(id) {
  // Find the matching task
  let task = null;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      task = tasks[i];
      break;
    }
  }

  if (!task) {
    console.warn("openEditModal: could not find task with id", id);
    return;
  }

  // Remember which task we are editing so Delete and Update can use it
  currentEditId = id;

  // Fill in the four read-only detail rows with this task's data
  document.getElementById("edit-display-title").textContent   = task.title;
  document.getElementById("edit-display-subject").textContent = task.subject  || "—";
  document.getElementById("edit-display-due").textContent     = formatDate(task.due);
  document.getElementById("edit-display-status").textContent  =
    task.status.charAt(0).toUpperCase() + task.status.slice(1); // "Pending" or "Completed"

  // Now open the modal
  openModal("edit-modal");

  console.log("Editing task:", task);
}

// --- "Update" button inside Edit modal ---
// In a full app this would open editable fields.
// For now it logs the action and closes the modal.
document.getElementById("update-task-btn").addEventListener("click", function () {
  const task = tasks.find(function (t) { return t.id === currentEditId; });
  if (!task) return;

  // Simulated update — log and notify
  console.log("Update requested for task:", task);
  showToast('"' + task.title + '" has been updated.');

  closeModal("edit-modal");
  displayTasks(); // refresh the list
});


// We keep a reference to the timer so we can cancel it if
// another toast fires before the first one has finished
let toastTimer = null;

/*
 * showToast(message)
 * Shows a short notification message for 2.8 seconds.
 * @param {string} message — the text to show
 */
function showToast(message) {
  const toastEl = document.getElementById("toast");

  toastEl.textContent = message;
  toastEl.classList.add("show"); // CSS makes it slide up and become visible

  // Cancel any previous timer so the toast does not disappear too soon
  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  // After 2.8 seconds, hide the toast again
  toastTimer = setTimeout(function () {
    toastEl.classList.remove("show");
  }, 2800);
}

/*
 * init()
 * Sets up the starting state of the app.
 */
function init() {
  // Show the login screen
  loginScreen.classList.add("active");

  // Make sure the dashboard is hidden (CSS already hides it,
  // but this makes the logic explicit and easy to follow)
  dashboard.classList.remove("active");

  // Hide the logout button until someone is logged in
  logoutBtn.classList.add("hidden");

  console.log("Student Assignment Manager loaded.");
}

// Run init as soon as the script is ready
init();

function escapeHTML(str) {
  const temp = document.createElement("div");
  temp.appendChild(document.createTextNode(str));
  return temp.innerHTML;
}

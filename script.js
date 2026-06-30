/*function addTask() {
  const input = document.getElementById("task-input");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  // Add a delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(deleteBtn);
  document.getElementById("task-list").appendChild(li);

  input.value = ""; // Clear input
}
li.addEventListener("click", function () {
  li.classList.toggle("completed");
});
// Save
localStorage.setItem("tasks", taskList.innerHTML);

// Load on page load
window.onload = () => {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
};*/
function addTask() {
  const input = document.getElementById("task-input");
  const taskText = input.value.trim();
  if (taskText === "") return;

  // Create row container
  const li = document.createElement("li");
  li.className = "list-group-item";

  const row = document.createElement("div");
  row.className = "row align-items-center border p-2";

  // Task column
  const taskCol = document.createElement("div");
  taskCol.className = "col";
  taskCol.textContent = taskText;

  // Status column
  const statusCol = document.createElement("div");
  statusCol.className = "col-auto";
  const badge = document.createElement("span");
  badge.className = "btn btn-sm bg-info text-dark status";
  badge.textContent = "Pending";
  badge.style.cursor = "pointer";
  badge.onclick = () => {
    badge.textContent = badge.textContent === "Pending" ? "Done" : "Pending";
    badge.classList.toggle("bg-success");
    badge.classList.toggle("bg-warning");
  };
  statusCol.appendChild(badge);

  // Delete button column
  const deleteCol = document.createElement("div");
  deleteCol.className = "col-auto";
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => li.remove();
  deleteCol.appendChild(deleteBtn);

  // Combine into row
  row.appendChild(taskCol);
  row.appendChild(statusCol);
  row.appendChild(deleteCol);
  li.appendChild(row);

  document.getElementById("task-list").appendChild(li);
  input.value = "";
}


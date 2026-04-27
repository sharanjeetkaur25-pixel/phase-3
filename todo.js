function addTask() {
  const taskInput = document.getElementById("task");
  const task = taskInput.value;

  if (task === "") return;

  const li = document.createElement("li");
  li.innerText = task + " ";

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";

  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(deleteBtn);

  document.getElementById("list").appendChild(li);
  taskInput.value = "";
}

function home() {
  window.location.href = "home.html";
}
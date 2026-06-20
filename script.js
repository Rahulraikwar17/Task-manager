var titleText = document.querySelector("#title-text");
var category = document.querySelector("#category");
var form = document.querySelector("form");
var priority = document.querySelector("#priority");
var tasks = document.querySelector(".tasks");
const addBtn = document.querySelector(".add-btn");
const formTitle = document.querySelector(".form-title");
const theme = document.querySelector(".theme");

const icon = document.querySelector(".theme i");
const body = document.querySelector("body");
const grandparent = document.querySelector(".grandparent");
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");

function taskCreate(
  id,
  titleValue,
  categoryValue,
  priorityValue,
  completed,
  createdAt,
) {
  const task = document.createElement("div");
  task.classList.add("task");

  const title = document.createElement("h1");
  title.classList.add("title");
  title.textContent = titleValue;

  const catePrio = document.createElement("div");
  catePrio.classList.add("cate_prio");

  const category = document.createElement("span");
  category.classList.add("category");
  category.textContent = categoryValue;

  const priority = document.createElement("span");
  priority.classList.add("priority");
  priority.textContent = priorityValue;

  catePrio.append(category, priority);

  const status = document.createElement("div");
  status.classList.add("status");

  if (completed) {
    status.classList.add("status-completed");
    const checkIcon = document.createElement("i");
    checkIcon.classList.add("ri-checkbox-circle-line");

    status.append(checkIcon, " Completed");
    task.classList.add("completed");
  } else {
    const hourglass = document.createElement("i");
    hourglass.classList.add("ri-hourglass-line");

    status.append(hourglass, " Pending");
  }

  const date = document.createElement("div");
  date.classList.add("date");
  date.textContent = createdAt;

  const buttons = document.createElement("div");
  buttons.classList.add("buttons");

  const edit = document.createElement("button");
  edit.classList.add("edit");

  const editIcon = document.createElement("i");
  editIcon.classList.add("ri-pencil-fill");

  edit.appendChild(editIcon);

  const tick = document.createElement("button");
  tick.classList.add("tick");

  const tickIcon = document.createElement("i");
  tickIcon.classList.add("ri-check-line");

  tick.appendChild(tickIcon);

  const del = document.createElement("button");
  del.classList.add("delete");

  const delIcon = document.createElement("i");
  delIcon.classList.add("ri-delete-bin-line");

  del.appendChild(delIcon);

  buttons.append(edit, tick, del);

  task.append(title, catePrio, status, date, buttons);

  tasks.appendChild(task);
  task.setAttribute("data-id", id);
}

let tasksArr = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;
let editingTask = null;

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasksArr));
}

var ui = () => {
  tasks.innerHTML = "";
  saveData();
  if (tasksArr.length === 0) {
    tasks.innerHTML = `
      <div class="empty-state">
        <h2>🚀 Ready to be productive?
        </h2><p>No tasks available.</p>
        <p>Add a new task and start managing your day!</p>
      </div>
    `;
    return;
  }

  tasksArr.forEach((elem) => {
    taskCreate(
      elem.id,
      elem.titleValue,
      elem.categoryValue,
      elem.priorityValue,
      elem.completed,
      elem.createdAt,
    );
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // console.log("Submit ke time editId =", editId);
  let titleValue = e.target[0].value;
  let categoryValue = e.target[1].value;
  let priorityValue = e.target[2].value;

  if (
    titleValue.trim() === "" ||
    categoryValue === "" ||
    priorityValue === ""
  ) {
    return;
  }

  if (editId === null) {
    tasksArr.push({
      id: Date.now(),
      titleValue,
      categoryValue,
      priorityValue,
      completed: false,
      createdAt: new Date().toLocaleString(),
    });
  } else {
    const taskIndex = tasksArr.findIndex((item) => item.id === editId);

    tasksArr[taskIndex].titleValue = titleValue;
    tasksArr[taskIndex].categoryValue = categoryValue;
    tasksArr[taskIndex].priorityValue = priorityValue;
    document.querySelector(".editing")?.classList.remove("editing");
    addBtn.textContent = "+ Add Task";
    formTitle.textContent = "📝 Add New Task";
    editId = null;
  }

  ui();

  form.reset();
});

tasks.addEventListener("click", (e) => {
  if (e.target.closest(".edit")) {
    const task = e.target.closest(".task");
    document.querySelector(".editing")?.classList.remove("editing");
    task.classList.add("editing");

    editId = Number(task.dataset.id);

    const taskData = tasksArr.find((item) => item.id === editId);

    titleText.value = taskData.titleValue;
    category.value = taskData.categoryValue;
    priority.value = taskData.priorityValue;

    addBtn.textContent = "💾 Save Changes";
    formTitle.textContent = "✏️ Edit Task";
    form.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    titleText.focus();
  }
});

tasks.addEventListener("click", (e) => {
  if (e.target.closest(".tick")) {
    const taskEl = e.target.closest(".task");
    const id = Number(taskEl.dataset.id);

    const task = tasksArr.find((t) => t.id === id);

    task.completed = !task.completed;

    ui();
  }
});

tasks.addEventListener("click", (e) => {
  if (e.target.closest(".delete")) {
    const taskEl = e.target.closest(".task");
    const id = Number(taskEl.dataset.id);

    const index = tasksArr.findIndex((t) => t.id === id);

    if (index !== -1) {
      tasksArr.splice(index, 1);
    }

    ui();
  }
});

ui();

function applyTheme(isLight) {
  if (isLight) {
    icon.classList.replace("ri-moon-fill", "ri-sun-fill");
    body.classList.add("light-theme");
  } else {
    icon.classList.replace("ri-sun-fill", "ri-moon-fill");
    body.classList.remove("light-theme");
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme === "light");

theme.addEventListener("click", () => {
  const isCurrentlyLight = body.classList.contains("light-theme");
  const goingToLight = !isCurrentlyLight;

  applyTheme(goingToLight);
  localStorage.setItem("theme", goingToLight ? "light" : "dark");
});

grandparent.addEventListener("click", () => {
  console.log("Grandparent Bubbling");
});

parent.addEventListener("click", () => {
  console.log("Parent Bubbling");
});

child.addEventListener("click", () => {
  console.log("Child Bubbling");
});

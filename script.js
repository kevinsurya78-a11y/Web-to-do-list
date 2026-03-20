const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const task = input.value.trim();

    if (task === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <input type="checkbox">
            ${task}
        </div>
        <span class="delete">×</span>
    `;

    li.querySelector(".delete").onclick = () => li.remove();

    list.appendChild(li);
    input.value = "";
}
const add = document.getElementById("add");
const input = document.getElementById("input");
const taskList = document.getElementById("task-list");

add.addEventListener("click", () => {

    text = input.value;

    const item = document.createElement("div");
    const task = document.createElement("p");
    const deleteBtn = document.createElement("button");

    task.textContent = text;
    deleteBtn.textContent = "Completed";

    deleteBtn.addEventListener("click", () => {
        item.remove();
    });

    item.append(task, deleteBtn);
    taskList.append(item);
})



const add = document.getElementById("add");
const input = document.getElementById("input");
const taskList = document.getElementById("task-list");

add.addEventListener("click", () => {

    const text = input.value;

    const task = document.createElement("p");
    task.textContent = text;
    taskList.append(task);

})



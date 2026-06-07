let tasksData = localStorage.getItem("tasks");

let tasks = tasksData ? JSON.parse(tasksData) : [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerText = task.text;

        if (task.done) {
            li.classList.add("done");
        }

        li.onclick = function () {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
        };

        li.oncontextmenu = function (e) {
            e.preventDefault();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("لطفاً یک تکلیف وارد کن!");
        return;
    }

    tasks.push({
        text: text,
        done: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
}

renderTasks();
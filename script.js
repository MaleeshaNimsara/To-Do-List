const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function show() {
    list.innerHTML = "";
    tasks.forEach((task, i) => {
        const li = document.createElement("li");
        if (task.done) li.className = "done";

        const text = document.createElement("span");
        text.textContent = task.name;
        text.onclick = () => { task.done = !task.done; save(); };

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.onclick = () => { tasks.splice(i, 1); save(); };

        li.append(text, del);
        list.append(li);
    });
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    show();
}

form.onsubmit = (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    tasks.push({ name: name, done: false });
    input.value = "";
    save();
};

show();
let todos = [];
let currentFilter = "all";

// Add Todo
function addTodo() {
    const input = document.getElementById("todo-input");
    const date = document.getElementById("todo-date");

    if (!input.value || !date.value) {
        alert("Please fill in todo and date");
        return;
    }

    todos.push({
        task: input.value,
        date: date.value,
        done: false
    });

    input.value = "";
    date.value = "";

    renderTodos();
}

// Render Todos
function renderTodos() {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "pending") {
        filteredTodos = todos.filter(todo => !todo.done);
    } else if (currentFilter === "done") {
        filteredTodos = todos.filter(todo => todo.done);
    }

    if (filteredTodos.length === 0) {
        list.innerHTML = `<li class="text-center text-slate-400">No todos available</li>`;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        list.innerHTML += `
        <li class="flex justify-between items-center bg-slate-700 p-3 rounded">
            <div>
                <p class="${todo.done ? 'line-through text-slate-400' : ''}">
                    ${todo.task}
                </p>
                <small class="text-slate-400">${todo.date}</small>
            </div>

            <div class="space-x-2">
                <button onclick="toggleDone(${index})"
                    class="px-2 py-1 rounded bg-green-600">✓</button>

                <button onclick="deleteTodo(${index})"
                    class="px-2 py-1 rounded bg-red-500">🗑</button>
            </div>
        </li>`;
    });
}

// Toggle Done
function toggleDone(index) {
    todos[index].done = !todos[index].done;
    renderTodos();
}

// Delete One Todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Remove All Todos
function removeAllTodo() {
    if (confirm("Delete all todos?")) {
        todos = [];
        renderTodos();
    }
}

// Set Filter
function setFilter(filter) {
    currentFilter = filter;
    renderTodos();
}

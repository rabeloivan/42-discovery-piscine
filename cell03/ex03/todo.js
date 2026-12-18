const list = document.getElementById("ft_list");
const newButton = document.getElementById("new-button");

function addTodo(text) {
	const todo = document.createElement("div");
	todo.textContent = text;
	todo.addEventListener("click", function () {
		if (confirm("Do you want to remove this TO DO?")) {
			todo.remove();
			saveTodos();
		}
	});
	list.prepend(todo);
}

function askTodo() {
	const text = prompt("New TO DO:");
	if (text === null || text.trim() === "") {
		return;
	}
	addTodo(text);
	saveTodos();
}

function saveTodos() {
	const todos = [];
	for (const todo of list.children) {
		todos.push(todo.textContent);
	}
	document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos)) + "; max-age=86400";
}

function loadTodos() {
	const cookies = document.cookie.split("; ");
	for (const cookie of cookies) {
		if (cookie.startsWith("todos=")) {
			const todos = JSON.parse(decodeURIComponent(cookie.substring(6)));
			for (let i = todos.length - 1; i >= 0; i--) {
				addTodo(todos[i]);
			}
		}
	}
}

newButton.addEventListener("click", askTodo);
loadTodos();

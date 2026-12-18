const list = $("#ft_list");
const newButton = $("#new-button");

function addTodo(text) {
	const todo = $("<div></div>");
	todo.text(text);
	todo.on("click", function () {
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
	list.children().each(function () {
		todos.push($(this).text());
	});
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

newButton.on("click", askTodo);
loadTodos();

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

const addTodo = (text, list) => {
	if (!text.trim()) {
		return;
	}

	const li = document.createElement("li");
	const deleteBtn = document.createElement("button");
	const checkbox = document.createElement("input");
	const span = document.createElement("span");
	const div = document.createElement("div");

	checkbox.type = "checkbox";
	checkbox.classList = "customCheckbox";
	span.textContent = text;
	deleteBtn.textContent = "X";
	deleteBtn.classList = "btn";
	deleteBtn.id = "deleteBtn";

	deleteBtn.addEventListener("click", () => {
		li.remove();
	});

	checkbox.addEventListener("change", () => {
		if (checkbox.checked) {
			span.style.textDecoration = "line-through";
		} else {
			span.style.textDecoration = "none";
		}
	});

	div.appendChild(checkbox);
	div.appendChild(span);
	li.appendChild(div);
	li.appendChild(deleteBtn);

	list.appendChild(li);
};

todoForm.addEventListener("submit", (e) => {
	e.preventDefault();

	addTodo(todoInput.value, todoList);
	todoForm.reset();
});

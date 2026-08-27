const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
    const { name, dueDate } = todoObject;

    todoListHTML += `
      <div class="todo-item">
        <div class="todo-name">${name}</div>
        <div class="todo-date">
          ${dueDate || 'No due date'}
        </div>
        <button
          class="delete-todo-button js-delete-todo-button"
          data-index="${index}"
        >
          Delete
        </button>
      </div>
    `;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  const emptyMessage = document.querySelector('.js-empty-message');

  if (todoList.length === 0) {
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
  }

  document.querySelectorAll('.js-delete-todo-button').forEach((deleteButton) => {
    deleteButton.addEventListener('click', () => {
      const index = Number(deleteButton.dataset.index);

      todoList.splice(index, 1);
      saveToStorage();
      renderTodoList();
    });
  });
}

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const dateInputElement = document.querySelector('.js-due-date-input');

  const name = inputElement.value.trim();
  const dueDate = dateInputElement.value;

  if (!name) {
    alert('Please enter a task.');
    return;
  }

  todoList.push({
    name,
    dueDate
  });

  inputElement.value = '';
  dateInputElement.value = '';

  saveToStorage();
  renderTodoList();
}

function saveToStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}

document.querySelector('.js-add-todo-button').addEventListener('click', addTodo);

document.querySelector('.js-name-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTodo();
  }
});
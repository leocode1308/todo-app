const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

const THEME_STORAGE_KEY = 'todo-app-theme';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.setAttribute('aria-pressed', theme === 'dark');
  }
}

function saveThemePreference(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

function loadThemePreference() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initTheme() {
  applyTheme(loadThemePreference());
}

function createTodoItem(text) {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  const todoText = document.createElement('p');
  todoText.className = 'todo-text';
  todoText.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';

  todoText.addEventListener('click', () => {
    listItem.classList.toggle('completed');
  });

  deleteButton.addEventListener('click', () => {
    todoList.removeChild(listItem);
  });

  listItem.append(todoText, deleteButton);
  return listItem;
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  const todoItem = createTodoItem(text);
  todoList.appendChild(todoItem);
  todoInput.value = '';
  todoInput.focus();
}

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  saveThemePreference(nextTheme);
});

addButton.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    addTodo();
  }
});

initTheme();

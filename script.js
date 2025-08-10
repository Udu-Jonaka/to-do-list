// Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

// Add Task
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  tasks.push({ text, done: false });
  saveTasks();
  renderTasks();
  taskInput.value = '';
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `flex justify-between items-center p-2 rounded border ${task.done ? 'bg-green-100' : 'bg-gray-50'}`;
    
    li.innerHTML = `
      <span class="cursor-pointer ${task.done ? 'line-through text-gray-500' : ''}" onclick="toggleTask(${index})">
        ${task.text}
      </span>
      <button onclick="deleteTask(${index})" class="text-red-500 hover:text-red-700">✖</button>
    `;
    taskList.appendChild(li);
  });
}

// Toggle Complete
window.toggleTask = function(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

// Delete Task
window.deleteTask = function(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

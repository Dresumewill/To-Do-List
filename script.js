const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const itemsLeft = document.getElementById('items-left');

// Function to update the count of items left 
// Initialize state
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let filter = 'all';

// Render function (The "Heart" of the application)
function renderTodos() {
    todoList.innerHTML = '';

    // Filter todos based on the current selection
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span onclick="toggleTodo(${index})">${todo.text}</span>
            <button class="delete-btn" onclick="deleteTodo(${index})">🗑️</button>
        `;
        todoList.appendChild(li);
    });

    updateStats();
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Function to delete all completed task at once
window.clearCompleted = function() {
    todos = todos.filter(todo => !todo.completed);

    renderTodos();
};

// Update the updateStats function to handle the count more clearly
function updateStats() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;

    // optional: hide the clear button if there are no completed items
    const hasCompleted = todos.some(todo => todo.completed);
    const clearBtn = document.getElementById('clear-completed');
    clearBtn.style.visibility = hasCompleted ? 'visible' : 'hidden';
    clearBtn.style.opacity = hasCompleted ? '1' : '0';
}

// Create (Add) a new to-do item
function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, completed: false });
        todoInput.value = '';
        renderTodos();
    }
}

// Update and Delete
window.toggleTodo = (index) => {
    todos[index].completed = !todos[index].completed;
    renderTodos();
};

window.deleteTodo = (index) => {
    todos.splice(index, 1);
    renderTodos();
};

function updateStats() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${activeCount} item left`;
}

// Filter logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTodos();
    });
});

// Event Listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Initial Load
renderTodos();

// Clear completed to-do
clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});
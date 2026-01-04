const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const itemsLeft = document.getElementById('items-left');

// Function to update the count of items left
function updateItemsLeft() {
    const totalItems = todoList.children.length;
    const completedItems = todoList.querySelectorAll('.completed').length;
    itemsLeft.textContent = totalItems - completedItems;
}
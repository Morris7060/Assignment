// 1. Get DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. Event Listener for the "Add" button
addTaskBtn.addEventListener('click', addTask);
// Also allow adding a task by pressing the 'Enter' key
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// --- Function to Add a New Task ---
function addTask() {
    const taskText = taskInput.value.trim();

    // Check if the input is empty
    if (taskText === "") {
        alert("Please enter a task before adding it.");
        return;
    }

    // Create the new task list item
    const listItem = document.createElement('div');
    listItem.classList.add('task-item'); // Used for styling

    // Create the task text span
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.classList.add('task-text');

    // Create the 'Complete' button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Complete';
    completeBtn.classList.add('complete-btn');
    completeBtn.addEventListener('click', toggleComplete);

    // Create the 'Delete' button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', deleteTask);

    // Assemble the list item: [Text] [Complete Btn] [Delete Btn]
    listItem.appendChild(taskSpan);
    listItem.appendChild(completeBtn);
    listItem.appendChild(deleteBtn);

    // Add the new item to the task list container
    taskList.appendChild(listItem);

    // Clear the input field after adding the task
    taskInput.value = '';
}

// --- Function to Toggle Task Completion ---
function toggleComplete(event) {
    // The target is the 'Complete' button. We need its parent (the 'task-item' div).
    const listItem = event.target.parentNode;

    // Toggle the 'completed' class on the item for visual styling (e.g., strike-through)
    listItem.classList.toggle('completed');

    // Optionally change the button text based on state
    if (listItem.classList.contains('completed')) {
        event.target.textContent = 'Undo';
    } else {
        event.target.textContent = 'Complete';
    }
}

// --- Function to Delete a Task ---
function deleteTask(event) {
    // The target is the 'Delete' button. We need its parent (the 'task-item' div).
    const listItem = event.target.parentNode;

    // Remove the task item from the list
    taskList.removeChild(listItem);
}
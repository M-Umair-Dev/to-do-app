// script.js

document.getElementById('add-task').addEventListener('click', function() {
    const taskInput = document.getElementById('new-task');
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = ""; // Clear input after adding task
    }
});

function addTask(taskText) {
    const taskList = document.getElementById('task-list');

    const li = document.createElement('li');
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click', deleteTask);

    li.appendChild(deleteBtn);

    li.addEventListener('click', toggleComplete);

    taskList.appendChild(li);
}

function deleteTask(event) {
    const task = event.target.parentElement;
    task.remove();
}

function toggleComplete(event) {
    const task = event.target;
    task.classList.toggle('completed');
}

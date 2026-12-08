import { convertDate, warningTaskColor } from './deadline.js';
import { editTask, deleteTask } from './tasks.js';
import { dragAndDrop } from './dragAndDrop.js';
import { EDIT_ICON, DELETE_ICON, CLOCK_ICON } from './icons.js';

export function loadTasks(task) {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks !== null) {
        savedTasks.forEach(task => {
            renderTask(task);    
        })
    }
}

export function renderTask(task) {
    const columnElement = document.getElementById('task-' + task.column);
    if (!columnElement) {
        return;
    }

    const newTask = document.createElement('div');
    const deadline = document.createElement('div');
    const buttons = document.createElement('div');
    const deleteButton = document.createElement('button');
    const editButton = document.createElement('button');

    newTask.id = task.id;

    newTask.classList.add('task-item');
    warningTaskColor(newTask, task.deadline, task.column);
    deadline.classList.add('task-deadline');
    buttons.classList.add('task-buttons');
    editButton.classList.add('edit-button');
    deleteButton.classList.add('delete-button');

    newTask.textContent = task.text;
    deadline.textContent = 'Срок: ' + convertDate(task.deadline);
    editButton.innerHTML = EDIT_ICON;
    deleteButton.innerHTML = DELETE_ICON;
    deadline.innerHTML = CLOCK_ICON + deadline.textContent;

    newTask.appendChild(deadline);

    if (task.tags && task.tags.length > 0) {
        const tagsContainer = document.createElement('div');
        tagsContainer.classList.add('task-tags');

        task.tags.forEach((tagText) => {
            const tagItem = document.createElement('span');
            tagItem.classList.add('task-tag-badge');
            tagItem.textContent = tagText;
            tagsContainer.appendChild(tagItem);
        });

        newTask.appendChild(tagsContainer);
    }

    buttons.appendChild(editButton);
    buttons.appendChild(deleteButton);
    newTask.appendChild(buttons);
    columnElement.appendChild(newTask);

    editTask(editButton, newTask);
    deleteTask(deleteButton, newTask);
    dragAndDrop(newTask);
}
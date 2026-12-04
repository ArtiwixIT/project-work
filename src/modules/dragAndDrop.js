import { containerToDo, containerInProgress, containerReview, containerDone } from './elements.js';
import { warningTaskColor } from './deadline.js';

export let draggableTask = null;

function updateTaskStatus(columnName) {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));

    savedTasks.forEach(task => {
        if (draggableTask.id === task.id) {
            task.column = columnName;
            warningTaskColor(draggableTask, task.deadline, columnName);
        }
    });

    localStorage.setItem('tasks', JSON.stringify(savedTasks));
}

function initDropZone(container, columnName) {
    container.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    container.addEventListener('drop', (event) => {
        event.preventDefault();
        container.appendChild(draggableTask);
        updateTaskStatus(columnName);
    });
}

export function initDropZones() {
    initDropZone(containerToDo, "todo");
    initDropZone(containerInProgress, "in-progress");
    initDropZone(containerReview, "review");
    initDropZone(containerDone, "done");
}

export function dragAndDrop(newTask) {
    newTask.draggable = true;

    newTask.addEventListener('dragstart', () => {
        draggableTask = newTask;
    });

    newTask.addEventListener('dragend', () => {
        draggableTask = null;
    })
}
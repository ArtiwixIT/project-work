import { containerToDo, containerInProgress, containerReview, containerDone } from './elements.js';
import { warningTaskColor } from './deadline.js';

export let draggableTask = null;

export function initDropZones() {
    containerToDo.addEventListener('dragover', (event) => {
        event.preventDefault();
    });
    containerInProgress.addEventListener('dragover', (event) => {
        event.preventDefault();
    });
    containerReview.addEventListener('dragover', (event) => {
        event.preventDefault();
    });
    containerDone.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    containerToDo.addEventListener('drop', (event) => {
        event.preventDefault();
        containerToDo.appendChild(draggableTask);
        
        const savedTasks = JSON.parse(localStorage.getItem('tasks'));
        
        savedTasks.forEach(task => {
            if (draggableTask.id === task.id) {
                task.column = "todo";
                warningTaskColor(draggableTask, task.deadline, "todo");
            }
        });
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
    containerInProgress.addEventListener('drop', (event) => {
        event.preventDefault();
        containerInProgress.appendChild(draggableTask);
        
        const savedTasks = JSON.parse(localStorage.getItem('tasks'));
        
        savedTasks.forEach(task => {
            if (draggableTask.id === task.id) {
                task.column = "in-progress";
                warningTaskColor(draggableTask, task.deadline, "in-progress");
            }
        });
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
    containerReview.addEventListener('drop', (event) => {
        event.preventDefault();
        containerReview.appendChild(draggableTask);
        
        const savedTasks = JSON.parse(localStorage.getItem('tasks'));
        
        savedTasks.forEach(task => {
            if (draggableTask.id === task.id) {
                task.column = "review";
                warningTaskColor(draggableTask, task.deadline, "review");
            }
        });
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
    containerDone.addEventListener('drop', (event) => {
        event.preventDefault();
        containerDone.appendChild(draggableTask);
        
        const savedTasks = JSON.parse(localStorage.getItem('tasks'));
        
        savedTasks.forEach(task => {
            if (draggableTask.id === task.id) {
                task.column = "done";
                warningTaskColor(draggableTask, task.deadline, "done");
            }
        });
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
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
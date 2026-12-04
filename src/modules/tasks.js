import {
    inputToDo, 
    inputInProgress, 
    inputReview, 
    inputDone,
    inputDeadlineToDo, 
    inputDeadlineInProgress, 
    inputDeadlineReview, 
    inputDeadlineDone,
    containerToDo, 
    containerInProgress, 
    containerReview, 
    containerDone
} from './elements.js';
import { convertDate, warningTaskColor } from './deadline.js';
import { dragAndDrop } from './dragAndDrop.js';
import { saveTask } from './storage.js';
import { EDIT_ICON, DELETE_ICON, CLOCK_ICON } from './icons.js';

export function addTask(value) {
    let currentInput;
    let currentDate;
    let currentContainer;
    
    switch (value) {
        case 'todo':
            currentInput = inputToDo;
            currentDate = inputDeadlineToDo;
            currentContainer = containerToDo;
            break;
        case 'in-progress':
            currentInput = inputInProgress;
            currentDate = inputDeadlineInProgress;
            currentContainer = containerInProgress;
            break;
        case 'review':
            currentInput = inputReview;
            currentDate = inputDeadlineReview;
            currentContainer = containerReview;
            break;
        case 'done':
            currentInput = inputDone;
            currentDate = inputDeadlineDone;
            currentContainer = containerDone;
            break;
        default:
            alert('Что-то пошло не так');
            return;
    }

    const taskText = currentInput.value;
    const taskDeadline = currentDate.value;

    if (taskText === '') {
        alert('Введите задачу');
        return;
    }

    const newTask = document.createElement('div');
    const deadline = document.createElement('div');
    const buttons = document.createElement('div');
    const deleteButton = document.createElement('button');
    const editButton = document.createElement('button');

    newTask.id = crypto.randomUUID();
    warningTaskColor(newTask, taskDeadline, value);

    newTask.classList.add('task-item');
    deadline.classList.add('task-deadline');
    buttons.classList.add('task-buttons');
    editButton.classList.add('edit-button');
    deleteButton.classList.add('delete-button');

    newTask.textContent = taskText;
    deadline.textContent = 'Срок: ' + convertDate(taskDeadline);
    
    editButton.innerHTML = EDIT_ICON;
    deleteButton.innerHTML = DELETE_ICON;
    deadline.innerHTML = CLOCK_ICON + deadline.textContent;

    newTask.appendChild(deadline);
    buttons.appendChild(editButton);
    buttons.appendChild(deleteButton);
    newTask.appendChild(buttons);
    currentContainer.appendChild(newTask);
    
    editTask(editButton, newTask);
    deleteTask(deleteButton, newTask);
    dragAndDrop(newTask);
    saveTask(taskText, value, newTask.id, taskDeadline);

    currentInput.value = '';
}

export function editTask(editButton, newTask) {
    editButton.addEventListener('click', () => {
        let editInput = prompt('Изменение задачи на:', newTask.firstChild.textContent);
        if (editInput.trim() !== '' && editInput !== null) {
            newTask.firstChild.textContent = editInput;
            
            const savedTasks = JSON.parse(localStorage.getItem('tasks'));

            savedTasks.forEach(task => {
                if (newTask.id === task.id) {
                    task.text = editInput;
                }
            });
            localStorage.setItem('tasks', JSON.stringify(savedTasks));
        }
    })
}

export function deleteTask(deleteButton, newTask) {
    deleteButton.addEventListener('click', () => {
        const savedTasks = JSON.parse(localStorage.getItem('tasks'));

        const warning = confirm("Удалить сообщение?");
        if (warning) {
            newTask.remove();
            savedTasks.forEach((task, index) => {
                if (newTask.id === task.id) {
                    savedTasks.splice(index, 1);
                }
            });
        }
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
}
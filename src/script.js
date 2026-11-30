const buttonToDo = document.getElementById('add-todo-btn');
const buttonInProgress = document.getElementById('add-in-progress-btn');
const buttonReview = document.getElementById('add-review-btn');
const buttonDone = document.getElementById('add-done-btn');
const buttonDeadline = document.getElementById('deadline-todo-btn');

const inputToDo = document.querySelector('#to-do .task-input');
const inputInProgress = document.querySelector('#in-progress .task-input');
const inputReview = document.querySelector('#review .task-input');
const inputDone = document.querySelector('#done .task-input');

const inputDeadlineToDo = document.querySelector('#to-do .date-input');
const inputDeadlineInProgress = document.querySelector('#in-progress .date-input');
const inputDeadlineReview = document.querySelector('#review .date-input');
const inputDeadlineDone = document.querySelector('#done .date-input');


const containerToDo = document.getElementById('task-todo');
const containerInProgress = document.getElementById('task-in-progress');
const containerReview = document.getElementById('task-review');
const containerDone = document.getElementById('task-done');

let draggableTask = null;

buttonToDo.addEventListener('click', () => {
  addTask('todo');
});

buttonInProgress.addEventListener('click', () => {
  addTask('in-progress');
});

buttonReview.addEventListener('click', () => {
  addTask('review');
});

buttonDone.addEventListener('click', () => {
  addTask('done');
});

function loadTasks(task) {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks !== null) {
        savedTasks.forEach(task => {
            renderTask(task);    
        })
    }
}

loadTasks();
initDropZones();

function renderTask(task) {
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
    warningTaskColor(newTask, task.rawDate, task.column);
    deadline.classList.add('task-deadline');
    buttons.classList.add('task-buttons');
    editButton.classList.add('edit-button');
    deleteButton.classList.add('delete-button');

    newTask.textContent = task.text;
    deadline.textContent = 'Срок: ' + task.deadline;
    editButton.textContent = '✎';
    deleteButton.textContent = '✕';

    newTask.appendChild(deadline);
    buttons.appendChild(editButton);
    buttons.appendChild(deleteButton);
    newTask.appendChild(buttons);
    columnElement.appendChild(newTask);

    editTask(editButton, newTask);
    deleteTask(deleteButton, newTask);
    dragAndDrop(newTask);
}

function addTask(value) {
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
    const rawDate = currentDate.value;
    const taskDate = convertDate(currentDate.value);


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

    newTask.classList.add('task-item');
    warningTaskColor(newTask, rawDate, value);
    deadline.classList.add('task-deadline');
    buttons.classList.add('task-buttons');
    editButton.classList.add('edit-button');
    deleteButton.classList.add('delete-button');

    newTask.textContent = taskText;
    deadline.textContent = 'Срок: ' + taskDate;
    editButton.textContent = '✎';
    deleteButton.textContent = '✕';

    newTask.appendChild(deadline);
    buttons.appendChild(editButton);
    buttons.appendChild(deleteButton);
    newTask.appendChild(buttons);
    currentContainer.appendChild(newTask);
    
    editTask(editButton, newTask);
    deleteTask(deleteButton, newTask);
    dragAndDrop(newTask);
    saveTask(taskText, taskDate, value, newTask.id, rawDate);

    currentInput.value = '';
}

function saveTask(taskText, taskDate, value, id, rawDate) {
    let savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks === null) {
        savedTasks = [];
    }
    
    const task = {
        id: id,
        text: taskText,
        column: value,
        deadline: taskDate,
        rawDate: rawDate
    }

    savedTasks.push(task);
    
    localStorage.setItem('tasks', JSON.stringify(savedTasks));
}

function editTask(editButton, newTask) {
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

function deleteTask(deleteButton, newTask) {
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

function convertDate(taskDate) {
    const dateParts = taskDate.split('T');
    
    const datePart = dateParts[0].split('-').reverse().join('.');
    const timePart = dateParts[1];

    return datePart + ' | ' + timePart;
}

function differenceDate(rawDate) {
    const dateNow = new Date();
    const dateDeadline = new Date(rawDate);

    const diffMs = dateDeadline - dateNow;
    const dayMs = 1000 * 60 * 60 * 24;

    return Math.round(diffMs / dayMs);
}

function warningDeadline(rawDate) {
    const diff = differenceDate(rawDate);

    if (diff <= 4) {
        return true;
    } else {
        return false;
    }
}

function warningTaskColor(taskElement, rawDate, column) {
    if (column === 'done' || !warningDeadline(rawDate)) {
        taskElement.classList.remove('task-item-warning');
    } else {
        taskElement.classList.add('task-item-warning');
    }
}

function initDropZones() {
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
                warningTaskColor(draggableTask, task.rawDate, "todo");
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
                warningTaskColor(draggableTask, task.rawDate, "in-progress");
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
                warningTaskColor(draggableTask, task.rawDate, "review");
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
                warningTaskColor(draggableTask, task.rawDate, "done");
            }
        });
        localStorage.setItem('tasks', JSON.stringify(savedTasks));
    })
}

function dragAndDrop(newTask) {
    newTask.draggable = true;

    newTask.addEventListener('dragstart', () => {
        draggableTask = newTask;
    });

    newTask.addEventListener('dragend', () => {
        draggableTask = null;
    })
}
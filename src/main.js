import { buttonToDo, buttonInProgress, buttonReview, buttonDone } from './modules/elements.js';
import { addTask } from './modules/tasks.js';
import { loadTasks } from './modules/render.js';
import { initDropZones } from './modules/dragAndDrop.js';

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

loadTasks();
initDropZones();
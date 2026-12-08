import { buttonToDo, buttonInProgress, buttonReview, buttonDone } from './modules/elements.js';
import { addTask } from './modules/tasks.js';
import { loadTasks } from './modules/render.js';
import { initDropZones } from './modules/dragAndDrop.js';
import { initTagPopup } from './modules/popup.js';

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
initTagPopup();
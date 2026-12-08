export function saveTask(taskText, value, id, deadline, tags) {
    let savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks === null) {
        savedTasks = [];
    }
    
    const task = {
        id: id,
        text: taskText,
        column: value,
        deadline: deadline,
        tags: tags
    }

    savedTasks.push(task);
    
    localStorage.setItem('tasks', JSON.stringify(savedTasks));
}
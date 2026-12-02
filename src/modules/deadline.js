const DEADLINE_WARNING_DAYS = 4;

export function differenceDate(deadline) {
    const dateNow = new Date();
    const dateDeadline = new Date(deadline);

    const diffMs = dateDeadline - dateNow;
    const dayMs = 1000 * 60 * 60 * 24;

    return Math.round(diffMs / dayMs);
}

export function warningDeadline(deadline) {
    const diff = differenceDate(deadline);
    return diff <= DEADLINE_WARNING_DAYS;
}

export function warningTaskColor(taskElement, deadline, column) {
    if (column === 'done' || !warningDeadline(deadline)) {
        taskElement.classList.remove('task-item-warning');
    } else {
        taskElement.classList.add('task-item-warning');
    }
}

export function convertDate(deadline) {
    const date = new Date(deadline);

    const hours = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
    const minutes = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();

    const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
    const month = (date.getMonth() + 1) < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}.${month}.${year} | ${hours}:${minutes}`;
}
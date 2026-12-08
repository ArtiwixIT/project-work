import { buttonTagToDo, buttonTagInProgress, buttonTagReview, buttonTagDone, closeButton, popupTag, tagInput, addTagButton, tagsList, saveTagButton } from './elements.js';

export let selectedTags = [];

export function clearSelectedTags() {
    selectedTags = [];
}

function getSavedTags() {
    let savedTags = JSON.parse(localStorage.getItem('savedTags'));
    
    if (savedTags === null) {
        savedTags = [];
    }
    return savedTags;
}

function saveTags(tags) {
    localStorage.setItem('savedTags', JSON.stringify(tags));
}

function renderTags() {
    let archiveTags = getSavedTags();
    tagsList.innerHTML = '';

    archiveTags.forEach((tag) => {
        const isSelected = selectedTags.includes(tag);

        const row = document.createElement('div');
        row.classList.add('tag-row');
        if (isSelected) {
            row.classList.add('selected');
        }

        const checkbox = document.createElement('span');
        checkbox.classList.add('tag-checkbox');
        if (isSelected) {
            checkbox.textContent = '✓';
        }

        const text = document.createElement('span');
        text.textContent = tag;

        row.appendChild(checkbox);
        row.appendChild(text);

        row.addEventListener('click', () => {
            if (selectedTags.includes(tag)) {
                const index = selectedTags.indexOf(tag);
                selectedTags.splice(index, 1);
            } else {
                selectedTags.push(tag);
            }
            renderTags();
        });

        tagsList.appendChild(row);
    });
}

export function initTagPopup() {
    const tagButtons = [buttonTagToDo, buttonTagInProgress, buttonTagReview, buttonTagDone];

    tagButtons.forEach((button) => {
        button.addEventListener('click', () => {
            renderTags();
            popupTag.classList.add("open");
        });
    });

    closeButton.addEventListener('click', () => {
        popupTag.classList.remove('open');
    });

    addTagButton.addEventListener('click', () => {
        const newTag = tagInput.value;
        if (newTag === '') {
            alert('Введите название тега');
            return;
        }

        let archiveTags = getSavedTags();

        if (!archiveTags.includes(newTag)) {
            archiveTags.push(newTag);
            saveTags(archiveTags);
        }

        if (!selectedTags.includes(newTag)) {
            selectedTags.push(newTag);
        }

        tagInput.value = '';
        renderTags();
    });

    saveTagButton.addEventListener('click', () => {
        popupTag.classList.remove('open');
    });
}
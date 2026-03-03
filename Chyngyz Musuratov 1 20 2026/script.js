const mainTitle = document.getElementById("main-title");
console.log(mainTitle);
const description = document.querySelector(".description");
const themeBtn = document.querySelector('#theme-toggle');
const allItems = document.querySelectorAll('li');
console.log(allItems);
mainTitle.textContent = "Welcome to My Page";
mainTitle.style.color = "royalblue";
mainTitle.style.fontSize = "40px";
console.log(description.textContent);


themeBtn.addEventListener('click', () => {
    console.log("Theme toggle button clicked");
    document.body.classList.toggle('dark-mode');
});


document.addEventListener('keydown', (event) => {
    console.log(`Key pressed: ${event.key}`);
    if (event.key === 'Escape') {
        alert('Escape key was pressed!');
    }
});


const addBtn = document.querySelector('#add-btn');
const input = document.querySelector('#user-input');
const list = document.querySelector('#list');
const taskCounter = document.querySelector('#task-count');
const clearAllBtn = document.querySelector('#clear-all-btn');

function getCurrentDate() {
    const now = new Date();
    return now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function updateTaskCount() {
    const taskCount = list.querySelectorAll('li').length;
    taskCounter.textContent = taskCount;
}

function createTaskElement(text, date) {
    const newTask = document.createElement('li');
    newTask.className = 'task-item';
    
    const taskContent = document.createElement('div');
    taskContent.className = 'task-content';
    
    const taskText = document.createElement('span');
    taskText.textContent = text;
    
    const taskDate = document.createElement('div');
    taskDate.className = 'task-date';
    taskDate.textContent = date;
    
    taskContent.appendChild(taskText);
    taskContent.appendChild(taskDate);
    
    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'task-buttons';
    
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Редактировать';
    editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        editTask(newTask, taskText);
    });
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        newTask.remove();
        updateTaskCount();
    });
    
    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(deleteBtn);
    
    newTask.appendChild(taskContent);
    newTask.appendChild(buttonsDiv);
    
   
    taskContent.addEventListener('click', () => {
        newTask.classList.toggle('completed');
    });
    
    return newTask;
}

function editTask(taskElement, taskTextElement) {
    const currentText = taskTextElement.textContent;
    const newText = prompt('Редактировать задачу:', currentText);
    
    if (newText !== null && newText.trim() !== '') {
        taskTextElement.textContent = newText;
    }
}

function addTask() {
    const taskText = input.value;
    if (taskText === '') return;
    
    const date = getCurrentDate();
    const newTask = createTaskElement(taskText, date);
    
    list.append(newTask);
    input.value = '';
    updateTaskCount();
}

addBtn.addEventListener('click', addTask);


input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});


clearAllBtn.addEventListener('click', () => {
    if (list.querySelectorAll('li').length > 0) {
        if (confirm('Вы уверены, что хотите удалить весь список?')) {
            list.innerHTML = '';
            updateTaskCount();
        }
    } else {
        alert('Список уже пуст!');
    }
});


updateTaskCount();
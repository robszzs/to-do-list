const taskInput = document.getElementById('taskInput');
const add_button = document.getElementById('add_button');
const task_list = document.getElementById('task_list');

add_button.addEventListener('click', function() {
    const taskText = taskInput.value;

    if (taskText.trim() === "") {
        alert("please enter a task");
        return;
    }

    const li = document.createElement('li');

    li.innerHTML = `
    <span class="text">${taskText}</span>
    <button class="delete-btn">Delete</button>
`;
 
    task_list.appendChild(li);

    taskInput.value = "";
});

task_list.addEventListener('click', function(e) {
    
    if (e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
    } 
    
    
    else if (e.target.classList.contains('text')) {
        e.target.parentElement.classList.toggle('completed');
    }
});


taskInput.addEventListener('keypress', function (e) {
    
    if (e.key === 'Enter') {
        
        add_button.click();
    }
});
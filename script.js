function addTodo() { 
    const input = document.getElementById('todo-input'); 
    const task = input.value.trim(); 
    if (task === '') { 
        alert('Please enter a task.'); 
        return; 
    } 
    const list = document.getElementById('todo-list'); 
    const li = document.createElement('li'); 
    const taskText = document.createElement('span'); 
    taskText.textContent = task; 
    const deleteBtn = document.createElement('button'); 
    deleteBtn.textContent = 'Delete'; 
    deleteBtn.onclick = function () { 
        list.removeChild(li); 
    }; 
    li.appendChild(taskText); 
    li.appendChild(deleteBtn); 
    list.appendChild(li); 
    input.value = ''; 
}

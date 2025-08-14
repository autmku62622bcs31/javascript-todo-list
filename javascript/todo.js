document.addEventListener('DOMContentLoaded', () =>{
    const taskinput = document.getElementById('taskinput');
    const listbtn = document.getElementById('listbtn');
    const tasklist = document.getElementById('tasklist');
    
    const taskText = (event) =>{
        event.preventDefault();
        const taskText = taskinput.value.trim();
    if(!taskinput){
        return;
    }
    const li = document.createElement('li');
    li.innerHTML = ` 
    <input type="checkbox" class ="checkbox">
    <span>${taskText}</span>
    `;


    // li.textContent = taskText;
    
    tasklist.appendChild(li);
    taskinput.value='';
};
    
// const taskText = (event) =>{
//     event.preventDefault();
//     const taskText = taskinput.value.trim();
//     if (taskText !== ''){
//         const tasklist = document.createElement('li');
//         tasklist.textContent = taskText;
//         tasklist.appendChild(taskText);
//         taskinput.value = '';
//     }
// };

listbtn.addEventListener('click', taskText)
tasklist.addEventListener('keypress',(e) =>{
    if(e.key === 'Enter'){
        taskText(e);
    }
})
});
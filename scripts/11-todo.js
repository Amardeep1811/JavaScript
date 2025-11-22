let todoList = [{name:'wash dishes', dueDate : '22-10-2205'}];

// let todoList2 = ['wash dishes' , 'name'];

// renderTodo();

// function addTodo(){
//     const inputElement = document.querySelector('.text');
//     const inputText = inputElement.value;

//     todoList.push(inputText);
//     console.log(todoList);

//     inputElement.value = '';
// }

// function addTodo2(){
//     const inputElement2 = document.querySelector('.text2');
//     const inputText2 = inputElement2.value;
    
//     todoList2.push(inputText2);
//     inputElement2.value = '';    
//     renderTodo();
// }


// function renderTodo(){
//     let todoListHtml = '';
    
//     for (let i = 0 ; i < todoList2.length ; i++){
//         const todo = todoList2[i];
//         const html = `<p>${todo}</p>`;
//         todoListHtml += html;
        
//     }
//     document.querySelector('.list').innerHTML = todoListHtml;
//     console.log(todoListHtml);

// }
renderTodo();

function addTodo(){
    const inputElement = document.querySelector('.text');
    let name = inputElement.value;
    inputElement.value = '';

    const inputDateElement = document.querySelector('.date');
    let dueDate = inputDateElement.value;

    todoList.push({name, dueDate})
    renderTodo();

    
    
}


function renderTodo(){
    let todoHtml = '';

    for (let i = 0 ; i < todoList.length ; i++){
        const todo = todoList[i];
        const {name,dueDate} = todo;
        const html = `
        <div> ${name} </div> 
        <div> ${dueDate} </div>
            <button class = 'delete-btn' onclick = "todoList.splice(${i} , 1);
            renderTodo();
            ">
            delete </button>
        `;
        todoHtml += html;
    }
    document.querySelector('.list').innerHTML = todoHtml;
}
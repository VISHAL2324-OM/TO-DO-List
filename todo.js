// let todoList = [
//     {
//         item : 'DSA Contest',
         
//         duedate: '25-05-26'
//     } ,
    
//     {
//         item : 'Leetcode Problem',
         
//         duedate: '26-05-26'
//     } 

// ];
let todoList = JSON.parse(localStorage.getItem('myTodoList')) || [];
displayItems();


function addTodo(){
    let inputElement = document.querySelector('#todo-input');
    let dateElement = document.querySelector('#todo-date');
    let errorElement = document.querySelector('#error-message');
    let todoItem = inputElement.value.trim();
    let tododate = dateElement.value;
    if(todoItem === '' ){
       errorElement.textContent = "Please enter a task before adding!";
        return;
    }
 errorElement.textContent ="";
    todoList.push({item : todoItem , duedate : tododate });
    inputElement.value = '';
    dateElement.value = '';
    displayItems();
}

function deleteItem(index){
    todoList.splice(index,1);
    saveData();
    displayItems();
}
function saveData(){
    localStorage.setItem('myTodoList', JSON.stringify(todoList));
}
function displayItems(){
    

    let containerElement = document.querySelector('.todo-container');
    let newHtml = '';

    for(let i =0 ; i< todoList.length; i++){
        let item = todoList[i].item;
        let duedate = todoList[i].duedate;
        newHtml +=  `
     
         <span>${item} </span>
         <span>${duedate} </span>
         <button class ="btn-delete" onclick = " deleteItem(${i}); displayItems();"> Delete </button>
     
        `;
        
    }
    containerElement.innerHTML = newHtml;

}
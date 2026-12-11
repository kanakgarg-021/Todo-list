const input= document.getElementById('todo-input')
const addBtn= document.getElementById('add-btn')
const list= document.getElementById('todo-list')

addBtn.addEventListener("click", function(){
    const task= input.value.trim();
if(task==""){
    alert("Please Enter a Task!");
    return;
}
const li= document.createElement("li");
const span= document.createElement("span");
span.textContent= task;
span.addEventListener("click", function(){
    span.style.textDecoration="line-through";
     span.style.textDecorationColor= "black";
      span.style.textDecorationThickness = "3px";

});
const deleteBtn = document.createElement("button");
deleteBtn.textContent= "Delete";
deleteBtn.style.marginLeft ="10px";
deleteBtn.addEventListener("click", function(event){
    event.stopPropagation();
    li.remove();
});
li.appendChild(span);
li.appendChild(deleteBtn);
list.appendChild(li);
input.value= "";

});
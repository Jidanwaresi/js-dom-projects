let input = document.querySelector("#inp");
let addBtn = document.querySelector("#addBtn");
let listContainer = document.querySelector(".list-container");
let taskArr = [];

let renderUi =()=>{
  listContainer.innerHTML="";//it can solve the repetition output problem 
  taskArr.forEach((val,index)=>{
     listContainer.innerHTML += `<div class="list-items">
                <p style="text-decoration:${val.isComplete?"line-through": "none"}">${val.task}</p>
                <div class="btns">
                    <button onclick="completeTask(${index})" id="comp" >Complete</button>
                    <button onclick="deleteTask(${index})">Delete</button>

                </div>
                
            </div> `
  })
}

addBtn.addEventListener("click", ()=>{
  let inpValue = input.value;

  if(inpValue.trim()===""){ // validation
    alert("Please add your task...!!");
    return;
  } 

  taskArr.push({
    task: inpValue,
    isComplete: false
  });
  console.log(taskArr);

  renderUi();

  
  input.value=""; // restart and blank input lebel, after providing task, input bar will be empty
  
})

let deleteTask =(index)=>{
 taskArr.splice(index,1);
renderUi();
}

let completeTask=(index)=>{
 taskArr[index].isComplete=!taskArr[index].isComplete;
 renderUi();
}
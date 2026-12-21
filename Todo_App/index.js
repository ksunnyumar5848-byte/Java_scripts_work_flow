

let todos=["go to the gym","Revision web-dev","take class ",
    "welcome sunny how are you "
]
const todoForm=document.querySelector("#todo-form")
const todoInput=document.querySelector("#todo-input")
const todolist=document.querySelector("#todo-list")

todoForm.addEventListener('submit',(e)=>{
    e.preventDefault()
    const todoValue=todoInput.value
   
    todos.push(todoValue)
    console.log("under wala todos- ",todos)
    Render_Todos()
})


function Render_Todos(){

  todos.forEach(function(item){
   const li=document.createElement('li')
   li.textContent=item
   todolist.append(li)

 })
}
Render_Todos()
console.log("Bhar wala todos",todos)
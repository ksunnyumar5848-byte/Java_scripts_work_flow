

let todos=["go to the gym","Revision web-dev","take class "]
const todoForm=document.querySelector("#todo-form")
const todoInput=document.querySelector("#todo-input")

todoForm.addEventListener('submit',(e)=>{
    e.preventDefault()
     console.log(todoInput.value)
})

// -------------------------  selection part ---------------------------
// console.log(document)
// console.log(window)

// let select=document.getElementById("box-1")

// console.log(select)

// let queary=document.querySelector("div")
// let classSelector=document.querySelector("info")

// let all=document.querySelectorAll("h1")

// console.log(queary)
// console.log(all)

//  updation part of the dom maipulation 
//------------------------Updation_part-----------------------

// let select=document.querySelector("h4")

// console.log(select)

// select.textContent="good you are the good effort and best try "
// select.innerHTML="<h1>How can help you </h1>"

// // how to manage for the css using the java scripts 

// select.setAttribute("myinfo","Raza-Babu")
// select.setAttribute("style","background-color:pink;")


// let mybtn=querySelector("#btn")

// mybtn.getAttribute("onclick","dissable")
// console.log(select)



/*
---------------------What are the dom------------------
dom are document object model

ye mere ko html kai  code ko parse karta hai or tree kai formate mai 


*/

console.log(document)

let select=document.querySelector("#heading")

select.innerHTML="<h1>yes sir i am the good </h1>"

let create=document.createElement("p")
create.textContent="hi sunny your are the fullstack devloper and learn the java scripts "

select.append(create)

console.log(select)




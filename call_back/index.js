
//--------------------- CallBack--------------------

// function fun1(callback){
//     console.log("hello bro ")
//     callback()
// }

// function cb(){
//     console.log("this is call back function ")
// }
// fun1(cb)

// ------------------- Higher order function --------------------



function AB(){
   console.log("Hello i am the AB function ")

   function BC(){
     return console.log("yes i am the BC function  ")
   }

   return BC()
}

let reuslt=AB()


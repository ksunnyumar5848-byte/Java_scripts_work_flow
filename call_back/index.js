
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



// function AB(){
//    console.log("Hello i am the AB function ")

//    function BC(){
//      return console.log("yes i am the BC function  ")
//    }

//    return BC()
// }

// let reuslt=AB()


//--------------- call hell problem number 1 

// function searchPizza(callback){
//   console.log("Pizza is  Searching ........")

//   setTimeout(function(){
//     console.log("Here is pizza Menu .....")
//     callback()
//   },3000)
// }



// let result=searchPizza(function(){   you are not store async function in the variable  
//   console.log("Hello dosto")
// })

// -----          Problem number 2 call hell


// function SearchPizza(cb1){
//   console.log("Pizza is Searching ......")

//   setTimeout(function(){
//     console.log("Here is Pizza Menu ........? ")
//     let price=600;
//     cb1(price)
//   },6000)
// }


// SearchPizza(function(price){
//   console.log(price)
// })

//----------  Real life  callback and call Hell problem ---------------------------


function Go_Home(callback){
  console.log("Hello sunny are you go to the home ........")
  setTimeout(function(){
  console.log("OK what are the next Plain ")
   callback()
  })
}

function To_to_Libaray(){
   setTimeout(function(){
    console.log("yes you can defnatily go bro ")
  },500)
}


Go_Home(function(){
  console.log("Here After the go to home then print")
})
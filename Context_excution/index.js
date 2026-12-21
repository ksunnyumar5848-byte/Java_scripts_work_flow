
// console.log(a);
// var a=10;


// console.log(b)
// let b=30;

// console.log(c)

// const c=50;




// fun1()

// var  fun1=()=>{
//     let num1=60;

//     console.log(num1)
// }


// function Outer(){

//     let a=10;
//     var b=20;
//     let counter=0;

//     function inner(){
//         counter=counter+1
     
//          return counter
//     }
    
//     return inner
  
// }

// var response=Outer()

// console.log(response())

// console.log(a);
// let a=10;


// console.log(b)
// var b=10;


// console.log(c);
 
// const c=10;


//in the of function 

// fun1()

// const fun1=()=>{
//     console.log("hello i sunny i behave the var type variable ")
// }




function Parent(){
    let a=90

    console.log("hi i am the parent ")

    function child(){
        console.log("hi i am the child ")
        a=a+1
        return a
    }
  
   return child
}



function Outer(){
    let counter=0;

    function Innner(){
        counter=counter+1
        console.log(counter)
    }
    return Innner
}

let result=Outer()

result()
result()
result()
result()
result()
result()





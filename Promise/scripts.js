
// function fun1(){
//     console.log("Hii.....")
//     return Promise.reject("any reasion ").catch((val)=>{
//       console.log(val)
//     })
//     return Promise.resolve(10)
// }

// async function fun2(){
//     console.log("hello ....")

//     return 11;
// }
// console.log(fun1())
// console.log(fun2())



async function Hello(){

    return "Hello bro what are the doing "

}

Hello().then(data=>{
    console.log(data)
})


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



// async function Hello(){

//     return "Hello bro what are the doing "

// }

// // Hello().then(data=>{
// //     console.log(data)
// // })


// async function greet(){
//     // Hello().then((data)=>{
//     //     console.log(data)
//     // })

//     let data=await Hello()
//     console.log(data)
    
// }


// greet()



async function fun1(){
    console.log("Hello i am the function fun1.......")

    return Promise.resolve("i can do the html func 1")
}

async function fun2(){
    console.log("Hello sunny i am the function 2 .....")

    return Promise.resolve("i can do the css fun 2")
}

async function fun3(){
    console.log("Hello sunny i am the function 3 .....")

    return Promise.resolve("i Learn the java Scripts for the Advanvce version ")
}
async function fun4(){
    console.log("Hello sunny i am the function 4 .....")

    return Promise.resolve("i Learn the React and Build the project ")
}

 async function original() {
    

    let data1=await fun1()
    console.log(data1)

    let data2=await fun2()

    console.log(data2)

    let data3=await fun3()

    console.log(data3)
}
original()
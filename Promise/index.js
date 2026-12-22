
console.log("------------Task-1...........")
const p=new Promise(function(resolve, reject){
   
    console.log(".............Task-2..........")
})


console.log("..........Task-3..............")

// -------------- Create Seconds Promise --------------
const p1=new Promise(function(resolve,reject){

    reject("you are the reject because you have the not skills set ")
    resolve("welcome sunny resolve the promise")
    
})
p1.then(function Resolve(val){
    console.log(val)
}, function Reject(val){
    console.log(val)
})
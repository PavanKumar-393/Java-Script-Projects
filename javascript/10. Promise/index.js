// Promise   which helps to aperate asynchronus operations. 
//   Types == 1. Pending  2. fullfilled  3. reject 


let a = Promise.resolve("success")
console.log(a)   //{<fulfilled>: 'success'}

let b = Promise.reject("Failed")
console.log(b)  //  {<rejected>: 'Failed'}


let p1 = Promise.resolve("pass1")
let p2 = Promise.resolve("pass2")
let p3 = Promise.reject("fail")
let p4 = new Promise((resolve, reject) =>{
    setTimeout(()=>{
        console.log("pass4")

    }, 3000)
})

Promise.all([p1,p2]) 
.then((res)=> console.log(res))

Promise.allSettled([p1,p2,p3]) 
.then((res)=>console.log(res))

 Promise.any([p2,p1]) 
 .then((res)=> console.log(res))

 Promise.race([p1,p1]) 
 .then((res)=>console.log(res))

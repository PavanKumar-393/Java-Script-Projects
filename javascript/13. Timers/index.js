// setTimeout(() => {
    
//     console.log("Thankyou")
// }, 2000);


// setInterval(()=>{
//     document.writeln("thankyou so much ")
// }, 2000)

// setInterval(()=>{
//      const p= document.createElement("p")
//      p.textContent= "thankyou so much"
//      document.body.appendChild(p)
//  },2000) 

// setTimeout(()=> {
//     console.log("A")
// },2000)

// console.log("B")
// console.log("C")  


const wait = new Promise((resolve,reject) => {
    setTimeout(()=>{
        console.log("A")
        resolve()
    }, 2000)
});


wait.then(()=>{
    console.log("B")
    console.log("C")
});  






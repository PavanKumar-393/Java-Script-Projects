// async function f() {

//     console.log('Async function');
//     return Promise.resolve(1)
// }

// f().then(function(result){
//     console.log(result)
// })  

// let pro = new Promise (function(index, value){
//    setTimeout(function(){
//     index("Promise resolved ") 
//    },4000)

// }) 

// async function func() { 
//     let result = await pro 
//     console.log(result)

// }

// func() 


async function x(){
    let data = await fetch("https://fakestoreapi.com/products")
    console.log(data);
    let finalData = await data.json()
    console.log(finalData);
     let section = document.createElement('section')
    finalData.map((e)=>{
        
        section.innerHTML += `
        <div class="cards">
        <img src=${e.image} height="200px" width="200px">
        <p>${e.title}</p>
        <p>${e.price}</p>
        <p>${e.rating.rate}</p>
        <button>Add Cart</button>
        </div>`
        document.body.appendChild(section)
    })
}
console.log(x());



console.log(window);
console.log(window.document);
document.title="Dom"
console.log(window.location);
console.log(window.location.origin);
console.log(window.location.protocol);
console.log(window.screen.availHeight);
console.log(window.screen.availWidth);  


function preparefood (){
    let isfoodreday = true;
    return new promise ((resolve, reject)=>{ 
        setTimeout(()=>{
        if (isfoodreday){
            resolve("food is preparing")
    } else {
        reject('failed ')
    }}, 3000)
    })
} 

preparefood().then ((value)=>{
 console.log(value)
})



function gotoschool(){
    let school= true;
    return new promise((reject,resolve)=>{
        setTimeout(()=>{
         if (school) {
            resolve('got to school')

         }else {
            reject("failed")
         }
        },3000)

    })
    
}

gotoschool().then((value)=>{
    console.log(value)

})

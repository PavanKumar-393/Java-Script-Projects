// Ananmous 
//function (){
  //  console.log(" i am ananomous")
//} 
//()
// Named functions 

function Apple(){
    console.log(" I am named function")
}

Apple() 

// Function with expression===========

 let ball = function(){
    console.log(" Function with expression")

}
ball()
// Immediate invoke function====================

//(function (){
  //  console.log("IBM")
//}) ()

// Arrow function

const Arrow= ()=>{
 console.log("hi Arrow function")
}
Arrow()
// currying function=======================

function  sum(a){
  return function (b){
  return function (c){
  return a+b+c 
  }
  }
}

console.log(sum(10)(5)(2))


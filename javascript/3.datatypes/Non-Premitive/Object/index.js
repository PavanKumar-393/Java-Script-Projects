
// literal============
let obj= {
    name: "pavan",
    id: 1234,
    place: "bangalore"
}

console.log(obj)
console.table(obj) 
console.log(obj.name) // pavan

//adding
obj.pin = 55555
console.log(obj)
console.table(obj)





// new key word===========

let objj = new Object()
objj.name = "varun"
objj.class = 10
objj.age= 16
objj.place= "ap"

console.log(objj)  





// constructor==============

function emp(name,age){
    this.name= name
    this.age = age
}

let e1= new emp("simha",23)
let e2 = new emp("pavan",22)

console.log(e1)
console.log(e2)  
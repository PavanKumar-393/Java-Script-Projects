// let emp =  {
//     eName : "pavan" ,
//     eid : 1111,
//     esalary : "30k"

// } 

// console.log(emp)
// console.log(JSON.stringify(emp))  
// console.log(JSON.parse(JSON.stringify(emp)))  

let emp = [ {
    eid : 101,
    ename : "pavan",
    edesignation : "student"
},

{
eid : 102,
ename : "kumar",
edesignation : " student"
}]

console.log(emp) // output in object form   
console.log(JSON.stringify(emp)); // converts Object into a JSON compliant string
//console.log(JSON.parse(JSON.stringify(emp)))



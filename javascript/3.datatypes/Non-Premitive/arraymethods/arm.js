let a= [1,2,3,4,5,6]
console.log(a) 

let b= a.pop()
console.log(a) 

let c= a.push(7,8,9)
console.log(a)

let d= a.shift()
console.log (a) // [2, 3, 4, 5, 7, 8, 9]


let e= a. unshift(0)
console.log(a)  // [0, 2, 3, 4, 5, 7, 8, 9]

let f= [10,20,30,40,50]
let g= f.map((value,index)=> console.log(value))
//
let h= f.map((value, index)=> value*2)
console.log(h) //(5) [20, 40, 60, 80, 100]

let i= f.filter((value, index)=> value>20)
console.log(i) //[30, 40, 50]

let j= f.find((value, index)=> value>20)
console.log(j)  // 30

let k= f.reduce((prev, curr)=>prev +curr)

console.log(k)



for (let arr in a) {
    console.log(arr)          // gives index 
}         



for (const arr of a) {
    console.log(arr) // gives values
}


 a.forEach((v,i) => {console.log (`${v}===${i}`)})

let o= a.reverse()
console.log(o)

let p= a.join ("")
console.log(p)  


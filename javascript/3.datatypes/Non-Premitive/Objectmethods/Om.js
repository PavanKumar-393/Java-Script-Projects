let emp = {
    eName:"Sudheer",
    eid:212,
    ePlace:"Mysore"
}

Object.seal(emp)
// Object.freeze(emp)
emp.eName = "Sudheer"
emp.epin = 560111

let a = Object.isFrozen(emp)
console.log(a);

let b = Object.isSealed(emp)
console.log(b);


console.log(emp);
console.log(Object.keys(emp));
console.log(Object.values(emp));
console.log(Object.entries(emp));
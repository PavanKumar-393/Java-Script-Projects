let a= document.getElementById('p1')
a.style.background = "black"
a.style.color = "white"
console.log(a)

let b = document.getElementsByClassName('ddo')
for (let i=0; i<b.length; i++){
    b[i].style.background =" black"
    b[i].style.color= "white"
}

console.log(b) 

let c = document.getElementsByTagName('span')
for (let i=0; i<c.length; i++) {
    c[i].style.color = "orange"
}

console.log(c)  


let elements = document.querySelectorAll('.ddo');

elements.forEach(function(item) {
  item.style.fontSize = "30px";
})


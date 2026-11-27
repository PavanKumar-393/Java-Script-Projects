let a= document.getElementById("dark")
a.addEventListener('click', ()=> {
    document.body.style.backgroundColor ="black"
    document.body.style.color ="orange"
})



let b = document.getElementById("light")
b.addEventListener('click',()=>{
    document.body.style.backgroundColor="white"
    document.body.style.color="black"
})


let c= document.getElementById("ip")
c.addEventListener("keyup", ()=> {
    document.body.style.backgroundColor = "skyblue"
}) 

let d= document.getElementById("ip")
d.addEventListener("keydown", ()=> {
    document.body.style.backgroundColor= "red"
}) 
sessionStorage.setItem("Name","pavan") 
sessionStorage.setItem('role','developer')

sessionStorage.setItem('age', 22) 

sessionStorage.removeItem('age')


let name = sessionStorage.getItem('Name')
let role = sessionStorage.getItem('role')

document.writeln(`my name is ${name} and i am a ${role}`)






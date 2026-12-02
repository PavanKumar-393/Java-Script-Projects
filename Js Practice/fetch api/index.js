
// fetch('https://fakestoreapi.com/products/2')
//   .then(response => response.json())
//   .then(data => console.log(data.title)
//     .catch((error) => console.log(err)); 

  
// fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => console.log(data))



async function fetchapi() {
  try{
    let response= await fetch('https://fakestoreapi.com/products')
    let data= await response.json() 
    console.log(data) 
  } catch (error) {
    console.log(error)
  }
} 

fetchapi() 










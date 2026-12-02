function preparefood(){
    let isfoodready= true;
    return new Promise ((resolve,reject )=>{
        setTimeout(() => {
            if (isfoodready) {
                resolve('foos is ready')
            } else{
                reject('food is not prepared')
            }
        }, 3000);
    }) 

}

function eatfood(){
    let isfoodeaten= true;
    return new Promise((resolve, reject)=> {
        setTimeout(() => {
            if (isfoodeaten){
                resolve('eaten food')
            } else {
                reject('food is not ate')
            }
        }, 2000);
    })
}


function gotoschool(){
    let school= true;
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if (school){
                resolve('went to school')
            } else{
                reject('no school today')
            }
        }, 1500);
    })
} 

async function asyncawit() {
    try{
        const food = await preparefood();
        console.log(food)

        const eat = await eatfood();
        console.log(eat)

        const schol= await gotoschool();
        console.log(schol)
    }   catch (error) {
        console.log(error)
    }
}

asyncawit();


const qrtext= document.getElementById('qrtext')
const  qr= document.getElementById('qr')
const img= document.getElementById('img') 



function qrgenerator(){
    
    if (qrtext.value.trim()===""){
        alert("Enter  valid text or url")
    } else {
        img.src =  'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + qrtext.value; 
    }
}




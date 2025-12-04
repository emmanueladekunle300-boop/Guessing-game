const userInput=document.getElementById("input")
const startbtn=document.getElementById("startbtn")
const resetbtn=document.getElementById("resetbtn")
let randomNum=Math.floor(Math.random()*50)+1
let attempt=0

startbtn.onclick=function(){
    guess()
}


function guess(){


    if(userInput.value==45){
        alert(`Correct`)
    }
    else if(userInput.value == 40){
        attempt++
        alert(`You are close Attempts: ${attempt}`)
    }
     else if(userInput.value < randomNum){
        attempt++
        alert(`Too Low  Attempts: ${attempt}`)
    }
    else if(userInput.value > randomNum){
        attempt++
        alert(`Too Big  Attempts: ${attempt}`)
    }
    
}

resetbtn.onclick=function(){
    userInput.value=""
    attempt==0
}
rev=()=>{
    //console.log("button clicked")
    let text = document.getElementById("title");
    text.innerText = "Great!"
}

function roll(){
    let dice = document.getElementById("dice");
    let random = Math.floor(Math.random()*6)+1;
    let audio = document.getElementById("diceaudio");
    audio.play();
    dice.classList.add("spin")
    setTimeout(()=>{
        dice.classList.remove('spin');
        dice.innerText = random;
    }, 2000)
    
}
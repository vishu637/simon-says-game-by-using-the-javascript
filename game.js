let gameseq = [];
let userseq = [];

let btns = ["red","green","yellow","purpel"]


let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("the game is started ");
        started = true;
        levelup();
    }
});

//level updation
function levelup(){
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`
    // random button flash — pick among all available buttons
    let randomIdx = Math.floor(Math.random() * btns.length);
    let randcolor = btns[randomIdx];
    let randbtns = document.querySelector(`.${randcolor}`);
    //to push randcolor to the sequence
    gameseq.push(randcolor);
    console.log(gameseq);
    // console.log(randbtns);
    // console.log(randcolor);
    // console.log(randomIdx);
    gameflash(randbtns);
}
function userflash(btn){
btn.classList.add("userflash");
setTimeout(function(){
    btn.classList.remove("userflash");
},100);
}
//function of an button flash by system
function gameflash(btn){
btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");
},100);
}
//function to check the sequence is matching or not 
function checkAns(){
    // console.log(`current level `,level);
    let idx = userseq.length-1;
    if(userseq[idx] === gameseq[idx] ){
       if(userseq.length === gameseq.length){
        setTimeout(levelup,1000);
       }
    }else{
        h2.innerHTML = `Game over! your score was <b>${level}</b> <br> please enter the another key`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
         document.querySelector("body").style.backgroundColor = "white";
        },150);
         GameReSet();
    }
   

}

//function for to check button is pressed 
function btnpress(){
    console.log(this);
    let btn = this;
    userflash(btn);
    //to add the sequence of userpress to an user sequence
    let usercolor = btn.getAttribute("id");
    console.log(usercolor);
    userseq.push(usercolor);
    checkAns();

}
//to acces all the buttons
let allbtns = document.querySelectorAll(".btn")
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
//game reset function
function GameReSet(){
    started = false;
     gameseq = [];
    userseq = [];
    level = 0;  
}
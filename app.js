let gameSeq=[];
let userSeq=[];

let btns=["pink","blue","orange","red"];
let started=false;
let level=0;
let highscore=0;

let h3=document.querySelector('h3');

document.addEventListener("keypress",function(e){
    if (started===false){
        console.log("game started");
        started=true;
        levelUp();
    };
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random() * 4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    // console.log(randBtn);
    // console.log(randColor);
    // console.log(randIdx);
    btnFlash(randBtn);
}

function checkAns(idx){
    if (userSeq[idx]===gameSeq[idx]){
        if (userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
            }
    }else{
        if (level-1>highscore){
            highscore=level-1;}
        h3.innerHTML=`Game Over! <br> HighScore:${highscore}<br>Your score was <b>${level-1}</b><br> Press Any Key to Restart.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white"},150);
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
}
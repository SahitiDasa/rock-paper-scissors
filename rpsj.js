let userScore=0;
let botScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const botScorePara=document.querySelector("#bot-score");
const resetBtn=document.querySelector(".reset");
const genBotChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};
const drawGame=(userChoice)=>{
    msg.innerText=`🤝Draw match! Both choose ${userChoice}`
    msg.style.backgroundColor="white";
};
const showWinner=(userWin, userChoice, botChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`🎉You Win! Your ${userChoice} beats ${botChoice}`;
        msg.style.backgroundColor="#BBF2D5";
    }else{
        botScore++;
        botScorePara.innerText=botScore;
        msg.innerText=`😞You lose! ${botChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="#FFADAD";
    }
}
const playGame=(userChoice)=>{
    const botChoice=genBotChoice();
    if(userChoice===botChoice){
        drawGame(userChoice);
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=botChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            userWin=botChoice==="scissors"?false:true;
        }else{
            userWin=botChoice==="rock"?false:true;
        }
        showWinner(userWin, userChoice, botChoice);
    }
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
});
const resetGame = () => {
    userScore = 0;
    botScore = 0;
    userScorePara.innerText = userScore;
    botScorePara.innerText = botScore;
    msg.innerText = "Play your move";
    msg.style.backgroundColor="white";
};
resetBtn.addEventListener("click", resetGame);
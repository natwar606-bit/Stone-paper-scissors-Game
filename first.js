let choice1 =document.getElementById("choice1")
let choice2 =document.getElementById("choice2")
let choice3 =document.getElementById("choice3")
let you_score = document.querySelector(".you_score")
let com_score = document.querySelector(".com_score")
let a=0;
let b=0;
you_score.innerText=a;
com_score.innerText=b;

let resultshow = document.querySelector(".x")
let massagebox = document.querySelector(".massage")

let option = ["stone", "paper", "scissors"]
let userchoice;
let comchoice;
const userchoicefun1= choice1.addEventListener("click",function(){
 userchoice="stone"
 
 rendomnum()
})
const userchoicefun2= choice2.addEventListener("click",function(){
 userchoice="paper"
 rendomnum()
})
const userchoicefun= choice3.addEventListener("click",function(){
  userchoice="scissors"
 rendomnum()
})
 function rendomnum(){
 let comnum = Math.floor(Math.random()*3)
 comchoicefun(comnum)
}
 function comchoicefun(num){
 comchoice=option[num];
 comparison()
}
function comparison(){

if(userchoice==comchoice){
    resultshow.innerText="Game draw"
     resultshow.style.backgroundColor = "black";
     resultshow.style.color ="white"
}
else
     if(userchoice=="stone" && comchoice=="scissors" || userchoice=="scissors" && comchoice=="paper" || userchoice=="paper" && comchoice == "stone"){
     resultshow.innerText = "you win"
     resultshow.style.backgroundColor = "green";
     you_score.innerText=++a;

}
else{
    resultshow.innerText = "computer win"
    com_score.innerText=++b;
     resultshow.style.backgroundColor = "red";
}
}
let reset=document.querySelector(".button")
reset.addEventListener("click",function(){
     resultshow.style.backgroundColor = "red";
         com_score.innerText=0;
             you_score.innerText=0;
                  resultshow.innerText = "play a game"




})
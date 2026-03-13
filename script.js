var canvas = document.getElementById("gameCanvas");
var ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var ballX = 300;
var ballY = 200;

var ballSpeedX = 3;
var ballSpeedY = 3;

var paddleX = 400;
var paddleWidth = 120;
var paddleHeight = 12;

var gameTimer;
var difficulty = 0;

function chooseLevel(speed,id){

difficulty = speed;

document.getElementById("easy").classList.remove("selected");
document.getElementById("medium").classList.remove("selected");
document.getElementById("hard").classList.remove("selected");

document.getElementById(id).classList.add("selected");

}

function startLoading(){

if(difficulty == 0){
alert("Please select a difficulty first");
return;
}

document.getElementById("homeScreen").style.display="none";
document.getElementById("loadingScreen").style.display="block";

var bar = document.getElementById("loadBar");
var progress = 0;

var loadTimer = setInterval(function(){

progress++;

bar.style.width = progress + "%";

if(progress >= 100){

clearInterval(loadTimer);

document.getElementById("loadingScreen").style.display="none";

startGame();

}

},30);

}


function startGame(){

canvas.style.display="block";
document.getElementById("controls").style.display="block";

ballSpeedX = difficulty;
ballSpeedY = difficulty;

gameTimer = setInterval(drawGame,20);

}

function drawGame(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.beginPath();
ctx.arc(ballX,ballY,10,0,Math.PI*2);
ctx.fillStyle="white";
ctx.fill();
ctx.closePath();

ctx.fillStyle="#1232d4";
ctx.fillRect(paddleX,canvas.height-40,paddleWidth,paddleHeight);

ballX = ballX + ballSpeedX;
ballY = ballY + ballSpeedY;

if(ballX < 10 || ballX > canvas.width-10){
ballSpeedX = -ballSpeedX;
}

if(ballY < 10){
ballSpeedY = -ballSpeedY;
}

if(ballY > canvas.height-50 && ballX > paddleX && ballX < paddleX + paddleWidth){
ballSpeedY = -ballSpeedY;
}

if(ballY > canvas.height){

clearInterval(gameTimer);

canvas.style.display="none";
document.getElementById("controls").style.display="none";

document.getElementById("gameOverScreen").style.display="block";

}

}


document.addEventListener("keydown", movePaddle);

function movePaddle(e){

if(e.key == "ArrowRight"){
paddleX = paddleX - 40;   
}

if(e.key == "ArrowLeft"){
paddleX = paddleX + 40;   
}

if(paddleX < 0){
paddleX = 0;
}

if(paddleX + paddleWidth > canvas.width){
paddleX = canvas.width - paddleWidth;
}

}


function restartGame(){
location.reload();
}

function restartSlow(){
difficulty = 2;
location.reload();
}
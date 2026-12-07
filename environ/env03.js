function turnBlack(buttonId) {
  if (buttonId=== "mia" || buttonId== "anthony" || buttonId === "gio"){
    $("#" + buttonId).toggleClass("dark");
  }
}
function feedSeagulls(food){
  if (food === "sandwich"){
    const sandwich = document.createElement("img")
    sandwich.src = "sandwich.webp";
    sandwich.className = "sandwich";
    document.body.appendChild(sandwich);
    document.querySelectorAll(".seagull").forEach(function (bird, i){
      const b = bird.getBoundingClientRect();
      const moveX = window.innerWidth / 2 - (b.left + b.width / 2);
      const moveY = window.innerHeight / 2 - (b.top + b.height / 2);
    bird.feedX = (bird.feedX || 0) + moveX + i * 60;
    bird.feedY = (bird.feedY || 0) + moveY;
    bird.style.translate = bird.feedX + "px " + bird.feedY + "px";
    });
    setTimeout(function() {
  sandwich.remove();
  new Audio("seagullchirp.mp3").play();
}, 2000);
  }
}

$(function(){
$("#mia").on("click", function (){
  turnBlack("mia");
});
$("#anthony").on("click", function (){
  turnBlack("anthony")
});
$("#gio").on("click", function (){
  turnBlack("gio")
});
});
$(".seagull").on("click", function(){
const squawk = new Audio("seagullchirp.mp3");
squawk.play();
});
$(".seal").on("click", function(){
const bark = new Audio("sealbark.mp3");
bark.play();
});
$("#feed").on("click", function (){
feedSeagulls("sandwich");
});
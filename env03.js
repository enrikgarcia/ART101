function turnBlack(buttonId) {
  if (buttonId=== "mia" || buttonId== "anthony" || buttonId === "gio"){
    $("#" + buttonId).toggleClass("dark");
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
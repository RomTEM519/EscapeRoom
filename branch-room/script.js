
var clickSound = new Audio("./sound/click.wav");

clickSound.preload = "auto";

document.addEventListener("click", function () {
  clickSound.pause();
  clickSound.currentTime = 0;

  clickSound.play().catch(function (error) {
    console.log("Click audio error:", error);
  });
}, true);
function goLeft() {
  window.location.href = window.SmartPassTimer.withTime(
    "https://tri1606.github.com/escape-room-3/"
  );
}

function goRight() {
  window.location.href = window.SmartPassTimer.withTime(
    "https://romtem519.github.io/EscapeRoom/room-3-right/"
  );
}

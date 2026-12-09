// =========================
// AUDIO
// =========================

var clickSound = new Audio("./sound/click.wav");
var noFoodSound = new Audio("./sound/no-food2.m4a");
var reverseSound = new Audio("./sound/reverse-line.wav");

// Preload audio
clickSound.preload = "auto";
noFoodSound.preload = "auto";
reverseSound.preload = "auto";

// Play audio from the beginning
function playSound(sound) {
  sound.currentTime = 0;

  sound.play().catch(function (error) {
    console.log("Audio playback error:", error);
  });
}

// Stop and reset audio
function stopSound(sound) {
  sound.pause();
  sound.currentTime = 0;
}

// Global click sound
document.addEventListener("click", function () {
  playSound(clickSound);
}, true);

// =========================
// ERIC CLICK COUNTER
// =========================

var ericClicks = 0;
var canClickEric = false;

// Show scary modal
function showModal() {
  var modal = document.getElementById("myModal");
  var eric = document.querySelector(".eric-modal-img");

  // Only allow clicking after solving the chip puzzle
  eric.style.pointerEvents = canClickEric ? "auto" : "none";
  eric.style.cursor = canClickEric ? "crosshair" : "default";

  modal.style.display = "flex";

  // Only play dialogue during the first Eric modal
  if (!canClickEric) {
    playSound(noFoodSound);
  }
}

// Hide scary modal
function hideModal() {
  var modal = document.getElementById("myModal");
  modal.style.display = "none";

  // Stop Eric dialogue
  stopSound(noFoodSound);

  revealImages();
}

// =========================
// BANNER MODAL
// =========================

// Show banner modal
function showModal2() {
  var modal = document.getElementById("myModal2");
  modal.style.display = "flex";
}

// Hide banner modal and unlock trash
function hideModal2() {
  var modal = document.getElementById("myModal2");
  modal.style.display = "none";

  unlockImage("trashImage");
}

// =========================
// TRASH MODAL
// =========================

// Show trash modal
function showModal3() {
  var modal = document.getElementById("myModal3");
  modal.style.display = "flex";
}

// Hide trash modal and unlock chip
function hideModal3() {
  var modal = document.getElementById("myModal3");
  modal.style.display = "none";

  unlockImage("chipImage");
}

// =========================
// CHIP MODAL
// =========================

// Show chip modal
function showModal4() {
  var modal = document.getElementById("myModal4");
  modal.style.display = "flex";

  // Play reversed dialogue
  playSound(reverseSound);
}

// Hide chip modal
function hideModal4() {
  var modal = document.getElementById("myModal4");
  modal.style.display = "none";

  // Stop reversed dialogue
  stopSound(reverseSound);
}

// Check chip answer
function checkChip() {
  var answer = document.getElementById("chipInput").value.trim().toLowerCase();

  var message = document.getElementById("chipMessage");

  if (answer === "cire") {
    // Allow Eric to be clicked
    canClickEric = true;

    message.innerHTML = "Correct! You solved it!";
    message.style.color = "green";

    // Reset Eric's size and click counter
    ericClicks = 0;

    var eric = document.querySelector(".eric-modal-img");

    eric.style.transform = "scale(1)";
    eric.style.removeProperty("--eric-scale");
    eric.style.display = "block";
    eric.classList.remove("punched");

    // Close chip modal and open scary modal
    hideModal4();
    showModal();
  } else {
    // Display incorrect answer message
    message.innerHTML = "Wrong answer. Try again!";
    message.style.color = "red";
  }
}

// =========================
// ERIC PUNCHING
// =========================

// Click Eric directly to shrink him
function clickEricImage() {
  // Prevent punching Eric before solving the chip puzzle
  if (!canClickEric) return;

  var eric = document.querySelector(".eric-modal-img");

  // Add one to the click counter
  ericClicks++;

  // Calculate Eric's new size
  var newSize = Math.max(0, 1 - ericClicks * 0.2);

  // Apply shrinking effect
  eric.style.transform = "scale(" + newSize + ")";

  // Restart punching animation
  eric.classList.remove("punched");

  void eric.offsetWidth;

  eric.classList.add("punched");

  // Check if Eric has been clicked five times
  if (ericClicks >= 5) {
    // Make Eric disappear
    eric.style.display = "none";

    // Redirect to the next page
    SmartPassMusic.navigate(window.SmartPassTimer.withTime("https://desmondsparks-cmd.github.io/escapeRoom/")) // put desmonds link
  }
}

// =========================
// REVEAL IMAGES
// =========================

function revealImages() {
  var banner = document.getElementById("bannerImage");
  var trash = document.getElementById("trashImage");
  var chip = document.getElementById("chipImage");

  // Make all images visible
  banner.classList.remove("hidden");
  trash.classList.remove("hidden");
  chip.classList.remove("hidden");

  // Keep trash and chip locked
  trash.classList.add("locked");
  chip.classList.add("locked");

  // Unlock banner
  banner.classList.remove("locked");
  banner.classList.add("unlocked");
}

// =========================
// UNLOCK IMAGES
// =========================

function unlockImage(imageId) {
  var image = document.getElementById(imageId);

  // Remove locked styling
  image.classList.remove("locked");

  // Add unlocked styling
  image.classList.add("unlocked");
}

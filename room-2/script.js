
// ==========================================
// AUDIO SETUP
// ==========================================

const clickSound = new Audio("./sound/click.wav");

const noFoodSound = document.getElementById("noFoodVoice");
const lightsOutSound = document.getElementById("lightsOutVoice");

// Preload audio
clickSound.preload = "auto";

// ==========================================
// AUDIO DIAGNOSTICS
// ==========================================

function monitorAudio(audio, name) {
  audio.addEventListener("error", function () {
    console.error(name + " AUDIO FAILED:", {
      src: audio.currentSrc,
      code: audio.error?.code,
      message: audio.error?.message
    });
  });

  audio.addEventListener("canplay", function () {
    console.log(name + " audio is ready!");
  });
}

monitorAudio(noFoodSound, "NO FOOD");
monitorAudio(lightsOutSound, "LIGHTS OUT");

// ==========================================
// AUDIO PLAYBACK
// ==========================================

function playVoiceLine(audio) {
  audio.pause();
  audio.currentTime = 0;

  audio.play().catch(function (error) {
    console.error("VOICE AUDIO ERROR:", error);
  });
}

// Global click sound
document.addEventListener("click", function () {
  clickSound.pause();
  clickSound.currentTime = 0;

  clickSound.play().catch(function (error) {
    console.error("CLICK AUDIO ERROR:", error);
  });
});

// ==========================================
// MODALS
// ==========================================

function showModal1() {
  document.getElementById("myModal").style.display = "flex";
}

function hideModal1() {
  document.getElementById("myModal").style.display = "none";
}

function showModal2() {
  document.getElementById("myModal2").style.display = "flex";

  playVoiceLine(noFoodSound);
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

// ==========================================
// FOOD LETTER REVEAL
// ==========================================

function wordReveal(img) {
  if (!document.body.classList.contains("flashlight-on")) return;
  if (!img.classList.contains("in-light")) return;

  let letter = img.id;

  img.src = `images/letters/${letter}-letter.png`;

  img.classList.add("revealed");
  img.classList.remove("clickable");
  img.classList.remove("food-locked");
  img.classList.remove("in-light");

  img.onclick = null;

  let revealedLetters = document.querySelectorAll(".revealed").length;

  if (revealedLetters === 8) {
    let trash = document.getElementById("trash");

    trash.classList.remove("locked");
    trash.classList.add("unlocked");

    document.body.classList.remove("flashlight-on");

    document.querySelectorAll(".in-light").forEach(function (food) {
      food.classList.remove("in-light");
    });

    console.log("All food found! Lights are back on!");
  }
}

// ==========================================
// PASSWORD CHECK
// ==========================================

function checkWord() {
  let word = document.getElementById("wordInput").value;

  if (word.toLowerCase() === "computer") {
    document.getElementById("wordMessage").innerHTML = "Correct!";

    setTimeout(function () {
      window.location.href = window.SmartPassTimer.withTime(
        "https://romtem519.github.io/EscapeRoom/branch-room/"
      );
    }, 1000);

  } else {
    document.getElementById("wordMessage").innerHTML =
      "Incorrect! Try again.";
  }
}

// ==========================================
// FLASHLIGHT / HINT
// ==========================================

function showHint() {
  hideModal2();

  document.body.classList.add("flashlight-on");

  playVoiceLine(lightsOutSound);

  document.getElementById("hintModal").style.display = "flex";
}

function hideHint() {
  document.getElementById("hintModal").style.display = "none";
}

// ==========================================
// FLASHLIGHT MOUSE MOVEMENT
// ==========================================

document.addEventListener("mousemove", function (e) {
  if (!document.body.classList.contains("flashlight-on")) return;

  const flashlight = document.getElementById("flashlight");

  flashlight.style.setProperty("--x", e.clientX + "px");
  flashlight.style.setProperty("--y", e.clientY + "px");

  const foods = document.querySelectorAll(".food-locked");

  foods.forEach(function (food) {
    const rect = food.getBoundingClientRect();

    const closestX = Math.max(
      rect.left,
      Math.min(e.clientX, rect.right)
    );

    const closestY = Math.max(
      rect.top,
      Math.min(e.clientY, rect.bottom)
    );

    const distance = Math.sqrt(
      Math.pow(e.clientX - closestX, 2) +
      Math.pow(e.clientY - closestY, 2)
    );

    if (distance <= 75) {
      food.classList.add("in-light");
    } else {
      food.classList.remove("in-light");
    }
  });
});

// ==========================================
// FLASHLIGHT TOUCH MOVEMENT
// ==========================================

document.addEventListener("touchmove", function (e) {
  if (!document.body.classList.contains("flashlight-on")) return;
  if (e.touches.length === 0) return;

  const touch = e.touches[0];

  const flashlight = document.getElementById("flashlight");

  flashlight.style.setProperty("--x", touch.clientX + "px");
  flashlight.style.setProperty("--y", touch.clientY + "px");

  const foods = document.querySelectorAll(".food-locked");

  foods.forEach(function (food) {
    const rect = food.getBoundingClientRect();

    const closestX = Math.max(
      rect.left,
      Math.min(touch.clientX, rect.right)
    );

    const closestY = Math.max(
      rect.top,
      Math.min(touch.clientY, rect.bottom)
    );

    const distance = Math.sqrt(
      Math.pow(touch.clientX - closestX, 2) +
      Math.pow(touch.clientY - closestY, 2)
    );

    if (distance <= 75) {
      food.classList.add("in-light");
    } else {
      food.classList.remove("in-light");
    }
  });
});

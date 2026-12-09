function showModal1() {
  document.getElementById("myModal").style.display = "flex";
}

function hideModal1() {
  document.getElementById("myModal").style.display = "none";
}

function showModal2() {
  document.getElementById("myModal2").style.display = "flex";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

function wordReveal(img) {
  // Prevent revealing food before obtaining flashlight
  if (!document.body.classList.contains("flashlight-on")) {
    return;
  }

  // Prevent clicking food outside the flashlight
  if (!img.classList.contains("in-light")) {
    return;
  }

  let letter = img.id;

  img.src = `images/letters/${letter}-letter.png`;

  img.classList.add("revealed");
  img.classList.remove("clickable");
  img.classList.remove("food-locked");
  img.classList.remove("in-light");

  img.onclick = null;

  // Count how many letters have been revealed
  let revealedLetters = document.querySelectorAll(".revealed").length;

  // Unlock trash and turn lights back on
  if (revealedLetters === 8) {
    let trash = document.getElementById("trash");

    trash.classList.remove("locked");
    trash.classList.add("unlocked");

    // Remove flashlight darkness
    document.body.classList.remove("flashlight-on");

    // Remove temporary food lighting
    document.querySelectorAll(".in-light").forEach(function (food) {
      food.classList.remove("in-light");
    });

    console.log("All food found! Lights are back on!");
  }
}

function checkWord() {
  let word = document.getElementById("wordInput").value;

  if (word.toLowerCase() === "computer") {
    document.getElementById("wordMessage").innerHTML = "Correct!";

    setTimeout(function () {
      window.location.href = window.SmartPassTimer.withTime(
        "https://4t5szl.csb.app/"
      );
    }, 1000);
  } else {
    document.getElementById("wordMessage").innerHTML = "Incorrect! Try again.";
  }
}

// =================================
// HINT MODAL AND FLASHLIGHT
// =================================

function showHint() {
  // Close scary modal
  hideModal2();

  // Activate flashlight
  document.body.classList.add("flashlight-on");

  // Show hint modal
  document.getElementById("hintModal").style.display = "flex";
}

function hideHint() {
  document.getElementById("hintModal").style.display = "none";
}

// =================================
// FLASHLIGHT MOUSE MOVEMENT
// =================================

document.addEventListener("mousemove", function (e) {
  if (!document.body.classList.contains("flashlight-on")) {
    return;
  }

  const flashlight = document.getElementById("flashlight");

  // Move flashlight beam
  flashlight.style.setProperty("--x", e.clientX + "px");
  flashlight.style.setProperty("--y", e.clientY + "px");

  // Check food inside flashlight beam
  const foods = document.querySelectorAll(".food-locked");

  foods.forEach(function (food) {
    const rect = food.getBoundingClientRect();

    const closestX = Math.max(rect.left, Math.min(e.clientX, rect.right));
    const closestY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));

    const distance = Math.sqrt(
      Math.pow(e.clientX - closestX, 2) + Math.pow(e.clientY - closestY, 2)
    );

    // Smaller 75px flashlight detection radius
    if (distance <= 75) {
      food.classList.add("in-light");
    } else {
      food.classList.remove("in-light");
    }
  });
});

// =================================
// FLASHLIGHT SUPPORT FOR TOUCHSCREENS
// =================================

document.addEventListener("touchmove", function (e) {
  if (!document.body.classList.contains("flashlight-on")) {
    return;
  }

  if (e.touches.length === 0) {
    return;
  }

  const touch = e.touches[0];

  const flashlight = document.getElementById("flashlight");

  flashlight.style.setProperty("--x", touch.clientX + "px");
  flashlight.style.setProperty("--y", touch.clientY + "px");

  const foods = document.querySelectorAll(".food-locked");

  foods.forEach(function (food) {
    const rect = food.getBoundingClientRect();

    const closestX = Math.max(rect.left, Math.min(touch.clientX, rect.right));
    const closestY = Math.max(rect.top, Math.min(touch.clientY, rect.bottom));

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
const clickSound = new Audio("sound/click.wav");

document.addEventListener("click", function () {
  clickSound.currentTime = 0;
  clickSound.play().catch(function (error) {
    console.log("Click sound could not play:", error);
  });
});

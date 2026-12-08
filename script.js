function closeModal() {
  console.log("CLICK");
  document.getElementById("levelModal").style.display = "none";

  paperRead = true;

  document
    .getElementsByClassName("paper-container")[0]
    .classList.add("paper-read");

  document
    .getElementsByClassName("weapon-container")[0]
    .classList.add("gun-ready");

  document.getElementById("gameMessage").innerHTML =
    "THE NET GUN IS YOUR ONLY CHANCE!";

  document.getElementById("dino").style.display = "flex";
}

function showModal() {
  document.getElementById("levelModal").style.display = "flex";

  playBackgroundMusic();
}

function playBackgroundMusic() {
  let music = document.getElementById("backgroundMusic");

  if (gunSelected == false) {
    music.play().catch(function () {
      console.log("Click the paper to start the music.");
    });
  }
}

window.addEventListener("load", function () {
  playBackgroundMusic();
});

let paperRead = false;
let gunSelected = false;
let dinoHealth = 100;

let dinoPosition = 16;
let dinoDirection = 1;

let timeLeft = 6;
let countdown;
let movement;

function grabWeapon() {
  if (paperRead == false) {
    document.getElementById("gameMessage").innerHTML = "READ THE NOTE FIRST!";
    return;
  }

  if (gunSelected == false) {
    gunSelected = true;

    document.getElementById("backgroundMusic").pause();
    document.getElementById("backgroundMusic").currentTime = 0;

    document.getElementsByClassName("weapon-container")[0].style.display =
      "none";

    document.getElementById("gameMessage").innerHTML = "NET GUN SELECTED!";

    let dino = document.getElementsByClassName("dinosaur-container")[0];

    dino.style.width = "330px";
    dino.style.height = "330px";

    dino.classList.add("dino-angry");

    movement = setInterval(function () {
      moveDino();
    }, 15);

    countdown = setInterval(function () {
      timeLeft = timeLeft - 1;

      document.getElementById("gameMessage").innerHTML =
        "TIME LEFT: " + timeLeft;

      if (timeLeft == 0) {
        clearInterval(countdown);
        clearInterval(movement);

        if (dinoHealth > 0) {
          jumpscare();
        }
      }
    }, 1000);
  }
}

function moveDino() {
  if (gunSelected == true && dinoHealth > 0) {
    dinoPosition = dinoPosition + 0.35 * dinoDirection;

    if (dinoPosition > 72) {
      dinoDirection = -1;
    }

    if (dinoPosition < 16) {
      dinoDirection = 1;
    }

    let dino = document.getElementsByClassName("dinosaur-container")[0];
    let image = document.getElementsByClassName("dinosaur")[0];

    dino.style.left = dinoPosition + "%";

    if (dinoDirection == -1) {
      image.style.transform = "scaleX(-1)";
    }

    if (dinoDirection == 1) {
      image.style.transform = "scaleX(1)";
    }
  }
}

function shootDino() {
  if (gunSelected == true && dinoHealth > 0 && timeLeft > 0) {
    dinoHealth = dinoHealth - 4;

    document.getElementById("health").innerHTML = dinoHealth;

    document.getElementById("gameMessage").innerHTML =
      "HIT! TIME LEFT: " + timeLeft;

    if (dinoHealth == 0) {
      clearInterval(countdown);
      clearInterval(movement);

      document.getElementsByClassName("dinosaur")[0].style.display = "none";

      document.getElementById("gameMessage").innerHTML =
        "CLICK ON THE BOAT TO ESCAPE!";

      document.getElementsByClassName("boat-click")[0].style.display = "block";
    }
  }
}

function jumpscare() {
  document.getElementById("jumpscare").style.display = "flex";

  document.getElementById("scream").play();
}

function escapeGame() {
  if (dinoHealth == 0) {
    document.getElementById("escapeScreen").style.display = "block";

    document.getElementById("endSong").play();
  }
}

function restartGame() {
  location.reload();
}

function nextEscapeRoomPage() {
  window.location.href = "https://rkj8ff.csb.app/";
}

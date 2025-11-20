const flipSound = new Audio("/src/sounds/snow.wav");
flipSound.volume = 0.35;
flipSound.preload = "auto";

const fogSound = new Audio("/src/sounds/fog-sounds.mp3");
fogSound.loop = true;
fogSound.volume = 0.7;

let fogStarted = false;
const cards = document.querySelectorAll(".flip-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    flipSound.currentTime = 0;
    flipSound.play().catch(() => {});

    if (!fogStarted) {
      fogStarted = true;
      fogSound.play().catch(() => {});
    }
  });
});

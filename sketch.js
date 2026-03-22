let song;
let amp;
let imgBox;

function preload() {
  song = loadSound("music.mp3");
}

function setup() {
  createCanvas(400, 200);
  amp = new p5.Amplitude();
  imgBox = document.querySelector("#imgBox");
  document.body.addEventListener('click', startAudio, { once: true });
}

function startAudio() {
  userStartAudio();
  song.loop();
}

function draw() {
  background(0);
  if (song.isPlaying()) {
    let level = amp.getLevel();
    amp.smooth(0.8);
    let size = map(level, 0, 0.3, 200, 500);
    imgBox.style.width = size + "px";
    background(level * 255, 50, 150);
  }
  fill(255);
  textAlign(CENTER);
  text("Click anywhere to play", width / 2, height / 2);
}
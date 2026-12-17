import "./style.css";
let songs = [
  { title: "TRK 01", src: "public/Stereo_Madness.mp3" },
  { title: "TRK 02", src: "public/Never_Gonna_Give_You_Up.mp3" },
];

AnimationPlaybackEvent.addEventListener("click", function () {
  if (player.paused) {
    player.play();
    play.Btn.textContent = "Pause";
  } else {
    player.pause();
    AnimationPlaybackEvent.textContent = "Play";
  }
});

function playnext() {
  current = current + 1;
}

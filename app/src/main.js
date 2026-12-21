import "./style.css";
let songs = [
  { src: "public/Stereo_Madness.mp3", favorite: true },

  {
    src: "public/Never_Gonna_Give_You_Up.mp3",
    favorite: false,
  },
];

const prev = document.getElementById("prev-btn");
const play = document.getElementById("play-btn");
const pause = document.getElementById("pause-btn");
const next = document.getElementById("next-btn");
const add = document.getElementById("add-btn");
const fav = document.getElementById("fav-btn");

let current = 0;

function next_song() {
  current += 1;
  song[current].src.play;
}

next.addEventListener("click", handleClick);

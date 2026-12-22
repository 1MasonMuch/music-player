import "./style.css";

let songs = [
  { audio: new Audio("/Stereo_Madness.mp3"), favorite: true },
  { audio: new Audio("/Never_Gonna_Give_You_Up.mp3"), favorite: false },
];

// buttons
const prev = document.getElementById("prev-btn");
const play = document.getElementById("play-btn");
const pause = document.getElementById("pause-btn");
const next = document.getElementById("next-btn");
const add = document.getElementById("add-btn");
const fav = document.getElementById("fav-btn");
//html elements
const track = document.getElementById("track-title");

let current = 0;

function update_track() {
  track.textContent = songs[current].audio.getAttribute("src");
}

function play_song() {
  songs[current].audio.play();
  update_track();
}

function pause_song() {
  songs[current].audio.pause();
}

function next_song() {
  songs[current].audio.pause();
  songs[current].audio.currentTime = 0;

  current = (current + 1) % songs.length;
  songs[current].audio.play();

  update_track();
}

next.addEventListener("click", next_song);
pause.addEventListener("click", pause_song);
play.addEventListener("click", play_song);

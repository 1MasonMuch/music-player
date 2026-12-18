import "./style.css";
let songs = [
  { title: 1, src: "public/Stereo_Madness.mp3", favorite: true },
  {
    title: 2,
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

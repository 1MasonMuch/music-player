# music-player

<audio id="player" controls></audio>
<button onclick="nextTrack()">Next Song</button>

<script>
  const playlist = [
    { title: "Track 1", src: "audio/song1.mp3" },
    { title: "Track 2", src: "audio/song2.mp3" },
    { title: "Track 3", src: "audio/song3.mp3" }
  ];

  let currentIndex = 0;
  const player = document.getElementById("player");

  function loadTrack(index) {
    player.src = playlist[index].src;
    player.play();
  }

  function nextTrack() {
    currentIndex = (currentIndex + 1) % playlist.length;
    loadTrack(currentIndex);
  }

  // Load the first track on page load
  player.src = playlist[0].src;
</script>

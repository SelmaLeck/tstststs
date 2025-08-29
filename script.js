const player = document.getElementById("ytplayer");
const nextBtn = document.getElementById("next");

// 20 Video-IDs in Array
const videos = [
  "dQw4w9WgXcQ", // Runde 1
  "kxopViU98Xo", // Runde 2
  "9bZkp7q19f0", // Runde 3
  "3JZ_D3ELwOQ", // Runde 4
  "60ItHLz5WEA", // Runde 5
  "RgKAFK5djSk", // Runde 6
  "hY7m5jjJ9mM", // Runde 7
  "C0DPdy98e4c", // Runde 8
  "FTQbiNvZqaY", // Runde 9
  "oHg5SJYRHA0", // Runde 10
  "YQHsXMglC9A", // Runde 11
  "tVj0ZTS4WF4", // Runde 12
  "kJQP7kiw5Fk", // Runde 13
  "2Vv-BfVoq4g", // Runde 14
  "fRh_vgS2dFE", // Runde 15
  "pRpeEdMmmQ0", // Runde 16
  "fJ9rUzIMcZQ", // Runde 17
  "eY52Zsg-KVI", // Runde 18
  "ktvTqknDobU", // Runde 19
  "VbfpW0pbvaU"  // Runde 20
];

let current = 0;

nextBtn.addEventListener("click", () => {
  current = (current + 1) % videos.length; // nach 20 wieder auf 0
  player.src = `https://www.youtube.com/embed/${videos[current]}`;
});

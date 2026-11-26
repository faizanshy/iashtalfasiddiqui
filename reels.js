
const reelVideos = [
  "1.mp4",
  "2.mp4",
  "3.mp4"
];

const grid = document.getElementById("reelGrid");

if (grid) {
  grid.innerHTML = "";

  reelVideos.forEach((src, index) => {
    const box = document.createElement("div");
    box.className = "reel-embed local-reel";

    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", `Iashtalfa Reel ${index + 1}`);

    box.appendChild(video);
    grid.appendChild(box);
  });
}

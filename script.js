const btn = document.getElementById("btn");
const text = document.getElementById("text");

const colors = [
  { bg: "#ff9a9e", txt: "Soft Pink Vibes" },
  { bg: "#a18cd1", txt: "Lavender Calm" },
  { bg: "#f6d365", txt: "Sunny Glow" },
  { bg: "#84fab0", txt: "Fresh Mint" },
  { bg: "#fcb69f", txt: "Peachy Mood" },
  { bg: "#1E90FF", txt: "Deep Blue Energy" },
  { bg: "#FFD700", txt: "Golden Highlight" },
  { bg: "#98FF98", txt: "Mint Green Freshness" },
  { bg: "#FF4500", txt: "Fiery Orange" },
  { bg: "#6A5ACD", txt: "Royal Purple" },
  { bg: "#00CED1", txt: "Turquoise Breeze" },
  { bg: "#FF69B4", txt: "Hot Pink Pop" },
  { bg: "#2E8B57", txt: "Forest Green Calm" },
  { bg: "#DC143C", txt: "Crimson Bold" },
  { bg: "#40E0D0", txt: "Tropical Aqua" }
];

let index = 0; // start from first color

btn.onclick = function () {
  document.body.style.background = colors[index].bg;
  text.textContent = colors[index].txt;
  text.style.color = "#fff"; // text visible on dark colors

  index++; 
  if (index >= colors.length) {
    index = 0; // reset to start after last color
  }
};

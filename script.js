document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  function updateColorBox(color) {
    colorBox.style.backgroundColor = color;
    colorBox.textContent = color;
    const hex = color.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    colorBox.style.color = brightness > 128 ? "black" : "white";
  }
  changeColorBtn.addEventListener("click", function () {
    const randomColor = getRandomColor();
    updateColorBox(randomColor);
  });

  updateColorBox(getRandomColor());
});

const SIDE_LENGTH = 32;
const TILE_BACKGROUND_COLOR = "#555555";

const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");
const resetBtn = document.querySelector("#reset-btn");
const modeBtn = document.querySelector("#color-mode");
const modeDisplay = document.querySelector("#display-mode");

const MODE_WHITE = "white";
const MODE_RANDOM = "random";
const MODE_DARKENING = "darkening";

const MODES = [
  MODE_WHITE,
  MODE_RANDOM,
  MODE_DARKENING,
];

let indexOfCurrentMode = 0;

container.addEventListener("mouseover", (event) => {
  fillTile(event.target);
})

resizeBtn.addEventListener("click", resizeBoard)

resetBtn.addEventListener("click", resetBackground);

modeBtn.addEventListener("click", () => {
  indexOfCurrentMode = (indexOfCurrentMode + 1) % MODES.length;
  modeDisplay.textContent = "Color: " + MODES[indexOfCurrentMode];
})

function fillTile(target) {
  let fillColor;

  switch (MODES[indexOfCurrentMode]) {
    case MODE_WHITE:
      fillColor = "rgb(255, 255, 255)"; // rgb format required for darkening (see computeDarkerColor)
      break;
    case MODE_RANDOM:
      fillColor = getRandomHexColor();
      break;
    case MODE_DARKENING:
      let newRGB = computeDarkerColor(target.style.backgroundColor);
      target.style.backgroundColor = newRGB;
      break;
  }
  if (target === container) return; // don't draw outside of the tiles
  target.style.backgroundColor = fillColor;
}

function resizeBoard() {
  let size = promptUserForSize();
  if (typeof size !== "number") return;

  createDrawingBoard(size, size);
}

function createDrawingBoard(nrRows=SIDE_LENGTH, nrCols=SIDE_LENGTH) {
  container.replaceChildren();  // clear out any previous display
  for (let col = 0; col < nrCols; col++) {
    let colDiv = document.createElement("div");
    colDiv.classList.add("column");

    for (let row = 0; row < nrRows; row++) {
      let rowDiv = document.createElement("div"); 
      rowDiv.classList.add("row");
      colDiv.appendChild(rowDiv);
    }

    container.appendChild(colDiv);
  }

  resetBackground();
}

function promptUserForSize() {
  let newSize = +prompt("Enter new size (whole integer 0 < x <= 100)");

  if (isNaN(newSize)) {
    alert("Not a valid number!");
    return null;
  } else if (newSize <= 0 || newSize > 100) {
    alert(`The new size has to be greater than 0 and at most 100, got: ${newSize}`);
    return null;
  }
  return newSize;
}

function resetBackground() {
  container
    .querySelectorAll(".row")
    .forEach((row) => {
      row.style.backgroundColor = TILE_BACKGROUND_COLOR;
    })
}

function getRandomHexColor() {
  return "#" + Math.floor((0xffffff * Math.random()))
    .toString(16)
    .padStart(6, "0");
}

function computeDarkerColor(color) {
  let rgbValues = color
    .slice(4, -1)
    .split(", ");

  rgbValues = rgbValues
    .map(Number)
    .map((value) => Math.max(0, value - 25))
    .join(", ");

  return "rgb(" + rgbValues + ")";
}

createDrawingBoard();

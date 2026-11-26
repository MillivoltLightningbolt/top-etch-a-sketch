const NUMBER_ROWS = 32;
const NUMBER_COLUMNS = NUMBER_ROWS;

let FILL_COLOR = "white";
const BACKGROUND_COLOR = "#555555";

const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");
const resetBtn = document.querySelector("#reset-btn");
const modeBtn = document.querySelector("#color-mode");
const modeDisplay = document.querySelector("#display-mode");

const MODE_NORMAL = "white";
const MODE_COLOR = "random";

let MODE = MODE_NORMAL;

container.addEventListener("mouseover", (event) => {
  fillTile(event.target);
})

resizeBtn.addEventListener("click", resizeBoard)

resetBtn.addEventListener("click", resetBackground);

modeBtn.addEventListener("click", () => {
  MODE = (MODE === MODE_NORMAL) ? MODE_COLOR : MODE_NORMAL;
  modeDisplay.textContent = "Color: " + MODE;
})

function fillTile(target) {
  switch (MODE) {
    case MODE_NORMAL:
      FILL_COLOR = "white";
      break;
    case MODE_COLOR:
      FILL_COLOR = getRandomHexColor();
      break;
  }
  if (target === container) return; // don't draw outside of the tiles
  target.style.backgroundColor = FILL_COLOR;
}

function resizeBoard() {
  let size = promptUserForSize();
  if (typeof size !== "number") return;

  createDrawingBoard(size, size);
}

function createDrawingBoard(nrRows=NUMBER_ROWS, nrCols=NUMBER_COLUMNS) {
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
  } else if (newSize <= 0 || newSize > 100) {
    alert(`The new size has to be greater than 0 and at most 100, got: ${newSize}`);
  }
  return newSize;
}

function resetBackground() {
  container
    .querySelectorAll(".row")
    .forEach((row) => {
      row.style.backgroundColor = BACKGROUND_COLOR;
    })
}

function getRandomHexColor() {
  return "#" + Math.floor((0xffffff * Math.random()))
    .toString(16)
    .padStart(6, "0");
}

createDrawingBoard();

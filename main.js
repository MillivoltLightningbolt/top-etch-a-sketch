const NUMBER_ROWS = 32;
const NUMBER_COLUMNS = NUMBER_ROWS;

const FILL_COLOR = "white";
const BACKGROUND_COLOR = "#555555";

const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");
const resetBtn = document.querySelector("#reset-btn");

container.addEventListener("mouseover", (event) => {
  fillTile(event.target);
})

resizeBtn.addEventListener("click", resizeBoard)

resetBtn.addEventListener("click", resetBackground);


function fillTile(target) {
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

createDrawingBoard();

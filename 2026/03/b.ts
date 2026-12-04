const input = await Deno.readTextFile("./input.txt");
const lines = input.split("\n").map((l) => l.trim());

enum Characters {
  Tree = "#",
  Ground = ".",
}

type Coordinate = { row: number; col: number };

const grid = lines.map((l) => l.split(""));
const numColumns = grid.length;
const numRows = grid[0].length;

let counter = 0;

for (let row = 0; row < numRows; row++) {
  for (let col = 0; col < numColumns; col++) {
    if (grid[row][col] !== Characters.Tree) continue;

    for (let rowOffset = 0; rowOffset < numRows; rowOffset++) {
      const maxOffset = Math.min(numColumns - col, numRows - row);
      for (let offset = 1; offset < maxOffset; offset++) {
        if (grid[rowOffset][col + offset] !== Characters.Tree) continue;

        const dy = rowOffset - row;
        if (dy < 0) continue;

        const bottomLeft: Coordinate = { row: row + offset, col: col - dy };
        const bottomRight: Coordinate = {
          row: row + offset + dy,
          col: col + offset - dy,
        };

        if (
          [
            bottomLeft.col,
            bottomLeft.row,
            bottomRight.col,
            bottomRight.row,
          ].some((n) => n < 0 || n >= numColumns)
        ) {
          continue;
        }

        // drawSquare(
        //   { row, col },
        //   { row: rowOffset, col: col + offset },
        //   bottomLeft,
        //   bottomRight,
        // );
        // console.log();

        if (
          grid[row][col] == grid[bottomLeft.row][bottomLeft.col] &&
          grid[row][col] == grid[bottomRight.row][bottomRight.col]
        ) {
          counter++;
        }
      }
    }
  }
}

console.log(counter);

// ==== Helpers ====
function drawSquare(
  topLeft: Coordinate,
  topRight: Coordinate,
  bottomLeft: Coordinate,
  bottomRight: Coordinate,
) {
  for (let row = 0; row < numRows; row++) {
    let line = "";

    for (let col = 0; col < numColumns; col++) {
      if (row == topLeft.row && col == topLeft.col) line += "╔";
      else if (row == topRight.row && col == topRight.col) line += "╗";
      else if (row == bottomLeft.row && col == bottomLeft.col) line += "╚";
      else if (row == bottomRight.row && col == bottomRight.col) line += "╝";
      else line += grid[row][col];
    }

    console.log(line);
  }
}

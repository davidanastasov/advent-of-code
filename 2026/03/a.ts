const input = await Deno.readTextFile("./input.txt");
const lines = input.split("\n").map((l) => l.trim());

enum Characters {
  Tree = "#",
  Ground = ".",
}

const grid = lines.map((l) => l.split(""));
const numColumns = grid.length;
const numRows = grid[0].length;

let counter = 0;

for (let row = 0; row < numRows; row++) {
  for (let col = 0; col < numColumns; col++) {
    if (grid[row][col] !== Characters.Tree) continue;

    const maxOffset = Math.min(numColumns - col, numRows - row);
    for (let offset = 1; offset < maxOffset; offset++) {
      if (
        grid[row][col] == grid[row + offset][col] &&
        grid[row][col] == grid[row][col + offset] &&
        grid[row][col] == grid[row + offset][col + offset]
      ) {
        counter++;
      }
    }
  }
}

console.log(counter);

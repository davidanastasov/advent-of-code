const input = await Deno.readTextFile("./input.txt");

const barcodes = [
  input
    .split("\n")
    .map((l) => l.trim())
    .join(""),
];

let instructions = 0;

for (const barcode of barcodes) {
  let hasRepeatingSubstring = false;

  for (let k = 1; k < barcode.length; k++) {
    const pattern = new Array(k).fill("");
    let isValid = true;

    for (let i = 0; i < barcode.length; i++) {
      if (barcode[i] === "?") continue;

      if (pattern[i % k] === "") {
        pattern[i % k] = barcode[i];
      } else if (pattern[i % k] !== barcode[i]) {
        isValid = false;
        break;
      }
    }

    if (isValid) {
      instructions += k;
      hasRepeatingSubstring = true;
      break;
    }
  }

  if (!hasRepeatingSubstring) {
    instructions += barcode.length;
  }
}

console.log(instructions);

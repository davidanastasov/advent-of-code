const input = await Deno.readTextFile("./input.txt");
const lines = input.split("\n").map((l) => l.trim());

const ids = lines.map(Number);

const countsById = ids.reduce<{ [key: number]: number }>((acc, curr) => {
  acc[curr] ??= 0;
  acc[curr] += 1;
  return acc;
}, {});

const sorted = Object.entries(countsById).sort((a, b) => b[1] - a[1]);
const top3 = sorted.slice(0, 3).map(([id]) => Number(id));

const result = top3.reduce((acc, curr) => (acc *= curr), 1);

console.log(result);

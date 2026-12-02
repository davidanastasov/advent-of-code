const input = await Deno.readTextFile("./input.txt");

type Instruction = "r" | "o" | "y" | "g" | "b" | "v";
const instructions = input.trim().split("") as Instruction[];

const distanceMatrix = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
};

let instructionCounts = instructions.reduce(
  (acc, curr) => {
    acc[curr] ??= 0;
    acc[curr] += 1;
    return acc;
  },
  {} as Partial<Record<Instruction, number>>,
);

let currentInstruction: Instruction = "r";
let totalDistance = 0;

while (Object.entries(instructionCounts).length > 0) {
  instructionCounts = Object.fromEntries(
    Object.entries(instructionCounts).filter(([_color, count]) => count > 0),
  ) as Record<Instruction, number>;

  const distances = distanceMatrix[currentInstruction];

  let max: { instruction: Instruction; distance: number } | null = null;
  for (const instruction of Object.keys(instructionCounts) as Instruction[]) {
    const distance = distances[instruction];

    if (max === null || distance > max.distance) {
      max = { instruction, distance };
    }
  }

  if (!max) break;

  currentInstruction = max.instruction as Instruction;
  totalDistance += max.distance;

  const key = currentInstruction;
  instructionCounts[key] ??= 0;
  instructionCounts[key]--;
}

console.log(totalDistance);

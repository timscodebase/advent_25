import fs from "fs/promises";

function isInvalidId(value: number): boolean {
  const valueString = value.toString();
  return /^(\d+)\1+$/.test(valueString);
  // const left = valueString.slice(0, valueString.length / 2);
  // const right = valueString.slice(valueString.length / 2);

  // return left === right;
}

function partOne(ranges: string[]) {
  const invalidIds: number[] = [];

  ranges.forEach((range) => {
    const [start, end] = range.split("-").map(Number);

    for (let i = start!; i <= end!; i++) {
      if (isInvalidId(i)) {
        invalidIds.push(i);
      }
    }
  });
  console.log(invalidIds.reduce((s, v) => s + v));
}

function partTwo() {}

const lines = await fs.readFile("./input.txt", "utf-8");
// const lines = await fs.readFile("./sample-input.txt", "utf-8");

partOne(lines.split(","));

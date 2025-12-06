import fs from "fs/promises";

const START = 50;
const TOTAL = 100;

function partOne(rotations: string[]) {
  let password = 0;
  let current = START;

  rotations.forEach((rotation) => {
    const dir = rotation[0];
    let value = Number(rotation.slice(1));

    if (dir === "L") {
      value *= -1;
    }

    let change = current + value;

    if (change < 0) {
      change = TOTAL + change;
    }

    current = change % TOTAL;

    while (current === 0) {
      password += 1;
    }
  });

  console.log("Password: ", password);
}

function modulus(value: number, divisor: number) {
  return value - divisor * Math.floor(value / divisor);
}

function partTwo(rotations: string[]) {
  let password = 0;
  let current = START;

  rotations.forEach((rotation) => {
    const dir = rotation[0];
    let value = Number(rotation.slice(1));

    if (dir === "L") {
      value *= -1;
      const divisions = Math.floor(value / (TOTAL * -1));
      password += divisions;
      const mod = modulus(value, TOTAL * -1);

      if (current !== 0 && current + mod <= 0) {
        password += 1;
      }
    } else {
      const divisions = Math.floor(value / TOTAL);
      password += divisions;
      const mod = modulus(value, TOTAL);

      if (current + mod >= 100) {
        password += 1;
      }
    }

    current = modulus(current + value, TOTAL);
  });

  console.log("Password: ", password);
}

const lines = await fs.readFile("./input.txt", "utf-8");

partTwo(lines.split("\n"));

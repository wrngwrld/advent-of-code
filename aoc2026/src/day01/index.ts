import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const lines = input.split("\n");

  const counts: Record<string, number> = {};

  lines.forEach((line) => {
    counts[line] = (counts[line] || 0) + 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    Number(sorted[0][0]) *
    Number(sorted[1][0]) *
    Number(sorted[2][0])
  ).toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const lines = input.split("\n");

  const counts: Record<string, number> = {};

  lines.forEach((line) => {
    counts[line] = (counts[line] || 0) + 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    Number(sorted[sorted.length - 1][0]) *
    Number(sorted[sorted.length - 2][0]) *
    Number(sorted[sorted.length - 3][0])
  ).toString();
};

run({
  part1: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});

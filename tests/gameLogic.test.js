import assert from "node:assert/strict";
import { evaluateGuess, getKeyStatuses, STATUS } from "../src/utils/gameLogic.js";

const { CORRECT: G, PRESENT: Y, ABSENT: X } = STATUS;
let passed = 0;

function test(name, fn) {
  fn();
  passed++;
  console.log(`  ok  ${name}`);
}

test("exact match is all green", () => {
  assert.deepEqual(evaluateGuess("CRANE", "CRANE"), [G, G, G, G, G]);
});

test("no shared letters is all gray", () => {
  assert.deepEqual(evaluateGuess("BLOCK", "SUGAR"), [X, X, X, X, X]);
});

test("misplaced letters are yellow", () => {
  assert.deepEqual(evaluateGuess("EARTH", "HEART"), [Y, Y, Y, Y, Y]);
});

test("duplicate in guess, single in solution: only one colored", () => {
  // LEMON has one L (index 0). ALLOY has L at 1 and 2 -> first is yellow, second gray.
  // The O at index 3 is in the right slot -> green.
  assert.deepEqual(evaluateGuess("ALLOY", "LEMON"), [X, Y, X, G, X]);
});

test("green takes priority over yellow for duplicates", () => {
  // solution ROBOT (O at 1 and 3). guess FLOOR: O at 2 (not match), O at 3 (match).
  assert.deepEqual(evaluateGuess("FLOOR", "ROBOT"), [X, X, Y, G, Y]);
});

test("keyboard never downgrades green to yellow", () => {
  // CRANE vs CRATE => C,R,A green. Then ARISE vs CRATE => A present, R present...
  const keys = getKeyStatuses(["CRANE", "ARISE"], "CRATE");
  assert.equal(keys.C, G);
  assert.equal(keys.R, G); // stays green even though ARISE has R in a different slot
  assert.equal(keys.A, G);
  assert.equal(keys.N, X);
  assert.equal(keys.E, G);
});

console.log(`\n${passed} tests passed`);

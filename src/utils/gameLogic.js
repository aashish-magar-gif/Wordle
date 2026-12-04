import { SOLUTIONS } from "../words.js";

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const STATUS = {
  CORRECT: "correct",
  PRESENT: "present",
  ABSENT: "absent",
};

/** Pick a random 5-letter solution (uppercase). */
export function getRandomWord() {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)].toUpperCase();
}

/**
 * Evaluate a guess against the solution using the classic two-pass rules,
 * which handle duplicate letters correctly:
 *   Pass 1: mark exact matches green and "use up" those solution letters.
 *   Pass 2: for remaining letters, mark yellow only while unused copies remain.
 * Returns an array of 5 statuses.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill(STATUS.ABSENT);
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = STATUS.CORRECT;
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === STATUS.CORRECT) continue;
    if (remaining[guess[i]] > 0) {
      result[i] = STATUS.PRESENT;
      remaining[guess[i]] -= 1;
    }
  }

  return result;
}

const PRIORITY = { [STATUS.ABSENT]: 1, [STATUS.PRESENT]: 2, [STATUS.CORRECT]: 3 };

/**
 * Build a { LETTER: status } map for the on-screen keyboard.
 * A key never downgrades (green stays green even if later seen as yellow).
 */
export function getKeyStatuses(pastGuesses, solution) {
  const keys = {};
  for (const guess of pastGuesses) {
    const evaluation = evaluateGuess(guess, solution);
    guess.split("").forEach((letter, i) => {
      const current = keys[letter];
      if (!current || PRIORITY[evaluation[i]] > PRIORITY[current]) {
        keys[letter] = evaluation[i];
      }
    });
  }
  return keys;
}

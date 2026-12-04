import React from "react";
import Row from "./Row.jsx";
import { MAX_GUESSES, evaluateGuess } from "../utils/gameLogic.js";

/**
 * The 6x5 grid. Row i is:
 *   - a submitted guess (evaluated) if i < pastGuesses.length
 *   - the active typing row if i === pastGuesses.length and the game is running
 *   - blank otherwise
 */
export default function GameBoard({
  pastGuesses,
  currentGuess,
  solutionWord,
  gameStatus,
  shakeActiveRow,
}) {
  const rows = Array.from({ length: MAX_GUESSES }, (_, i) => {
    if (i < pastGuesses.length) {
      const word = pastGuesses[i];
      return (
        <Row key={i} guess={word} evaluation={evaluateGuess(word, solutionWord)} />
      );
    }
    if (i === pastGuesses.length && gameStatus === "IN_PROGRESS") {
      return <Row key={i} guess={currentGuess} shake={shakeActiveRow} />;
    }
    return <Row key={i} />;
  });

  return <div className="board">{rows}</div>;
}

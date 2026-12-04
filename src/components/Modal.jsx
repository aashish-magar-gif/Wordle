import React from "react";

/** Game-over dialog. Shows a win message, or reveals the solution on a loss. */
export default function Modal({ gameStatus, solutionWord, guessCount, onPlayAgain }) {
  if (gameStatus === "IN_PROGRESS") return null;
  const won = gameStatus === "WON";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? "🎉 You won!" : "Game over"}</h2>
        {won ? (
          <p>
            You found <strong>{solutionWord}</strong> in {guessCount}{" "}
            {guessCount === 1 ? "guess" : "guesses"}.
          </p>
        ) : (
          <p>
            You ran out of guesses. The word was <strong>{solutionWord}</strong>.
          </p>
        )}
        <button type="button" className="play-again" onClick={onPlayAgain}>
          Play again
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import Modal from "./components/Modal.jsx";
import {
  WORD_LENGTH,
  MAX_GUESSES,
  getRandomWord,
  getKeyStatuses,
} from "./utils/gameLogic.js";

export default function App() {
  //Centralized game state
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS"); // 'IN_PROGRESS' | 'WON' | 'LOST'

  //Small UI state
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);
  const messageTimer = useRef(null);

  const isPlaying = gameStatus === "IN_PROGRESS";

  // 
  const keyStatuses = useMemo(
    () => getKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const showMessage = useCallback((text) => {
    setMessage(text);
    setShake(true);
    clearTimeout(messageTimer.current);
    messageTimer.current = setTimeout(() => {
      setMessage("");
      setShake(false);
    }, 1200);
  }, []);

  // Clear any pending timer on unmount.
  useEffect(() => () => clearTimeout(messageTimer.current), []);

  /**
   * Single entry point for BOTH physical and virtual keyboards.
   * `key` is "A".."Z", "ENTER" or "BACKSPACE".
   */
  const handleKey = useCallback(
    (key) => {
      if (!isPlaying) return; // input halted after win/loss

      if (key === "BACKSPACE") {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (key === "ENTER") {
        if (currentGuess.length < WORD_LENGTH) {
          showMessage("Not enough letters");
          return;
        }
        const nextPast = [...pastGuesses, currentGuess];
        setPastGuesses(nextPast);
        setCurrentGuess("");

        if (currentGuess === solutionWord) {
          setGameStatus("WON");
        } else if (nextPast.length >= MAX_GUESSES) {
          setGameStatus("LOST");
        }
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [isPlaying, currentGuess, pastGuesses, solutionWord, showMessage]
  );

  // Physical keyboard listener. Re-subscribes only when handleKey changes,
  // and always cleans up, so there are no duplicate listeners or render loops.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") {
        e.preventDefault();
        handleKey("ENTER");
      } else if (e.key === "Backspace") {
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  const resetGame = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
    setShake(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p className="subtitle">Guess the 5-letter word in 6 tries</p>
      </header>

      <div className="toast-slot">
        {message && <div className="toast">{message}</div>}
      </div>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
        shakeActiveRow={shake}
      />

      <Keyboard keyStatuses={keyStatuses} onKey={handleKey} disabled={!isPlaying} />

      <Modal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        guessCount={pastGuesses.length}
        onPlayAgain={resetGame}
      />
    </div>
  );
}

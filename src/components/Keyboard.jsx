import React from "react";

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

/**
 * On-screen keyboard. Each letter key receives the same status class
 * (correct / present / absent) as the tiles, so players can track letters.
 */
export default function Keyboard({ keyStatuses, onKey, disabled }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="keyboard-row" key={r}>
          {row.map((key) => {
            const status = keyStatuses[key];
            const wide = key === "ENTER" || key === "BACKSPACE";
            const classes = ["key"];
            if (wide) classes.push("wide");
            if (status) classes.push(status);
            return (
              <button
                key={key}
                type="button"
                className={classes.join(" ")}
                disabled={disabled}
                onClick={(e) => {
                  e.currentTarget.blur(); // stops physical Enter re-clicking this button
                  onKey(key);
                }}
                aria-label={key === "BACKSPACE" ? "Backspace" : key}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

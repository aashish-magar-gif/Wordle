import React from "react";

/**
 * A single letter tile.
 * `status` is one of: "correct" | "present" | "absent" | undefined.
 * The status is turned into a CSS class, which drives the green/yellow/gray colors.
 */
export default function Tile({ letter = "", status, index = 0 }) {
  const classes = ["tile"];
  if (letter && !status) classes.push("filled");
  if (status) classes.push("revealed", status);

  return (
    <div
      className={classes.join(" ")}
      style={status ? { animationDelay: `${index * 0.15}s` } : undefined}
      role="img"
      aria-label={letter ? `${letter} ${status || "tentative"}` : "empty"}
    >
      {letter}
    </div>
  );
}

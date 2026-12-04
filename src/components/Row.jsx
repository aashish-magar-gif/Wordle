import React from "react";
import Tile from "./Tile.jsx";
import { WORD_LENGTH } from "../utils/gameLogic.js";

/**
 * One row of 5 tiles.
 * - Submitted rows get an `evaluation` array (statuses).
 * - The active row shows the in-progress `guess` with no statuses.
 * - Empty rows render blank tiles.
 */
export default function Row({ guess = "", evaluation, shake = false }) {
  const tiles = Array.from({ length: WORD_LENGTH }, (_, i) => (
    <Tile
      key={i}
      index={i}
      letter={guess[i] || ""}
      status={evaluation ? evaluation[i] : undefined}
    />
  ));

  return <div className={`row${shake ? " shake" : ""}`}>{tiles}</div>;
}

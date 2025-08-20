import React from "react";

function ScoreBoard({ current, total, score }) {
  return (
    <div className="scoreboard">
      <p>
        Question {current}/{total}
      </p>
      <p>Score: {score}</p>
    </div>
  );
}

export default ScoreBoard;

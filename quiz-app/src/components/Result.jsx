import React from "react";

function Result({ score, total }) {
  return (
    <div className="result">
      <h2>Quiz Finished 🎉</h2>
      <p>
        You scored {score} out of {total}
      </p>
    </div>
  );
}

export default Result;

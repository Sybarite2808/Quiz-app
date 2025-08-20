import React from "react";

function NextButton({ onNext, disabled }) {
  return (
    <button className="next-btn" onClick={onNext} disabled={disabled}>
      Next
    </button>
  );
}

export default NextButton;

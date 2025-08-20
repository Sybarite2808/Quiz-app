import React from "react";

function Option({ text, selected, onSelect }) {
  return (
    <button
      className={`option ${selected === text ? "selected" : ""}`}
      onClick={() => onSelect(text)}
    >
      {text}
    </button>
  );
}

export default Option;

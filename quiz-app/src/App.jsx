import React, { useState } from "react";
import Question from "./components/Question.jsx";
import Option from "./components/option.jsx";
import NextButton from "./components/NextButton.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";
import Result from "./components/Result.jsx";
import "./App.css";

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook", "Microsoft", "Twitter"],
    answer: "Facebook",
  },
];

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="app">
      <h1>Quiz App</h1>
      {!finished ? (
        <>
          <Question text={questions[current].question} />
          <div className="options">
            {questions[current].options.map((opt, idx) => (
              <Option
                key={idx}
                text={opt}
                selected={selected}
                onSelect={handleSelect}
              />
            ))}
          </div>
          <NextButton onNext={handleNext} disabled={!selected} />
          <ScoreBoard current={current + 1} total={questions.length} score={score} />
        </>
      ) : (
        <Result score={score} total={questions.length} />
      )}
    </div>
  );
}

export default App;

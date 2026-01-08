import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/quiz")
      .then((res) => setQuestions(res.data));
  }, []);

  const handleAnswer = (option) => {
    if (option === questions[current].correctAnswer) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  }

  if (!questions.length) return <p>Loading...</p>;

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">🎯 Quiz Game Show</h1>
      {showResult ? (
        <>
          <h2 className="score">
            Your Score: {score} / {questions.length}
          </h2>
          <button className="restart-btn" onClick={restartQuiz}>Play Again</button>
        </>
      ) : (
        <div>
          <h3 className="question">{questions[current].question}</h3>
          <div className="options">
            {questions[current].options.map((option, i) => (
              <button key={i} onClick={() => handleAnswer(option)} className="option-btn">
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

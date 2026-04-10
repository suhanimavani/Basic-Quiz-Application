import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../quiz.css";

export default function QuizForm() {
  const { subject } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [error, setError] = useState("");

  // FETCH QUESTIONS
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/quiz/${subject}`
      );
      const data = res.data.slice(0, 5);
      setQuestions(data);
      setAnswers(new Array(data.length).fill(""));
    };
    fetchData();
  }, [subject]);

  // HANDLE SUBMIT
  const handleSubmit = () => {
    if (answers.includes("")) {
      setError("Please attempt all questions before submitting");
      return;
    }

    let score = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });

    navigate("/result", { state: { score, total: questions.length } });
  };

  // PROGRESS %
  const progress =
    questions.length > 0
      ? (answers.filter((a) => a !== "").length / questions.length) * 100
      : 0;

  return (
    <>
      <div className="header-bar"></div>

      <div className="quiz-container">
        {/* SUBJECT */}
        <h2 className="quiz-title">{subject} Quiz</h2>

        {/* PROGRESS */}
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* ERROR MESSAGE */}
        {error && <p className="error-text">{error}</p>}

        {/* QUESTIONS */}
        {questions.map((q, i) => (
          <div className="question-box" key={i}>
            <h4>{i + 1}. {q.question}</h4>

            {q.options.map((opt, index) => (
              <label key={index} className="option">
                <input
                  type="radio"
                  name={`q${i}`}
                  value={opt}
                  onChange={() => {
                    let newAns = [...answers];
                    newAns[i] = opt;
                    setAnswers(newAns);
                    setError(""); // remove error when user selects
                  }}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

        <button onClick={handleSubmit}>Submit Quiz</button>
      </div>
    </>
  );
}
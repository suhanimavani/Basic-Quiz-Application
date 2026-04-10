import { useLocation } from "react-router-dom";
import "../form.css";

export default function Result() {
  const location = useLocation();

  const score = location.state?.score || 0;
  const total = location.state?.total || 5;

  // FEEDBACK LOGIC
  const getFeedback = () => {
    if (score === 0) return "Poor 😔";
    if (score === 1) return "Needs Practice 📚";
    if (score === 2) return "Work More 🛠️";
    if (score === 3) return "Good 🙂";
    if (score === 4) return "Great Job 🎉";
    if (score === 5) return "Perfect 💯";
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="form-container" style={{ textAlign: "center" }}>
        <h2 className="form-title">Your Result</h2>

        <h1>{score} / {total}</h1>

        <h3>{getFeedback()}</h3>
      </div>
    </>
  );
}
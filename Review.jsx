import { useState } from "react";
import "../review.css";

export default function Review() {
  const [review, setReview] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!review.trim()) {
      setError("Review is mandatory");
      return;
    }

    setError("");
    setSubmitted(true);
    setReview("");
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="review-container">
        <h2 className="title">Feedback / Review</h2>

        <div className="box">
          <label>Your Review</label>

          <textarea
            placeholder="Write your review here..."
            value={review}
            onChange={(e) => {
              setReview(e.target.value);
              setError("");
            }}
          ></textarea>

          {/* Validation */}
          {error && <p className="error">{error}</p>}
        </div>

        <button onClick={handleSubmit}>Submit</button>

        {/* Success message */}
        {submitted && (
          <p className="success">Thank you for your feedback 😊</p>
        )}
      </div>
    </>
  );
}
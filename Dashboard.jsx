import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");

  const subjects = [
    { name: "Data Structure", value: "DataStructure" },
    { name: "Object Oriented Programming", value: "OOP" },
    { name: "Database Management System", value: "DBMS" },
    { name: "Probability & Statistics", value: "Probability" },
    { name: "Web Technology", value: "WebTech" }
  ];

  const handleSubmit = () => {
    if (!selected) {
      alert("Please select the subject you want to appear");
      return;
    }
    navigate(`/quiz/${selected}`);
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="dashboard-container">
        <h2 className="title">Choose Your Subject</h2>

        <div className="subjects-row">
          {subjects.map((sub, i) => (
            <div
              key={i}
              className={`subject-card ${
                selected === sub.value ? "active" : ""
              }`}
              onClick={() => setSelected(sub.value)}
            >
              <p>{sub.name}</p>
            </div>
          ))}
        </div>

        <button onClick={handleSubmit}>Start Quiz</button>
      </div>
    </>
  );
}
import { useState, useEffect } from "react";
import axios from "axios";
import "../admin.css";

export default function Admin() {
  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState([]);

  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: ""
  });

  const [editId, setEditId] = useState(null); // ✅ for update

  const subjects = [
    "DataStructure",
    "OOP",
    "DBMS",
    "Probability",
    "WebTech"
  ];

  const fetchQuestions = async () => {
    if (!subject) return;
    const res = await axios.get(`http://localhost:5000/api/quiz/${subject}`);
    setQuestions(res.data);
  };

  useEffect(() => {
    fetchQuestions();
  }, [subject]);

  // ✅ ADD OR UPDATE
  const handleSubmit = async () => {
    if (!subject) return alert("Select Subject");

    try {
      if (editId) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/api/quiz/update/${editId}`,
          {
            subject,
            ...form
          }
        );
        alert("Question Updated");
        setEditId(null);
      } else {
        // ADD
        await axios.post("http://localhost:5000/api/quiz/add", {
          subject,
          ...form
        });
        alert("Question Added");
      }

      // RESET FORM
      setForm({
        question: "",
        options: ["", "", "", ""],
        answer: ""
      });

      fetchQuestions();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE
  const deleteQuestion = async (id) => {
    await axios.delete(`http://localhost:5000/api/quiz/delete/${id}`);
    fetchQuestions();
  };

  // ✅ EDIT FUNCTION
  const editQuestion = (q) => {
    setEditId(q._id);
    setSubject(q.subject);
    setForm({
      question: q.question,
      options: q.options,
      answer: q.answer
    });
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="admin-container">
        <h2 className="title">Admin Panel</h2>

        {/* SUBJECT BOX */}
        <div className="box">
          <label>Select Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* ADD / UPDATE MCQ BOX */}
        <div className="box">
          <h3>{editId ? "Update MCQ" : "Add MCQ"}</h3>

          <input
            placeholder="Enter Question"
            value={form.question}
            onChange={(e) =>
              setForm({ ...form, question: e.target.value })
            }
          />

          {form.options.map((opt, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => {
                let newOpts = [...form.options];
                newOpts[i] = e.target.value;
                setForm({ ...form, options: newOpts });
              }}
            />
          ))}

          <input
            placeholder="Correct Answer"
            value={form.answer}
            onChange={(e) =>
              setForm({ ...form, answer: e.target.value })
            }
          />

          <button onClick={handleSubmit}>
            {editId ? "Update MCQ" : "Add MCQ"}
          </button>
        </div>

        {/* VIEW MCQ BOX */}
        <div className="box">
          <h3>All Questions</h3>

          {questions.map((q) => (
            <div key={q._id} className="question-card">
              <p className="q-title">{q.question}</p>

              <div className="options">
                {q.options.map((opt, i) => (
                  <p key={i}>• {opt}</p>
                ))}
              </div>

              <p className="answer">Answer: {q.answer}</p>

              {/* ✅ EDIT BUTTON */}
              <button onClick={() => editQuestion(q)}>Edit</button>

              <button
                className="delete-btn"
                onClick={() => deleteQuestion(q._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
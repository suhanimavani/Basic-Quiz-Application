import { useState } from "react";
import "../form.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    enrollment: "",
    branch: "",
    class: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Please Enter Your Name";

    if (!/^\d{3}$/.test(form.enrollment))
      err.enrollment = "Enrollment No. must be exactly 3 digits";

    if (!form.branch) err.branch = "Please select branch";

    if (!form.class) err.class = "Please select class";

    if (!/^\d{10}$/.test(form.phone))
      err.phone = "Phone No. must be exactly 10 digits";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="form-container">
        <h2 className="form-title">Student Details</h2>

        {/* Name */}
        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* Enrollment */}
        <div className="input-group">
          <label>Enrollment No.</label>
          <input
            type="text"
            placeholder="Enter 3 digit enrollment"
            onChange={(e) => setForm({ ...form, enrollment: e.target.value })}
          />
          {errors.enrollment && <p className="error">{errors.enrollment}</p>}
        </div>

        {/* Branch */}
        <div className="input-group">
          <label>Branch</label>
          <select
            onChange={(e) => setForm({ ...form, branch: e.target.value })}
          >
            <option value="">Select Branch</option>
            <option>Computer Engineering</option>
            <option>Computer Science & Engineering</option>
            <option>Artificial Intelligence & Machine Learning</option>
          </select>
          {errors.branch && <p className="error">{errors.branch}</p>}
        </div>

        {/* Class */}
        <div className="input-group">
          <label>Class</label>
          <select
            onChange={(e) => setForm({ ...form, class: e.target.value })}
          >
            <option value="">Select Class</option>
            <option>CE-1</option>
            <option>CE-2</option>
            <option>CSE-1</option>
            <option>CSE-2</option>
            <option>AI&ML-1</option>
            <option>AI&ML-2</option>
          </select>
          {errors.class && <p className="error">{errors.class}</p>}
        </div>

        {/* Phone */}
        <div className="input-group">
          <label>Phone No.</label>
          <input
            type="text"
            placeholder="Enter 10 digit phone number"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <button onClick={handleSubmit}>Submit</button>
      </div>
    </>
  );
}
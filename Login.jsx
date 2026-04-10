import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../form.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    // validation
    if (!email.endsWith("@gmail.com")) {
      return alert("Enter valid Gmail");
    }

    if (!password) {
      return alert("Enter password");
    }

    // fixed admin credentials
    if (email === "admin@gmail.com" && password === "1234") {
      navigate("/admin");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <>
      <div className="header-bar"></div>

      <div className="form-container">
        <h2 className="form-title">Admin Login</h2>

        {/* Email */}
        <div className="input-group">
          <label>Email</label>
          <input
            type="text"
            placeholder="Enter Gmail"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={login}>Login</button>
      </div>
    </>
  );
}
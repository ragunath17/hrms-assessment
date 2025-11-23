import { useState } from "react";
import { registerUser } from "../../../api/authApi";
import "./index.css";

export default function Register() {
  const [formData, setFormData] = useState({
    orgName: "",
    adminName: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await registerUser(formData);
      alert("Registration successful. Please login.");
      window.location.href = "/login";
    } catch (err) {
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div className="auth-bg-container">
      <div className="auth-container">
        <h2>Create Organisation</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleRegister}>

          <input
            type="text"
            name="orgName"
            placeholder="Organisation Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="adminName"
            placeholder="Admin Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

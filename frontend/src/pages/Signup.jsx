


import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/signup", form);
      alert("Signup successful! Please log in.");
      navigate("/login");
    } catch (error) {
      alert("Signup failed: " + error.response?.data?.message || "Server error");
    }
  };

  // Navigate to login page
  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="auth-form">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Sign Up</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <button type="button" className="link-button" onClick={goToLogin}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Signup;

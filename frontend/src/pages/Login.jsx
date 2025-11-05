// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Auth.css";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // In real apps, verify via backend
//     if (email === "admin@example.com" && password === "admin123") {
//       localStorage.setItem("auth", "true");
//       navigate("/");
//        window.location.reload();
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className="auth-form">
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
//         <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
//         <button type="submit">Login</button>
//       </form>
//       <p style={{ marginTop: "15px" }}>
//   Don't have an account?{" "}
//   <button type="button" className="link-button" onClick={() => navigate("/signup")}>
//     Sign Up
//   </button>
// </p>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/auth/login", form);
      localStorage.setItem("auth", "true");
      localStorage.setItem("userEmail", form.email);
      alert("Login successful!");
      navigate("/");
      window.location.reload(); // optional
    } catch (error) {
      alert("Login failed: " + (error.response?.data?.message || "Server error"));
    }
  };

  const goToSignup = () => {
    navigate("/signup");
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="Email"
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
        <button type="submit">Login</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Don’t have an account?{" "}
        <button type="button" className="link-button" onClick={goToSignup}>
          Sign Up
        </button>
      </p>
    </div>
  );
}

export default Login;

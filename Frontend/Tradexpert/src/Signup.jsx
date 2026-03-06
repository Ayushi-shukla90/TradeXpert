import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

const SignUp = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    userName: "",
    email: "",
    passWord: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSignup() {
    if (!data.userName || !data.email || !data.passWord) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:4000/signup", data);
      alert("Account created successfully 🎉");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.msg || "Signup failed");
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Tradexpert</h1>
        <p className="auth-subtitle">Create your trading account</p>

        <input
          type="text"
          name="userName"
          placeholder="Username"
          className="auth-input"
          value={data.userName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="auth-input"
          value={data.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="passWord"
          placeholder="Password"
          className="auth-input"
          value={data.passWord}
          onChange={handleChange}
        />

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <div className="auth-footer">
          Already have an account?{" "}
          <Link to="/Dashboard" className="auth-link">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
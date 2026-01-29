import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css"; 

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = formData;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3002/api/v1/signup",
        { name, email, password },
        { withCredentials: true }
      );

      alert("Signup successful, please login");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        {/* optional logo */}
        {/* <img src="/logo.png" alt="Logo" className="signup-logo" /> */}

        <h2>Create your account</h2>
        <p className="signup-subtext">
          Invest in stocks, IPOs, mutual funds & more
        </p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="signup-btn">
            Signup
          </button>
        </form>

        <div className="signup-bottom-text">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;

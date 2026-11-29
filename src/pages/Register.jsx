
import { useState } from "react";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <section className="register-section">
      <div className="register-container">

        <div className="register-info">
          <h1>Join Pro Edu Today!</h1>
          <p>
            Start your learning journey with Pro Edu.
            Learn new skills and build your future.
          </p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <h2>Create Account</h2>
          <p>Register your account to get started.</p>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <button type="submit">Register Now</button>

          <p className="login-text">
            Already have an account? <a href="#login">Login</a>
          </p>
        </form>

      </div>
    </section>
  );
}

export default Register;

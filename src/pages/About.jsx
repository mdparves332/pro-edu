
import { FaGraduationCap, FaBullseye, FaEye, FaUsers } from "react-icons/fa";
import "./About.css";

function About() {
  return (
    <section className="about-page">

      <div className="about-hero">
        <h1>About Pro Edu</h1>
        <p>Learn Today, Lead Tomorrow</p>
      </div>

      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Students learning together"
          />
        </div>

        <div className="about-content">
          <h2>Welcome to Pro Edu</h2>
          <p>
            Pro Edu is an online learning platform designed to help
            students develop modern technology and professional skills.
            We provide quality courses in programming, web development,
            design, digital marketing and more.
          </p>
          <p>
            Our goal is to make learning simple, accessible and
            effective for everyone.
          </p>
        </div>
      </div>

      <div className="about-features">
        <div className="about-feature-card">
          <FaBullseye />
          <h3>Our Mission</h3>
          <p>
            To provide quality education and help students build
            practical skills for their careers.
          </p>
        </div>

        <div className="about-feature-card">
          <FaEye />
          <h3>Our Vision</h3>
          <p>
            To become a trusted online learning platform for students
            around the world.
          </p>
        </div>

        <div className="about-feature-card">
          <FaUsers />
          <h3>Our Community</h3>
          <p>
            To build a community where learners can share knowledge
            and grow together.
          </p>
        </div>
      </div>

      <div className="about-bottom">
        <FaGraduationCap />
        <h2>Start Your Learning Journey With Us</h2>
        <p>Build your skills and create a better future with Pro Edu.</p>
      </div>

    </section>
  );
}

export default About;

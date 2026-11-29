
import parvesImage from "../assets/parves.png";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Home.css";

const slides = [
  {
    title: "Get Started Digital Learning",
    description:
      "Learn programming, web development and modern technology skills with Pro Edu. Build your future with quality online education.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "Learn Programming Easily",
    description:
      "Improve your coding skills and explore new technologies with our professional learning platform.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    title: "Build Your Future With Technology",
    description:
      "Discover new skills, learn from experts and prepare yourself for the digital world.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
];

const courses = [
  {
    title: "Fundamental Of UI/UX Design",
    description: "Learn modern design techniques and user experience.",
    price: "$20",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    title: "Full Stack Web Development",
    description: "Learn frontend and backend web development.",
    price: "$25",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "Digital Marketing",
    description: "Explore digital marketing and online business.",
    price: "$18",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    title: "Python Programming",
    description: "Learn Python programming from beginner to advanced.",
    price: "$22",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
  },
  {
    title: "Java Programming",
    description: "Master Java and object-oriented programming.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    title: "Data Science",
    description: "Explore data analysis and data visualization.",
    price: "$30",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    title: "Cyber Security",
    description: "Learn network security and ethical hacking basics.",
    price: "$28",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
  },
  {
    title: "Computer Hardware",
    description: "Understand computer components and hardware systems.",
    price: "$19",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    title: "Graphic Design",
    description: "Develop creative skills with modern graphic design.",
    price: "$21",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766",
  },
  {
    title: "Mobile App Development",
    description: "Learn to build Android and modern mobile applications.",
    price: "$26",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
  },
];

const students = [
  {
    name: "MD PARVES",
    profession: "UI/UX Designer",
    image: parvesImage,
  },
  {
    name: "Jannatul Islam",
    profession: "Web Developer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  },
  {
    name: "Imran Hossain",
    profession: "Software Engineer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    name: "Sarah Ahmed",
    profession: "Digital Marketer",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
  },
];

function Home() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("${slides[current].image}?auto=format&fit=crop&w=1600&q=85")`,
        }}
      >
        <button className="slider-btn left" onClick={prevSlide}>
          <FaArrowLeft />
        </button>

        <div className="hero-content">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].description}</p>

          <button className="get-started">Get Started</button>

          <div className="slider-dots">
            {slides.map((slide, index) => (
              <button
                key={index}
                className={current === index ? "dot active-dot" : "dot"}
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <button className="slider-btn right" onClick={nextSlide}>
          <FaArrowRight />
        </button>
      </section>

      <section className="courses-section">
        <div className="section-heading">
          <h2>Discover Our Popular Courses</h2>
          <p>Explore our most popular courses and improve your skills.</p>
        </div>

        <div className="course-container">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <img src={course.image} alt={course.title} />
              <div className="course-info">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <h4>{course.price}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="success-section">
        <div className="section-heading">
          <h2>Meet Our Successful Students</h2>
          <p>
            Our students are building successful careers with their skills.
          </p>
        </div>

        <div className="success-container">
          {students.map((student, index) => (
            <div className="success-card" key={index}>
              <img src={student.image} alt={student.name} />

              <div className="success-info">
                <h3>{student.name}</h3>
                <p>{student.profession}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <div className="section-heading">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to some common questions about Pro Edu.</p>
        </div>

        <div className="faq-container">
          <details className="faq-item">
            <summary>What is Pro Edu?</summary>
            <p>
              Pro Edu is an online learning platform where students can
              learn programming, design and modern technology skills.
            </p>
          </details>

          <details className="faq-item">
            <summary>How can I enroll in a course?</summary>
            <p>
              You can visit our courses page, select your favorite
              course and complete the registration process.
            </p>
          </details>

          <details className="faq-item">
            <summary>Are the courses beginner friendly?</summary>
            <p>
              Yes, our courses are designed for beginners as well as
              experienced learners.
            </p>
          </details>

          <details className="faq-item">
            <summary>Will I get a certificate?</summary>
            <p>
              Yes, students can receive a certificate after successfully
              completing eligible courses.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

export default Home;

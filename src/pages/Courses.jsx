
import "./Courses.css";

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

function Courses() {
  return (
    <section className="all-courses">
      <div className="courses-title">
        <h1>Our Popular Courses</h1>
        <p>Choose your favorite course and start learning today.</p>
      </div>

      <div className="all-course-container">
        {courses.map((course, index) => (
          <div className="all-course-card" key={index}>
            <img src={course.image} alt={course.title} />

            <div className="all-course-info">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <h4>{course.price}</h4>
              <button>Enroll Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;

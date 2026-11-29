
import "./Success.css";
import parvesImage from "../assets/parves.png";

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

function Success() {
  return (
    <section className="success-page">
      <div className="success-heading">
        <h1>Meet Our Successful Students</h1>
        <p>
          Our students are building successful careers with their skills.
        </p>
      </div>

      <div className="success-page-container">
        {students.map((student, index) => (
          <div className="success-page-card" key={index}>
            <img src={student.image} alt={student.name} />

            <div className="success-page-info">
              <h3>{student.name}</h3>
              <p>{student.profession}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Success;

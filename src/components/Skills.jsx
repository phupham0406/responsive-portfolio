import { FaHtml5, FaCss3Alt, FaReact } from "react-icons/fa";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>

        <p>
          These are the core technologies and tools that I am currently using
          and continuously improving during my learning journey.
        </p>

        <div className="skill-list">
          <div className="skill-item">
            <FaHtml5 color="#E34F26" size={28} />
            <span>HTML5 – semantic structure & accessibility</span>
          </div>

          <div className="skill-item">
            <FaCss3Alt color="#1572B6" size={28} />
            <span>CSS3 – layout, responsive design, animations</span>
          </div>

          <div className="skill-item">
            <FaReact color="#61DAFB" size={28} />
            <span>React – component-based UI development</span>
          </div>
        </div>
      </div>
    </section>
  );
}

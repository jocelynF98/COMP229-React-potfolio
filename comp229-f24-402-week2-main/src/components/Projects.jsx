import project1 from "../assets/project1.png"; 
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

export default function Projects() {
  return (
    <section className="projects">
      <h1>My Projects</h1>
      <div className="projects-grid">
        
        <div className="project-card">
          <img src={project1} alt="Restaurant website" />
          <h2>restaurant Website</h2>
          <p>
             Designed and developed a responsive website for a local fast food restaurant. 
             my role included creating the layout, styling and ensuring mobile friendly navigation. 

          </p>
        </div>

        <div className="project-card">
          <img src={project2} alt="Course Evalution form" />
          <h2>Evaluation Form</h2>
          <p>
            Developed a web-based evaluation form for students to provide feedback on 
            courses and instructors. My role included designing the form layout.

          </p>
        </div>

        <div className="project-card">
          <img src={project3} alt="React Portfolio website" />
          <h2>React Portfolio (In progress)</h2>
          <p>
            Create my personal portfolio websiteusing react. 
          </p>
        </div>

      </div>
    </section>
  );
}

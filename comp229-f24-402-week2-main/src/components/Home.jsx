// This component represents the Home Page of my portfolio.
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h1>Welcome to My Portfolio</h1>
        <p className="mission">
          My mission is to grow as a developer by building creative, efficient, 
          and user friendly web applications.
        </p>
        <div className="home-buttons">
          <Link to="/about" className="btn">
            Learn More About Me
          </Link>
          <Link to="/projects" className="btn secondary">
            View My Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

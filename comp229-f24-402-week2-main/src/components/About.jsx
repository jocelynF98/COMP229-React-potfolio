// Import profile picture from assets
import profilePic from "../assets/jocelynf.jpg";

// Displays my name, photo, and a short bio

export default function About() {
  return (
    <section className="about">
      <h1>About Me</h1>
      <div className="about-content">
        <img src={profilePic} alt="Jocelyn Festini" className="profile-pic" />
        <div className="about-text">
          <h2>Jocelyn Festini</h2>
          <p>
            I am currently studying software engineering technician at centennial 
            college. I have a strong interest in programming, problem solving. I am building skills in software development 
            I am motivated to keep growing my knowledge and applying it to real world projects.
          </p>
        </div>
      </div>
    </section>
  );
}

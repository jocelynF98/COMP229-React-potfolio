// This component displays my educational background in a clean format.


export default function Education() {
  return (
    <section className="education">
      <h1>Education</h1>
      <div className="education-list">

        <div className="education-item">
          <h2>Centennial College</h2>
          <p className="degree">Software Engineering technician</p>
          <p className="date">2024 – Present</p>
        </div>

        <div className="education-item">
          <h2>Humber College</h2>
          <p className="degree">Interior Design</p>
          <p className="date">2020</p>
        </div>

        <div className="education-item">
          <h2>St. Thomas Aquinas</h2>
          <p className="degree">High School</p>
          <p className="date">2016</p>
        </div>

      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import logo from '../assets/logojf.png';

export default function Layout(){
    return (
        <header className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Jocelyn Festini Logo" className="logo" />
      </div>

            <h1>My Portfolio</h1>
            <nav>
                <Link to="/">Home</Link> | {" "}
                <Link to="/about">About</Link> | {" "}
                <Link to="/contact">Contact</Link> | {" "}
                <Link to="/education">Education</Link> | {" "}
                <Link to="/projects">Projects</Link> | {" "}
                <Link to="/services">Services</Link>
            </nav>  
        </header>
    )
}
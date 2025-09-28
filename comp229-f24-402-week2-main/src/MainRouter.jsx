import { Routes, Route  } from 'react-router-dom'
import Layout from './components/Layout';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Education from './components/Education';
import Contact from './components/Contact';
import Projects from './components/Projects';

const MainRouter = () => {
    return (
        <>
            <Layout />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/education" element={<Education />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/services" element={<Services />} />
            </Routes>
        </>
    )
}

export default MainRouter;
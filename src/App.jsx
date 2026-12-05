import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';

function App() {
  return (
    <>
      <Navbar />

      <Home />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />

      <footer className="text-center py-3 bg-dark text-white">
        © 2026 Mounika Tirumani. All Rights Reserved.
      </footer>
    </>
  );
}

export default App;
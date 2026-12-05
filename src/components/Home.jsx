
import {
  FaGithub,
  FaEnvelope,
  FaDownload
} from 'react-icons/fa';

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">

          {/* Introduction */}
          <div className="col-lg-7">

            <p className="text-primary fw-semibold">
              HELLO, I'M
            </p>

            <h1 className="display-3 fw-bold">
              Mounika Tirumani
            </h1>

            <h2 className="text-secondary mb-4">
              Software Developer
            </h2>

            <p className="lead text-secondary">
              B.Tech Computer Science graduate passionate about
              software development, Java, React and building
              useful web applications.
            </p>

            {/* Buttons */}
            <div className="d-flex gap-3 flex-wrap mt-4">

              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>

              <a href="#contact" className="btn btn-outline-primary">
                Contact Me
              </a>

            </div>

            {/* Social Links */}
            <div className="mt-4 d-flex gap-4">

              <a
                href="https://github.com/mounika-tirumani"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <FaGithub size={25} />
              </a>

              <a
                href="mailto:your-email@example.com"
                className="social-link"
              >
                <FaEnvelope size={25} />
              </a>

            </div>

            <a
  href="/Mounika_Tirumani_Resume.pdf"
  download="Mounika_Tirumani_Resume.pdf"
  className="btn btn-dark"
>
  <FaDownload className="me-2" />
  Download Resume
</a>

          </div>

        
          <div className="col-lg-5 text-center mt-5 mt-lg-0">

            <img
              src="/profile.jpeg"
              alt="Mounika Tirumani"
              className="profile-photo"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;

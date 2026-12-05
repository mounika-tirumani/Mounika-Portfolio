function Projects() {
  const projects = [
    {
      title: 'Food Ordering Application',
      description: 'A React-based food ordering application.',
      technology: 'React.js, JavaScript, CSS'
    },
    {
      title: 'Hospital Booking System',
      description: 'A project focused on doctor and appointment booking.',
      technology: 'HTML,CSS,JavaScript Bootstrap'
    },
    {
      title: 'Personal Portfolio',
      description: 'A responsive personal portfolio website.',
      technology: 'React.js, Bootstrap'
    }
  ];

  return (
    <section id="projects" className="section-padding bg-light">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-4" key={project.title}>
              <div className="card project-card h-100">
                <div className="card-body">
                  <h5 className="fw-bold">{project.title}</h5>
                  <p>{project.description}</p>
                  <span className="text-primary small">
                    {project.technology}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

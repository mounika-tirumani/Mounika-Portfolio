function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap']
    },
    {
      title: 'Programming Languages',
      skills: ['Java']
    },
    {
      title: 'Database',
      skills: ['SQL']
    },
    {
      title: 'Core Concepts',
      skills: ['Data Structures']
    },
    {
      title:'Tools',
      skills: ['GitHub','VS Code']
    }
  ];

  return (
    <section id="skills" className="section-padding bg-light">
      <div className="container">
        <h2 className="section-title">My Skills</h2>

        <div className="row g-4">
          {skillGroups.map((group) => (
            <div className="col-md-6" key={group.title}>
              <div className="card skill-card h-100">
                <div className="card-body">
                  <h5 className="fw-bold">{group.title}</h5>

                  {group.skills.map((skill) => (
                    <span className="badge bg-primary me-2 mb-2 p-2" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
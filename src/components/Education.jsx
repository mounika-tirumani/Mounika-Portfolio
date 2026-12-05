function Education() {
  const education = [
    {
      course: 'B.Tech - Computer Science Engineering',
      college: 'DNR College of Engineering and Technology',
      year: '2022 - 2026',
      score: 'CGPA: 8.5'
    },
    {
      course: 'Intermediate - MPC',
      college: 'Sri Chaitanya Junior College',
      year: '2020 - 2022',
      score: '87.8%'
    },
    {
      course: 'SSC',
      college: 'Vishaka Vimala Vidyalayam',
      year: '2019 - 2020',
      score: 'CGPA: 9.2'
    }
  ];

  return (
    <section id="education" className="section-padding">
      <div className="container">
        <h2 className="section-title">Education</h2>

        <div className="row g-4">
          {education.map((item) => (
            <div className="col-md-4" key={item.course}>
              <div className="card education-card h-100">
                <div className="card-body">
                  <h5 className="fw-bold">{item.course}</h5>
                  <p>{item.college}</p>
                  <p className="text-secondary">{item.year}</p>
                  <strong className="text-primary">{item.score}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
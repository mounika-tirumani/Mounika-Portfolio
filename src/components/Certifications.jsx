function Certifications() {
  const certificates = [
    // 'Data Structures and Algorithms using Java',
    // 'Data Analytics Internship',
    'NPTEL Cloud Computing',
    // 'Java Full Stack'
    'Frontend Development'
  ];

  return (
    <section id="certifications" className="section-padding bg-light">
      <div className="container">
        <h2 className="section-title">Certifications</h2>

        <div className="row g-3">
          {certificates.map((certificate) => (
            <div className="col-md-6" key={certificate}>
              <div className="card p-3 h-100">
                <h6 className="mb-0">{certificate}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
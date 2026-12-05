function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container text-center">
        <h2 className="section-title">Contact Me</h2>

        <p className="text-secondary">
          I am open to entry-level software development opportunities.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="btn btn-primary mt-3"
        >
          Send Me an Email
        </a>

        <p className="mt-4">
          GitHub: {' '}
          <a href="https://github.com/mounika-tirumani" target="_blank" rel="noreferrer">
            github.com/mounika-tirumani
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
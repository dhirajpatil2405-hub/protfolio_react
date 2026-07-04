function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:dhiraj.patil2405@gmail.com">
          dhiraj.patil2405@gmail.com
        </a>
      </p>

      <div className="social-links">
        <a
          href="https://github.com/your-github-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <span> | </span>

        <a
          href="https://linkedin.com/in/your-linkedin-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;
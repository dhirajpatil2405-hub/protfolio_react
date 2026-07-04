function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "Supabase"
  ];

  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="skills">
        {skills.map((skill) => (
          <div className="card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
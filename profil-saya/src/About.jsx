function About() {
  const bio = "Halo! Saya Reva Ardha Rabbi Rahmani. Di luar kesibukan kuliah yang sangat hectic, saya sangat suka menghabiskan waktu luang dengan bermain game, membaca novel ataupun menonton film.";
  const skills = [
    "HTML & CSS",
    "JavaScript",
    "Tailwind CSS",
    "UI/UX Design",
    "Bermain Game",
    "Membaca Novel"
  ];

  return (
    <section className="section-card">
      <h2>Tentang Saya</h2>
      <p>{bio}</p>

      <h3>Keahlian & Hobi</h3>
      <ul className="skills-list">
        {/* Syarat list rendering dengan .map() dan key */}
        {skills.map((skill, index) => (
          <li key={index} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
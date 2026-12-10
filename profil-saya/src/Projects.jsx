function Projects() {
  const projectList = [
    {
      id: 1,
      title: "Miiwa Sweet🍡",
      description: "Profile cafe singkat tentang dessert dengan tampilan interaktif dan gemas.",
      tech: "Tailwind CSS, JavaScript",
      isFinished: true
    },
    {
      id: 2,
      title: "Music Player🎵",
      description: "Perancangan database untuk pemutar musik yang responsif dan mudah digunakan.",
      tech: "DBMS, MySQL",
      isFinished: true
    },
    {
      id: 3,
      title: "TNTech Medical🏥",
      description: "Perancangan Sistem Informasi manajemen rumah sakit yang efisien dan user-friendly.",
      tech: "Laravel, MySQL, OCC",
      isFinished: false
    }
  ];

  return (
    <section className="section-card">
      <h2>Proyek & Karya</h2>
      <div className="projects-grid">
        {projectList.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="tech-stack"><strong>Teknologi:</strong> {project.tech}</p>
            
            {/* Syarat Conditional Rendering (Ternary Operator) */}
            <span className={project.isFinished ? "status-done" : "status-wip"}>
              {project.isFinished ? "✅ Selesai" : "🚧 Dalam Pengembangan"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
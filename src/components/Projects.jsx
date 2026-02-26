import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { projects } from '../data/portfolio';

export default function Projects() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="projects">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Portfolio</span>
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        A showcase of applications I've built and contributed to
                    </p>
                </div>

                <div
                    className={`projects-grid animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    {projects.map((project, i) => (
                        <div className="project-card glass-card" key={i}>
                            <div className="project-card-header">
                                <span className="project-card-icon">{project.icon}</span>
                                <div className="project-card-links">
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="View Live"
                                        >
                                            🔗
                                        </a>
                                    )}
                                </div>
                            </div>
                            <div className="project-card-body">
                                <div className="project-card-domain">{project.domain}</div>
                                <h3 className="project-card-title">{project.title}</h3>
                                <div className="project-card-role">{project.role}</div>
                                <p className="project-card-description">{project.description}</p>
                                <div className="project-card-tags">
                                    {project.tech.map((t, j) => (
                                        <span className="project-tag" key={j}>
                                            {t}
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

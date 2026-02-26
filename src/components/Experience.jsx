import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { experience } from '../data/portfolio';

export default function Experience() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="experience">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Career Path</span>
                    <h2 className="section-title">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="section-subtitle">
                        My professional journey and the impact I've made
                    </p>
                </div>

                <div
                    className={`experience-timeline animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    {experience.map((exp, i) => (
                        <div className="experience-item" key={i}>
                            <div className="experience-dot"></div>
                            <div className="experience-card glass-card">
                                <div className="experience-header">
                                    <div>
                                        <div className="experience-role">{exp.role}</div>
                                        <div className="experience-company">{exp.company}</div>
                                    </div>
                                    <div className="experience-meta">
                                        <span className="experience-date">📅 {exp.date}</span>
                                        <span className="experience-location">📍 {exp.location}</span>
                                    </div>
                                </div>
                                <ul className="experience-description">
                                    {exp.description.map((item, j) => (
                                        <li key={j}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

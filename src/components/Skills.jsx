import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { skills } from '../data/portfolio';

export default function Skills() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="skills">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Tech Stack</span>
                    <h2 className="section-title">
                        Skills & <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="section-subtitle">
                        The tools and technologies I use to bring products to life
                    </p>
                </div>

                <div
                    className={`skills-grid animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    {skills.map((skill, i) => (
                        <div
                            className="skill-card glass-card"
                            key={i}
                            style={{ transitionDelay: `${i * 0.05}s` }}
                        >
                            <div className="skill-icon">
                                <img src={skill.icon} alt={skill.name} loading="lazy" />
                            </div>
                            <div className="skill-name">{skill.name}</div>
                            <div className="skill-category">{skill.category}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

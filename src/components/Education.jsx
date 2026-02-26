import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { education, awards } from '../data/portfolio';

export default function Education() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="education">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Background</span>
                    <h2 className="section-title">
                        Education & <span className="gradient-text">Awards</span>
                    </h2>
                    <p className="section-subtitle">
                        My academic journey and achievements
                    </p>
                </div>

                <div
                    className={`animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    <div className="education-grid">
                        {education.map((edu, i) => (
                            <div className="education-card glass-card" key={i}>
                                <div className="education-icon">{edu.icon}</div>
                                <div className="education-degree">
                                    {edu.degree} — {edu.field}
                                </div>
                                <div className="education-school">{edu.school}</div>
                                <div className="education-meta">
                                    <span className="education-date">📅 {edu.date}</span>
                                    <span className="education-gpa">{edu.gpa}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="awards-section">
                        <h3
                            style={{
                                textAlign: 'center',
                                fontSize: '24px',
                                fontWeight: 700,
                                marginBottom: '28px',
                                color: 'var(--text-primary)',
                            }}
                        >
                            🏆 Awards & Hackathons
                        </h3>
                        <div className="awards-grid">
                            {awards.map((award, i) => (
                                <div className="award-card glass-card" key={i}>
                                    <div className="award-icon">{award.icon}</div>
                                    <div className="award-title">{award.title}</div>
                                    <div className="award-date">{award.date}</div>
                                    <span className="award-badge">{award.badge}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { aboutData } from '../data/portfolio';

export default function About() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="about">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">About Me</span>
                    <h2 className="section-title">
                        Get to know <span className="gradient-text">who I am</span>
                    </h2>
                    <p className="section-subtitle">
                        A passionate developer who loves turning ideas into reality
                    </p>
                </div>

                <div
                    className={`about-grid animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    <div className="about-text">
                        {aboutData.paragraphs.map((p, i) => (
                            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                        ))}
                        <div className="about-info-grid">
                            {aboutData.info.map((item, i) => (
                                <div className="about-info-item" key={i}>
                                    <span className="about-info-icon">{item.icon}</span>
                                    <div>
                                        <div className="about-info-label">{item.label}</div>
                                        <div className="about-info-value">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="about-cards">
                        {aboutData.stats.map((stat, i) => (
                            <div className="about-card glass-card" key={i}>
                                <div className="about-card-icon">{stat.icon}</div>
                                <div className="about-card-number">{stat.number}</div>
                                <div className="about-card-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

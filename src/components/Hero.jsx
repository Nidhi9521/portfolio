import { personalInfo, heroData } from '../data/portfolio';

export default function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="dot"></span>
                        {heroData.badge}
                    </div>

                    <p className="hero-greeting">{heroData.greeting}</p>

                    <h1 className="hero-name">
                        <span className="gradient-text">{personalInfo.name}</span>
                    </h1>

                    <h2 className="hero-title">
                        <span className="highlight">{personalInfo.title}</span>
                    </h2>

                    <p className="hero-description">{heroData.tagline}</p>

                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            <span className="btn-icon">💬</span>
                            Get In Touch
                        </a>
                        <a
                            href={personalInfo.resumeFile}
                            download
                            className="btn btn-secondary"
                        >
                            <span className="btn-icon">📄</span>
                            Download CV
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-number">4+</div>
                            <div className="hero-stat-label">Years Experience</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-number">8+</div>
                            <div className="hero-stat-label">Projects</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-number">3</div>
                            <div className="hero-stat-label">NPM Plugins</div>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-code-block">
                        <div className="code-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <div className="code-line">
                            <span className="keyword">const </span>
                            <span className="class-name">developer</span>
                            <span className="punctuation"> = {'{'}</span>
                        </div>
                        <div className="code-line">
                            &nbsp;&nbsp;<span className="property">name</span>
                            <span className="punctuation">: </span>
                            <span className="string">"Nidhi Gokani"</span>
                            <span className="punctuation">,</span>
                        </div>
                        <div className="code-line">
                            &nbsp;&nbsp;<span className="property">role</span>
                            <span className="punctuation">: </span>
                            <span className="string">"Sr. Full Stack Dev"</span>
                            <span className="punctuation">,</span>
                        </div>
                        <div className="code-line">
                            &nbsp;&nbsp;<span className="property">experience</span>
                            <span className="punctuation">: </span>
                            <span className="string">"4+ years"</span>
                            <span className="punctuation">,</span>
                        </div>
                        <div className="code-line">
                            &nbsp;&nbsp;<span className="property">skills</span>
                            <span className="punctuation">: [</span>
                            <span className="string">"Node"</span>
                            <span className="punctuation">, </span>
                            <span className="string">"Flutter"</span>
                            <span className="punctuation">],</span>
                        </div>
                        <div className="code-line">
                            &nbsp;&nbsp;<span className="property">passion</span>
                            <span className="punctuation">: </span>
                            <span className="string">"Building great apps"</span>
                            <span className="punctuation">,</span>
                        </div>
                        <div className="code-line">
                            <span className="punctuation">{'}'}</span>
                            <span className="punctuation">;</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

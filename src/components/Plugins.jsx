import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { plugins } from '../data/portfolio';

export default function Plugins() {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <section className="section" id="plugins">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Open Source</span>
                    <h2 className="section-title">
                        Published <span className="gradient-text">NPM Plugins</span>
                    </h2>
                    <p className="section-subtitle">
                        Custom MedusaJS plugins I've built and published for the community
                    </p>
                </div>

                <div
                    className={`plugins-grid animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    {plugins.map((plugin, i) => (
                        <div className="plugin-card glass-card" key={i}>
                            <div className="plugin-npm-badge">
                                📦 npm
                            </div>
                            <h3 className="plugin-title">{plugin.name}</h3>
                            <p className="plugin-description">{plugin.description}</p>
                            <a
                                href={plugin.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="plugin-link"
                            >
                                View on npm →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

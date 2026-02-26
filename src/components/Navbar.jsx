import { useState } from 'react';
import { useScrollPosition } from '../hooks/useScrollAnimation';
import { navLinks, personalInfo } from '../data/portfolio';

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const scrollY = useScrollPosition();
    const isScrolled = scrollY > 50;

    const handleNavClick = () => {
        setMobileOpen(false);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="container">
                <a href="#" className="navbar-logo">
                    <span className="logo-bracket">{'<'}</span>
                    <span className="logo-name">NG</span>
                    <span className="logo-bracket">{'/>'}</span>
                </a>

                <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={handleNavClick}>
                            {link.label}
                        </a>
                    ))}
                </div>

                <a href={`mailto:${personalInfo.email}`} className="btn btn-primary navbar-cta">
                    Hire Me
                </a>

                <button
                    className={`navbar-mobile-toggle ${mobileOpen ? 'open' : ''}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}

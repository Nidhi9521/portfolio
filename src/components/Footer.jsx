import { personalInfo, navLinks } from '../data/portfolio';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-text">
                        © {currentYear} {personalInfo.name}. Crafted with <span className="heart">♥</span> and lots of ☕
                    </div>
                    <div className="footer-links">
                        {navLinks.slice(0, 4).map((link) => (
                            <a key={link.href} href={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

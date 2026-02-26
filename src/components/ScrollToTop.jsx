import { useScrollPosition } from '../hooks/useScrollAnimation';

export default function ScrollToTop() {
    const scrollY = useScrollPosition();
    const isVisible = scrollY > 400;

    const scrollTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            className={`scroll-top ${isVisible ? 'visible' : ''}`}
            onClick={scrollTop}
            aria-label="Scroll to top"
        >
            ↑
        </button>
    );
}

import { useEffect, useState } from 'react';
import './Navbar.css';

const sections = [
  { id: 'home', label: 'About' },
  { id: 'publications', label: 'Publications' },
  { id: 'blog', label: 'Blog' },
];

export default function Navbar({ cv, slides }: { cv: boolean; slides: boolean }) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (cv || slides) return;

    const update = () => {
      const atEnd = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 136;
      });
      setActive(atEnd ? 'blog' : current[current.length - 1]?.id ?? 'home');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [cv, slides]);

  return (
    <header className="mast">
      <nav className="wrap" aria-label="Navigation">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={!cv && !slides && active === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
        <a href="#slides" aria-current={slides ? 'page' : undefined}>Slides</a>
        <a href="#cv" aria-current={cv ? 'page' : undefined}>CV</a>
      </nav>
    </header>
  );
}

import { useEffect, useState } from 'react';
import './Navbar.css';

const sections = [
  { id: 'home', label: 'About' },
  { id: 'publications', label: 'Publications' },
  { id: 'blog', label: 'Blog' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    // The original URL may contain an anchor before content.yaml has loaded.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

    const update = () => {
      const atEnd = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 120;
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
  }, []);

  return (
    <header className="wrap" id="home">
      <nav aria-label="Navigation">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

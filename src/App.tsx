import { useLayoutEffect, useSyncExternalStore } from 'react';
import { ContentProvider, useContent } from './contexts/ContentContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Publications from './components/Publications/Publications';
import Projects from './components/Projects/Projects';
import Slides from './components/Slides/Slides';
import Blog from './components/Blog/Blog';
import Teaching from './components/Teaching/Teaching';
import Footer from './components/Footer/Footer';
import CV from './components/CV/CV';
import './App.css';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function currentPage() {
  const { hash } = window.location;
  if (hash === '#cv' || hash.startsWith('#cv-')) return 'cv';
  return hash === '#slides' ? 'slides' : 'home';
}

function Pages() {
  const { profile } = useContent();
  const page = useSyncExternalStore(subscribe, currentPage);
  const cv = page === 'cv';
  const slides = page === 'slides';

  useLayoutEffect(() => {
    document.title = cv ? `CV · ${profile.name}` : slides ? `Slides · ${profile.name}` : profile.name;
    // A deep link may arrive before the YAML or the other page has rendered.
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const scrollToTarget = () => target.scrollIntoView?.({ behavior: 'instant' as ScrollBehavior });
    scrollToTarget();
    if (document.fonts?.status === 'loading') {
      document.fonts.ready.then(() => {
        if (target.isConnected && target.id === window.location.hash.slice(1)) scrollToTarget();
      });
    }
  }, [cv, slides, profile.name]);

  return (
    <>
      <Navbar cv={cv} slides={slides} />
      {cv ? <CV /> : slides ? <Slides /> : (
        <main className="wrap" id="home">
          <Hero />
          <Publications />
          <Projects />
          <Blog />
          <Teaching />
        </main>
      )}
      <Footer />
    </>
  );
}

export default function App() {
  return <ContentProvider><Pages /></ContentProvider>;
}

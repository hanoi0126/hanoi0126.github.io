import { useLayoutEffect, useSyncExternalStore } from 'react';
import { ContentProvider, useContent } from './contexts/ContentContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Publications from './components/Publications/Publications';
import Projects from './components/Projects/Projects';
import Blog from './components/Blog/Blog';
import Teaching from './components/Teaching/Teaching';
import Footer from './components/Footer/Footer';
import CV from './components/CV/CV';
import './App.css';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function isCV() {
  return window.location.hash === '#cv' || window.location.hash.startsWith('#cv-');
}

function Pages() {
  const { profile } = useContent();
  const cv = useSyncExternalStore(subscribe, isCV);

  useLayoutEffect(() => {
    document.title = cv ? `CV · ${profile.name}` : profile.name;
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
  }, [cv, profile.name]);

  return (
    <>
      <Navbar cv={cv} />
      {cv ? <CV /> : (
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

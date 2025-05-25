import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Footer from './components/Footer/Footer';
import './App.css';
import Publications from './components/Publications/Publications';
import Blog from './components/Blog/Blog';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Publications />
          <Blog />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App; 
import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <a href="#home">Hiroto Osaka</a>
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#publications">Publications</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="language-switch">
            <div className={`lang-slider ${language === 'jp' ? 'jp' : ''}`}></div>
            <button
              onClick={toggleLanguage}
              className={`language-button ${language === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
            <button
              onClick={toggleLanguage}
              className={`language-button ${language === 'jp' ? 'active' : ''}`}
            >
              JP
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 
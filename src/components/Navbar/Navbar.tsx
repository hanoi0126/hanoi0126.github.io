import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <a href="#home">田中太郎</a>
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#home">{language === 'jp' ? 'ホーム' : 'Home'}</a></li>
            <li><a href="#about">{language === 'jp' ? 'プロフィール' : 'About'}</a></li>
            <li><a href="#projects" className="active">{language === 'jp' ? 'プロジェクト' : 'Projects'}</a></li>
            <li><a href="#publications">{language === 'jp' ? '研究業績' : 'Publications'}</a></li>
            <li><a href="#blog">{language === 'jp' ? 'ブログ' : 'Blog'}</a></li>
            <li><a href="#contact">{language === 'jp' ? '連絡先' : 'Contact'}</a></li>
          </ul>
          <div className="language-switch">
            <button
              onClick={toggleLanguage}
              className={`language-button ${language === 'jp' ? 'active' : ''}`}
            >
              JP
            </button>
            <button
              onClick={toggleLanguage}
              className={`language-button ${language === 'en' ? 'active' : ''}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 
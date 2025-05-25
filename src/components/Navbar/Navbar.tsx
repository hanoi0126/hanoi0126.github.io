import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          {language === 'jp' ? 'Hiroto Osaka' : 'Hiroto Osaka'}
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#home" className="active">{language === 'jp' ? 'ホーム' : 'Home'}</a></li>
            <li><a href="#about">{language === 'jp' ? 'プロフィール' : 'About'}</a></li>
            <li><a href="#projects">{language === 'jp' ? 'プロジェクト' : 'Projects'}</a></li>
            <li><a href="#publications">{language === 'jp' ? '研究業績' : 'Publications'}</a></li>
            <li><a href="#blog">{language === 'jp' ? 'ブログ' : 'Blog'}</a></li>
          </ul>
          <div className="language-switcher">
            <div className={`lang-slider ${language === 'en' ? 'en' : ''}`}></div>
            <button 
              className={`lang-btn ${language === 'jp' ? 'active' : ''}`}
              onClick={() => setLanguage('jp')}
            >
              JP
            </button>
            <button 
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => setLanguage('en')}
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
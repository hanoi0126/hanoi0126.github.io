import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    // URLハッシュの変更を監視
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setActiveSection(hash);
    };

    // 初期ハッシュを設定
    handleHashChange();

    // ハッシュ変更イベントをリッスン
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <a href="#home">Hiroto Osaka</a>
        </div>
        <div className="nav-right">
          <ul className="nav-links">
            <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#publications" className={activeSection === 'publications' ? 'active' : ''}>Publications</a></li>
            <li><a href="#blog" className={activeSection === 'blog' ? 'active' : ''}>Blog</a></li>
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
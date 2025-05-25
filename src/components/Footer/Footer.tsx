import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Footer.css';

const Footer: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      copyright: '© 2024 Hiroto Osaka. All rights reserved.',
      madeWith: '愛を込めて作成'
    },
    en: {
      copyright: '© 2024 Hiroto Osaka. All rights reserved.',
      madeWith: 'Made with love'
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="social-links">
          <a href="mailto:hiroto.osaka@weblab.t.u-tokyo.ac.jp" className="social-link" aria-label="Email">
            <img src="/icons/email.svg" alt="Email" className="social-icon" />
          </a>
          <a href="https://github.com/hanoi0126" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <img src="/icons/github.svg" alt="GitHub" className="social-icon" />
          </a>
          <a href="https://twitter.com/hanoi0712" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X (Twitter)">
            <img src="/icons/x.svg" alt="X (Twitter)" className="social-icon" />
          </a>
          <a href="https://www.linkedin.com/in/hiroto-osaka-7930562b1/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <img src="/icons/linkedin.svg" alt="LinkedIn" className="social-icon" />
          </a>
          <a href="https://zenn.dev/hiroto0126" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Zenn">
            <img src="/icons/zenn.svg" alt="Zenn" className="social-icon" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{content[language].copyright}</p>
        <p>{content[language].madeWith} ❤️</p>
      </div>
    </footer>
  );
};

export default Footer; 
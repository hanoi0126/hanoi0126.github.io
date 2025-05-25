import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Footer.css';

interface SocialLink {
  icon: string;
  url: string;
  label: string;
  iconSrc?: string;
}

const socialLinks: SocialLink[] = [
  { 
    icon: '📧',
    iconSrc: '/icons/email.svg',
    url: 'mailto:hiroto.osaka@weblab.t.u-tokyo.ac.jp',
    label: 'Email'
  },
  { 
    icon: '🐙',
    iconSrc: '/icons/github.svg',
    url: 'https://github.com/hanoi0126',
    label: 'GitHub'
  },
  { 
    icon: '🐦',
    iconSrc: '/icons/x.svg',
    url: 'https://x.com/hanoi0712',
    label: 'Twitter'
  },
  { 
    icon: '💼',
    iconSrc: '/icons/linkedin.svg',
    url: 'https://www.linkedin.com/in/hiroto-osaka-7930562b1/',
    label: 'LinkedIn'
  },
  {
    icon: '📚',
    iconSrc: '/icons/zenn.svg',
    url: 'https://zenn.dev/hiroto0126',
    label: 'Zenn'
  }
];

const Footer: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      copyright: '© 2024 Hiroto Osaka. All rights reserved.',
      madeWith: '愛を込めて作成',
      navigation: 'ナビゲーション',
      links: {
        home: 'ホーム',
        about: 'プロフィール',
        projects: 'プロジェクト',
        contact: 'お問い合わせ'
      }
    },
    en: {
      copyright: '© 2024 Hiroto Osaka. All rights reserved.',
      madeWith: 'Made with love',
      navigation: 'Navigation',
      links: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
        contact: 'Contact'
      }
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>{content[language].navigation}</h4>
          <nav className="footer-nav">
            <a href="#home">{content[language].links.home}</a>
            <a href="#about">{content[language].links.about}</a>
            <a href="#projects">{content[language].links.projects}</a>
            <a href="#contact">{content[language].links.contact}</a>
          </nav>
        </div>

        <div className="footer-section">
          <div className="social-icons">
            <a href="https://github.com/hanoi0126" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://twitter.com/hanoi0126" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com/in/hanoi0126" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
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